# Scene typed parameters: bounded future source-only preparation

Status: **PLANNED Scene authoring specification; no Scene parameter implementation or READY claim**. Independent of actual1454adoptb1ee4444 and READY1456 color-return work. Root executed the bounded current literal-versus-proposed-parameter source control below; the remaining specification is source-backed preparation, not implementation.

## Current reusable Scene facts

Read current Integration `packages/barocss-gpu/src/scene-front.ts`, `scene.ts`, `scene-types.ts` and `affine-scene-source.ts`.

- Default `parseScene(source)` is Source0; explicit `{sourceVersion:1}` selects Source1. No default version/profile switch.
- Source0 declares sphere/box; Source1 adds cylinder/capsule/rounded-box/torus and explicit degree rotations. All geometry fields remain numeric literal lists, not named expression terms.
- Public `SceneAst` schema1/sourceVersion0|1 has only object/header declarations and following style rules. Original tokens/source/ranges remain intact. Source2 syntax is a separate internal AST view and public `compileAffineSceneSource` preserves original source2 source/profile.
- Source2 adds local positive dimensionless XYZ scale .01..100. It reuses Source1 semantics via a private copied view; its original source is not replaced with that view. Rotation is existing deg; coordinates/dimensions are existing scene coordinates. CAD millimetres are not declared scene units here.
- Existing type selectors and #id selectors are useful reuse: type specificity0, #id specificity1, later equal-specificity fields win. All fields—including unused type rules and overridden fields—are validated before applying cascade. Unknown #id and duplicate declared IDs refuse. Object order and IDs are retained and affect existing nearest-distance ties.
- Current numeric scene values are finite with magnitude≤1000; dimensions require positive Number and positive Float32 representation; full cylinder height also preserves positive Float32 half-height. Rotation literals require deg within±360. Source2 scale keeps .01..100. Pair/shape constraints remain actual capsule/torus/rounded-box checks, not guaranteed by a parameter type alone.
- Actual capacities: source65536UTF16/UTF8, tokens65536, authored ASTnodes4096, **32objects**,128rules,512style declarations. Adding parameters must not increase object or shader capacities. Material's4096token/256expression caps are a different grammar; do not label them current Scene limits.

There is no current Scene parameter declaration, typed unit reference, dependency graph, arithmetic expression, authored pure function, branch or loop. Host arithmetic/manual full SceneDTO and literal source can already make the desired shapes. The proposed gap is a saved authored relationship and dimensional refusal, not a missing geometry/kernel. #1454 functions are material-only, dimensionless and now native-complete/code-adopted separately; they do not supply Scene units or parameter syntax.

## Minimum proposal for later exact freeze

Prefer a first **immutable literal parameter + typed reference** stage. A parameter is edited through its original source literal. There are no runtime override objects, references in initializers, functions, operators, imports, callbacks, conditionals or loops in this first subset. This eliminates forward/cyclic initialization and keeps the new feature one source-authoring seam. A later expression stage requires its own actual relation/use and explicit type/work contract.

Proposed quantities (not current syntax):

| Quantity | Original meaning | Candidate declaration spelling |
| --- | --- | --- |
| `scalar` | Dimensionless coefficient, e.g. Source2 local scale | `@param gain:scalar(.5);` |
| `length` | Existing scene-coordinate length/translation, explicitly `scene` | `@param extent:length(2scene);` |
| `angle` | Existing right-handed degree rotation, explicitly `deg` | `@param yaw:angle(30deg);` |

Use an explicit reference marker such as `$extent` to distinguish parameter use from bare literals/type selectors/#object IDs. Exact spelling remains a proposal until root's probe and published freeze; current parsers do not accept it. No mm/m/cm/rad/seconds/unit conversion or physical-unit certificate is introduced. Original CAD source/models/knots/coefficients/mm and native/display mappings remain untouched.

The smallest flow that **uses all three quantities without adding expression operators** targets the existing Source2 fields. Proposed source:

```css
@scene parameter_pair {
  version:2;
  @param extent:length(2scene);
  @param gain:scalar(.5);
  @param yaw:angle(30deg);
  sphere #left;
  sphere #right;
}
sphere { radius:$extent; scale:$gain $gain $gain; color:#ABC; }
#left { translate:-3 0 0; }
#right { translate:3 0 0; rotate-y:$yaw; }
```

Its literal control is the same complete Scene2 with radius2,scale.5 .5 .5,rotate-y30deg and the same IDs/order/cascade/camera-independent semantics. Root must execute that current literal control and the proposed syntax refusal before selecting a card. They are not run by this note.

An even smaller Source1-only route can first support a length reference shared by two spheres and an angle reference. Source1 has no dimensionless scale property, so scalar declarations would be unused or need a separately selected scalar×length expression. Do not pretend a scalar is a radius or add arbitrary arithmetic merely to make it appear used. Choosing Source2 for the first reference flow permits meaningful scalar/length/deg controls with existing kernels and positive-scale policy; exact base-dialect support must still be frozen.

## Explicit authoring profile and AST boundary

Do not silently widen `parseScene`, `compileGpu`, Scene0/1 `SceneAst`, existing Source2 or their public default behavior. Choose a separate opt-in authoring entry/profile that explicitly states its base Scene dialect (first Source2, or explicitly selected Source1). Numeric `version:2` alone cannot distinguish old literal Source2 from an extended parameter program; the entry/profile is required.

Proposed result roles, not public DTO names/API promises:

- Complete original authored source and a **distinct authored AST** with original header/object/style/parameter/reference tokens and UTF16 ranges.
- Immutable parameter metadata with declared quantity, original literal/unit spelling and original definition range.
- A separate resolved parameter/coefficient view. If raw decoded -0 is recorded in original AST metadata, retain it; resolved numerical scene values follow existing canonical+0 policy. Original source spelling is never rewritten as editor history.
- Existing Scene1 or AffineScene2 coefficients and the existing trusted shader text; no new shape/distance/render IR operator, kernel, geometry or shader resource.

A private literal/semantic view may feed existing analysis/lowering, like Source2's current private Source1 view. It is derived and must not be returned/persisted as an original public SceneAst whose tokens pretend to be original literals. Avoid “regex replace and call it original source.” Retain original reference/definition provenance for any downstream constraint diagnostic. Source-owned parameters never become GLSL uniforms in this stage.

Public acceptance of imported AST/prepared/resolved records is excluded. Recompile complete original source on cold opening and any future owned validation; do not trust serialized resolved values, shader strings or a prepared scene as source authority. Exact wrapper/format/version/profile/API/types and error/cause policy remain decisions for root's published before-code freeze.

## Type, ranges and use policy to select

Recommended first rules:

1. Literal-only immutable declarations, up to a proposed16 distinct parameters. ASCII1..32 names; no duplicate declaration or ambiguous object-ID/call syntax. Definition order is preserved; references occur only in subsequent style fields.
2. Header/parameter/object declaration order must be explicit in the new profile. Existing literal profiles keep their historical order behavior. Parameter declaration inside a style rule is rejected.
3. Bare old literals retain existing field-context meaning: `radius:2` is scene length, `translate:0 0 0` is scene-coordinate data, `rotate-y:30deg` is angle. A reference must have the **matching declared quantity**. No coercing scalar2 into length, scene2 into deg or treating literal `0` as a universal typed reference.
4. Apply existing field rules after reference resolution: length for radius/height/size/translate/start/end/torus radii, angle-deg for rotate-x/y/z, scalar for Source2 scale. Color/background remain existing opaque literal colors; no parameterized color/vector/tuple/bool in this first stage.
5. Finite literal quantities use the actual downstream magnitude bounds (length≤1000,angle±360; scalar declaration policy must be explicit, with scale field still .01..100). A negative/zero length may be valid for translation but invalid when used as radius. Do not claim declaration validity certifies every field use.
6. Every declared default and every authored reference use—including unused type rules and overridden fields—is checked and charged. A later #id override cannot hide a wrong type/invalid parameterized field. Existing selector/cascade/object-ID order remains the lowering authority.
7. No parameter references in parameter initializers in the minimum stage. Thus forward/cycle/dependency expressions are refused syntactically rather than partially evaluated. General dependency graphs are deferred; no inferred provider support.

An interval/default parameter form or runtime override dictionary is a different input/range/copy contract. This proposal intentionally allows source-editable literal defaults only. If the actual caller requires external values, root must first prove that need and freeze finite declared bounds, exact required/optional defaults, input snapshots and re-admission; do not copy material uniform semantics into geometry by implication.

## Error/source mapping, budgets and copies

- Unsupported profile/base version/wrong declaration/type/unknown reference/duplicate name/invalid quantity use must have explicit codes and original UTF16 ranges. Existing SceneError/source diagnostics are reusable evidence, but the new profile must state its own exact error envelope rather than inventing new legacy behavior.
- Declaration errors point to the original declaration/literal/unit token. Unknown or wrong-quantity uses point to the `$name` use. If a valid declared length fails a positive radius/capsule/torus relation, preserve the original use range and useful definition range as separate data only if frozen. Never fabricate offsets in generated literal text.
- Comments/Unicode/CRLF/source -0 spelling stay exact. Existing line/column conventions must be retained or explicitly selected; do not silently alter old diagnostics.
- Input is source text and explicit profile/base option only in the minimum proposal. No getters/callback values or public mutable resolved-record shortcuts. If option records exist, freeze exact own descriptor/prototype/cardinality/reflection-cause rules before code.
- Authored AST/parameter/resolved/scene/shader copies are fresh and ordinary metadata frozen; no alias to caller option records or across calls. Original authored AST and derived coefficient view must be distinguishable, not two names for a mutable shared object. Preserve existing Source0 AST compatibility by leaving old entrypoints unchanged.
- Keep source64KiB/tokens65536/AST4096 and final **32objects**/128rules/512style declarations/64KiB trusted shader limits. Parameters do not consume or expand object identity slots. Proposed16parameter declarations charge the same authored AST accounting as their new nodes; each reference use and derived coefficient slot must be bounded and charged before copying.
- Existing512style fields have at most three scalar components per supported coefficient field. This provides a bounded final reference-resolution workload; exact new token/node/reference counters are a before-code decision, not an existing4096material-token/256expression claim.
- No loops/nested functions/caches/interpreter framework/temporary shader handles. If arithmetic comes later, separately bound definition work, repeated references, intermediate finiteness, parse depth and fully resolved output, while preserving existing shape/F32 checks.

## ONE smallest future source-only authoring flow

After root's actual literal/proposed control and exact ownership/profile freeze:

1. Compile the complete typed Source2 example and its independently authored literal equivalent through real source/emitted public authoring routes. Compare resolved Scene2 coefficients/IDs/order/cascade and trusted shader strings as specifically promised; preserve original typed source/AST/definition/use ranges separately.
2. Source-edit `extent`2scene->3scene once. Both spheres receive the new radius without a renamed ID or changed unrelated original declaration; gain/yaw and existing selector precedence remain. No runtime override/player/geometry mutation.
3. One type mismatch (angle into radius), one unknown/duplicate parameter, one valid-length invalid-positive use and one32/33object boundary preserve the prior original source/AST/resolved/files. Keep scope narrow; no whole old grammar campaign or global Float32 error promise.
4. Save the complete original typed source and explicitly labelled observations. A genuine fresh Node22 process reopens the source and calls the real authoring compiler. No parent prepared/AST/resolved/GLSL payload is executable authority.

This can prove authored parameter references and copied CPU lowering/file behavior only. Native implementation, immutable adoption, actual editor source/Save/Open consumption and linked rendering/frame/pixel/resource/identity gates remain separate. No browser fallback or new source profile availability is implied by current generated shaders.

## Decisions root must resolve before a new card

- First base dialect: Source2-only direct scalar/length/deg reference flow, Source1-only smaller length/angle stage, or explicitly supported both? No automatic profile selection.
- Exact opt-in API/profile/version/result/authored AST, spelling (`@param`, `$name`, `scene`, `deg`) and whether type annotations belong only to declaration literals.
- Immutable source defaults only, or an actually needed external override service? Do not mix these in one unbounded initial scope.
- Literal-only references first, or one demonstrated scalar×length relationship that requires a new small typed expression parser? A general expression/function/loop layer is not assumed.
- Exact name/order/reserved-word and unused/overridden validation policy; original use-versus-definition diagnostic data.
- Exact new counters, source/type/error/own-data rules and ONE concrete equivalence/cold acceptance. Current object/kernel/render capacities remain fixed.

These are contract choices for root, not a user approval flow or ready implementation claim. The preparation is independent of pending material function adoption/color returns and unrelated renderer/consumer waits, but root must establish the real source-authoring need and compatible parent before code. No new Issue or speculative framework was created. Writes stopped.


## Actual current source control and missing gate

Root genuinepublic compileAffineSceneSource on fixedaccepted515aabfe provider admits literal Sphere+Torus sharing .25 coefficients, profile source2-local-positive-xyz-min-step-v0, exactsixfield originalsource/scene/shaders result. Proposedunfrozen @param shared_radius:scene-length(.05,.5,.25) withreferences is actuallyrefused SceneError Unsupported scene declaration UTF16[33,34]/line1column34. Evidence scene-parameter-capability-probe.mjs/.json. This probe tests absence of typed declarations, not the exact alternate scalar/length/angle/$reference syntax proposed above. No source3/AST/unit/parameter/output orrendererprovider isinvented. Before selecting a bounded Issue choose exactadditiveSource/profile/AST/publicreturn/mapping/copy/work and one literal-equivalentflow; existing kernel/scene capacities reused, originalCADmm/nativeBody remainsauthority.


## READY1462 typed literal parameter references

[1462](https://github.com/barocss/barocss/issues/1462) / [[GPU-Scene-Literal-Parameters-Selected-Contract]] selects the concrete minimum from preparation. Actual exactSource2literal three-quantitycontrol accepts; @param/$refs refusesSceneError[35,36];512isclosedCADUIformatterexpresslywithoutgrammar. Newopt-incompiler/profile/authoredAST,scalar/scene-length/deg references/literalinitializers only, no runtimeoverrides/expressions/loop/uniform/CADunitconversion. ExistingSource2kernels/cascade/F32capacities preserved. Five exactGPU/examplepaths and originaltokens/ranges/private resolvedAST/work4096/16params/1536uses/twoboundedscans/output2MiB/copies/errors/ONEfilecoldacceptance frozen BEFORE code. Cleanaccepted8c451be3 selected; rootactualaffinehelper/index/README/evidence, parserworkernewmodule/flowworkernewexample/privateauditor. No sharedroot/GL/consumer availabilityinvented orpassed1454/1455/1456gate replay.
