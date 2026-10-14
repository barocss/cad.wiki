# Exact cardinal native Solid rotation — #1949

[Issue1949](https://github.com/barocss/barocss/issues/1949), [normal PR1955](https://github.com/barocss/barocss/pull/1955).

The primary modeling API now supports `shape.rotate({axis:'x'|'y'|'z', angleDegrees:90|180|270|-90|-180|-270})`. These are exact, right-handed world-origin signed permutations. Negative aliases retain their authored angle in the saved graph and use the positive canonical map only during evaluation.

A directly owned rectangle, polygon or constrained-polygon affine extrusion, including explicit `from`, or its complete linear one/two-chamfer prefix can produce one terminal rotated native Solid. Later features and chained transforms are refused. The existing six-node envelope and numerical/provider budgets remain unchanged.

All Surface and trim-Line coefficients are staged before the first target Face. Native Faces generate actual pcurves; directed pairs are remapped and the complete Convex Solid is qualified. Independent identities, bijective local/global lineage, exact rational vertices/supports/interior, support offsets, parameter maps and unchanged positive volume are checked. Surface/Curve signed coefficient bits and basis/domain/weight bits are retained. This is native B-Rep authority, not a mesh transform.

## Verification

Node22.22.0, TypeScript5.9.3: build, lint, source102/102 and emitted91/91 zero-native/inventory tests, source/emitted type contracts and15 complete documentation examples passed. The public API inventory for nine packages matched its immutable source pin; historical inventory remained unchanged.

The single finite native campaign passed seven public evaluations and two genuine20-triangle previews. Baseline rail volume6064; edited5984; a removed-edge selection refused before the second chamfer provider and preserved the accepted snapshot; recovery6064. Independent rectangle6144 and constrained gusset6912 passed. A separate emitted process cold-loaded the baseline and matched complete authored/body/evidence data.

The serial process group took4.754s under the600s limit,1536MiB heap and500MiB free-disk floor. No retries. Known source-derived work402 compilations/4896 binding observations/14688D1; returned ledgers354/4320/12960. Hidden transitive native work remains NOT_MEASURED.

[Native receipt](https://github.com/barocss/barocss/blob/1ac2ef4cef9830d2af3ad1b05b5351489faaf3dd/packages/barocss-cad/test/evidence/cardinal-rotation-1949/verification.json).

## Adoption

Normal PR #1955 merged into develop at `5b420f842687fa06ef4a47b13e4a4f8c80a950ea` on2026-10-14. Final head `1ac2ef4cef9830d2af3ad1b05b5351489faaf3dd` passed [full CI run38501444057](https://github.com/barocss/barocss/actions/runs/38501444057). Issue #1949 is closed. Physical consumer acceptance remains separately owned.

## Boundaries and next work

This does not certify arbitrary angles, axes, pivots, general affine transforms, chained features, mass/STL exports or physical Editor/GPU/Viewer acceptance. PART-08 remains open for native mirror/pattern/general transformed features. [Next child #1962](https://github.com/barocss/barocss/issues/1962) is the world-origin XY/XZ/YZ mirrored owned Solid, [adopted with receipt](https://github.com/barocss/barocss/wiki/CAD-Cardinal-Mirror-1962) at `cd5a75aeca`; determinant−1 requires actual Face orientation and directed topology reversal plus native requalification.

## Later bounded rotated placement

[Native rotated Solid placement #1994](CAD-Rotated-Solid-Placement-1994) adds one terminal exact translation of the actual last rotated result. Existing standalone rotation and Native v0 evidence remain compatible. This page retains the historical #1949 checkpoint; other mixed transformations, arbitrary axes/angles/pivots and physical acceptance remain open.
