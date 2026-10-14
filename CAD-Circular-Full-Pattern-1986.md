# Native Solid full cardinal circular pattern (#1986)

Issue: [#1986](https://github.com/barocss/barocss/issues/1986). Normal PR: [#1988](https://github.com/barocss/barocss/pull/1988).

Merge: 56b663b32245ca42f963633b220aed29e650983e. Full CI: [38534884343](https://github.com/barocss/barocss/actions/runs/38534884343). Loader CPU/type CI also passed on the final head: [38534884442](https://github.com/barocss/barocss/actions/runs/38534884442). Final tested head: `ca74ca70fd98114ce8b859e57b4527cd9a9f370e`.

Native source pin: `4f93e02a315e0c1d1fd3554ea25c3c1f1ddff7fb`. Current API source pin after upstream adoption: `a7be3701731a0318f4ede8decbecfcdde53c80d9`. All 268 Native input files remain unchanged.

The primary CAD modeling API supports original-inclusive count4 circular Solid patterns about the world origin. A cardinal x/y/z axis and a +90 degree step return four readonly handles at 0/90/180/270 degrees. A -90 degree step returns 0/270/180/90. Every copy is reconstructed and qualified independently from the same original. There is no repeated 360 degree instance.

```ts
const model = cad.model();
const original = model.sketch.rectangle({ width: 32, height: 24 }).extrude(8);
const [base, quarter, half, threeQuarter] = original.circularPattern({
  axis: 'z', angleDegrees: 90, count: 4,
});
const snapshot = model.build({ base, quarter, half, threeQuarter });
const restored = cad.load(snapshot.save());
```

The original handle, one terminal authored node, source-dependent rebuild and authored Save/Open are retained. The fourth tuple entry uses the new `instance3` body reference only for circular count4. Existing count3 API calls, private two-field specifications, v0 report field order and complete stored results are preserved. Linear patterns remain count3. Both overloads and a count3|4 convenience overload retain exact readonly tuples.

All three ID namespaces and all Surface/Line control points are staged before the first child construction. Exact stored binary64 signed permutations preserve the required sign of zero. The unchanged native rotation path performs full Native Convex Solid qualification for every copy. A third-child failure retains the first two completed reports and the original cause, and exposes no accepted partial pattern. Existing limits and refusal policies remain unchanged.

Validation passed: 407 zero-native source/emitted controls; source/emitted types; 20 source/emitted documentation examples; CAD build and lint. The first genuine finite campaign completed 8 model evaluations and 2 genuine previews. It covered four-copy rail edits, an expected selection refusal with accepted-state retention, recovery, reverse-axis rectangular pattern, constrained gusset, one actual legacy count3 compatibility load and one fresh emitted count4 reconstruction. Complete stored data, lineage, namespaces, volumes and fresh freeze passed. Rail volumes were 6064 mm³ per body, 5984 after edit, and 6064 after recovery; rectangle 6144 and gusset 6912.

The whole campaign, including the single count3 compatibility load, has known source-derived work of 845 compilations / 10602 binding observations / 31806 D1 values. Returned ledgers account for 692 / 8658 / 25974. Initial 148 Faces and 5 sketches are outside the returned ledger convention. Hidden transitive work is `NOT_MEASURED`. These are Native engine results; physical Editor/GPU/browser acceptance is separate.

Receipt: [`packages/barocss-cad/test/evidence/circular-four-1986/verification.json`](https://github.com/barocss/barocss/blob/56b663b32245ca42f963633b220aed29e650983e/packages/barocss-cad/test/evidence/circular-four-1986/verification.json).

PART-07 remains partial. General instance counts, arbitrary angles, axis origins, chaining, fusion and physical/manufacturing consumers remain open. Earlier [count3 circular work #1979](CAD-Circular-Pattern-1979) and [linear work #1973](CAD-Linear-Pattern-1973) retain their historical receipts.

The final integration also refreshes current manifest metadata for the adopted #1954 reader and its existing regression test. The initial current-manifest drift failure is retained; current manifests, 137 built documentation pages and the final mandatory full CI pass. Historical source manifests and Native receipts remain unchanged. #1986 is closed; #534 and #551 remain open.
