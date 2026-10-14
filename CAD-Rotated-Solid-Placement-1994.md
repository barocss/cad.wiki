# Native rotated Solid placement (#1994)

[Issue #1994](https://github.com/barocss/barocss/issues/1994) · [Normal PR #1997](https://github.com/barocss/barocss/pull/1997). Merge: `87bd189d0ca6945fc3cdd321781546880bb17f08`; final tested head: `a5b8d69f00f5369261ccb3760c66c20415ac0e1b`. Mandatory full CI: [38544364406](https://github.com/barocss/barocss/actions/runs/38544364406). Loader CPU/type CI: [38544364458](https://github.com/barocss/barocss/actions/runs/38544364458).

Native and current API source pin: `71633818d5883eb0209394d7d38c46474bf5c95c`. All 268 actual Native source inputs remain unchanged at adoption.

A cardinally rotated owned Solid can now be placed with one exact translation. Previously the primary model rejected this chain during authoring and loading. Existing Native rotation and translation constructors are reused unchanged. The pair remains the last two graph nodes, within the existing six-node envelope. It accepts the original rotation source families, including the complete one/two-chamfer rail. The original, middle and placed bodies remain separately named outputs.

```ts
const model = cad.model();
const offsetX = model.parameter('offsetX', 40);
const original = model.sketch.rectangle({ width: 32, height: 24 }).extrude(8);
const middle = original.rotate({ axis: 'x', angleDegrees: 90 });
const placed = middle.translate([offsetX, 16, 0]);
const baseline = model.build({ original, middle, placed });
const edited = baseline.withParameters({ offsetX: 56 });
const restored = cad.load(edited.save());
```

One complete pair predicate governs authoring, append and strict load. Only the actual last rotated result can receive the new placement. Existing standalone translation, including its accepted independent sketch/extrusion siblings, stays compatible. Other mixed transformations, reverse chains, repeated transforms, copy finishing, patterns and later features remain outside this recipe. Existing schema, node kinds, body references, dependency/cache behavior and Native v0 results remain unchanged.

Exact stored Surface/Line coefficients follow `R(source) + offset`. The two actual eight-class lineage maps are joined through the qualified middle identities. All three body namespaces remain disjoint; valid original scoped aliases are retained, while both rebuilt targets have fresh identities. Whole Native qualification, supports, interiors, vertex positions and volume remain authoritative. Stored coefficients retain the existing zero-bit policy. Derived vertices are checked as exact rational positions; no sampled cross-copy floating D1 bit claim is made.

401 zero-native source/emitted controls passed, along with source/emitted types, 21 documentation examples, build and lint. The first genuine finite campaign passed 7 model evaluations and 2 genuine 20-triangle previews in one bounded serial group. It covered a six-node two-chamfer rail, offset edit, exact `0.1` representability refusal, recovery, reverse rectangle rotation with signed-zero placement, a constrained gusset and fresh emitted reconstruction. The refusal retained one complete rotated-parent validation and constructed no target Face. Accepted state and recovery remained intact. Complete authored/body/evidence parity and fresh recursive freeze passed.

All three rail bodies certify 6064 mm³; rectangle bodies 6144 mm³; gusset bodies 6912 mm³. The campaign has 11 transform parent validations, 10 target qualifications and 72 initial target Faces. Known source-derived work is 426 compilations / 5256 binding observations / 15768 D1 values; returned ledgers account for 350 / 4320 / 12960. Four standalone sketches and initial target Faces are outside the returned convention. Hidden transitive work is `NOT_MEASURED`.

[Committed validation receipt](https://github.com/barocss/barocss/blob/87bd189d0ca6945fc3cdd321781546880bb17f08/packages/barocss-cad/test/evidence/rotated-placement-1994/verification.json). Physical Editor/GPU/browser and manufacturing acceptance are separate. Broader #534 PART-08/PART-10 and #551 remain open. This bounded pair is a foundation for later operation mixing; it does not complete arbitrary transformations or transformed Boolean operands.
