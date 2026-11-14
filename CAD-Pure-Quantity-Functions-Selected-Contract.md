# Owner implementation partition amendment — #1453

2026-10-11, before root compiler edits. Product paths, grammar/API/IR/work/budgets unchanged. Parser helper owns ONLY expression-parser.ts and source-ast.ts. Root takes model-compiler.ts in addition to index/README and implements Source3 dispatch/options/diagnostics and private whole-success measurement/settling directly in that file. Semantic helper still owns function-quantity-semantics.ts/semantic-model.ts/parameter-semantics.ts and exact IR3 work initialization; no settleCadFunctionSuccess export/import is needed. This replaces only the old settling seam/path assignment. No new product file. The full-success signedzero+newline UTF16/UTF8/own-occurrence fixedpoint rules remain identical. Helpers preserve one another's files. No Source3 runtime/build has run.

# Owner-selected frozen Source3 pure quantity functions — #1453

2026-10-11. CAD2 selects existing1453 under542 after1442 actual native/adopted completion. Immutable clean native parent fe946c36d33afcfdd9ef595cbd879b8d004f48a6; actual1442 local adoption705ea16d17d23492900b92b3ff1e19e07125ef01. New isolated local branch codex/cad2-source3-quantity-functions in the same preserved worktree. This owner header overrides all proposal/historical alternatives below. No product edits or execution occurred before freeze. No approval gate.

Scope: SAME compileCadModel with explicit sourceVersion3; Source3 model header version3/mm, real ranged function/call/formal/default AST, typed IR3 and unchanged native Model0/lowering. Source0/1/2 grammar/results/IR1/IR2 remain unchanged. Pure length/scalar return only. Named arguments only, lexical formals only, CLOSED arithmetic defaults with no refs/calls, no captures/recursion/imports/callbacks/conditions/loops/geometry returns. Body forward function calls supported, all definitions/defaults statically checked before quantities/native geometry. Exact grammar and AST are the Source proposal below.

Owner decisions resolving proposal omissions:

- Add exported types CadCallArgument, CadCallExpression, CadFormalArgument, CadFunctionAst, CadModelIR3, CadFunctionQuantity, CadResolvedFunction, CadFunctionCallReceipt, CadFunctionWork. Existing sole compileCadModel remains the runtime API; compileCadStages stays internal. Do not expose a standalone evaluator/document codec. Existing CadModelAst declarations become union of existing ordinary declarations and CadFunctionAst, each retains fields. Old Source2 explicitly rejects newly typed variants if internally supplied; old public grammar never admits them.
- CadResolvedFunction EXACT {id,declaration,returnKind,arguments}; declaration is the complete own CadFunctionAst; arguments are {name,quantityKind,defaultQuantity:CadFunctionQuantity|null}. FunctionQuantity EXACT {kind:'length'|'scalar',unit:'mm'|'1',value:number}. Call receipt EXACT as proposal below; function/body/signature/default spans and all references remain owned, not stripped to fit.
- CadFunctionWork EXACT {limits,preflight,actual,fileSizes,ownValues}. limits EXACT {maximumFunctions:8,maximumArguments:4,maximumCallDepth:8,maximumCallEntries:256,maximumExpressionEvaluations:65536,maximumDefaultAdmissionEvaluations:32,maximumSuccessUTF16:16777216,maximumSuccessUTF8:16777216,maximumOwnValues:4194304,maximumOwnDepth:128,maximumOwnArray:65536,maximumOwnRecord:64}. preflight EXACT {callEntries,expressionEvaluations,maximumCallDepth}; actual EXACT {callEntries,defaultAdmissionEvaluations,defaultRuntimeEvaluations,expressionEvaluations,maximumCallDepth}. fileSizes EXACT {success:{utf16,utf8}}. Counter meanings are real numeric attempts/node visits before operation, not inferred geometry work. defaultAdmissionEvaluations counts each present closed default once at admission, even unused; defaultRuntimeEvaluations counts each omitted formal evaluated in its actual frame. Default admission numerical node work is separate from actual.expressionEvaluations, which counts runtime parameter/field/argument/default/body visits including memo-hit visits. No cross-compile or cross-frame body cache.
- Explicit arguments evaluated eagerly in authored order in caller environment BEFORE entering/allocating callee frame. Frame ordinal assigned on actual callee entry after arguments; receipts appended/reserved in entry order, bindings declaration order. parentFrameId/depth describe actual entered function frames, not a pending outer argument call. Three-root main yields4calls,7formalbindings,1omitteddefault,maximum active depth2. Closed default static unit/type checks precede independent admission evaluation; omitted default evaluates again per call. Reject all unknown/default/capture/type/call graph errors even in unused declarations; division/nonfinite body values checked when actually executed.
- Preflight saturating counts over all actual root parameter+numeric geometry expressions; shared definitions retained once. Predict selected default/body/argument expanded evaluations and call entries, active body-frame depth. Refuse LIMIT before parameter numerical/native evaluation if new caps exceeded. Charge actual entries/visits before operation. Global parameter references through eager call arguments keep actual dependency occurrence ranges and cycle checks. Default and body definitions have no global captures. Do not clone an expanded AST or charge fictional formal refs as globals.
- Whole Source3 success envelope is EXACT public success object {ok:true,ast,ir,model,constructions,diagnostics:[]}; measure compact JSON WITH literal -0 before newline and one trailing newline, in UTF16/UTF8, every repeated own value occurrence (root counts1), depth root0, arrays <=65536, record own string-key count<=64. Internal signed-zero serializer/measure is only a private size counter, not a new public file codec. Fixed-point settle ir.work.fileSizes.success AND ir.work.ownValues within8 passes, then independently check exact final sizes/counts. Check before copying public output; every final output is independently owned. Fail structured LIMIT with no partial Model. 16MiB/own4M are refusal bounds, not all-valid-source-fit guarantees; valid overflow may stay explicitly untested.
- Semantic internal exports resolveCadFunctionParameters(ast) returns {ast,parameters,bindings,dependencies,functions,calls,work}; resolved ast has no function/parameter declarations. settleCadFunctionSuccess(success) measures/checks/settles public Source3 success before copy; no public export. Parser owner imports settling helper in model-compiler.ts and maps CadAstError normally. Semantic geometry rejects unresolved function declarations; analyzeGeometry accepts declared3 for resolved source and uses same validators/lowering. lower-model.ts unchanged.
- Source3 new diagnostics FUNCTION_REFERENCE/FUNCTION_ARGUMENT/FUNCTION_TYPE/FUNCTION_CAPTURE/FUNCTION_RECURSION/LIMIT; reuse existing UNIT/VALUE/DIVISION_ZERO/REFERENCE/CYCLE and other native diagnostics. Actual ranges/objectId required. Failure retains actual failing operator/call/default range and root objectId. No new diagnostic call-trace field is added; successful IR retains complete call-site/definition receipts. Failure exact old {ok:false,diagnostics}, no accepted partial AST/IR/native output.

Exactly9 owned product paths: expression-parser.ts/source-ast.ts/model-compiler.ts; new function-quantity-semantics.ts/semantic-model.ts/parameter-semantics.ts; examples/cad-nurbs/pure-quantity-functions-demo.mjs; additive CAD index.ts and README.md (six source files+one demo+two additive files). No separate checked-in fixture; complete main source embedded in demo and saved verbatim. Parser author owns first3; semantic author owns next3; demo author owns demo; root owns index/README. No shared file edits between authors. Native numerical providers/data-copy/lower-model/cad-document/codecs/Source0/1/2 fixture files remain unchanged. Sole Integration later adopts exact local aggregate.

ONE command node examples/cad-nurbs/pure-quantity-functions-demo.mjs --source <output-directory>. Source-only esbuild bundle of existing public compiler plus required observation providers; one emitted-public consumer replay. Full mixed Source3 main with actual4 native objects/profile+wall+weightedCurve+nonplanarSurface, complete CRLF/Unicode/comments/signed data; width10cm→12cm→8cm exact source-range edit, public compile→raw source+dialect/hash save→fresh compile equality at each state. Calls3scale+1half/7bindings/1default/depth2 and expected whole native coefficients/siblings checked; closed default admission1 separate. Actual old Source0/1/2 small compatibility controls and function refusal; negative arity/name/unit/default/capture/recursion/argument parameter-cycle and genuine acyclic381calls refusal before numerical expansion/lowering. Public options getter0, independent ownership/atomic retention/rawsource-size refusal. DirectCadDocument stays Source0-only; rawsource/dialect manifest is demo file path, not claimed public project codec. No old campaigns/rational/fitting/Solid/Editor scope. FIRST clean commit then affected CAD library build+ONEflow; preserve complete first failures/runtimes/outputs; narrow repair distinct checkpoint SAMEflow only.


# #1453 narrow Source3 quantity-function proposal

Proposal only, not frozen or implemented. Product files remain unchanged. No execution or remote write. Root resolves omissions before implementation.

## Dialect and grammar

Extend SAME compileCadModel(source,{sourceVersion:0|1|2|3}). Source0/1/2 grammar, AST/native results and IR1/IR2 remain unchanged. Source3 requires @model version:3 and length-unit:mm; native Model.version stays0. Source3 adds pure scalar/length functions only, not conditions, loops, angles, vectors, frames, geometry-return functions or Source-to-Source text substitution.

```css
@function #scaleLength(value: length, factor: scalar = 2): length {
  return: $value * $factor;
}
@function #half(value: length): length {
  return: scaleLength(value: $value, factor: 0.5);
}
@parameter #width { type: length; value: 10 cm; }
@parameter #height { type: length; value: scaleLength(value: half(value: $width)); }
```

Calls use named arguments ONLY. Arguments may appear in any order; reject duplicates, unknown names and missing required arguments. Empty calls are valid only if every formal has a default. Function/formal names use ASCII identifiers without hyphens, maximum48 characters. Function IDs share the model declaration ID namespace; forward function references work.

Bodies can reference lexical formals and call other declared functions; NO global parameter/geometry capture. Defaults are CLOSED arithmetic expressions: numbers/units/unary/binary/groups only, NO references or calls. Reuse existing length/scalar unit algebra and finite abs≤1e12 rules. Defaults and returns have strict declared types; geometry literal-mm shorthand never coerces a scalar function result into length. No recursion, callbacks, imports or eval.

## AST and IR

```ts
type CadCallArgument = {kind:'named-argument';name:string;nameRange:CadSourceRange;
  value:CadExpression;range:CadSourceRange};
// Add to CadExpression, only parsed in Source3:
type CadCallExpression = {kind:'call';functionId:string;functionRange:CadSourceRange;
  arguments:CadCallArgument[];range:CadSourceRange};
type CadFormalArgument = {kind:'formal-argument';name:string;nameRange:CadSourceRange;
  quantityKind:'length'|'scalar';typeRange:CadSourceRange;
  defaultExpression:CadExpression|null;range:CadSourceRange};
type CadFunctionAst = {kind:'function';id:string;idRange:CadSourceRange;range:CadSourceRange;
  arguments:CadFormalArgument[];returnKind:'length'|'scalar';returnTypeRange:CadSourceRange;
  fields:[CadAstField]}; // exactly return field; no duplicated body AST
```

Extend declaration union with function; preserve fields on every declaration for existing consumers. Source3 semantic resolution removes functions AND parameters before unchanged native geometry analysis/lowering. Old Source2 resolver explicitly rejects call/function variants; its existing five expression kinds retain behavior.

IR3: schema barocss-cad-ir/schemaVersion3/sourceVersion3, existing name/lengthUnit/nodes/dependencies/parameters/bindings plus functions,calls,work. Function receipt retains definition/signature/default/body AST and spans. Call receipt:

```ts
type Quantity={kind:'length'|'scalar';unit:'mm'|'1';value:number};
type CallReceipt={frameId:number;parentFrameId:number|null;functionId:string;depth:number;
  callSpan:CadSourceRange;definitionSpan:CadSourceRange;
  owner:{objectId:string;field:string;indices:number[]};
  bindings:{formalName:string;quantity:Quantity;origin:'explicit'|'default';
    argumentSpan:CadSourceRange|null;formalSpan:CadSourceRange;defaultSpan:CadSourceRange|null}[];
  result:Quantity};
```

Assign frame IDs in encounter order. Evaluate explicit arguments eagerly in authored order; bind formals in declaration order. Root decision: all defaults are statically checked/evaluated independently at admission, with separate counters; EVERY omitted default is evaluated again within its actual call frame. No default forwarding/capture. Memo is frame-local (frameId,AST node); global parameter frame is separate. Never reuse the old node-only WeakMap across function invocations.

Validate all signatures/body types and the entire acyclic function call graph before parameter value evaluation. Global parameter dependencies collect eager caller-argument references; formal refs do not become global edges. Reject direct/indirect function recursion separately from parameter cycles. Preserve call-site, definition, argument/default and geometry-binding ranges. Copy AST/IR/Model/construction occurrences independently.

## Exact proposed caps and diagnostics

Source262144 UTF16/UTF8; native Model16/Curve64/Surface16×16/degrees≤5 unchanged. Existing64 parameters, AST65536 nodes/values,131072 tokens, expression256 nodes/depth32/aggregate32768 unchanged. New functions≤8, formals≤4, named actuals≤4, active call depth≤8, actual calls≤256, runtime expression-node evaluations≤65536; default admission evaluations≤32 counted separately. Charge function/formal/named-argument records to shared AST allocation limits. Saturating expansion preflight refuses beyond call/node/depth caps BEFORE quantity/native evaluation; actual counters increment at evaluation sites. No caching across calls as an optimization claim.

New Source3 success envelope proposal16MiB UTF16/UTF8, own4M values/depth128/array65536/record64; only Source3 has this extra refusal envelope. Measure complete owned AST/IR/native/constructions including repetitions, not an inferred source-size ratio. Work metadata records actual calls/default admission/default runtime/node evaluations/maximum depth and measured success size. Root resolves exact size-metadata settling representation. Source0/1/2 have no new envelope or fields.

Diagnostics extend existing CadAstError/structured compiler diagnostics: FUNCTION_REFERENCE, FUNCTION_ARGUMENT, FUNCTION_TYPE, FUNCTION_CAPTURE, FUNCTION_RECURSION, LIMIT; reuse UNIT/VALUE/DIVISION_ZERO/REFERENCE/CYCLE for existing algebra/global dependencies. Actual range and owner ID required. Failure is existing {ok:false,diagnostics}, no partial Model. Success top-level keys stay ok/ast/ir/model/constructions/diagnostics. No separate function evaluator public API.

## Path ownership proposal

Parser owner: expression-parser.ts, source-ast.ts, model-compiler.ts (Source3 dispatch/type union). Semantic owner: new function-quantity-semantics.ts, semantic-model.ts (IR3/dispatch), parameter-semantics.ts (explicit dialect rejection/type exhaustiveness only). lower-model.ts algorithm remains unchanged; adjust types only if necessary. Root: additive index.ts/README; flow owner: one Source3 fixture/demo. No provider/kernel/codec/editor/GPU changes.

Raw authored Source save/read plus compile3 is the first reproducible flow. DirectCadDocument remains Source0-only; no Source3 Editor/project codec is claimed. This proposal is READY. All external writes stop.

# #1453 pure quantity function flow proposal

2026-10-11. Before-code proposal only. Source author owns the grammar/API proposal; this note owns the one-flow acceptance proposal. No product changes, compiler/API execution, build, tests, commits or remote writes. Preserve the qualified native work, #1442 first-failure/retry receipts and other owners' files. No Source3 implementation or Editor admission is claimed.

## Existing public path and file boundary

All source paths below are in `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss/packages/barocss-cad/src/`.

- `model-compiler.ts:12–24,30–45`: public `compileCadModel(source,{sourceVersion})` currently accepts only 0/1/2. It parses, analyzes and lowers; success owns AST/IR/native Model/constructions, failure has structured diagnostics and no partial Model.
- `source-ast.ts:6–14,34,40–43`: ranged declaration/field/value AST; function declarations/call nodes are absent. Keep existing source/AST/token and geometry limits.
- `expression-parser.ts:3–9`: number/reference/unary/binary/group only; calls require actual AST parsing, not text replacement.
- `parameter-semantics.ts:82–98,100–136,138–154`: dependency preflight and typed quantities; AST-node-only memo is safe in the current single environment. New function frames must not reuse a different frame's body value.
- `semantic-model.ts:23–29,107–117` and `lower-model.ts:8–22`: IR2 includes normalized parameter/field bindings; native lowering receives resolved literal geometry/extrusion and emits native Model0. Quantity functions must finish before this existing lowering path.
- `index.ts:15–19`: existing public compiler and compiler types.
- `examples/cad-nurbs/parameter-line-v2.css:1–12` and `parameter-demo.mjs:5–13`: actual Source2 fixture and raw source/AST/IR/native output-file path. This demo source was inspected, not executed.
- `cad-document.ts:20–32,168,232–236,323–327`: the existing public DirectCadDocument file codec admits Source0 assets only. Do not pass function Source through it, widen it silently, or use a private parser bridge as a product codec substitute.

The source author's current proposal is opt-in Source3 through the SAME public compiler, preserving Source0/1/2 and native Model0. Named-only calls; local immutable formals only; defaults are closed arithmetic constants with no references/calls; body calls may be acyclic. No global/geometry captures, positional calls, recursion, geometry-return functions, higher-order values, conditions, loops, imports or side effects. Source3 AST/IR3 and exact public type/diagnostic schemas still require owner freeze.

## One complete main source

The following syntax follows the source author's proposal; it is not currently accepted grammar:

```css
/* Complete original source, Unicode π and CRLF retained. */
@model quantity_functions {
  version: 3; length-unit: mm;
  @function #scaleLength(value: length, factor: scalar = 2): length {
    return: $value * $factor;
  }
  @function #half(value: length): length {
    return: scaleLength(value: $value, factor: .5);
  }
  @parameter #width { type: length; value: 10 cm; }
  @parameter #height {
    type: length; value: scaleLength(value: half(value: $width));
  }
  @parameter #depth {
    type: length; value: scaleLength(factor: .25, value: $width);
  }
  @curve #untouched_curve {
    type: nurbs; degree: 2; knots: [-2.000,-2,-2,3,3.0,3];
    control-points: [[-0,2,1],[3,4,2],[6,2,1]]; weights: [1,2,1];
  }
  @curve #profile {
    type: nurbs; degree: 1; knots: [0,0,1,1];
    control-points: [[0,0,0],[$width,0,0]]; weights: [1,1];
  }
  @extrude #wall { curve: #profile; vector: [0,$depth,$height]; }
  @surface #untouched_surface {
    type: nurbs; degree-u: 1; degree-v: 1;
    knots-u: [0.000,0,1,1.00]; knots-v: [-1,-1,2,2];
    control-points: [[[2,3,-0],[2,5,1]],[[4,3,2],[4,5,4]]];
    weights: [[1,2],[3,4]];
  }
}
```

The complete literal siblings above have odd decimal spellings, independent weights and signed-zero coordinates. Keep all four native IDs and the Model name unchanged across edits. Function/formal IDs are language symbols, not generated geometry IDs.

The SAME `scaleLength` body runs with factors .5, 2 and .25. Initial return values are 50mm,100mm,25mm. The first is nested, the second uses a selected default, and the third supplies named arguments in a different order. Check declaration-order formal bindings against authored-order argument evaluation, explicit/default origins and the distinct call frames. No stale first-frame cache can satisfy all three native consumers.

Expected Model geometry: `profile` is `[0,0,0]→[W,0,0]`; `wall` has unit weights, native U/V domains[0,1], control net `[[[0,0,0],[0,D,H]],[[W,0,0],[W,D,H]]]`. With width10cm: W=100,D=25,H=100. This is an open Surface, not a Face/Shell/Solid operation.

The WHOLE expected Model is `{name:'quantity_functions',version:0,lengthUnit:'mm',objects:[untouched_curve,profile,wall,untouched_surface]}`. Sibling Curve degree/knots/poles/weights and Surface degrees/bases/poles/weights are exactly the literal fields above, with `-0` preserved. Profile degree1/knots[0,0,1,1]/weights[1,1] and wall degrees1×1/knotsU=knotsV=[0,0,1,1]/weights[[1,1],[1,1]] stay fixed. Functions and global parameters are not native Model objects.

Each successful compile performs FOUR quantity calls: one half and three scaleLength invocations. There are seven bound-formal receipts: six explicit and one selected constant default (`factor=2`). Scale frames return W/2,W,W/4; half returns W/2. The explicit factor.5/.25 calls override the default and must have no evaluated-default receipt. Exact ordinal/stack allocation order belongs to the frozen source schema; check authored call ranges and parent-call links rather than inventing ordinal ordering.

## Save, fresh reopen and second edit

1. Compile the complete source through the public compiler. Retain whole ranged AST, typed IR3, every function/default/frame/field/dependency record, actual native Model and original source bytes. Independently check scalar/length kinds, normalization, return values and exact native coefficients.
2. Save the authoritative raw source file plus explicit dialect/hash metadata; save complete compile artifacts separately. Raw Source save/read followed by the public compiler is this profile's file path. The metadata is a demo manifest, not a new admitted DirectCadDocument or public function-document codec.
3. Release the prior compile handle; read the exact source bytes and compile3 afresh. Require whole compile-result equality, all source ranges/IDs and sibling bits. No AST/IR/native cache is restored from the artifact files.
4. Edit ONLY width's actual literal range `10 cm→12 cm`, preserving every byte outside that range. Fresh compile gives W=120,D=30,H=120; return frames60/120/30mm. Save/hash/reopen and whole-compare.
5. On that fresh source, edit the same named literal `12 cm→8 cm`; require W=80,D=20,H=80 and frames40/80/20mm. Retain the first two sources/files/results and both exact literal-patch records. This is source authoring/recompilation, not an invented parameter-override or selective graph API.

Save and fresh-compile the final8cm file as well. Thus this proposed lifecycle has six successful source compilations (three authored states and three cold reopens), each four calls. One additional compiled-public MAIN replay has four calls. Those24+4 calls are separate real compiler invocations; negative preflight and other dialect controls have their own actual counters. Do not publish predicted counts as observed results before execution.

Use simple independent coefficient/formal/default/source-range checks. If native observations are selected, use only three original Curve parameters0/.5/1 and four Surface corners per successful source; D1 is `[W,0,0]`, Surface du is `[W,0,0]`, dv is `[0,D,H]`. Record actual native attempts/states; no Fraction, fitting, mesh or numerical-kernel campaign. One current compiled-public MAIN replay and declaration/export check suffice. Recompiling whole source is the current ownership replay; no nonexistent public compile-result owned validator is claimed.

## Meaningful bounded controls

Use the same complete-source flow for unknown function/formal, missing/duplicate/unknown named argument, forbidden positional call, argument/return unit mismatch, scalar-call used as a length, forbidden global/geometry capture, bad referenced/default expression, direct and indirect recursion, actual division by±0 and finite intermediate1e12 violations. Under the chosen local-only profile, a captured-global cycle candidate must refuse the capture; do not claim supported capture-dependency analysis. Closed defaults reject formal/global references and nested calls even if unused. Preserve actual diagnostic priority and the original operator/default/call ranges; exact new codes and bounded traces require freeze.

An allowed explicit-argument dependency still needs a real cycle control: global P=scaleLength(value:$Q), Q=$P. This is a global-parameter cycle through a caller argument, with no function-body capture, and must refuse before native lowering. Also retain a valid forward global reference control in the main source if declaration order is changed during authorship; it must not be implemented by accidental evaluation order.

One acyclic expansion witness can use seven local functions f0..f6: f0 returns its length formal; each next body sums two calls to its predecessor. Three independent root calls to f6(1mm) predict3×127=381 call entries and safe64mm returns, exceeding the source author's proposed256-call cap while depth7, function count7 and native geometry remain legal. Preflight must refuse before numerical expansion/lowering; count predicted work separately from actual performed entries. Do not execute this proposal before freeze.

Source author proposes caps8 functions,4 formals/arguments,call depth8,256 actual call entries and65536 evaluator-node visits, with current source262144, expression256/depth32/aggregate32768,64 globals and native Model16 unchanged. These are new-profile proposals, not measured admission or all-source-fit promises. Freeze expanded/provenance/whole-own/file limits and before-allocation charging as well. Test only genuine reachable resource witnesses; mark untested envelope boundaries explicitly.

Retain old small Source0/1/2 controls and reject functions in those dialects. Check getter0 on public options, unsupported version, source-size cap, deterministic fresh recompilation, independent result ownership and caller/source/file retention on failure. Failure must have no adopted partial Model. Do not make a failed candidate replace prior accepted artifacts. No broad old producer demos, parameter GUI or Editor file migration is included.

READY proposal. Only this external file was written. Planning writes stopped; grammar/API/version/budgets still await owner freeze.

# Bounded pure quantity functions: narrow Source3 safety proposal

## Current proposed baseline — supersedes the richer policy below

Root selected the source proposer's smaller first slice. This section is the current safety assessment; the earlier captured-global/earlier-formal-default design is historical follow-up research, not an implementation requirement. No version, grammar, cap or public IR is frozen by this note. Preserve the qualified1442 retry1 and all other owners' work.

Proposed opt-in Source3 through the SAME sole compiler, with typed quantity functions and IR3; native output remains Model0. Source0/1/2 controls and their grammar/native bits remain unchanged. Calls are named-only. Functions return existing length/scalar quantities. Function-body references resolve ONLY to that function's own immutable typed formals. No global parameter/geometry capture or caller-local lookup. Defaults are CLOSED constant arithmetic expressions: no parameter/formal references, no function calls. Nested body calls can invoke statically resolved named functions; each actual call gets a fresh frame-local memo. No richer defaults, closure, geometry return, conditional, loop or external callback is implied.

### Binding, dependency and diagnostics

Resolve all functions/formals and calls before quantities/native lowering. Unknown named argument, duplicate named binding, missing required formal, extra argument and kind mismatch refuse at actual ranges. Evaluate explicit argument expressions eagerly in authored call-site order in the caller frame, bind by callee formal name/declaration index, then copy admitted immutable default quantities for omitted formals according to the frozen evaluation policy. A constant default's evaluation timing and actual counter charge must be stated in the source contract; one-time declaration evaluation and per-selected-call evaluation are different ledgers. Both require definition/default-origin receipts; neither permits an uncounted expression evaluator. No positional/default-after-required policy is needed for named-only calls.

Body references are formal-symbol references even if their spelling equals a model-global parameter. Prefer an explicit bound-symbol AST/IR identity; do not fall back from a missing formal to the existing global quantities map. A body/default reference outside this lexical profile refuses REFERENCE/TYPE before evaluation. In particular, the previous captured-global cycle fixture is now an UNSUPPORTED lexical-capture control, not evidence of an admitted captured-global dependency graph. Whether formal names may equal global names is a symbol-resolution policy to freeze; either disallow that spelling or bind it unequivocally to the formal.

The global parameter dependency pass still must walk explicit call arguments, including arguments unused by the body because they evaluate eagerly. Thus P=F(x:Q), Q=P is a genuine global cycle even without captures. Formal references in the body do not become global parameter edges. Constant defaults create no parameter edges. Reject direct/indirect recursion from the complete function-body call graph, including unused functions, before actual function evaluation. Undefined function/type/return/default errors cannot be deferred solely because a declaration is unused. Recursion and parameter-cycle diagnostics remain distinct.

Unit rules remain those in actual parameter-semantics.ts: explicit length/scalar argument/default/return kinds; mm/cm/m normalization; finite abs≤1e12; both signed-zero denominators refuse; no new dimensional kinds or scalar→length cast. A scalar-return call does not inherit the old literal-only implicit-mm shorthand. Preserve actual binary64 arithmetic and−0 bits; no exact-decimal/global-error/nonzero-underflow claim.

### Current bound proposal and expansion assessment

Source proposer caps:8 functions,4 formal/named arguments per call,8 simultaneous frames,256 actual call entries and65536 evaluated expression-node visits. Keep existing whole Source262144 UTF16/UTF8, AST65536/tokens131072, per-expression256/depth32/parsed aggregate32768,64 global parameters and native Model16/geometry caps unchanged. Function/default/body/call argument nodes all consume parser counters. The new65536 evaluator budget is separate from parsed aggregate32768; it does not widen existing Source2 parsing or erase repeated body work.

Check call cap BEFORE frame allocation/default/body entry; node cap BEFORE evaluation/memo-hit visit. Define whether a call node, literal/reference/group and arithmetic node each consume one visit; default declaration admission and cache hits must have explicit charge meanings. Actual work counters increment on actual paths and remain separate from saturation/preflight estimates. Reject lower-frame/depth/work budgets before the refused operation; no accepted partial Model is returned.

An acyclic graph does not bound expansion. With seven functions F0..F6, F0 returning a constant/argument and every Fi eagerly calling Fi−1 twice, each F6 root costs2^7−1=127 entries, so three root calls cost381>256 while output can remain64mm/native-safe. This is a genuine work refusal, independent of geometry failure. Preflight a saturating call/depth plan over the exact named binding profile before numerical work; stop at257 rather than materializing a381-frame output. Retain an actual256-entry counter even with preflight. Body/default ASTs stay shared definitions; bounded invocation receipts do not require text substitution or expanded AST cloning. If a compiler returns all call/dependency/binding receipts, its full aggregate ownership/UTF envelope must be separately frozen and measured; caps alone are not fit evidence.

### Minimum meaningful flow and source seams

Use the SAME body AST with two distinct named argument sets, a closed constant default and explicit override, plus one nested body call. Drive real Curve/Surface numeric leaves to expose stale memo values; preserve mixed source/comments/Unicode/CRLF/unrelated geometry and actual AST→IR3→Model0 lineage. Save/reopen/edit one named literal and cold recompile. Test actual unknown/duplicate/missing names, formal/return/default units, prohibited captures/default reference/call, recursion, explicit-argument parameter cycles and the381-call acyclic refusal. The captured-global/default-expansion fixtures from the historical richer proposal do not belong to this first acceptance profile.

Confirmed local seams remain parameter-semantics.ts:23–28 reference visitor,37–98 whole graph,100–136 AST-node-only memo,164 parameter-only filtering; expression-parser.ts:3–9 five old AST variants; source-ast.ts:159–168 declaration admission; semantic-model.ts:106–116 dialect/IR dispatch; model-compiler.ts:12,17–24,30–42 explicit0/1/2 atomic pipeline; lower-model.ts:8–19 resolved native lowering. Every visitor/filter/dispatch must recognize the new opt-in nodes together. Keep old lowering geometry-only; no function declaration may reach analyzeGeometry as a literal object.

READY for owner freeze consideration. Proposal only, no code/execution/new native acceptance. All writes stop after this revision.

---

## Historical richer preparation — NOT the current baseline

2026-10-11. Proposal for the1453 language roadmap, not a selected/frozen implementation contract. Only this external file is written. No product edit, native/API execution, build, type/syntax check, test, commit, remote write or additional agent. Preserve the active1442 gate and other owners' files. Existing Source0/1/2 behavior and native Model0 remain controls.

## Actual source seams

Base: `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss/packages/barocss-cad/src/`.

| Source | Confirmed current behavior | Required function seam |
| --- | --- | --- |
| `model-compiler.ts:12–24,30–42` | Explicit dialect0/1/2; parse→analyze→lower; structured failure has no partial Model; success copies AST/IR/Model/constructions | Freeze dialect/IR compatibility before adding functions; retain the sole compiler and atomic result boundary |
| `source-ast.ts:13–14,34,101–107,159–168` | Four declaration kinds;16 geometry/64 parameters; AST65536, tokens131072; expressions consume the existing aggregate32768 counter | Add actual declaration/call/formal/default syntax and ranges, not source text substitution; function declarations require a separate cap and must not consume geometry slots |
| `expression-parser.ts:3–9,24–32,44–67` | Five expression kinds,256 nodes/depth32, no call; references consume underscore identifiers; units mm/cm/m; decimal syntax has no exponent | Update call parsing and every expression visitor together; keep signed-zero, precedence, unit and identifier rules explicit |
| `parameter-semantics.ts:23–28,37–98` | Reference collection only knows the five old kinds; whole parameter graph is checked before evaluation; all repeated reference occurrences retained | Include calls, lexical formal references, selected defaults and function global captures in the real dependency graph |
| `parameter-semantics.ts:100–136` | One global quantities map and AST-node-only WeakMap memo | Body AST reused with different arguments cannot share this memo; use independent frame-local caches |
| `parameter-semantics.ts:138–169` | Typed global evaluation then field bindings; literal-only implicit mm; resolved AST removes parameter declarations only | Keep function results typed; remove function declarations from native geometry input and preserve separate function/call provenance |
| `semantic-model.ts:23–29,106–116`; `lower-model.ts:8–19` | IR2 adds quantities/bindings; native lowering sees resolved literal Curve/Surface/extrude only and emits Model0 | Function evaluation ends before geometry validation/lowering; no function-to-Shell/Body dispatch or geometry-return cast |

The existing node-only memo is safe in its present single environment. It becomes incorrect if a new call evaluates the same body node under different formal bindings. A collector that misses captured globals can also miss a real parameter cycle. Neither risk is fixed by merely accepting new grammar.

## Proposed first scope and binding order

Only existing scalar/length quantities, explicit formal kinds and return kind, one expression body. No geometry/object return, higher-order function, closure value, mutation, import, I/O, eval, callback, conditional, loop or new unit kind. Calls resolve statically to named declarations. Owner must choose and publish the source dialect and IR schema; this note assigns no new version and does not silently extend Source2.

Use lexical definition scope: a function sees its own immutable formals and read-only model-global parameters. It never sees a caller's local formals except through explicit arguments. Proposed first-profile rule rejects a formal name that collides with a global parameter name; alternatively allowing shadowing requires a distinct AST symbol kind and explicit binding rule before freeze. Functions and global declarations use a deterministic symbol table, with duplicate global IDs rejected; geometry IDs cannot be called or used as quantity parameters. Formal IDs are unique per function, not globally renamed native geometry names.

Proposed argument grammar policy: positional arguments may precede named arguments; positional after named is refused. Unknown names, duplicates, too many arguments and a formal set twice by position/name refuse at their actual ranges. All required formals without defaults must precede defaulted formals. Evaluate supplied argument expressions in authored call-site order in the CALLER frame, then bind formals by declaration index. Check every bound quantity against the explicit formal kind. Named insertion order cannot change which formal gets a value.

Evaluate each omitted default once in declaration order in the CALLEE frame. A default may use global parameters and earlier formals only; self/later-formal references refuse even if that default is never selected. An explicitly supplied argument skips that default's value evaluation and actual dependency receipt. Parse, resolve and type-check all definitions/defaults, including unused functions, before execution. Division-by-zero/nonfinite runtime checks apply to expressions actually evaluated; this is not permission to suppress unknown references or unit errors in unused declarations. Fixed call-graph recursion checks described below still cover all definitions/defaults.

Reuse existing quantity arithmetic and result checks: finite binary64, abs(value)≤1e12, units mm/cm/m normalized to mm; +/− require matching kinds; length×length and scalar÷length remain unsupported; denominator +0 and−0 both refuse. A scalar literal or scalar-return call does not become length just because a formal/return/coordinate expects length. Current implicit-mm shorthand stays limited to the existing numeric-literal/unary/group leaf rule (`parameter-semantics.ts:30–34,149–151`). No implicit unit restoration or nonzero-underflow certificate is added. Preserve Object.is-visible−0 through copied/bound results; arithmetic has its actual binary64 result.

## Dependency and recursion preflight

1. Build all global/function/formal symbols and resolve/type-check all expressions without numerical evaluation or native calls.
2. Build a function call graph from bodies AND defaults, including unused definitions. Reject direct/indirect recursion deterministically before evaluating any argument/default/body. Forward declaration references can be supported because all symbols are collected first; source-order function restrictions are unnecessary. Acyclic calls can still expand exponentially, so this is not a work bound.
3. Bind every root call syntactically to its selected formals/defaults. Propagate dependency provenance through arguments, selected defaults and body global captures. Formal references become their bound argument/default dependencies, not edges to fictitious global parameters. Keep explicit argument dependencies even if a body does not use that formal: arguments are evaluated eagerly under the proposed policy.
4. Construct the complete actual global-parameter dependency graph before numerical evaluation. Reject mixed cycles such as parameterP→callF→captured parameterP, including cycles reached through a selected default. A default overridden by an explicit argument contributes no runtime dependency; its references/types and function call edges remain statically checked. Function graph recursion and parameter evaluation cycles are separate diagnostics.
5. Evaluate global quantities in deterministic dependency order, then geometry fields. Keep authored declaration/field/index/reference ordering for receipts, even when values are memoized. Do not duplicate global quantity evaluation inside each function frame.

Materialized dependency occurrences need their own count cap. A function body has one source span, but each instantiated occurrence needs its root owner, call path and argument/default origin. Deduplicating parameter IDs for graph reachability is valid; deleting occurrence provenance from IR to fit a cap is not.

## Proposed bounded allocation/work policy

These are explicit new function-profile refusal bounds, not measured current runtime limits or all-source-fit promises. Keep existing Source262144 UTF16/UTF8, AST values/nodes65536, tokens131072, expression256/depth32/aggregate32768,64 global parameters, native geometry16 and existing Curve/Surface caps unchanged.

| New bound | Proposal | Charge before |
| --- | --- | --- |
| Function declarations |16 | Adding declaration/symbol |
| Formals/arguments per call |8 | Parsing/appending binding |
| Simultaneous function frames |8 | Entering call frame |
| Combined evaluator stack |256 | Pushing expression/call/default evaluation state |
| Actual call entries |4096 | Allocating frame or evaluating its defaults/body |
| Expanded expression instances |32768 | Instantiating expression into a call path/provenance plan |
| Evaluator node visits |32768 | Each evaluation visit, including a cache-hit visit |
| Formal binding receipts |32768 | Appending explicit/default binding receipt |
| Instantiated dependency occurrences |32768 | Appending provenance occurrence |

Expression AST limits apply independently to every body, default and call-containing root, with all their nodes charged to the existing aggregate parser budget. A call AST node counts its explicit argument subtrees. Defaults cannot become an uncounted secondary grammar. Function declarations are separate from Model geometry count, but remain under whole source/AST/token caps.

Preflight expansion by saturating integer counters over the acyclic call graph and the actual argument/default selection at each syntactic call. Body/default costs include nested calls and eager argument expressions. Stop at limit+1 instead of constructing an oversized expanded AST. Preflight call depth, frames, binding and provenance bounds before numerical evaluation; check actual counters again before each operation. Different default masks are distinct preflight states. Merely multiplying declaration count by body size misses repeated nested call expansion. Prefer shared definition AST plus bounded call plans/receipts; never paste strings or clone unlimited body trees.

Counter meanings must remain separate: parsed AST nodes, predicted expanded instances, actual call entries, actual node visits/cache hits, actual arithmetic operations, emitted provenance records and later native lowering. Increment actual counters in the executing path; a bound/size formula is not an executed-operation count. Whole successful AST/IR/Model/constructions ownership and file envelopes require a separately frozen measurable bound before implementation, including all retained call receipts. Do not infer that every legal input fits from individual caps or strip provenance to fit.

## Frame and memo policy

Allocate one fresh immutable formal environment and node→Quantity cache per admitted call frame. Keep the existing compile-local global parameter map/cache separately. Evaluate an explicit argument in the caller's environment before storing an independent immutable Quantity in the callee. Defaults/body then use that callee's memo and definition-local binding table. A caller memo entry for a call AST is keyed to that caller frame; the same definition AST reached by a different invocation never reuses the first callee's memo. No cache survives a compile or is supplied through authored data. A numeric-key global result cache is unnecessary in the first profile and risks conflating +0/−0 or units.

Retain deterministic call ordinals, parent call ordinal/root owner, function declaration/call ranges, explicit argument ranges, selected default definition ranges, formal kind/value/origin, body/return kind/value and global dependency occurrences. Definition identity is not generated geometry identity. Diagnostics need the owning root object/parameter plus the failing definition/operator/default range and bounded call-site trace. Preserve current structured no-partial-Model failure; native geometry validation remains authoritative after quantities resolve.

## Smallest meaningful one-flow acceptance proposal

Use one complete mixed Curve+Surface source with comments/Unicode/CRLF, unchanged unrelated geometry, two calls of the SAME function body with different arguments, a selected default, an explicit override and a nested call. Choose returned lengths/scalars that drive actual native poles/weights and expose any stale first-frame result. Compile through ranged AST→typed/provenance IR→real Model0, save source+explicit dialect/hash, reopen, change one named literal and cold-recompile; compare whole native Models and unrelated objects. No new geometry sampler/kernel proof is needed to prove call-frame semantics.

Within that same bounded flow test actual bad arity/name/duplicate/order, default self/later/caller-local capture, mismatched formal/return units, unknown/geometry reference, direct/indirect/default call recursion, captured-global parameter cycle, acyclic exponential expansion refusal and actual finite/division-zero failures. Include old Source0/1/2 compiler compatibility controls without inventing new editor acceptance. Preserve prior accepted source/result on failed candidate compilation. Exact new grammar, diagnostics, DTOs/counters, version and whole-envelope bounds need owner freeze before code; this proposal creates no Issue or public provider.

READY. Source-backed safety proposal complete. No new function implementation, execution, native acceptance or release is claimed. All writes stop after this file is saved.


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
