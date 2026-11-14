# Own CAD, Material and GPU language expansion

Reported product ideas are covered here within existing #660/#503/#1029. This is a current source-backed roadmap, not a new governance or priority override. CAD2 owns CAD compiler/kernel language; GPU owns material and scene languages/backend; editors own authoring metadata/controllers. Preserve active #1442/#1440, Split #1437→#1446, shader-source #1449, native gestures #1443 and light objects #1445. Owners choose ready scopes; parallel helpers have disjoint ownership and shared adoption stays serial.

## CAD: what actually exists

Closed #545 implements ranged AST→semantics→IR→native lowering. Source0 admits literal Curve/Surface; Source1 admits Curve/open Extrude, not Surface; Source2 adds Curve/Surface/Extrude, typed length/scalar parameters and arithmetic. IR1/IR2 are compiler versions; native Model remains0. Length units mm/cm/m normalize to native mm. Parameter references, signs, +/−/×/÷, parentheses, dimension checks, forward references and cycle diagnostics are implemented. Current caps:64 parameters/16 geometry declarations/256KiB source; expression256 nodes/depth32/aggregate32768; finite magnitude≤1e12.

Current AST has no call/comparison/Boolean/loop variants. Curve/Surface source writers edit literal Source0; writing evaluated poles cannot preserve arbitrary Source2 formula/function intent. Compiler support, native provider capability and editor document storage/admission are separate requirements.

| CAD stage / existing tracker | Functional result | Prerequisites and one observable acceptance |
| --- | --- | --- |
| Source2 parameter documents — #533/#542/#1029 | Edit an actual parameter AST value range while retaining complete authored source and formulas | Freeze document/sourceVersion storage and actual dependent display.10cm→12cm updates two dependent geometry fields, native compile, Save/fresh compile/re-edit. Preserve units/source ranges/siblings; no evaluated-literal replacement. |
| Pure numeric functions — #542 | Typed length/scalar arguments/returns, deterministic bounded calls | Freeze syntax/version, named/default argument policy, scope/dependencies/definition+call ranges, recursion refusal and expansion/work. One function used by two geometry fields; change argument and cold-rebuild both. No JS/eval/imports or arbitrary API calls. |
| Conditional geometry — #542/#533 | Typed comparisons and conditional AST/IR object generation | Freeze inactive-branch type/work policy, absent-reference and stable ID rules before code. Switch one extra feature on/off; invalid surviving reference refuses atomically. Display visibility is not generation. |
| Bounded count generation — #542/#534 | Integer count, deterministic generated IDs and provenance | Preflight all expanded geometry≤16 and total AST/work. Count2→3 retains existing identities; cap/collision refusal returns no partial Model. Native pattern #964/#967 does not implement loop syntax. |
| Feature registry/angle/frame/tooling — #542 COMP-06/#551 | Explicit lowering to actually admitted native features and useful editor metadata | Freeze output kinds, source ranges/dependencies/units/frame and callbacks; open Source @extrude remains open Surface. #1442 width graph and #1437 Split stay distinct until an actual adapter. Angle units and label/description/group/step/display-unit metadata are proposed; do not inject undeclared compiler fields. |

## Material: what actually exists

Closed #779 supplies CSS-shaped opaque source and bounded float uniforms/min/max/default. Closed #975 adds immutable typed float/color locals with bounded expansion. Scalar arithmetic, sin/cos, literal RGB, float/color mix, clamp, abs, min/max, bounded integer power, radians and literal-edge smoothstep already exist; #1305 documents their actual samples. Colour values and scalar coordinate inputs are not a general authored vector/unit type system. Engine UV/repeating and native Surface UV01 are distinct profiles. No user functions, noise or material texture-sampling expression was found in the inspected source.

| Material stage / tracker | Functional result | Before-code and actual acceptance |
| --- | --- | --- |
| Typed vectors and reusable functions — #660/#1049, prior779/975 retained | Explicit vector components/constructors and bounded pure function parameters/returns | Freeze exact profile/type/unit rules, names, acyclic call graph and expansion/source-map budgets. One reusable colour/mask calculation compiled/lowered/evaluated from two calls; retain original source and truthful errors. Existing locals/mix/smoothstep are reused. |
| Procedural noise — #660/#1049 | A named bounded noise algorithm with seed/domain/range | Freeze algorithm/numeric/seed/cost policy and genuine independent observations. No random clock/global state, no CPU binary64/GPU Float32 bit parity promise. Source/CPU proof and actual shader pixels are separate. |
| Texture expression — existing #1184/#1049 | Authored sample operation backed by a real sampler/binding | Actual texture ownership, UV origin, colour space, stage/filter/mipmap, lifetime and rollback precede syntax/readiness. Freeze allowed sampling operation and invalid coordinate/binding/refusal. Compile text alone is not upload or pixels. |
| Colour-mask layers and value selection — #660/#1049 | Reusable bounded compositing and explicit selection semantics | Distinguish colour/mask composition from physical BSDF closure design. Freeze evaluation order, branch work/type checking, zero/NaN/range and resource rules. mix/selection does not imply lazy branch evaluation. General BSDF/import packages await real user need. |

## GPU scene language and consumer order

Current scene hierarchy/visibility and per-field scene units/rotation degrees are real contracts. General layer/selector authoring, conditional scene generation and authored count loops are proposed. Keep them separate from shader expressions and from Source2 SDF affine implementation. Freeze a specific supported scene/profile and generated IDs/order/copy/quota/refusal before a leaf; use existing own factories/scene graph, not a second engine. A count2→3 or condition-toggle source/API/file flow can be the CPU stage; its actual renderer/editor remains a named later consumer.

#1449 is now adopted `ff21085e`: trusted native UV01 shader strings are available; link/upload/frame/TEN/pixels/resources are still unrun. Current #1183/#1184 graphics gates stay intact. A new language feature cannot close those gates by appearing in a Manual quad sample. #1443/#1445 UI work continues independently; no new permanent Shader Work or package is requested.

## References and boundaries

[OpenSCAD's official cheat sheet](https://openscad.org/cheatsheet/) documents functions, conditionals and bounded-style comprehensions as design patterns. [CadQuery's concepts](https://cadquery.readthedocs.io/en/latest/primer.html) separates topology and API layers. These are references; our engine/compiler stay own implementations. For a future WGSL backend, [textureSample](https://www.w3.org/TR/WGSL/#texturesample) has fragment-stage and uniform-control-flow constraints. Current own GLSL backend must use its own explicitly verified stage/derivative contract; do not transfer a language keyword without backend semantics.

Every implementation child needs exact owner/paths/API/syntax/version/profile/limits/source mapping and one genuine affected build/run before dispatch. Existing completed functions are not reopened or duplicated. Root wrote planning/Issues only; no new compiler/material/GPU implementation or runtime verification occurred in this audit. Publication, broad accuracy/performance and #1254/#674 acceptance remain separate.
