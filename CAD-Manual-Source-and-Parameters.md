# CAD source compiler and named parameters

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated: source0/source1 compiler #543 and source2 parameters #545. Current application project1 accepts source0/1 only.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

1. Choose `sourceVersion: 0`, `1` or `2` explicitly.
2. Use the same version inside the source model.
3. Compile the complete candidate source.
4. Adopt `model` only when `ok` is true. Use `diagnostics` on failure.

| Dialect | Supported declarations | Output |
|---|---|---|
| Source0 | NURBS curves and surfaces | Model0, IR1 |
| Source1 | Curves and open curve extrusion | Model0, IR1 |
| Source2 | Supported geometry plus typed parameters and expressions | Model0, IR2 |

### Example: a driven 100 mm wall

```js
import { compileCadModel } from './packages/barocss-cad/dist/index.js';
const source = `@model driven {
  version:2; length-unit:mm;
  @parameter #width { type:length; value:10 cm; }
  @parameter #height { type:length; value:$width/2; }
  @parameter #scale { type:scalar; value:2; }
  @curve #profile {
    type:nurbs; degree:1; knots:[0,0,1,1];
    control-points:[[0,0,0],[$width,0,0]]; weights:[1,1];
  }
  @extrude #wall { curve:#profile; vector:[0,0,$height*$scale]; }
}`;
const result = compileCadModel(source, { sourceVersion:2 });
if (!result.ok) throw new Error(result.diagnostics[0].message);
console.log(result.model.objects.map(o => [o.id,o.kind]));
console.log(result.ir.schemaVersion);
```

Expected: `profile` Curve, `wall` Surface, IR schema2. Width and wall height are 100 mm. Change the width declaration to 12 cm and recompile to obtain 120 mm. Recompilation generates fresh geometry; an older validity report cannot certify the changed model.

## Input rules and errors

Length parameters use `mm`, `cm` or `m`; scalar parameters have no unit. `$name` refers to a parameter; `#name` refers to geometry. Forward references are supported. Geometry IDs are unique; parameter IDs use letters/digits/underscore and cannot collide with geometry IDs.

Addition/subtraction require matching quantity types. Multiplication needs at least one scalar. Length/length gives scalar; scalar/length and length*length are unsupported. Division by zero, missing references, cycles and nonfinite arithmetic fail before geometry adoption. Bare numeric coordinate literals keep the original mm shorthand; a compound scalar expression is not a length.

Compiler failure returns `{ok:false,diagnostics}` without partial AST/IR/model. Diagnostics include code, message and actual source range. Lines/columns are one-based; UTF-16 end offsets are exclusive. Native helpers instead throw errors for invalid requests.

## Limits and supported scope

Source: 256 KiB UTF-8. Native geometry: 1..16 objects. Source2: at most 64 parameters, 256 nodes/depth32 per expression and 32,768 aggregate expression nodes. Numeric intermediates are bounded to absolute 1e12; final geometry obeys its own coordinate/degree/weight limits. No eval, arbitrary functions, source imports or new workplane/sketch/feature statements are accepted.

## Evidence and related work

[#543 compiler](https://github.com/barocss/barocss/issues/543) · [#545 parameters](https://github.com/barocss/barocss/issues/545). API reference: `packages/barocss-cad/README.md`, `src/model-compiler.ts`, `src/parameter-semantics.ts`.

Existing examples: `examples/cad-nurbs/parameter-line-v2.css`, `parameter-curved-v2.css`, `parameter-demo.mjs`.


## Typed generation language owner audit — 2026-10-11

[Current code, dependencies and staged extensions](CAD-Typed-Generation-Language-Plan). Source2 length/scalar units/arithmetic/references/cycle/rangedIR2 lowering are already implemented under CLOSED543/545. Native964 bounded linear pattern is also implemented; it is not for syntax. New pure-function/call/default AST, conditional generation and DSL repetition remain PLANNED under542, with additional angle/frame/parameter metadata and533/1442 graph mapping as explicit dependencies. Existing source dialects/native limits remain unchanged. One child must freeze grammar/resources/source maps and execute actual model/file/re-edit flow before support is claimed.1437 native Split/publiccodec and1446 actual Editor consumers are preserved; this audit changes no code or execution order.


## Source3 pure quantity functions — native #1453 complete

Use the same public compiler with explicit `sourceVersion:3`; the model header must be `version:3; length-unit:mm;`. Native output remains Model0. The old Source0/1/2 example controls passed with their unchanged IR1/IR2 data. This is compiler availability; Editor and DirectCadDocument admission remain separate.

```css
@model functions {
  version:3; length-unit:mm;
  @function #scaleLength(value:length, factor:scalar = 2):length {
    return: $value * $factor;
  }
  @parameter #width {type:length;value:10 cm;}
  @parameter #height {type:length;value:scaleLength(value:$width);}
  @curve #line {type:nurbs;degree:1;knots:[0,0,1,1];
    control-points:[[0,0,0],[$width,0,0]];weights:[1,1];}
  @extrude #wall {curve:#line;vector:[0,0,$height];}
}
```

Calls use named arguments. Their authored order controls eager evaluation; formal declaration order controls binding. Only immutable local formals may appear in bodies. Defaults are closed arithmetic constants without references/calls. Every omitted default evaluates in its actual call frame; static default admission is counted separately. Body memo is local to each invocation, so different arguments yield independent results. IR3 retains complete definitions, spans, bindings, call ancestry, dependencies and measured work/owned sizes. No capture/recursion/positional arguments, geometry returns, conditional or loop syntax follows.

Run `node examples/cad-nurbs/pure-quantity-functions-demo.mjs --source <output-directory>`. The actual main uses the same scale body three times plus a nested half call; raw source+dialect/hash save/fresh compile and10→12→8cm literal edits preserve full native Models and mixed siblings. Per main4calls/7bindings/admissionDefault1/runtimeDefault1/depth2/88visits passed. All27 refusal controls/getter0, real381-call preflight refusal, small old-dialect controls and emitted public replay passed. Native9paths atf2200371, parentfe946c36; FIRST type-narrowing build failure preserved, same repaired build/flow0/0. Local adoption pending. [Native receipt](https://github.com/barocss/barocss/issues/1453#issuecomment-6105518941).

Source3 caps8functions/4args/8frames/256entries/65536visits supplement unchanged Source262144/expression256-depth32-aggregate32768/64parameters/Model16. Whole success16MiB/own4M metadata counts repeated occurrences and private signed-zero JSON+newline; it is not a public project codec. Valid success overflow remains untested.


## #1453 local adoption independently verified

#1453 local adoption independently verified

Actual Integration acknowledgement identifies local develop `4f93558d77c980fcb4e04ea21d76589466839c47`, native `fe946c36d33afcfdd9ef595cbd879b8d004f48a6`→`f2200371c36d51457d80f370cb49cfc1eeb51f7f`. Fixed local Git confirms7 complete-file byte matches, exact additive index/README suffixes and all10 unchanged inherited providers. All19 checks pass in `/Users/user/.barocss-ai/v3/evidence-pure-quantity-functions-cad2/adoption.json`. No native execution was repeated.

FIRST86eddbfa build1/four TS narrowing errors/flowNOTRUN and398 observed failed-build artifacts are preserved. Runtime-equivalent three-file type repair passed SAME retry1 build0/ONEflow0. Native Source3 rawsource save/fresh compile/ranged10→12→8cm edit, full Model4/sibling/AST/IR/construction equality,4calls/7bindings/admission1-runtime1/depth2/88visits,27refusals/getter0/381call-preflight and old0/1/2/public consumer controls remain qualified.50outputs/198actualCADinputs/no bridge/398runtime/386actual unchanged and all10 providers are pinned. [Native receipt](https://github.com/barocss/barocss/issues/1453#issuecomment-6105518941).

The bounded opt-in native pure quantity-function scope is complete/adopted. Native Model0 and valid Source0/1/2 behavior are preserved. This does not complete Editor/GUI/project codec/conditions/loops/captures/richer types/Root integrated validation/release. Parents542/533/551/503 remain open. Valid success16MiB/own4M overflow remains untested. Native/verified-adoption notices were tool-accepted by Integration/Planner; actual Integration ack now received. Existing1440 full mixed-source higher-degree Curve sampling is the prepared next native scope; exact contract freeze precedes code.

[Verified adoption](https://github.com/barocss/barocss/issues/1453#issuecomment-6105568962).
