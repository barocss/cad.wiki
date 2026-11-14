## Current Line width Face function — #1417

[Public usage and actual limits](CAD-Source-Line-Width-Face). Native6817bbaefc5eb9861206cce0c47f0ce07abbd948 passed the same affected build/source/API/file/cold flow after one preserved demo-only repair. Full original context and distinct Ruled/Convex sources remain; width5→8 intent and separate orientation reversal are qualified. Actual local adoption07dcddff is available; GPU/Loader native and adopted availability notices each sent once, actual consumer use pending. This is a native Face, not direct Extrude/Solid/general offset or full commercial completion. No additional test campaign occurred in this manual update.

---

# Surface regions and wide Curve refinement — local integration

## Unlike section knot alignment and actual ruled Surface — #1014

[Native receipt](https://github.com/barocss/barocss/issues/1014#issuecomment-6081454619) records actual source/file proof at repaired head `dc8687fab2c3106be5721b5a98a75f491736e4b4`. First build passed; first flow refused accepted fixture ID guard_a colliding with refinement context guard_a. Only that original ID changed to guard_seed_a. The initial logs/files remain, and repair-only build/same flow passed: six families/22 API refusals/getters0/eight built names plus unchanged actual952 BASIS guard. [Integration receipt](https://github.com/barocss/barocss/issues/1014#issuecomment-6082263428) records local fea84fe423c1ae91202ae2f546f242c2b8c8ab05, first adopted build/source-file/published-map compiled flow passing and all four result blobs matching the native child. Target consumption remains separate.

```ts
const result = cad.buildAlignedRationalRuledSurface(first, second, {
  surfaceId: 'aligned_surface', firstAlignedId: 'first_refined',
  secondAlignedId: 'second_refined', resultIdPrefix: 'align',
  maximumInsertedKnots: 14, maximumRefinementOperations: 14,
});
cad.validateAlignedRationalRuledSurface(result);
```

Two ordered equal-degree original Curves retain the same exact domain/clamp bits. The bit-aware numeric union uses maximum interior multiplicities. All final16-U-pole capacity, complete two-section insertion/request budgets and source/context/stage IDs are checked before any child. Mixed numeric-equal signed-zero bits refuse; no remapping/normalization/resampling. Changed sections call actual686 once and keep full original/refined source/provenance/observations; unchanged sections retain original ID with refinementnull/zero work, so their requested alignedID must equal that original ID.

Actual630 constructs the Surface once from common-basis aligned Curves with independent positive weights and denominator-weighted V interpolation. Original Model2, per-refinement Model1 and ruled Model3 sources stay separate. Supported degree1..3/original sections<=16poles/XYZabs<=10000, finalU<=16/knots<=20 and degree-specific total insertion caps14/13/12. Actual provider errors and complete owned/source/tamper checks are retained.

The flow checked unlike degree2 nonunit[-3,7], one/both unchanged, real B edit, introduced formal C0 and maximum16 success/union17 preflight refusal. Original B D1 may succeed where aligned B/Surface D1 formally refuses; both actual states remain. Weighted endpoint oracles differ from Cartesian averaging. Actual952 still rejects unlike weight bits after alignment. Geometry construction is not every observation success or global shape/continuity/guide/weight-repair/Solid certification.

```sh
node examples/cad-nurbs/section-knot-alignment-demo.mjs --source /tmp/cad-section-alignment
```

Compiled checkpoint selection uses publishConfig.exports root if present, otherwise current exports, and leaves the1010manifest ownership untouched.


## Native local curvature — #984

[Native receipt](https://github.com/barocss/barocss/issues/984#issuecomment-6079599142) records the first CAD build and actual Source0/JSON/built API flow at `a7799039e258a5f7d73c81e65977ccb90e912e32`: 10 analytic families, 41 accepted queries, 18 expected refusals. Integration and actual analysis displays are separate.

```ts
const curve = cad.evaluateCurveCurvature(originalCurve, parameter);
// derivatives, speedMM, unitTangent, curvaturePerMM, curvatureVectorPerMM, radiusMM
const surface = cad.evaluateSurfaceCurvature(originalSurface, u, v);
// derivatives, unitNormal, normalizedMetric, normalizedSecondFormPerMM,
// meanCurvaturePerMM, gaussianCurvaturePerMM2, principalCurvaturesPerMM, umbilicDiscriminant
```

Each query uses the unchanged actual D2 once and retains its fields bitwise. Curve curvature is nonnegative in1/mm, its vector points towards the local curvature centre, and radius usesmm. Exactzero curvature gives null radius; zero tangents refuse. Surface normal follows native du cross dv. II uses that normal dot second partials. Outward sphere radius2 has mean/principals-0.5 and Gaussian0.25; U reversal flips normal/mean/principal signs and preserves Gaussian.

The normalized metric, normalized second form and scaled principal discriminant retain actual numbers. A negative discriminant clamps tozero only within its recorded roundoff bound, with the raw value and flag retained. Finite/nonzero arithmetic guards and regularity checks refuse uncertain or unrepresentable required data. `NativeCurvatureError` codes are DERIVATIVE/REGULARITY/ARITHMETIC; actual D2 admission/native/continuity causes remain attached.

The flow checked genuine straight/rational circle/parabola/plane/saddle/rational cylinder/rational sphere geometry, domain changes and U reversal, cold source/query/results files, independent output ownership, getterCalls0, six built public runtime/type names and actual finite-D2 curvature/radius/Gaussian arithmetic failure. Local analytical tolerance1e-7*max(1,expected magnitude) is not a global certificate. No torsion/principal directions, patchG2, topology/Solid orientation or manufacturing/display acceptance.

```sh
node examples/cad-nurbs/local-curvature-demo.mjs --source /tmp/cad-local-curvature
```


## Native analytic second derivatives — #971

[Native receipt](https://github.com/barocss/barocss/issues/971#issuecomment-6079344851) records the first successful CAD build and actual source/file flow at `1d23a72e279d06aa3ba789ed301e80f19cc1251d`: 23 fixture families, 86 accepted queries and 41 expected refusals. [Local Integration receipt](https://github.com/barocss/barocss/issues/971#issuecomment-6079414207) confirms the first Node22 build and same86-query flow at `f44e5bb8967207acf8c029b54acaeccf6bee519e`. Target consumption remains separate. [CAD-owned product roadmap](CAD-Product-Roadmap) tracks the next work.

```ts
const curveQuery = cad.evaluateCurveD2(curve, parameter);
// point, derivative, secondDerivative
const surfaceQuery = cad.evaluateSurfaceD2(surface, u, v);
// point, du, dv, duu, duv, dvv
```

The point and first derivatives retain the actual unchanged D1 evaluator values bit for bit. Second derivatives use analytic homogeneous derivatives and rational quotient rules, reusing the current native basis. They use original knot units, without finite differences, unit-tangent normalization or parameter nudging. Rational degree1 can have nonzero Cartesian second derivative. Every returned Point array is independent.

The query profile admits degrees1..5, Curve2..64poles, Surface axes2..16/total256, XYZ/knots/parameters finite abs<=10000, and native positive weights1e-6..1e6. Endpoints use the interior one-sided span. At an exact interior knot, p-m<2 refuses; Surface checks both axes. Discontinuities or overflowing coefficients outside the active query support do not by themselves block a valid local query. Zero derivatives and singular geometry are valid finite data, not a regularity/normal certificate.

`NativeSecondDerivativeError` reports bounded INPUT/CONTINUITY/ARITHMETIC/NATIVE diagnostics. Native validation and actual D1/basis errors retain their real cause. The flow verified finite-D1/D2-overflow, homogeneous product underflow, native D1 failure, ownership, prior file retention, cold Source0/JSON recomputation and all six built public runtime/type names. Independent analytic vectors passed the stated local tolerance1e-8*max(1,expected norm). This is not a global error or patch-G2 certificate.

```sh
node examples/cad-nurbs/second-derivatives-demo.mjs --source /tmp/cad-native-d2
```

Curvature/torsion, Surface regularity and analysis displays are next separate contracts. No topology/Solid/manufacturing acceptance follows from D2.


## Current native interpolation and loft functions — 2026-10-09

**Prototype-integrated, not fully validated or published.** These exact receipts supersede older pending notes. Planner inspected current source signatures, receipt commands, saved summaries and local commit ancestry; no product flow was rerun for this documentation.

| Function | Native parent → child | Integrated SHA | Actual merged flow |
|---|---|---|---|
| [#934 receipt](https://github.com/barocss/barocss/issues/934#issuecomment-6074362594) — Fixed-orientation rational translation sweep | `8e58999ee303dd1c1c197197166c9eea9a592396` → `45aa11956c33c10f1352ceb24524fc3b2bbdef93` | `481052f8de0b6d114b17deeb16dd9304a087f795` | affected CAD build; 6 accepted / 22 refused |
| [#943 receipt](https://github.com/barocss/barocss/issues/943#issuecomment-6074602588) — Original-parameter through-point Curve | `45aa11956c33c10f1352ceb24524fc3b2bbdef93` → `cc9ef58e376fe5b293d165eada4a3078ab4c0b22` | `60c1f235a58df64889045f84b66b123ff387c5cc` | affected CAD build; 6 accepted / 20 refused |
| [#946 receipt](https://github.com/barocss/barocss/issues/946#issuecomment-6074749044) — Original-parameter point-grid Surface | `cc9ef58e376fe5b293d165eada4a3078ab4c0b22` → `16ed3142ab299e75376cbcf697f0d5b9f37dda62` | `54b7d9ef96b17feb2de3d378d02ce0bf7a93d730` | affected CAD build; 6 accepted / 24 refused |
| [#947 receipt](https://github.com/barocss/barocss/issues/947#issuecomment-6074945469) — Uniform/chord-length/centripetal authoring | `16ed3142ab299e75376cbcf697f0d5b9f37dda62` → `f1167b1d214e99913b80a6b8d7ec757b363c644b` | `f25f0a5dd101194b70f0a25745fa99ea9d024ac9` | affected CAD build; 7 accepted / 26 refused |
| [#949 receipt](https://github.com/barocss/barocss/issues/949#issuecomment-6075235210) — Supplied positive-weight rational Curve | `f1167b1d214e99913b80a6b8d7ec757b363c644b` → `b6be94b2f036a1303babae9c4166dbb08643c833` | `d703c995e2781bcc7c72b3a63b65d97aa94b95cc` | affected CAD build; 7 accepted / 22 refused |
| [#952 receipt](https://github.com/barocss/barocss/issues/952#issuecomment-6075515176) — Compatible two-to-fifteen-section Loft | `b6be94b2f036a1303babae9c4166dbb08643c833` → `c8261bf2159435305adbb22ac48a4df6a0745601` | `122cf34ae5c8c54f910608fe20bc6eb3f6416967` | affected CAD build; 6 accepted / 28 refused |

All inputs use authored XYZ/mm and original native parameters. Inputs/results are copied, complete owned validators reconstruct the result, and Source0 geometry remains authoritative. Display sampling, Float32 buffers, frame/unit conversion and renderer resources are separate. Helper construction Curves are not B-Rep boundary edges.

### Through-point Curve — #943

Use `buildInterpolatingCurve(points, options)` and `validateInterpolatingCurve(result)`. Points are `{parameter, pointMM:[x,y,z]}`; options are `{curveId, degree, maximumBasisEvaluations, maximumEliminationSteps}`. Admit 2–16 points, degree1–3, explicit strictly increasing original parameters and bounded XYZ. Own native basis/scaled pivot solve produces clamped averaging knots and all-one weights. Result owns points/options/Curve/source/Model/report. Maximum256basis/120elimination stages. Local supplied-point residuals do not certify global error or regularity.

### Point-grid Surface — #946

Use `buildInterpolatingSurface(parametersU, parametersV, points, options)` and `validateInterpolatingSurface(result)`. Options: `{surfaceId, degreeU, degreeV, maximumBasisEvaluations, maximumEliminationSteps, maximumSurfaceEvaluations}`. Each explicit axis has2–16parameters, degrees1–3, and a matching rectangular XYZ grid. The actual #943 constructor is reused along U/V, with all-one weights. Maximum16×16 uses8192basis/3840elimination/256native Surface evaluations. Original grid, child proofs, source and Surface report remain owned. No automatic parameter choice, rational/least-squares/periodic fitting or global regularity certificate.

### Curve parameter choice — #947

Use `buildParameterizedInterpolatingCurve(points, options)` and `validateParameterizedInterpolatingCurve(result)`. XYZ point options: `{curveId, degree, method, domain, maximumMetricEvaluations, maximumBasisEvaluations, maximumEliminationSteps}`. Methods: `uniform`, `chord-length`, `centripetal`; explicit requested original domain. Result owns points/options/report and nested actual #943 `interpolation`. Maximum15adjacent metrics/256basis/120elimination. Lost cumulative contributions/collapsed mapped parameters/child conditioning failures refuse. These are point chords, not Curve arc length; three same-point methods actually gave different native probes.

### Fixed positive rational weights — #949

Use `buildWeightedInterpolatingCurve(points, weights, options)` and `validateWeightedInterpolatingCurve(result)`. Parameter/point records and options match #943. Supplied2–16positive weights1e-6–1e6 are required; missing weights refuse instead of polynomial fallback. Shared own solver retains fixed weight bits and native source/Curve/report. Authentic #943 and #947 complete result/source rebuilt exactly under the shared implementation in the new flow; old producer campaigns were not rerun. Unknown-weight fitting, optimization and global regularity remain open.

### Compatible section loft — #952

Use `buildMultiSectionLoftSurface(sections, parametersV, options)` and `validateMultiSectionLoftSurface(result)`. Options: `{surfaceId, degreeV, maximumBasisEvaluations, maximumEliminationSteps, maximumObservations}`. Admit2–15original Curves with EXACT common U degree/polecount/knotbits/positive-weightbits, Udegree1–3/poles2–16, distinct source/final IDs and explicit Vparameters/degree1–3. Actual #943 interpolation runs per original U pole row. Rational Uweights repeat across polynomial V; original Nsections+Surface fit unchanged Model16.

Maximum3600basis/1680rowstages/465original-section/Surface point observations; genuine C0 derivative refusals remain explicit. Actual middle-section pole edit and original selected-V isoCurve passed. No automatic section matching, independent section weight bases, guides, transported frames, caps, sewn Shell/Solid or global shape certificate.

### Runnable examples and actual adoption

These are commands recorded in the merged receipts, not fresh manual runs:

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/curve-interpolation-demo.mjs --source <output-directory>
node examples/cad-nurbs/surface-interpolation-demo.mjs --source <output-directory>
node examples/cad-nurbs/curve-parameterization-demo.mjs --source <output-directory>
node examples/cad-nurbs/weighted-curve-interpolation-demo.mjs --source <output-directory> --polynomial-directory <saved-943-output-directory>
node examples/cad-nurbs/multi-section-loft-demo.mjs --source <output-directory>
```

Run the affected example; this is not a whole-family campaign. Loader #950 actually consumes #947 in Three; #951 consumes five noncollapsed #946 Surfaces and refuses its sixth native-valid coincident preview; #953/#954 have their own Babylon weighted-Curve/Loft receipts. Own GPU adoption of these particular constructor results has no receipt. New [#956](https://github.com/barocss/barocss/issues/956) now has actual integrated #934Sweep/Three proof (receipt6077178900) at `8b423ae9ab4f85370fbc8812786df37adfad9d44`, five meshes and native-valid zero-translation preview refusal.

General fitting/quality/trims/sewing/feature/Solid targets stay open under #503/#537/#541. Broad validation, packed npm and publication remain deferred.


[#680 receipt](https://github.com/barocss/barocss/issues/680#issuecomment-6054671197): native359fbf27 fromb90b5aa0, task861b5b20, merge7c0f15caa038f6a516bd857e73acd66444c8617d. Integration reports currentbuild/source-file/compiledflow0/0; originalUV/coefficients and combinedC0/D1 versus extracted endpoint states stay distinct. This is a rectangular native parameter region, not arbitrarytrim/hole/Boolean certification.

[#686 receipt](https://github.com/barocss/barocss/issues/686#issuecomment-6054965264): nativea2bfe9eb on359fbf27, taskba70ee92, merge3d2cecad5e649fd84ecb768e124459e1ae45975b. Currentbuild/file/compiledflow0/0 includes real31->64poles/68knots and retainedlegacy16admission. Originalparameter/localpointD1 evidence is not globalshape/manufacturing certification. Native CPUdata is caller-owned; no rendererresource/dispose. GPU/Loader specificadoption remainsopen. Oldsampler16boundary persists; [candidate696](https://github.com/barocss/barocss/issues/696) is not yetimplementedwide display.

CAD autonomously created694Surfaceaxisreversal as anotherreal nativegap and chooses work itself. Planner doesnotfix694/696order. Reports above are actualIssueevidence, not independently rerunPlanner tests.

---

# Reversal #672 now locally integrated

Exact task `6387746ad941d3a8893a9e070e40c2c175ed2320`, merge `9cd6e5c69641362670a6754592ede10129fb6748` ([current receipt](https://github.com/barocss/barocss/issues/672#issuecomment-6053011738)). Current CAD build/source/native-file/declared compiled flow passed; no browser or global certificate. A first mechanical final-tip history conflict was preserved, then the full immutable parent-to-child delta was adopted once. `reverseCurve` / `validateReversedCurveResult` now exist in local compiled JS/types. GPU and Loader received integrated availability once; specific consumer adoption and old <=16-pole sampling limits remain separate. Original point/derivative/coefficient/knot/source provenance remains authoritative.

---

# Latest own Curve join and planned reversal — #667 / #672

[Join #667](https://github.com/barocss/barocss/issues/667#issuecomment-6052150169) is native-implemented at `0dff0ce40a815ab3a6485d7ea6451f0c79ee99bf`, parent `fcdac3305e3bcf120ecd442d1c875d728db40348`. GPU integration remains pending; native availability reached both GPU and Loader once. Four owned paths/ancestor and stored receipt hashes were checked; actual build/source/compiled consumer flow exits 0/0 are preserved.

Use `joinCurves(left, right, {curveId, rightParameterEnd?})` and `validateJoinedCurveResult`. Two same-degree 1..3 positive open-clamped Curves with 2..16 poles produce <=31 poles. Shared XYZ must be exactly numerically equal; shared coefficient signed-zero bits come from LEFT. The right domain and rational weight set have explicit recorded maps. Parent IDs are qualified by left/right slots. No snapping, fitting, hidden normalization or axis conversion. Native C0 derivative refusal remains; observations do not certify G1/G2, wires, solids or global accuracy. Existing <=16-pole sampling support stays unchanged.

Six native cases, eighteen parent/result source files and mapped local point/D1 observations were run by CAD. Maximum observed point difference was 4.449557262054371e-16 mm, a local observation only. [Reversal #672](https://github.com/barocss/barocss/issues/672) is now assigned on this exact public native parent. Its proposed owned operation reverses coefficient order and records generated knot reflection/D1 orientation; it is not yet an implemented API. General topology, intersections/trims, feature graphs, constraints, assemblies, exchange and measured quality remain under #503/#535/#537/#660.

---

# NURBS curves, surfaces and geometry queries

## 2026-10-08 original651 material intersections adopted — prototype integrated

[651 integrated completion](https://github.com/barocss/barocss/issues/651#issuecomment-6050326216): immutable native `15ffe1ec76209c05c8b805c2f7fabaa67e427206` / native650 parent retained; reconciled task `ea30e3e40b0e30527e9e5d7441d198a48936c91a`, merge `26485dae2b2c611af81e149f143ab8343d0efad9` from accepted652 `81928fe5fa4216dfe96db186d909e6d09206ea30`. Expected parents/four native-example paths/current head/inherited render hash and kiosk checked once. All six task/merge affected CAD build/original651 native-source-file demo/short real `cad.js` source-host commands exited0. Receipts `/Users/user/.barocss-ai/v3/private-651-result.json`, `prototype-651-pre/post`; no unexpected integration failure.

Status **prototype-integrated**, local/private, not fully validated. The existing651 usage/limits below now apply to the integrated source. Actual host consumed two original650 face parents, two genuine material segments/one excluded OPEN hole union, dual native UV/Line/source adoption/owned rebuild validator; no bridging hole interiors/fake parents/>16objectModel. Working65252022/64752018/old user states/hosts/paused629/render+kiosk/Release preserved; no parentUI campaign. Native incidence/material computation is not certified topology/solid/general Boolean. Broader units/readers/packed/archive/fullguards/gallery/workspace/precision-performance/Review deferred. Earlier651 integration-pending entries are historical and superseded by this exact checkpoint; independently active653 remains incomplete.

## 2026-10-08 own hole-aware dual Plane face material intersection651 — native implemented

[651 completion](https://github.com/barocss/barocss/issues/651#issuecomment-6050155529): exact clean native `15ffe1ec76209c05c8b805c2f7fabaa67e427206` from immutable650 `416cdece944f4f87e909003ec3d6b20c690f085f`; four owned native/example paths, parent ancestry, four receipt hashes and final affected CAD build/source-native-file exits0 checked once. SoleGPU handoff queued ONCE after current visible652 safe boundary. **Native-implemented**, no651 integrated task/merge/current-host claim yet. Full receipts: `/Users/user/.barocss-ai/v3/evidence-651-cad`.

### Use / actual material semantics

```ts
const result = intersectConvexPlanarFacesWithHoles(faceA, faceB, {
  evaluationId, resultIdPrefix,
});
validateConvexPlanarFaceWithHolesIntersection(result);
```

Both inputs are original validated650 affine Plane faces with convex outer Line boundary and1–2 strictly separated convex native Line holes. Compute the actual nonparallel common support, both original charts and outer constraints; remove ONLY proven OPEN hole interiors. Strictly overlapping excluded intervals union, exactly touching exclusions retain a verified native material singleton. Inner-corner tangency or support coincident with a true inner edge retains continuous material plus explicit boundary contacts, not a false hole gap. Direction remains the un-oriented U/V normal cross in callerA→B order; face sense supplies oriented use/normal evidence.

Result owns both actual parents/options/support/dualUV, sorted native `segments[]`, real isolated `points[]`, contacts/excluded intervals and all native lineage; `kind:intersections|disjoint`. Each segment has an actual finite XYZ Line and two SAME-domain dimensionless UV Lines with native Surface/Curve D1 bindings. Points/disjoint produce no fake degenerate Line. Contributors retain real face role/loop role/edge/Curve/use/pcurve/native Line parameter, roots/uncertainty and honest material-side offsets. These are material-result contacts, not sewn vertices or generic persistent Boolean topology.

### Actual source examples / files / limits

Run `node examples/cad-nurbs/own-convex-planar-face-holes-intersection-demo.mjs --source <output-directory>`. Seven semantic cases passed: tilted/nonunit one-hole split2segments; both-parent overlapping holes3; tangent1continuous; inner-edge overlap1continuous plus contact; exact material tie2segments+point `[0,0,0]`; same-ID moved hole2 with reusable prior; material-disjoint0. Total11native Lines/one isolated point,33dualUVLine/SurfaceD1 bindings,22endpoints,43contacts and87qualified contributors (observed max18perresult). Fourteen independent parent source0 files and11 genuine XYZ-only segment source0 files reopened, full original bits/order/-0 and full lexical-0 owned-result JSON rebuilt. UV remains owned dimensionless data, not millimetre Curve source. Per-parent Model16 is unchanged; no combined invalid model.

Ten expected near-parallel/uncertain nonzero open-hole gap/getter0/ID/altered inner-role/root/material interval/UV/native Line parameter/material-proof refusals preserved prior result/files. Earlier one helper source flow also0; no unexpected first failure/correction reported. Local max native point residual `1.831026719408895e-15 mm` and material-offset boundary difference `3.126388037344441e-13 mm` are explicit seed observations, not certified precision. Original root bounds and accepted material-side offsets remain separate. Final source flow used84actual CAD source inputs/no CADdist/per-demo build0; historical85runtime closure is not a registration gate.

Frozen capacities: two actual650 parents, each Plane+<=15native Lines/Model16; combinedLines<=30, excluded intervals<=4, material components<=5, explicit contacts<=16, aggregate contributors<=128; bounded snapshot262144values/depth28/arrays2048/record64/sourceString262144. ASCII prefix1..20; actual generated role reservation and rebuilt original-parent authority reject collisions/getters/altered lineage. These are fixed declared bounds, not a capacity campaign.

`geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. No generic Boolean/Hole feature/sewing/curved/nonconvex/coplanar-overlap/editor-ray/tessellation claim. Broader units/readers/packed/archive parity/full repo/package/gallery/workspace/numeric-performance/Review/commercial validation deferred. Earlier active651/final-evidence-pending chronology below is superseded only by the exact native checkpoint.

## 2026-10-08 original650 adopted locally — prototype integrated

[650 integrated completion](https://github.com/barocss/barocss/issues/650#issuecomment-6049270121): immutable native `416cdece944f4f87e909003ec3d6b20c690f085f`; reconciled task `417074845239980dd3b2ac6efa4314288f709d08`; local merge `87da46a464e56ee6d1dbf8d0194ee448973d8fd3` from integrated649 `db1591a57f1707e45c5e7f4f3951db4946cccd1e`. Expected parents/four owned paths/current head/inherited render hash and kiosk state checked once. All six actual task/merge commands exited0: affected CAD build, original650 source/native-file example and shortest real `cad.js` source-host consumer. Receipts: `/Users/user/.barocss-ai/v3/private-650-result.json`, `prototype-650-pre/post`; original native evidence and parent remain intact. No unexpected integration failure.

Status is now **prototype-integrated**, local/private; the usage and actual limits in the650 section below apply. Native UV hole interior remains `material:false`, admitted material is true, and the actual owned validator/original source compiler consume genuine native Plane/Line loops within unchanged Model16. No synthetic Curve probe or parent/UI campaign. Existing64752018/other user scenes/drafts/hosts/paused629/render/kiosk/Release preserved. No650 UI Hole tool, generic Boolean, certified topology/solid or commercial precision claim. Broader validation deferred. The earlier650 integration-pending text below is historical and superseded by this exact checkpoint; CAD651 remains active, not completed.

## 2026-10-08 own convex affine Plane face with inner holes650 — native implemented

[650 completion](https://github.com/barocss/barocss/issues/650#issuecomment-6049217477): clean native `416cdece944f4f87e909003ec3d6b20c690f085f` from immutable649 `4c156aba60dc68682e3b302fc19277eed4c90d90`. Four owned paths, parent ancestry, four selected receipt hashes, final affected CAD build and actual source/native-file exits0 were checked once. GPU received this original child ONCE at integrated649 `db1591a57f1707e45c5e7f4f3951db4946cccd1e`; task/merge/current-host adoption is pending. Status: **native-implemented**, not fully validated.

### Use and original geometry

```ts
const face = buildConvexPlanarFaceWithHoles(plane, outerLoop, holeLoops, {
  faceId, evaluationId, resultIdPrefix, orientation: 'forward',
});
validateConvexPlanarFaceWithHoles(face);
const hit = classifyConvexPlanarFaceWithHolesUV(face, [u, v]);
```

`plane` is the original affine degree1×1 NURBS Surface; each loop is `{id, edges}` with actual native degree1 Line Curves. Preserve arbitrary native domains and original coefficients/source order. One convex outer loop and1–2 strictly interior, mutually separated convex inner loops are admitted; each loop has3–8 Lines and the **total is<=15 Lines plus one Plane**, preserving the existing Model16 limit. Actual every-vertex outer halfspaces and all-vertex native-edge-normal separating-axis evidence prove containment/separation. Touching, crossing, overlap, nesting and uncertain numerical admission refuse. Opposite outer/inner edge-use traversal follows face sense without rewriting original authored geometry.

The classifier uses original dimensionless UV: `inside` means material; `inside-hole` returns the actual hole ID and `material:false`; `boundary` owns outer/inner role and all original native contributors, including both edges at corners; `outside` and `outside-domain` remain distinct. A hole-interior Surface point is not a material face hit. Outside-chart point/normal are null, with no out-of-domain Surface evaluation. Native topology, pcurves, source0 and rebuild evidence retain original IDs, domains, full bits and lexical -0; UV is not a millimetre source Curve.

### Actual examples and limits

Run the existing source example: `node examples/cad-nurbs/own-convex-planar-face-holes-demo.mjs --source <output-directory>`. The final source flow exercised four meaningful cases: tilted/skew one hole; nonrectangular outer with two separated holes and nonunit charts; authored/face-sense reversal; same-ID moved hole with reusable prior result. Observed96D1 bindings,29UV queries,18boundary contributors,64containment observations and one actual separating-axis proof; four original source0 files and full owned-result signed-zero JSON reopened/rebuilt. Twelve concrete expected invalid/altered-data refusals preserved prior result/files. Local maximum Line/Surface point difference `7.691850745534255e-16 mm` is observed seed evidence, not a certified precision bound. No unexpected first failure/correction was reported; helper source flow and final build/source receipts are preserved in `/Users/user/.barocss-ai/v3/evidence-650-cad`.

This constructs authored native inner trims; it does not implement generic BooleanCut or a parametric Hole feature graph. No650 editor/tessellation/ray/solid workflow is claimed. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`; broader units/readers/packed/archive parity/full repository/workspace/gallery/precision/performance/Review remain deferred.

### Planned executable follow-up651

[651](https://github.com/barocss/barocss/issues/651), assigned/dispatched once to existingCAD from this native650, will intersect TWO actual nonparallel hole faces: original common support/chart/outer constraints minus only proven open hole interiors, actual sorted material Lines/dual UV or isolated points/disjoint, with true boundary tangencies/edge overlaps retained. At most four hole intervals imply<=5 material components; original Model16 stays per-parent. Frozen `intersectConvexPlanarFacesWithHoles` / rebuild validator, ONE final affected build and ONE actual source/native-file flow. No651 implementation/run is claimed. General curved/nonconvex trims, coplanar overlap, sewing/manifold/general Boolean, Hole feature graphs, assemblies/drawings/exchange remain open.

## 2026-10-08 original645 →648 →649 adopted locally — prototype integrated

| Issue / function | Immutable native | Integrated task | Local merge |
| --- | --- | --- | --- |
| [645](https://github.com/barocss/barocss/issues/645) / Convex native Line-loop Curve clipping | `03a3b32d975efa5bc238c572396735af22d47375` | `febcd2ca58dc818de0c4752edae58a4c55e26144` | `881c0649eee01a0a61206cbb239dee43e9915ea5` |
| [648](https://github.com/barocss/barocss/issues/648) / Convex affine Plane trim face and UV classification | `b673877d6b8cd8fa6e119df14c110d7db8fc0c16` | `f900ee7fe6f42cdc4b70af6ae490fc1364d4efa5` | `d472eefe1a9500c662a934b4fffa659182889443` |
| [649](https://github.com/barocss/barocss/issues/649) / Nonparallel convex Plane face intersection with dual UV | `4c156aba60dc68682e3b302fc19277eed4c90d90` | `b0fa8a84cdd185c34df9d63f1777a7eb4b2463ab` | `db1591a57f1707e45c5e7f4f3951db4946cccd1e` |

Status: **prototype-integrated**, local/private. GPU serially reconciled each original child once. The expected merge parents and four/six/four owned paths were checked. All 18 recorded task/merge commands exited 0: affected CAD library build, each original `examples/cad-nurbs/own-convex-loop-clip-demo.mjs`, `own-convex-planar-face-demo.mjs` or `own-convex-planar-face-intersection-demo.mjs --source` with actual native files, and a short real `cad.js` source-host consumer. The necessary shared648 admission extraction was consumed in this new sequence; no historical parent campaign was rerun. Exact checkpoint: `/Users/user/.barocss-ai/v3/private-native-645-649-checkpoint.json`; individual `private-N-result.json` and `prototype-N-pre/post` receipts remain complete. Final accepted integration head: `db1591a57f1707e45c5e7f4f3951db4946cccd1e`.

Use the existing function examples and limits below: `clipCurveWithConvexLineLoop`, `buildConvexPlanarFace` / `classifyConvexPlanarFaceUV`, and `intersectConvexPlanarFaces` with their rebuild validators. Original coefficients, source order, native parameter domains, dimensionless UV ownership and endpoint contributors remain authoritative. Each source-host run produced a real contained clipped piece, a real trim face, or a real segment respectively. This adoption adds no visible editor workflow or certified solid. The working647 pole editor and existing user scenes/drafts remain preserved.

The first645 malformed negative-example alias and corrected final evidence remain preserved. No new failure was reported in this integration sequence. **Broader validation is deferred**: units, independent readers, packed/archive parity, full repository/package/workspace/gallery campaigns, general precision/performance and commercial certification. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. Original native parents, inherited render manifest/kiosk recordings and approved Release0.12.2 remain unchanged. CAD650 is independently active; its reported first source run is interim evidence, not a final native checkpoint. Earlier integration-pending statuses below are superseded only for645/648/649.

## 2026-10-08 own nonparallel convex Plane face intersection649 — native implemented

[649](https://github.com/barocss/barocss/issues/649) clean native `4c156aba60dc68682e3b302fc19277eed4c90d90`, immutable648 parent `b673877d6b8cd8fa6e119df14c110d7db8fc0c16`. Exact clean head/ancestor/four CAD-example paths/four frozen receipt hashes/final affected library build and ONE actual source/native-file flow exit0 checked ONCE. [Completion](https://github.com/barocss/barocss/issues/649#issuecomment-6049048602), `/Users/user/.barocss-ai/v3/evidence-649-cad/`. GPU handoff queued ONCE after645→648 at safe owner647 boundary. **Native-implemented only: no649 integrated task/merge/UI/pixel/fully-validated claim.**

```js
const intersection = cad.intersectConvexPlanarFaces(
  actualFaceA, actualFaceB,
  {evaluationId:'face_pair_eval', resultIdPrefix:'pair_result'},
);
cad.validateConvexPlanarFaceIntersection(intersection);
```

Supply TWO genuine648 convex trimmed affine Plane face results. Each original Surface is degree1x1/four equal positive weights with safe Gram axes, original native U/V domains and3–8 ordered finite native Line trim edges. Actual parents rebuild-validate; no synthetic Curve probes. Original un-oriented U/V normals in caller A-to-B order determine unit support direction. Face orientation changes use/normal evidence, not original support geometry. Explicit bounded identity roles `_line`, `_uv_a`, `_uv_b`, `_point`, `_end_0`, `_end_1` reserve every input/generated identity; endpoint/point metadata is never a sewn vertex.

Actual common support line maps into BOTH original native UV charts; original chart/convex halfspace constraints clip its parameter interval. Return a finite native Line and two dimensionless UV curves with the SAME parameter domain, a genuinely exact admitted point, or ordinary finite disjoint result. Point/disjoint outputs do not invent a degenerate Curve. Boundaries retain actual face/loop/edge/use/pcurve/original Line parameter contributions; simultaneous corners retain every contributor. Original two face source0 files remain independent and complete; derived XYZ Line has its own real source0 file, dual UV/topology remain separately owned numeric data, not mm source geometry.

Near-parallel/parallel/coincident or unsafe denominator/root order/nonzero near-zero interval refuses explicitly. Root bounds/inward offsets/residuals are retained; approximate endpoints are not snapped or certified shared topology. Original Surface/Line/pcurve point+D1 endpoints/midpoint establish local dual binding. Unsupported general curved/nonconvex/hole faces and coplanar overlap regions remain outside this native function.

Actual six accepted cases: transverse tilted/skew nonunit charts; authored-loop/face-sense reversal; finite disjoint despite intersecting supports; simultaneous corners with8contributors; exact isolated point[4,0,0] with4contributors and no Line; same-ID boundary edit preserving prior result. Four segments/one point/one disjoint,12binding samples/9endpoints/18contributors and16source0 files plus signed-zero/raw owned JSON rebuild passed. Nine real near-parallel/ambiguous interval/getter0/altered UV/boundary parameter/interval/direction/ID/lineage refusals preserved accepted data. No unexpected first failure/correction occurred.

Local maxima: Surface–Line point1.4043333874306805e-15mm; D1-chain3.510833468576701e-16mm; root-boundary9.930136612989092e-16mm; inward endpoint-boundary2.2452344118502332e-13mm; inward parameter offset2.255973186038318e-13. These are stored seed observations, not a global numerical certificate.82actual src inputs/noCADdist/per-demo/helper build;83historical built modules retained as evidence, not an inventory gate.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/own-convex-planar-face-intersection-demo.mjs --source
```

Two faces/3–8edges each/one segment-or-point/at most16endpoint boundary contributors and bounded snapshots/source bytes are native admission. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`; no sewing/general Boolean/solid or commercial persistent naming claim. Broader suites/readers/parity/full guards/gallery/accuracy/performance/Review remain deferred.

### Planned650 — native inner hole loops

[650](https://github.com/barocss/barocss/issues/650) ready/assigned/dispatched ONCE from native649: actual arbitrary affine Plane + convex outer native Line loop and1–2 strictly interior, mutually separated native Line hole loops, actual opposite inner use/pcurve orientation and UV material/hole/boundary classification. Total edges≤15 +ONE original Plane preserves existing source0 Model16objects. This extends XY-integer one-hole572/no-hole648; it is authored trim construction, not general BooleanCut or automatic Hole feature. **Planned: no650 native implementation/build/run yet.** Contract `own-convex-planar-face-holes-next.md`; one affected build/source-native-file flow. General curved/nonconvex holes, hole-aware intersection/sewing/Boolean/feature graphs/commercial503/535/537 remain open. Earlier planned649 entries below are superseded by actual native receipt; historical evidence stays unchanged.

## 2026-10-08 own affine Plane trim face648 — native implemented

[648](https://github.com/barocss/barocss/issues/648) clean native `b673877d6b8cd8fa6e119df14c110d7db8fc0c16`, immutable645 parent `03a3b32d975efa5bc238c572396735af22d47375`. Exact clean head/ancestry/six CAD/example paths/four frozen receipt hashes/final affected CAD build and ONE actual source/file flow exit0 checked once. [Native handoff](https://github.com/barocss/barocss/issues/648#issuecomment-6041919783), `/Users/user/.barocss-ai/v3/evidence-648-cad/`. GPU received648 ONCE after queued645 at the safe owner647 boundary. **Native-implemented; no648 integrated task/merge/editor/pixel or fully-validated claim.**

### Usage

```js
const face = cad.buildConvexPlanarFace(
  actualAffinePlane,
  {id:'native_face_loop', edges:orderedOriginalLineCurves},
  {faceId:'native_face', evaluationId:'face_eval',
   resultIdPrefix:'face_result', orientation:'forward'},
);
cad.validateConvexPlanarFace(face);
const point = cad.classifyConvexPlanarFaceUV(face, [0.35, 0.5]);
```

Use the actual tilted/skew degree1x1 Plane with four equal positive weights, safe independent Gram axes and its original U/V domains. Supply3–8 ordered native degree1/two-pole/equal-weight finite Lines with their original arbitrary domains, strict convexity, native chart membership, homogeneous coplanarity and represented-bit XYZ closure. No synthetic Curve validates the face. Distinct caller face/evaluation/prefix identities produce bounded native vertex/edge/use/pcurve roles; prefix1–20 characters. Unsupported/unsafe/open/concave/self-crossed/uncertain input refuses.

The original source0 Model retains Plane-first/authored Lines, complete coefficients/IDs/order/domains/signed zero. Separate owned topology references the genuine original Surface/Curves. Dimensionless UV pcurves keep original Line parameter domains; they are not mm source geometry. Forward face uses traverse CCW in native UV; reverse face uses traverse CW. Only directed use order/sense/vertex traversal changes when required; original authored geometry/source order stays unchanged. Actual LineD1/pcurveD1/SurfaceD1 endpoint and midpoint chains record oriented tangent/normal evidence.

Queries return `inside`, `boundary`, `outside` or `outside-domain`. Chart-admitted points retain actual Surface XYZ/normal; trim-outside has no finite face hit. Outside the chart returns null point/normal without evaluating an out-of-domain Surface. Strict zero determinant identifies an edge; nonzero64-epsilon uncertainty refuses without snapping. Corners retain BOTH original edge/use/native Line-parameter contributors. Example triangle UV[.35,.5] gives XYZ[1.9,2,1.9]mm. Classification is native UV input, not a new screen/ray query.

### Actual checkpoint and limits

Six actual cases cover all four triangle authored-orientation/face-sense combinations, nonrectangular quadrilateral with Plane U[-2,3]/V[4,8] and arbitrary Line domains, and a same-ID boundary edit.57 real point/D1 bindings,30 UV queries, six original source0 and whole owned signed-zero file roundtrips, and12 genuine refusals passed. Seed maxima: point1.5700924586837752e-16mm, tangent1.0949389893418968e-16mm; these are local observations, not general accuracy certificates. One actual645 weighted-triangle consumer in THIS new flow checks the necessary shared-admission import. No parent replay or first build/runtime failure occurred.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/own-convex-planar-face-demo.mjs --source
```

Source flow consumed81 actual CAD src inputs with no CAD dist/per-demo/helper build; historical module hashes are retained evidence, not a per-edit inventory gate. Bounds:3–8 edges/vertices/uses/pcurves, input4096values/depth8/arrays64/records16; construction/rebuild32768/depth16/arrays256/records32. Getter/altered source/UV/interval/use/face/vertex/lineage refusals preserve accepted native/source. `incidenceValid:true` covers this admitted owned loop; `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. No triangulation/UI/ray/extrusion/holes/nonconvex/curved trim/sewing/Boolean certification. Broader suites/readers/parity/guards/numerical/performance/Review validation remains deferred.

### Next function — planned649

[649](https://github.com/barocss/barocss/issues/649) is assigned/dispatched once from immutable648: TWO genuine nonparallel convex affine Plane faces, common support line clipped by BOTH native UV trim loops, real finite native Line/dual UV curves/original endpoint contributors and honest empty/point/uncertainty results. Contract `own-convex-planar-face-intersection-next.md`; one final affected build/source-file flow. **Planned: no649 implementation/run/API availability yet.** Parallel/coincident overlap, general curved or hole faces, sewing/Boolean and commercial503/535/537 remain open. Earlier planned648 entries below are historical and superseded by this exact native checkpoint; their evidence stays unchanged.

## 2026-10-07 own convex native Line loop clip645 — native implemented

[645](https://github.com/barocss/barocss/issues/645) clean native `03a3b32d975efa5bc238c572396735af22d47375`, immutable644 ancestor `47bcc66cb5e5e90e44521245b5ebef3fe17a4239`, four CAD/example paths. Exact clean head/ancestor/delta/four selected frozen receipt hashes/final affected build and ONE actual source flow exits0 checked once. [Handoff](https://github.com/barocss/barocss/issues/645#issuecomment-6041380534), `/Users/user/.barocss-ai/v3/evidence-645-cad/`. GPU handoff queued ONCE at safe owner647 boundary after current646; **native-implemented only, no645 task/merge/UI claim**.

```js
const clipped = cad.clipCurveWithConvexLineLoop(
  originalCurve, {id:'native_trim_loop', edges:orderedNativeLineCurves},
  affinePlane, {evaluationId:'trim_eval', resultIdPrefix:'trim_result'},
);
cad.validateConvexLineLoopClip(clipped);
```

Curve: original positive clamped degree1/2,12poles/8spans; actual tilted/skew affine Plane. Loop:3–8finite native degree1/two-pole/equal-weight Line Curves with original arbitrary domains, exact represented XYZ closure including authored bits and finite Plane-domain endpoints. Every nonadjacent UV vertex must lie strictly in each directed edge halfspace with explicit64epsilon-scaled determinant uncertainty guard; local turns alone do not certify convexity. Authored CCW/CW/order/IDs remain, unsafe/open/concave/repeated/collinear/self-crossed/noncoplanar loops refuse. No curved edges/holes/nonconvex loops.

Each actual native644 finite edge result retains original Curve/Line parameters, D1/C0/shared-knot/seam/overlap provenance. Infinite-support events outside finite edges are not polygon contacts. Exactly equal original parameters group ALL contributing native edges; a vertex keeps both IDs/Line parameters and world-equal0/4 never merges. Original knots/finite roots/overlap endpoints partition actual native spans; original evaluations/halfspaces classify admitted intervals. Real original-parameter XYZ and **dimensionless UV** restrictions use own splitting and explicit inward endpoint brackets/offsets/halfspaces; no projection/clamp/snap/mesh identity or exact trim vertex claim. Boundary overlaps retain original finite Line ranges/monotonic proof. Owned validator rebuilds original geometry/order/UV/contact/interval/binding/source lineage.

Bounds:8edges/8spans/128contacts/128pieces/256contributors/16temporary poles; prefix1..20ASCII, roles globally collision-checked before staging; owned262144values/depth28/array2048/record48 limits. Eight actual cases: prepared weighted triangle2pieces2contacts; reversedCW samegeometry2/2; circle diamond8/8 with distinct0/4pieces/C0states; contained1/0/disjoint0/0; fullAB overlap1boundarypiece2contacts4contributors with Line[-3,7]proof; isolatedvertex0pieces1contact2finiteedges; same-ID boundaryedit2/2. Totals16pieces/17contacts/20contributors/48nativebindings. Actual8original+16piece source0 files preserved complete finite bits/-0; restored whole owned numeric JSON passed actual validator. Ten admission/prefix/getter/alteredUV/orientation/edgeparameter/lineage refusals retained prior native/source. No CAD dist/per-demo/helper build or parent campaign.

First helper source exit1 was ONLY malformed open-loop DEMO aliasing: changing an endpoint also changed its neighbor, so actual loop stayed closed. Eight positive cases already passed. Only example endpoint data was detached; native leaf unchanged, initial exit/head/full artifacts preserved and same source flow retry0. Final clean build/source0 passed. Seed-only max bracket9.094947017729282e-13, original-piece1.831026719408895e-15mm, Surface3.202372833989377e-15mm, UV3.510833468576701e-16/all sampled halfspaces>=0. Not global accuracy/certification. Not-certified/topologyCertified:false/solid:false; arbitrary trim faces/holes/sewing/Boolean/commercial quality still open, broader validation deferred.

[648](https://github.com/barocss/barocss/issues/648) **planned/ready/assigned CAD, dispatched once** from645: actual affine Plane face with convex native Line outer trim ownership (vertices/edge uses/native-domain pcurves), authored-loop/face-sense orientation and native UV inside/boundary/outside/corner contributors. Existing511 rectangle/566XY families remain. No648 implementation/build/run/triangulation/UI/solid claim yet. ONE affected build/actual source/API/file flow; necessary internal reuse only, public APIs unchanged. Earlier planned645 statuses below are chronological and superseded.

## 2026-10-07 native Curve/Line644 — locally prototype integrated

[644](https://github.com/barocss/barocss/issues/644) is now API/source **prototype-integrated**: immutable native `47bcc66cb5e5e90e44521245b5ebef3fe17a4239`, task `c3351340d1b5140aa9fe038aaae8e8819ca5a030`, merge `5918bcdd785f03234929ee9a3b1edbdd3bc69b31`, parent accepted642 `5e260515f244f99c89e5bb00fe2d612dbad58614`. Exact parents/four owned paths/inherited render+kiosk work checked once; task/merge affected CAD build/original source demo/short real source-host all six exits0. Actual original Curve[2,6]/Line[10,14] parameters4/12, native point bindings/owned validator and source compilation consumed without dist. Receipt `/Users/user/.barocss-ai/v3/private-644-result.json`, `prototype-644-pre/post/`; native usage/limits below unchanged. No new pixel/editor/general CurveCurve/topology/solid/Boolean/full-validation claim. Current own convex-loop645 is claimed from immutable644; broader validation deferred. Earlier644 native-only statuses are chronological and superseded.

## 2026-10-07 next own convex trim-loop645 — planned

[645](https://github.com/barocss/barocss/issues/645) is now assigned CAD and dispatched once from native644 `47bcc66cb5e5e90e44521245b5ebef3fe17a4239`, after GitHub write recovery. It will clip actual positive rational degree1/2 Curve against closed strict-convex3–8native finite Line edges on a genuine affine Plane, retaining original Curve/Line domains, authored orientation, corner/overlap lineage and true native XYZ/dimensionless UV restrictions. Native644/641 actual APIs are dependencies; the private645 contract records admission, capacity and honest refusal limits. **Planned: no645 build/run/API availability or topology/Boolean certification yet.** ONE final affected build/source flow only; broader validation deferred. GPU alone serially integrates original644 after the accepted642 editor. Earlier next-child creation failures/preparation-only entries are historical, preserved and superseded.

## 2026-10-07 finite Curve/Line644 native checkpoint; Plane clipping641 locally integrated

### Native644 usage

[644](https://github.com/barocss/barocss/issues/644) is **native-implemented**, clean SHA `47bcc66cb5e5e90e44521245b5ebef3fe17a4239`, immutable641 ancestor `408975ef801110b753fc55a7713a85586897b1e1`. Four owned paths, intermediate native commits preserved. Exact clean HEAD/ancestor/delta and four selected receipt hashes/final build and source exits0 were checked once. [Native handoff](https://github.com/barocss/barocss/issues/644#issuecomment-6040761303), `/Users/user/.barocss-ai/v3/evidence-644-cad/`. GPU received this child once for a safe serial boundary; **no644 merged/editor/pixel claim yet**.

```js
// Actual original four-span Curve, finite native Line and affine Plane Surface.
const hits = cad.intersectCoplanarCurveWithLineSegment(
  fourSpanCurve, nativeFiniteLine, affinePlane, {
    evaluationId: 'finite_line_eval',
    derivedSpanIds: ['line_span_a','line_span_b','line_span_c','line_span_d'],
    pointEventIds: Array.from({length:16},(_,i)=>'line_event_'+i),
    overlapIds: Array.from({length:32},(_,i)=>'line_overlap_'+i),
    spanBindingIds: ['line_uv_a','line_uv_b','line_uv_c','line_uv_d'],
    overlapBindingIds: Array.from({length:32},(_,i)=>'line_overlap_uv_'+i),
    boundaryContactIds: Array.from({length:64},(_,i)=>'line_contact_'+i),
  },
);
cad.validateCoplanarCurveLineIntersection(hits);
```

Span and span-binding IDs must match the actual nonzero original span count; all original/evaluation/result identities are distinct. Curve: positive clamped degree1/2, max12 poles/8 spans with inherited domain/knot safeguards. Line: actual equal-weight degree1/two poles, safely nondegenerate, original arbitrary domain, both endpoints inside actual affine Plane rectangle. Plane: genuine tilted/skew degree1x1/four equal-weight poles with safe independent Gram axes. Actual homogeneous coplanarity is required; noncoplanar/unsafe/unsupported data refuses.

The API evaluates original complete Curve and Line parameters. Infinite-support roots outside the finite Line are `outside-segment`; their Line point/D1 fields remain null, avoiding out-of-domain evaluation. Exactly equal original shared-knot parameters consolidate contributions, while world-equal seam0/4 stays separate. Original C0 D1 refusal survives derived span endpoint observations. All-zero signed-line spans produce real XYZ/dimensionless UV overlap restrictions; actual Line range/direction requires rational derivative-numerator Bernstein sign proof. Inward approximate endpoints retain brackets/offsets/residuals; no point projection, clamping, snapping, mesh intersection or exact sewn topology.

The ONE final affected CAD build then ONE actual source API/file flow passed: eight cases,26spans/10point events/8finite/2outside/12point contributors/4overlap pieces/4boundary contacts/12overlap bindings/4inward approximations. Cases included tilted Z=X skew weighted native[2,7] Curve vs Line[-5,11], circle secants, shortened finite Line, shared knot/seam, overlap plus same-ID pole edit, disjoint and an exact quarter-endpoint contact. The quarter case preserves same-side/C0 evidence; it does not prove general tangency. Actual8original+4overlap source0 three-object files preserved full finite bits and lexical signed zero; restored owned numeric artifacts passed actual validator. Nine concrete coplanarity/axes/Line-weight/identity/getter/altered interval/UV/Line parameter/lineage refusals retained prior originals/results.78CADsrc/noCADdist/per-demo/helper build; no first failure/correction or parent campaign.

Bounds:16point events/32overlaps/64boundary contributions/8spans, inherited16temporary poles and explicit owned snapshot limits. Seed-only observed max bracket9.094947017729282e-13/41steps, Curve–Line residual1.732392096562466e-12mm and Plane binding2.1556631856153973e-15mm. These are observed examples, not measured general accuracy guarantees. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. General CurveCurve/SurfaceSurface/trim-loop topology/sewing/Boolean/commercial numerical quality remain open. **Broader validation deferred**.

### Native641 integration status

[641](https://github.com/barocss/barocss/issues/641) is now **locally prototype-integrated at API/source level**: original native `408975ef801110b753fc55a7713a85586897b1e1`, reconciled task `d6293e9bc001b267f62568ce53a01d8355ff5c80`, merge `cdedbf5157fd541fd37863a79975601a28c10992`, actual merge parents accepted643 `fb8aa03464702c56f38712f7872f1d1f94149a95` plus task. Task and merged affected CAD build/original source demo/short source-host all exit0. Receipt `/Users/user/.barocss-ai/v3/private-641-result.json`; inherited render manifest/kiosk recordings unchanged. Original641 usage/limits below remain authoritative. No new editor/pixel/full-validation claim and no parent replay.

Next native functional contract is **planned only**: actual Curve clipping against a strict-convex 3–8-edge native finite Line loop on a genuine affine Plane, extending644 boundary parameters/overlap/split provenance. Contract `/Users/user/.barocss-ai/v3/planner-state/cad-backlog/own-convex-loop-clip-next.md`. Duplicate searches found no matching child. GitHub creation returned server errors and read-back still ends at644; no new Issue/implementation claim yet. CAD may prepare the bounded API/fixture until assignment. This infrastructure issue does not block the active642 editor flow. Earlier641 queued and644 planned statuses below are chronological and superseded by these actual receipts.

## 2026-10-07 finite coincident Curve clipping641 — native implemented

[641](https://github.com/barocss/barocss/issues/641) clean native SHA `408975ef801110b753fc55a7713a85586897b1e1`, immutable640 parent `6e15173110a309e8bb6b658a25ec2da9ca5b65c5`, four owned paths. Exact clean HEAD/delta, four selected frozen receipts and final affected build/source flow exits0 were checked once. [Native handoff](https://github.com/barocss/barocss/issues/641#issuecomment-6034286603); `/Users/user/.barocss-ai/v3/evidence-641-cad/`, final exits `prototype-logs/{build,demo}.exit`. **Native-implemented; GPU integration queued once, no integrated UI/pixels/merge claim.** GPU643 owner transforms retain priority,642 preserved.

### Usage
```js
// Genuine original640 Curve/affine Plane result; IDs must be distinct from all parent IDs.
const clipped = cad.clipCurvePlaneCoincidentIntervals(parent640, {
  evaluationId:'plane_clip_eval',
  pieceIds:Array.from({length:32},(_,i)=>'clip_piece_'+i),
  contactIds:Array.from({length:64},(_,i)=>'clip_contact_'+i),
  spanBindingIds:parent640.report.coincidentSpans.map((_,i)=>'clip_span_uv_'+i),
  pieceBindingIds:Array.from({length:32},(_,i)=>'clip_piece_uv_'+i),
});
cad.validateCurvePlaneCoincidentClip(clipped);
```

The API rebuild-validates640 parent, clips only genuine coincident support spans and retains original noncoincident events unchanged. Original poles/weights/domains produce a rational **dimensionless UV Curve** through actual native Plane Gram axes. Four homogeneous UV rectangle boundary equations use own roots, actual same-domain XYZ/UV split restrictions and original Curve/native Surface evaluation. UV utility coefficients/provenance are not mm source Models. Native geometry files contain actual XYZ Curve and Plane only. All-zero boundary means true overlap; contacts retain original parameter and every boundary contributor. No UV clamp/project/snap, mesh substitute or exact sewn trim topology.

Limits: original positive clamped degree1/2 Curve max12poles/8spans (640);32pieces/64boundary contributions, bounded global IDs/nullable owned result, root64steps/original-width1e-12 and local binding1e-7mm. Explicit inward approximate endpoints retain root estimate/bracket/offset/UV residual, not exact trim vertices. Outcomes include mixed/finite-disjoint/overlap-boundary and unsupported uncertainty. Own result validator reconstructs original geometry, intervals, UV, roots and split lineage. Malformed identities/parent/getters and altered interval/UV/bracket/lineage refuse without changing prior native/source files.

Actual eight-case source flow: rational circle/narrow rectangle4pieces8contacts; weighted nonuniform5/6; same-ID pole edit4/6; boundary overlap line1/2; contained boundary line1/0; disjoint0/0; mixed640 parent1coincident piece and unchanged isolated event; corner line1piece2contacts with four boundary contributions. Totals15coincident spans/17pieces/26contacts/28contributions/24outside intervals/51bindings/26inward approximations. Actual8original+17piece geometry source0 files recompiled full bits; whole-owned lexical-0 JSON reentered validator and dimensionless UV/root/lineage binding checks passed. Seven concrete refusals/getter0 retained files.77CADsrc/noCADdist/no per-demo/helper build, no first failure/correction or parent campaign. Seed-only observed max bracket9.77e-13/max44steps/UV-boundary9.10e-13/original-piece and Surface1.99e-15mm. All sampled original D1 in these seeds evaluated; original C0 kernel/parent-knot lineage retained, no unobserved D1 refusal claim. Not-certified/topologyCertified:false/solid:false; arbitrary trimloops/sewing/Boolean and commercial/numerical quality remain open. Broader validation deferred.

[644](https://github.com/barocss/barocss/issues/644) is **planned/ready/assigned CAD, dispatched once** from641: reusable own coplanar rational Curve/finite native Line intersections and collinear overlaps on actual affine Plane chart. Original Curve/Line parameter/D1 identities, finite-vs-support-line hits, genuine UV/overlap restrictions and native files; maxdegree2/8spans and honest uncertainty. No644 build/run pass yet. General curve-curve/Boolean certification is not implied. Earlier641 planned statuses below are chronological and superseded.

## 2026-10-07 own intersections637..640 — locally prototype integrated

These native own-engine APIs are now available in local develop `cb4f3bd81707dfdb45e8028b06d8c71f8dbe73a5`; usage/limits and immutable native receipts below remain authoritative. Each child was reconciled once and its task/merged affected CAD build, original source demo and short source-host API exited0. This is an API build/run checkpoint, not a pixel/editor/fully-validated/general-intersection certification.

| Child | Immutable native SHA | Reconciled task SHA | Local merge SHA |
|---|---|---|---|
|636 circular-hole plate|4cc4f08e2f2ffe6623ce0591b15873a1933515ee|900c8e3d378fa92036e64efedb3f7e29a2034ce7|f585c4f6b1bd39e67ef6f2c44c4a0d5cb6114fec|
|637 plane/cylinder full section|0cddfb49eb37885b4ff1c2f25d643fead7df3966|98001b18288c21c6266a359c13ec061c3a39fa29|d936409e88a084d1d95e060212bc15206e5137af|
|638 finite cylinder-wall clip|d2b4c008756f4e23ed2dab9df1979810dc41a9d0|9936583a72c1e1e9c9433695428a3b7847ddf58a|a896d0ec500351599365cc75aa5bbeb35b3a93c8|
|639 single-Bezier/affine-plane|b586cfdae9b7b66844823e369dddcd7f37f30b43|ff52a7a2615e49af01a860c4757f40d810d553d5|9d5a7b5505ff76fe60429d400550385f8dd1fe6e|
|640 original multi-span Curve/Plane|6e15173110a309e8bb6b658a25ec2da9ca5b65c5|73ff47ef5cdeaa72986b42fcd76b29f12582ac3c|cb4f3bd81707dfdb45e8028b06d8c71f8dbe73a5|

Exact combined/per-child receipts `/Users/user/.barocss-ai/v3/private-native-635-640-checkpoint.json` and `private-{636..640}-result.json`. The first640 additional host call omitted required derivedSpanIds while original native code/build/demo passed. First failure is preserved; only that host adapter call was corrected; merged build/demo/host all0. No native implementation change or repeated parent campaign. CAD [641](https://github.com/barocss/barocss/issues/641) is actively claimed from immutable640, resolving finite rectangular Plane-domain clipping for coincident Curve spans with actual native UV; no641 successful run is claimed. Own scalar root limits, C0/endpoint/seam/uncertainty and not-certified/solid:false remain. Broader validation deferred. Earlier queued integration statuses below are chronological and superseded.

## 2026-10-07 multiple-span Curve/Plane640 — native implemented, finite coincidence clipping641 planned

[640](https://github.com/barocss/barocss/issues/640) is **native-implemented**, exact clean task `6e15173110a309e8bb6b658a25ec2da9ca5b65c5`, immutable639 parent `b586cfdae9b7b66844823e369dddcd7f37f30b43`. Four owned CAD/example paths; exact HEAD/clean/ancestry/delta, four selected frozen receipts and final affected build/source exits0 checked once. [Native handoff](https://github.com/barocss/barocss/issues/640#issuecomment-6033879970), evidence `/Users/user/.barocss-ai/v3/evidence-640-cad/`. GPU active serial636..640 queue and real635 display remain separate; no640 pixel/integration claim. Public637/638/639/root/evaluator/compiler parents were unchanged.

### Usage
```js
// Four-span original rational Curve and genuine affine native Plane Surface.
const hit = cad.intersectCurveWithAffinePlaneSurface(
  fourSpanCurve, affinePlane, {
    evaluationId: 'multispan_eval',
    derivedSpanIds: ['span_a', 'span_b', 'span_c', 'span_d'],
    pointEventIds: ['hit_a', 'hit_b', 'hit_c', 'hit_d'],
  },
);
cad.validateCurveAffinePlaneIntersection(hit);
```

Provide enough distinct bounded IDs for the actual span/event capacity; IDs must not collide with original Curve/Surface/evaluation IDs. Supported Curve: positive rational nonperiodic clamped degree1/2, max12 original poles/8 nonzero spans, internal multiplicities up to degree, original native domain. Actual own splitCurveAtParameter produces Bezier spans retaining source coefficients and original-domain provenance; existing639 intersects each with the real affine Plane Surface. Temporary parent split/insertion bound16 poles remains. Unsupported discontinuity/degree/domain/unsafe arithmetic or insufficient identity capacity refuses.

Events are evaluated against the ORIGINAL complete Curve; extraction differences and native Surface UV bindings are observed. Only exactly equal original parameters at shared knots consolidate, retaining both contributions and actual neighboring sides. World-coincident different parameters never merge: actual circle seam0/4 remained separate IDs despite same XYZ/UV. Original whole-curve C0 derivative refusal survives even when a derived endpoint differentiates. Mixed coincidence is reported per-span; control-hull-contained versus finite containment not-proven stays explicit. Root/tangent/UV-domain uncertainty retains639 refusal policy. Limits:32 contributions/16 consolidated events/8 spans, no global topology/accuracy certification.

The one final source flow accepted original circle secant, knot/seam, finite rectangle outside hits, nonuniform weighted native[2,7] Curve, same-ID pole edit, mixed coincident spans, unproven containment and disjoint cases. Recorded17 events/19 contributions/14 finite/3 outside,32 one-sided observations;18 actual native splits/26 spans, at most9 temporary poles. Original/child maximum difference4.649788117795803e-16mm and original plane residual1.7323920076250943e-12mm describe only the seeds. Eight original and26 derived source0 files restored complete native Models, original signedzero/IDs and actual split provenance; lexical-0 owned result JSON went through the actual validator. Eight malformed/altered UV/contribution/getter guards preserved prior source/results.76 CAD src inputs, no CAD dist/per-demo/helper build; no first build/runtime failure or parent campaign.

`geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. Higher degrees, exact tangent predicates, coincident finite-domain interval clipping, arbitrary trim loops/sewing/Boolean/commercial quality remain open. Broader validation **deferred**.

[641 own coplanar Curve interval clipping/native Plane UV bindings](https://github.com/barocss/barocss/issues/641) is **planned / assigned** from exact640 native, dispatched once. It resolves the real finite-containment-not-proven interval using original rational UV Curves/four homogeneous native rectangle boundaries/true XYZ-UV restrictions and explicit numerical endpoint/contact/overlap semantics. It does not implement arbitrary trimmed-face topology or sewing. No641 build/run pass yet. Earlier planned640 chronological entries below are superseded.



## 2026-10-07 reusable Bezier Curve/Plane Surface intersection639 — native implemented

[639](https://github.com/barocss/barocss/issues/639) is **native-implemented**, clean task `b586cfdae9b7b66844823e369dddcd7f37f30b43`, immutable638 parent `d2b4c008756f4e23ed2dab9df1979810dc41a9d0`. Six owned CAD/example paths, four selected frozen receipt hashes, exact clean HEAD/ancestry and final affected build/source-flow exits0 checked once. [Native handoff](https://github.com/barocss/barocss/issues/639#issuecomment-6033557738), evidence `/Users/user/.barocss-ai/v3/evidence-639-cad/`. GPU queue636->637->638->639 is pending after633; no pixel/integration/fully-validated claim.

### Usage and limits
```js
// originalCurve and affinePlane are validated native Curve and Surface values.
const hit = cad.intersectBezierCurveWithAffinePlaneSurface(
  originalCurve, affinePlane,
  { evaluationId: 'curve_plane_eval', pointEventIds: ['hit_a', 'hit_b'] },
);
cad.validateBezierCurveAffinePlaneIntersection(hit);
```

Native Curve admission is positive rational nonperiodic clamped single Bezier span, degree1/2. Plane Surface is degree1x1 with four affine poles, equal represented weights and safely independent original U/V axes. Skew and tilted planes are supported. Non-affine patches, higher degree/multiple spans, unsafe Gram arithmetic/IDs and ambiguous roots refuse. IDs remain distinct;1..4 explicit point-event IDs are bounded capacity. No public Part grammar or external engine.

Actual homogeneous Bernstein coefficients and own quadratic/linear root solver retain original parameter/bracket/side evidence. Original Curve points are never projected; actual Surface(uv) binds admitted finite events. Gram UV uses the original nonorthogonal axes and native domains. Support roots outside the finite rectangle remain outside-domain, not face hits. Bracket samples must agree on finite inclusion. Coincident-support reports either original control-hull-contained or finite containment not-proven. A mixed-sign interior tangent remains an explicit numerical uncertainty refusal; it is not an accepted exact tangent capability.

The one actual source flow accepted skew linear, rational two-crossing, smaller finite rectangle, endpoint, contained/unresolved coincidence, disjoint and pole-edit cases. Seven support events yielded five finite events/two outside. Eight actual original Curve+Surface source0 files restored full coefficients/weights/knots/domains/IDs; raw event JSON went through the real validator and lexical -0 survived. Nine expected malformed/ID/UV/bracket/getter/underflow guards retained prior source/results. Code inspection found a possible nonzero coefficient product underflow; initial successful receipts were preserved before the concrete MIN_VALUE/positive-weight guard and changed-head final flow. No failed final build or unexpected runtime exception was reported.

Observed maxima: original parameter bracket7.958078640513122e-13,43 refinement steps, support residual2.524647157997606e-13mm and actual Surface binding2.5258840164739564e-13mm, only for the recorded seeds. Native guarded D1 states remain visible. Narrow638 both-level witness passed after shared root extraction; no parent suite/inventory gate.75 CAD source inputs, no CAD dist/per-demo/helper build. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`. General/higher-degree/tangent/coincident clipping/B-Rep/Boolean and commercial quality remain open; broader validation **deferred**.

[640 multi-span rational Curve/affine Plane Surface intersections](https://github.com/barocss/barocss/issues/640) is **planned / assigned**, exact639 parent. Actual original knot-span extraction, shared-knot contributions and circle seam/native D1 distinctions extend the working primitive; max12 original poles/8 spans and inherited16 temporary poles are admission budgets. No640 build/run pass yet. Earlier chronological planned639 entries below are superseded by this checkpoint.



## 2026-10-07 own finite-wall section clipping — native implemented, integration pending

[638](https://github.com/barocss/barocss/issues/638) is **native-implemented**, task `d2b4c008756f4e23ed2dab9df1979810dc41a9d0`, immutable637 base `0cddfb49eb37885b4ff1c2f25d643fead7df3966`. Six CAD/example paths; exact clean HEAD/parent ancestry/delta and four selected frozen receipts were checked once. One final affected CAD build and one real `--source` API/file/UV flow exited0. Evidence: `/Users/user/.barocss-ai/v3/evidence-638-cad/`, [native handoff](https://github.com/barocss/barocss/issues/638#issuecomment-6033150257). GPU serial integration636->637->638 remains pending after the current633 editor checkpoint. Native completion does not establish GPU pixels or fully-validated status.

### Usage
```js
const shell = cad.buildXYCirclePrismShell(
  { kind: 'circle', id: 'clip_circle', center: [2, -3], radius: 4 },
  { shellId: 'clip_shell', heightMM: 6 },
);
const clipped = cad.intersectFiniteXYCirclePrismWallWithPlane(shell.bundle, {
  curveId: 'clip_section', planeId: 'clip_plane',
  planePcurveId: 'clip_plane_uv', wallPcurveId: 'clip_wall_uv',
  evaluationId: 'clip_eval_initial',
  slopeX: 1, slopeY: 0, zInterceptMM: 1,
});
cad.validateFiniteXYCirclePrismPlaneIntersection(clipped);
```

Original circle-cylinder geometry and affine graph plane remain authority. The operation finds the original rational section's intersections with z0 and z=height, then restricts XYZ, planeUV and wallUV Curves to the same original parameter intervals. Public637 still admits only its full strictly contained section. The shared constructor is explicitly derived infinite-support geometry, not an admitted finite-wall result.

Actual outcomes are curve-segments, isolated-touch, coincident-boundary and disjoint. The h6/z=x+1 seed produced4 root events/4 quarter pieces; h10/z=x+6 produced2/4. Edited h6/z=x+1.5 retained authored IDs with a new evaluation. A cardinal tangent produced one touch and two crossings; seam touch retained equal world position with distinct wallUV u0 andu4. Horizontal z0 produced coincident-boundary; z12 was disjoint. These finite examples do not prove arbitrary surface intersections.

Roots use actual quarter homogeneous Bernstein Z-level*W coefficients, stable quadratic estimates and bounded brackets. Strict same-sign coefficient hulls exclude irrelevant interior roots. The first two tangent refusals were preserved in before-tangent-fix outputs; a concrete root-exclusion correction preceded the successful final flow. Distinct close roots are not tolerance-merged. Maximum64 refinements/root, target parameter width1e-12 and local binding comparison1e-7mm are prototype policies. Actual observed maximum bracket width9.094947017729282e-13,40 refinement steps and root residual1.4508793543715165e-12mm describe only the recorded seeds.

Approximate inward endpoints carry bracket/residual/offset evidence and must pass the real native Surface domain. Root estimates outside that domain are marked explicitly; UV/geometry are never clamped or snapped. Max24 events/pieces is an admission budget. Twenty piece and seven support source0 files restored full original Models; raw UV files went through the actual owned validator.100 piece observations,12 inward approximations and84 original derivative guard states retained genuine C0 refusals. Six malformed/altered interval/UV/getter controls preserved prior accepted source/results.

No exact cap sewing, trimmed-face construction, Boolean/solid certification, periodic continuity or global numerical guarantee follows. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`, `periodic:false`. CAD source imports were used; no CAD dist, per-demo/helper library build or inventory gate. Broader unit/reader/parity/repository/gallery/numerical/performance validation is **deferred**.

[639 reusable rational Bezier Curve/affine Plane Surface intersections](https://github.com/barocss/barocss/issues/639) is **planned / assigned**, base638. Degree1/2 single-span positive-weight Curves, actual tilted affine native Surface, original parameter/bracket/UV and finite-domain distinctions advance535 BREP02. Its build/run has not occurred.



## 2026-10-07: own transverse plane/cylinder intersection637

Status: **native-implemented; local integration and editor display pending**. [637 handoff](https://github.com/barocss/barocss/issues/637#issuecomment-6032729626) is clean `0cddfb49eb37885b4ff1c2f25d643fead7df3966` from immutable636 `4cc4f08e2f2ffe6623ce0591b15873a1933515ee`, four CAD/example paths. Exact head/base/clean delta, four selected frozen receipt hashes and final build.exit/demo.exit0 were checked. One affected CAD build and one actual source/API/file/UV run consumed71 CAD src inputs, no CAD dist/per-demo/helper build or external engine. GPU handoff delivered once for serial636->637 integration; current633 functional editor priority remains.

```js
const shell = cad.buildXYCirclePrismShell({
  kind: 'circle', id: 'section_circle', center: [2, -3], radius: 4,
}, {shellId: 'section_shell', heightMM: 10});
const section = cad.intersectXYCirclePrismWallWithPlane(shell.bundle, {
  curveId: 'intersection_curve', planeId: 'intersection_plane',
  planePcurveId: 'intersection_plane_uv', wallPcurveId: 'intersection_wall_uv',
  evaluationId: 'evaluation_oblique', slopeX: .2, slopeY: -.1, zInterceptMM: 4.5,
});
```

Supported plane is `z=slopeX*x+slopeY*y+zInterceptMM`; slopes[-1,1], intercept[-10000,10000]mm; explicit unique curve/plane/pcurve/evaluation ASCII IDs1..48. Full native section retains original degree2/9 poles/knots/weights/domain and affinely lifted Z; plane has degree1 and genuine quadratic UV. Cylinder UV is genuine degree3/13 poles using own homogeneous `(q+s)*W(s)` multiplication and degree elevation, retaining U=t and seam0/4. Parameter is not angle. Positive-weight axial control hull admits only strict FULL section minZ>0/maxZ<height. Entirely above/below is conservatively disjoint; touching/mixed/partial hulls refuse. Vertical planes/arbitrary NURBS/axial clipping/trim sewing/Boolean remain outside637.

The actual horizontalz5/oblique.2,-.1,4.5/same-ID intercept5 cases each recorded17 native point/UV/D1 observations. Each section/pcurve/wallSurface D1 has14 actual successes and3 honest C0 quarter-knot refusals; planeD1 has17 successes. Max observed point residual3.76822190084106e-15mm, wallU residual4.440892098500626e-16 and tangent residual6.404745667978754e-15 are local seed observations, not a global certificate. Four real source0 files read/compiled original full Model geometry; separate UV JSON readback was admitted by `validateXYCirclePrismPlaneIntersection`. Eight real partial/touch/coefficient/ID/unknown/getter0/altered-binding refusals retained prior original results. No first build/runtime failure was reported. `periodic:false`, not-certified/topologyCertified:false/solid:false and broader validation **deferred** remain explicit; no GPU pixels or commercial/general intersection claim.

[638 finite-wall axial clipping](https://github.com/barocss/barocss/issues/638) is **planned / assigned** from immutable637. It adds own degree<=2 homogeneous boundary roots, reported brackets/residuals and original-parameter XYZ/dualUV pieces using actual native splitting. Its current scope may refuse unresolved numerical ordering/domain cases; approximate represented endpoints must be labeled, never exact sewn cap topology. No638 build/run pass is claimed. General intersection/trim/Boolean/solid validation and commercial quality remain tracked separately.


## 2026-10-07: own circular-hole plate636 native implementation

Status: **native-implemented; prototype integration and GPU browser proof pending**. [Native handoff](https://github.com/barocss/barocss/issues/636#issuecomment-6032571624): clean `4cc4f08e2f2ffe6623ce0591b15873a1933515ee` from coherent `6e21c6ab711bb7d89899352924b2fa72c0d41638`, five CAD/example paths. Planner checked exact clean head/base/delta, seven selected frozen receipt/DTO hashes and actual final build.exit/demo.exit0. One affected CAD build plus one real --source API/file/mesh flow consumed70 CAD src inputs, without CAD dist or per-demo library build. No external kernel/tessellator was used and no first build/runtime failure was reported.

Usage from the actual native README:

```js
const native = cad.buildOwnPlateCircularHole({
  bodyId: 'plate_body', featureId: 'plate_hole',
  parameterIds: {
    width: 'plate_width', height: 'plate_height', thickness: 'plate_thickness',
    centerX: 'hole_center_x', centerY: 'hole_center_y', radius: 'hole_radius',
  },
  widthMM: 80, heightMM: 40, thicknessMM: 8,
  centreMM: [40, 20], radiusMM: 5,
});
const preview = cad.tessellateOwnPlateCircularHole(native.bundle, {
  context: {
    documentId: 'plate_document', bodyId: 'plate_body',
    documentRevision: 'document_initial', kernelResultRevision: 'kernel_initial',
    topologyRevision: 'topology_initial', taskToken: 'task_initial',
  },
  segmentsPerQuarter: 4,
});
```

`buildOwnPlateCircularHole` returns `{bundle,report}`; preview returns `{mesh,provenance,report}`. Dimensions are safe integers1..10000mm; the inherited native circle radius is **.001..10000mm**, with strict represented clearance from all rectangular sides. There is one contained circular through-hole in a plate at origin/+Z, not arbitrary Boolean. The native bundle retains7 real Surfaces/10 vertices/15 shared edges/9 loops/30 opposite uses, genuine cap rational pcurves and inward cavity wall/seam. Seven face source0 Models write/read/compile actual geometry; owned topology is a separate explicit artifact, not new Part grammar.

The actual initial80x40x8/r5, width100 with unchanged absolute centre/IDs and radius6 runs each generated7 face chunks/256 vertices/128 triangles. Offset-centre run generated7/244/122; sampling2 and8 generated160/80 and448/224 vertices/triangles. Sampling is2..8 per quarter/default4; curved trim display is faceted, original rational circle remains authority. Actual Surface UV/D1 panel normals/sense, incidence, cutout/material and source/file ownership were observed. Five real refused candidates preserved accepted request/native/display/context; a local exact-context example preserved pinned old references and refused rebind into new result. The GPU public resolver/pixels remain635 proof, not established by the native demo.

DTO budgets:64 chunks/4096 aggregate vertices/7938 triangles. Body ID ASCII1..32; feature/parameter IDs1..48, distinct. Native and display acceptance remain separate. Volume/areas are analytic authored-family references only. `geometricValidity:'not-certified'`, `topologyCertified:false`, `solid:false`. No certified solid/manufacturing volume/general intersections/Boolean/persistent naming/commercial parity or fully-validated status. Broader validation is **deferred**; all original evidence/parents/Release remain preserved. Native DTOs were handed to GPU once while immediate633 editor work continues.

[637 own transverse plane-cylinder intersection](https://github.com/barocss/barocss/issues/637) is **planned / assigned** to CAD as the next535 BREP03/04 child from immutable636. It constructs an actual native full section Curve and both genuine plane/wall UV mappings, including rational-parameter/seam handling. Supported affine graph planes and full strictly-contained axial curves only; vertical/partial/touching/general intersections remain unsupported. No637 build/run pass is claimed yet.


## Current owner rule — 2026-10-07: our own CAD and GPU engine; external projects are references only

The owner clarified directly: we are building our own engine. CAD implements our native language/parser/compiler, geometry/topology, constraints, intersections/trims/Boolean operations. GPU displays our own native results. OCP/OCCT/OpenCascade.js/ClassCAD/Impeller/Pascal are **reference material only**, never our product/prototype backend/runtime dependency. All earlier preferred-external-kernel/feasibility/adoption direction below is SUPERSEDED historical planning evidence. Native own-engine628630631 remain valid and integrated; broader commercial capabilities still require our implementation and evidence.

Planner stopped the incorrect635636 external direction immediately. Both Works confirmed clean preparations only: no product edits/commits/builds, OCP import/kernel/subprocess operation, external installation/download or integration. GPU claim635/clean branch and CAD clean branch/helper preparation/evidence are preserved. Source task scope is now corrected: [636 own circular-hole plate](https://github.com/barocss/barocss/issues/636) implements own native rational circle/trimmed cap/wall/shared-edge topology and own tessellation; [635 own-CAD GPU bridge](https://github.com/barocss/barocss/issues/635) consumes only that real native data and maintains exact revision-qualified selection. No external output is wanted. These corrected tasks are assigned, not completed. A bounded analytic cut family is not general Boolean or a solid/manufacturing certification.

The owner asked CAD to reference [Impeller](https://github.com/awv-informatik/impeller); request delivered once. CAD read commit772900e1cf470d16a31187a7fa91163b2b571690: useful parameter/feature/sketch gesture/latest-input lifecycle, while ClassCAD is not reused and exposed kernel algorithms are not claimed from that application. The owner asked GPU to reference [Pascal Editor](https://editor.pascal.app/) and [its repository](https://github.com/pascalorg/editor); request delivered once for coherent tree/selection/transform/camera/command/viewport structure. No external engine/package/runtime is substituted. shadcn UI direction and our own source-first/native ownership remain.

The real own-native geometry/topology/source/evaluator/UV/provenance stays authority. Derived circular trim polygons are mesh approximation, not authored circles; no fakeUV/fakeSurface/shader-only hole. GPU final real flow waits for actual own-CAD636 outputs. ONE affected build/short source run per scope; full unit/reader/packed/parity/repo/gallery/numerical/performance validation remains deferred. Current commercial Part/Assembly/Drawing target, accepted/candidate recovery and stable authored IDs/revision-qualified topology remain; external reference notes634 are not adoption instructions. Saved629, owner tabs/drafts/live626, all original full evidence/render/kiosk and approved Release0.12.2 are preserved.

## 2026-10-07 native source-host checkpoint:628 ->630 ->631 integrated once

All three native Issues are CLOSED / **prototype-integrated** on local develop `6e21c6ab711bb7d89899352924b2fa72c0d41638`. Each original four-path CAD child was reconciled once; original immutable native branch/parent heads and full evidence remain preserved. Planner checked exact task/merge receipts, actual affected build/existing --source demo/source-host command exits0, child path deltas, src graphs and closed Issue status without running another test campaign.

| API / completion | Task | Local merge | Actual task/post seconds | CAD src inputs |
| --- | --- | --- | --- | --- |
| [628 Surface selected Bezier-axis degree](https://github.com/barocss/barocss/issues/628#issuecomment-6031646390) |825de72112c75df45a05616ac2f4b34f934aa561|009731680b9e8bd13d2df386f4f482ab601d6db6|3.124401916 /3.398591833|66|
| [630 independent-weight rational ruled](https://github.com/barocss/barocss/issues/630#issuecomment-6031647300) |067feb32c3f5aac151752fbb5d1861ff6fd6d7f2|b5e49c580b1bdf48c4bcf84b8d4d2b8f7f4775cb|3.096828583 /3.240336208|67|
| [631 explicit Bezier degree matching](https://github.com/barocss/barocss/issues/631#issuecomment-6031648238) |142372bd0e2b61b14b4fa8ac72aa37f1241df37e|6e21c6ab711bb7d89899352924b2fa72c0d41638|3.278989625 /3.197558959|68|

Each exact task and merged head passed its affected CAD library build, original short API/file/5x5 native packet flow and ONE real `/cad.js` source-host adoption of the new API/source0 Model. No dist input/registration inventory gate, parent replay, native correction/runtime failure or unchanged editor rebuild. Per-function usage and limits below remain unchanged. New interactive controls/pixels remain **pending**; these receipts do not prove commercial B-Rep/solids/persistent topology or general multi-span matching.

Existing owner tabs/drafts and live626 checkout remain unchanged; final develop does not automatically replace that live source host. Commercial Part/Sketch/Assembly/Drawing/Recovery design, preserved629 product edits, original editor/native failures, render manifest/kiosk data and approved Release0.12.2 remain. No UI/dependency/general-kernel implementation or browser URL retry. Broader validation is **deferred**, not passed.

634 continues bounded identity/kernel design preparation. Its local OCP file/version metadata and missing examined OpenCascade.js package are feasibility inputs; no import/Boolean/meshing runtime pass is claimed. Supporting632633 remain prepared design candidates, not dispatched or a replacement for the commercial document architecture. Earlier pending/queued text is historical chronology, superseded by the exact integrated receipts above.

## 2026-10-07 owner design refinement: complete commercial CAD, native identity/kernel preparation634

The owner explicitly asks to redesign the editor completely as a commercial CAD program. The latest local GPU design has five target views: Part/feature, Sketch, Assembly, Drawing and Recovery. Primary architecture is authored native language/typed IR, feature/constraint/dependency engine, an explicit precise B-Rep kernel boundary, native topology/provenance, GPU display, revision-pinned instances/mates and drawings, durable native files/recovery and declared exchange subsets. These are **design targets**, not implemented solids/solvers/mates/drawings or commercial readiness. Earlier Box/Circle scene envelope/limits are preserved integration evidence, not the commercial document architecture. Shadcn remains permitted for the full UI; no dependencies or product code were installed during design.

Planner preserved supporting [632](https://github.com/barocss/barocss/issues/632)/[633](https://github.com/barocss/barocss/issues/633) as un-dispatched design candidates, reconciled their body notices and prepared [634 native identity/kernel feasibility](https://github.com/barocss/barocss/issues/634) in existing CAD Work.634 owns two bounded read-only design artifacts: exact current native ID/API mapping and one recommended plate80x40x8 -> radius5 through cut -> width100 rebuild kernel contract. No runtime experiment/install/download/independent reader or broad test campaign. Document/Feature/Sketch/Constraint/Parameter/Body identities are distinct from display labels, revision-qualified topology tokens and transient kernel handles. Assemblies distinguish pinned part definitions from instances/mates; drawings identify source revisions/stale/detached references. No automatic source migration or claimed persistent face matching across Boolean changes.

A backend-independent shape adapter is the canonical direction. OCCT is a preferred **feasibility candidate**, not an adopted/installed/current BaroCSS kernel. The [official OCAF guide](https://dev.opencascade.org/doc/overview/html/occt_user_guides__ocaf.html) describes reference-key data, transactions/history and operation topology evolution; [OpenCascade.js](https://github.com/donalffons/opencascade.js) is the project's own JavaScript/WebAssembly port reference. They support architecture research, not our browser binding coverage, numerical quality or topology identity guarantees.634 must resolve actual API/version/worker-or-existing-local constraints before the next executable kernel feature. Mathematical plate volume witnesses in the plan are planned observations, not actual runtime results.

[631 durable native handoff](https://github.com/barocss/barocss/issues/631#issuecomment-6031428151) is **native-implemented**, clean `74fdd623ce6c223e59d440b39e0e18d59f1a9e94` from630 `93b69f184344c593d09778ccf8a423aea7a63180`. Exact clean head/four owned paths/frozen build.exit/demo.exit/native-head/verification/summary verified. ONE final affected CAD build and ONE source API/file/5x5packet flow passed0;9cases/11guards,16actual627steps,84section point observations,52D1pairs/eight native refused states, actual630 final basis/Model/-0 ownership and no manual normalization passed.68actualsrc/noCADdist/per-demo build; no actual initial build/runtime failure or review/reader campaign. GUI/host/pixels pending. GPU receives631 once after630; queue628->630->631 preserves current commercial design and saved629. Broader validation deferred; not-certified/topologyCertified:false/solid:false.

GPU reported local HTML/SVG/control-link structural checks for the design artifact. Browser verification of the owner file:// tab was denied by URL policy and no workaround was attempted; no browser visual validation pass is claimed. Original full design/native/editor evidence and Release0.12.2 remain preserved. The following earlier checkpoints retain their actual chronological status and are superseded only for future product direction.

## 2026-10-07 native and design checkpoint: rational ruled630 complete; coherent shadcn scene scopes prepared

[630 native handoff](https://github.com/barocss/barocss/issues/630#issuecomment-6031257696) is **native-implemented**, clean `93b69f184344c593d09778ccf8a423aea7a63180` from immutable628 `9087343f7b195d7a77aaaeac45b89d6004c96f28`. Planner checked clean exact head/four owned paths/frozen build.exit/demo.exit/native-head/verification/summary hashes. ONE final affected CAD artifact build and ONE actual --source API/file/5x5packet flow passed0. Eleven cases/10 guards/getter0,99 native point demo/108 reported blend observations,54 SurfaceD1 records/six genuine refused states, complete direct native coefficient/sourceModel/sign ownership and actual621 endpoint/509 orientation/628 consumer passed. Independent quadratic naive Cartesian midpoint difference0.18506593752993405mm is an actual local observation with no minimum threshold/global bound.67 actualsrc/noCADdist/per-demo build; no actual build/runtime failure, extra review/readers or broad campaign. GPU handoff once after628, preserving current owner design. Host/UI/pixels pending; broader validation deferred, periodic:false/not-certified/topologyCertified:false/solid:false.

[631 explicit Bezier degree matching](https://github.com/barocss/barocss/issues/631) is **planned / assigned CAD** from immutable630. Original single-span degree1..3 sections with equal original domain and explicit target2/3 stage actual627 steps, then actual630 same-basis ruled construction. No knot/weight sign normalization or general multi-span repair. Exact original/matched Curve/step/Surface source provenance remains the planned authority; no implementation pass is claimed yet.

The owner explicitly requested a proper editor design and permits shadcn for the complete UI. Actual proposal and annotated layout are local design artifacts, not live installed components. Planner's canonical host-private scene plan now freezes0..4 original Box/Circle documents, qualified object/subelement identity, native XYZ placement separate from dimensions, derived proper rotation[x,z,-y]/inverse picking, original per-native admission/serialization,512KiB scene limit, aggregate4096vertices/7938triangles/64edgepaths/4096edgepoints and one base color. Native docs/IDs stay unchanged. Public canonical CAD collection grammar is not introduced.

[632 empty/mesh GPU viewport](https://github.com/barocss/barocss/issues/632) and [633 React/shadcn coherent scene](https://github.com/barocss/barocss/issues/633) are **prepared design implementation scopes**, not v3:ready dispatches or validated features.632 owns the additive no-fake-packet empty transaction/lifecycle.633 owns private examples/cad-preview React+TS+Vite source/controller/native adapters/qualified display/files/history/components and the sole shared/workspace/dev registration. Existing CAD/GPU src APIs remain framework-independent. Future genuine shadcn components use one Radix backend/resolved version lock, original stable canvas lifecycle and useSyncExternalStore; no dependencies were installed during design.

New scene/Add Box/Add Circle must retain both in one canvas/list, with actual viewport/list selection, selected-only edit/move, accepted source intent Save/Open and bounded20states/8MiB common history. Existing packet concatenation and real Surface Undo/Redo are reused; earlier mode-switch smoke is not proof of this mixed-scene flow. Saved629 and queued628630 remain preserved. General gizmo/control-net/Curve/Surface/Revolve adapters follow inside THIS scene after the first coherent checkpoint. Native commercial503/537/feature/assembly/exchange/measured quality and full validation remain tracked.

UI setup primary references: [Vite](https://ui.shadcn.com/docs/installation/vite), [Radix Field](https://ui.shadcn.com/docs/components/radix/field), [Radix Resizable](https://ui.shadcn.com/docs/components/radix/resizable). These support setup/component planning; they do not certify this editor or turn the SVG sketch into installed UI.

### Native rational ruled Surface630

Status: **native-implemented**, exact host/interactive/pixels pending. Use independent original positive weight rows while retaining an identical original Curve basis:

```ts
import { buildRationalRuledSurface } from '@barocss/cad';
import type { Curve } from '@barocss/cad';
const first: Curve = {
  kind:'curve', id:'section_a', degree:2, knots:[0,0,0,1,1,1],
  controlPoints:[[0,-0,0],[3,4,1],[8,0,0]], weights:[1,.7,1],
};
const second: Curve = {
  kind:'curve', id:'section_b', degree:2, knots:[0,0,0,1,1,1],
  controlPoints:[[0,1,5],[4,6,7],[9,0,5]], weights:[.5,1.8,1],
};
const result = buildRationalRuledSurface(first,second,{surfaceId:'ruled_pair'});
// result.surface: U is original Curve parameter, V[0,1] has degree1.
// result.model/source: accepted actual first+second+Surface source0 Model.
// result.construction/report: direct native rows and actual rational blend/statuses.
```

Equal original degree1..3/poles2..16 and Object.is knots required; weights may differ and remain unscaled. Original domain span must be finite positive,XYZ +/-10000mm,weights1e-6..1e6,three distinct ASCII IDs1..48. Own-data snapshots1024/depth6/arrays64/records8/strings128. Complete original Cartesian coefficients/weight/knot/-0 direct copy, max16x2/32poles and complete three-object Model bit adoption. At V0/V1 original sections reproduce; at fixed U, V follows a straight segment with rational fraction using actual section denominators. It generally differs from uniform Cartesian interpolation. Existing616 equal-weight API remains unchanged and retains its linear case. Constant/coincident/C0 native data is not a regularity/solid certificate; actual D1 arithmetic/C0 refusals remain statuses after source/coefficient admission.

```sh
node examples/cad-nurbs/rational-ruled-surface-demo.mjs --source
```

Actual src imports in memory; no CAD dist/per-demo dependency build. No automatic knot matching/reversal/normalization, general loft/sweep/caps/trims/B-Rep/solid claim.631's degree matching is planned, not yet implemented. New coherent UI design632633 does not make this operation interactive. Broader validation deferred.

## 2026-10-07 native checkpoint: Surface-axis degree628 complete; rational ruled630 assigned

[628 durable handoff](https://github.com/barocss/barocss/issues/628#issuecomment-6031067371) is **native-implemented** at clean `9087343f7b195d7a77aaaeac45b89d6004c96f28`, immutable627 `4d197ef55c1638d142529699afdc78468a10d86d`. Planner checked clean exact head, four owned paths and frozen native-head/verification/final build.exit/demo.exit/summary hashes. Final ONE affected CAD artifact build and ONE actual --source API/file/5x5 native packet flow passed exit0. Eleven cases/9 bounded controls,96 native Surface point/96 D1 demo observations,32 actual621 iso observations,54 constructor D1 query pairs/eight native refused states, full16 strips and complete source0 Model/coefficient/endpoint/domain/knot/sign adoption passed.66 actual src inputs/no CAD dist import/per-demo build. First source flow hit an actual esbuild parse error before cases (missing outer nested weights Array.from closing parenthesis); core-only correction ac33b631 fixed it. Original helper-logs/demo.initial.* exit1/stdout/stderr remains preserved. No extra review/reader or broad validation campaign.

628 was handed to GPU **once** after integrated627; exact host adoption, interactive controls and pixels remain pending. Broad validation **deferred**, not-certified/topologyCertified:false/solid:false. Selected axis single-span1->2/2->3 only; other native degree1..3 axis may retain multi-span/C0. Generated interiors are calculated Float64 values, not general shape/continuity certification. Both domains, ID, selected endpoint rows/columns/weights/-0 and old selected/nonselected knot bits remain original authority.

The owner's actual GPU request to investigate the still-problematic current editor takes priority. GPU is investigating visible selection/Add/Move/workflow/code and retains the629 implementation branch.629 is not completed or canceled; no Planner instruction resumes it ahead of that investigation. Disjoint CAD native work continues, and queued628 integration waits for a coherent owner checkpoint. Existing live Surface626 host/tabs/drafts and full earlier failure evidence remain preserved.

[630 rational ruled child](https://github.com/barocss/barocss/issues/630) is **planned / assigned to CAD**, not implemented yet. `buildRationalRuledSurface(first,second,{surfaceId})` requires equal original degree/pole count/Object.is knot basis while allowing independent original positive weights. U follows the original section domain; V[0,1] interpolates the section homogeneously using actual section denominators. It does not promise uniform Cartesian V blending. Original616 equal-weight API remains unchanged. Planned direct16x2 coefficient net, native three-object source0 Model adoption and ONE final CAD build/source file/packet flow. No automatic basis fitting/elevation/normalization, general loft or commercial certificate. Freeform/B-Rep/trims/intersections/Boolean/feature/assembly/exchange/measured quality stay503/537 backlog.

### Native Surface selected-axis degree elevation628

Status: **native-implemented**, host/UI/pixels pending. Directly authored Surface coefficients are authority; linked feature inputs are not reverse edited.

```ts
import { elevateSurfaceBezierAxisDegree } from '@barocss/cad';
import type { Surface } from '@barocss/cad';
const patch: Surface = {
  kind: 'surface', id: 'weighted_patch', degreeU: 2, degreeV: 2,
  knotsU: [-2,-2,-2,3,3,3], knotsV: [4,4,4,8,8,8],
  controlPoints: [
    [[-4,-0,-0],[-4,3,2],[-4,6,0]],
    [[0,-0,2],[0,3,5],[0,6,1]],
    [[4,-0,0],[4,3,-1],[4,6,0]],
  ],
  weights: [[1,.8,1],[.7,1.6,.9],[1.2,.75,1]],
};
const result = elevateSurfaceBezierAxisDegree(patch, { axis: 'u', targetDegree: 3 });
// result.elevated: 4x3 original-domain Surface; direct U endpoint rows retained.
// result.source/sourceVersion/model: accepted actual whole-Surface source0 Model.
// result.provenance/report: original627 strips, copied bits and real native statuses.
```

Use axis'v' for original V strips. ONE1->2 or2->3 step per call; selected cubic/multi-span/noop/skipped targets refuse. Other axis may be degree1..3 with2..16 poles and native repeated/C0 knots. Planned simultaneous U+V/general multi-span elevation is not implemented. Supported result selected3 or4 poles by other<=16, at most64 poles. ASCII ID1..48, XYZ +/-10000 mm, weights1e-6..1e6; own-data snapshot4096/depth8/arrays64/records8/strings128; both represented original spans finite positive. Native candidate and source0 Model compare completely before adoption. Original endpoint rows/columns and knot/domain/nonselected bits retain -0; generated interior coefficients are calculated rather than bit-retained promises. Native C0/arithmetic derivative refusals remain report statuses, not invented derivatives. Constant coefficients do not certify regularity or display normals.

```sh
node examples/cad-nurbs/surface-bezier-axis-degree-elevation-demo.mjs --source
```

Source mode imports actual src in memory without a per-demo artifact build. Native file/Model validity, tessellation approximation and future raster remain separate. See630 above for the planned additive independent-weight ruled operation; uniform Cartesian blending belongs to616's equal-weight case, not every rational ruled V parameter. Broader validation deferred.

## 2026-10-07 source-host checkpoint: native Curve625/627 integrated; unified Curve editor629 assigned

[625 completion](https://github.com/barocss/barocss/issues/625#issuecomment-6030957105): immutable native `2da3d9dd907214fe4766a2ddb3042a9247317f23`, only four child paths reconciled once after626 as task `b065aa0f962b5f41d078a2ae9ed6f713733cfb12` -> merge `35fe5f63924902dbd15ed1eb2bb01433b09b53c8`. Exact affected CAD build/existing --source demo/ONE short actual source-host native adoption passed pre3.118012042s/post2.875008667s exit0. [627 completion](https://github.com/barocss/barocss/issues/627#issuecomment-6030968193): immutable native `4d197ef55c1638d142529699afdc78468a10d86d`, four child paths reconciled once after625 as task `83898c24b3fe3149e9a666ac94e2218185bbea9c` -> merge `257aca5e59487806be34e8e8e62d18fe7682f541`, same child-only native source flow pre2.630885500s/post2.929983375s exit0. Both CLOSED / **prototype-integrated** native APIs, not yet interactive Curve tools. Original/source/file/Model/point/-0 adoption and actual src graph passed; no dist registration gate, parent/editor campaign or new GUI/raster claim. Planner checked exact receipts and four-path deltas once; broader validation deferred.

Coherent develop257aca... includes626->625->627. Existing live51208 Surface host still serves exact626 checkout; native child integration does not automatically replace an existing owner tab/source host. Old tabs/drafts and full native/editor failure evidence remain preserved.

[629 unified Curve tool](https://github.com/barocss/barocss/issues/629) is **planned / assigned to existing GPU Work**, based on257aca..., not implemented yet. It will expose actual625 XYZ/weight multi-pole editing, actual627 explicitone-step Bezier degree action, original source0 Curve `.css` accepted-only Save/Open, selection/draft/View gates inside existing `/workspace.html#curve`. Curve files store native coefficients/ID/degree/knots/weights/-0, not camera settings; existing Surface projectv1 stays original authority for Surface. Native multi-object/generated/foreign input will refuse without dropping objects or reverse feature edits.

Current GPU edge overlays require accepted Surface mesh packets, so629 adds a narrow GPU-owned standalone sampled-polyline leaf with original camera/options and actual position uploads; no fabricated Surface/triangles/normals. Planned sampleCurve2..64 original parameter samples, at most2 paths/64points each/128total, optional original control polygon and genuine native/display-Float32 distinction. Planned ONE final GPU artifact build and ONE focused source browser/file/pixel flow; no unchanged CAD dependency build. Active CAD628 selected-axis Surface degree implementation remains disjoint. General Curve/Surface degree/refinement/split controls/freeform/feature graphs/assemblies/exchange/measured quality and commercial503 goal remain tracked. No broad validation or commercial/solid certificate.

## 2026-10-07 visible checkpoint: unified native Surface control-net editor626 integrated

[626 completion](https://github.com/barocss/barocss/issues/626#issuecomment-6030910762) is CLOSED / **prototype-integrated**: final task `079652f0e16e881e0ea1e92678f5e380435a2532` -> serial merge `73180d975f18998b80468426947c09d3c9c9ae9d`, frozen base `4cf5bf38c3daa0dbda1d6d2201be9a4302f3909e`. SAME actual source-only focused browser flow passed task11.528230083s/merge11.296671125s exit0; affected GPU artifact build at final merge1.798732292s exit0, no unchanged CAD dependency build. Original native619/source0 Model/tessellation/509 oriented parameter boundaries/GPU position upload and changed pixels, genuine pending-excluding accepted project Save/read/Open, native/display/file refusal retention, view/grid/draft lifecycle, one source1 genuine file observation and selected-pair retention across Apply passed. GL0/errors[], actual SwiftShader; no hardware performance or commercial certificate.

Use [existing Surface tool](http://127.0.0.1:51208/workspace.html#surface): New creates an authored weighted nonplanar3x3 patch; select original U/V pole pair in the left list; stage X/Y/Z mm and weight in Object; Apply at most16 unique pairs atomically using619; Discard removes pending fields; Save writes accepted-only original projectv1; Open strictly recompiles/adopts the actual native file. Grid/Fit/orbit/resize/parameter boundaries retain native/drafts. Direct controls disable for source1, multi-object or unsupported states, preserving their source/project/inspection. No pole Add/Remove/refine/split/degree/drag gizmo or reverse generated-feature editing.

Planner inspected exact final desktop/compact PNGs once and checked final source-host checkout. Fresh supported IAB9 actual pole(1,1) edit Z7/weight1.8 retained selection after Apply; original owner tabs/drafts were not reloaded. Capture and later live edits are separate observations. Original source1 edgeLineage compatibility failure and initial Apply-selection reset evidence/receipts remain preserved. Only known optional own-data edgeLineage is allowed, with native/schema/required/accessor guards retained. Source host serves exact626 checkout; queued625/627 do not automatically become that live checkout. Full procedures: [Surface editor manual](CAD-Manual-Preview-and-Workspace#direct-surface-control-net-editor626). Broader validation remains deferred; commercial/general freeform/trim/B-Rep/solid/precision work stays tracked. Earlier active/pending text below is historical chronology.

## 2026-10-07 native checkpoint: Bezier Curve elevation627 complete; Surface-axis elevation628 prepared

[627 durable handoff](https://github.com/barocss/barocss/issues/627#issuecomment-6030884098) is **native-implemented** at clean `4d197ef55c1638d142529699afdc78468a10d86d`, immutable625 parent `2da3d9dd907214fe4766a2ddb3042a9247317f23`. Planner checked the exact head, clean tree, four owned paths and frozen native-head/verification/build.exit/demo.exit/summary hashes. ONE final affected CAD artifact build and ONE actual --source API/file/small consumer flow passed exit0. Ten cases/11 bounded controls,47 native point and47 actual D1 demo observations,29 constructor D1 queries/four genuine tiny-domain arithmetic refusals,15 original/elevated extrusion Surface point witnesses and one5x5 native UV/packet JSON consumer.65 actual CAD src inputs, no CAD dist import or per-demo dependency build. No actual runtime/build correction occurred. No new verification campaign was run by Planner.

GPU received this child once after already queued625, preserving current626 visible Surface editor work. Exact host integration and interactive degree controls/pixels remain **pending**. General multi-span elevation/continuity reconstruction remains unsupported; local observations are not global shape/tangent/solid certification. Broader validation is **deferred**, not passed. Existing full evidence and approved Release0.12.2 remain preserved.

[628 frozen Surface-axis child](https://github.com/barocss/barocss/issues/628) is **planned / assigned**, not native-implemented yet. `elevateSurfaceBezierAxisDegree(surface,{axis,targetDegree})` uses actual627 per selected-axis strip for ONE1->2 or2->3 step. Only the selected axis must be single-span; the other native degree1..3 axis may retain2..16 poles/multi-span/C0 knots. Planned output is3 or4 selected poles by at most16 other poles (<=64), with original SurfaceID/domains/nonselected coefficients/knot bits and selected endpoint rows/columns/weights/-0 retained through actual whole-net source0 adoption. Native C0/D1 refusal statuses remain separate. Future GUI controls belong in the existing unified Surface tool. General multi-span degree/freeform/loft/sweep/trim/intersection/Boolean/feature-graph/assembly/exchange/measured quality remain tracked under503/537.

### One-step rational Bezier Curve degree elevation627

Status: **native-implemented**; exact host integration and interactive controls pending. The operation directly edits original single-span Curve coefficients; it does not repair linked sketch/meridian/Surface feature inputs.

```ts
import { elevateBezierCurveDegree } from '@barocss/cad';
const curve = {
  kind: 'curve' as const, id: 'weighted_profile', degree: 2,
  knots: [-0, 0, 0, 1, 1, 1],
  controlPoints: [[-0, 0, 0], [3, 4, 2], [8, 0, 1]] as [number, number, number][],
  weights: [1, 0.5, 1],
};
const result = elevateBezierCurveDegree(curve, { targetDegree: 3 });
// result.elevated: original ID/domain, four cubic poles, actual generated weights.
// result.source/sourceVersion/model: accepted literal source0 and compiled native Model.
// result.provenance: direct endpoint, old/new knot and homogeneous interior origins.
// result.report.derivativeObservations: real native evaluated/refused statuses.
```

Explicit1->2 or2->3 only. For1->3, make two explicit calls; cubic/no-op/skipped target and multi-span Curves refuse. Input exactlydegree+1 poles and2*(degree+1) clamps, finite positive represented original domain span; ASCII ID1..48, XYZ +/-10000 mm, native weights1e-6..1e6, own-data snapshot1024 values/depth6/arrays64/records8/strings128. Original endpoints/weights copy with Object.is including -0, old knots remain in order/bits, added clamps use actual domain bits. Interior coefficients use homogeneous Bernstein elevation and divide once by actual positive weight. They are calculated binary64 values, not exact-real or retained-bit claims. Entire native candidate and actual single-Curve source0 Model adopt only after full coefficient/ID/degree/knot/domain comparison.

Run in the native627 checkout without a per-demo CAD build:

```sh
node examples/cad-nurbs/bezier-curve-degree-elevation-demo.mjs --source
```

Source mode uses installed in-memory esbuild and actual src. Native tiny positive domain point/source admission can succeed while endpoint D1 arithmetic refuses; the actual statuses are retained. Constant/coincident coefficients may be admitted without certifying regularity. Generic display normal/Float32 and packet approximations remain independent limits. No general multi-span degree/removal/reduction/fit, continuity/solid certificate or reverse-feature update.

### Planned Surface selected-axis degree elevation628

`elevateSurfaceBezierAxisDegree(surface,{axis:'u'|'v',targetDegree:2|3})` is assigned, **not yet implemented or validated**. It reuses627 across original `[u][v]` strips; selected original degree1..2 must have a single clamped span, target exactlyoriginal+1. Other original degree1..3 axis may retain bounded multi-span/C0 data and2..16 poles. Both represented domain spans must be finite positive. Planned output <=64 poles and source0 whole-Surface Model adoption; direct endpoints/old knots/nonselected domain-degree-knot bits remain authoritative. ONE affected final CAD build and ONE source API/file/5x5 native consumer are planned. General multi-span elevation and GUI degree controls remain backlog. Broader validation deferred.

## 2026-10-07 native checkpoint: original3D Curve edits625 implemented; Bezier elevation627 active

[625 durable native handoff](https://github.com/barocss/barocss/issues/625#issuecomment-6030724749) is **native-implemented**, clean `2da3d9dd907214fe4766a2ddb3042a9247317f23` from immutable624 `1edbbedf4510aaccba2436acddb2f11f7d963bd4`. Four owned CAD/cad-nurbs paths. Final affected CAD artifact build and ONE original --source API/file/edited-Curve extrusion5x5packet flow exit0, frozen native-head/verification/build/demo hashes checked without reruns.12 cases/13 limited controls passed,71 actual native point and35 D1 observations; actual554/621/624 input reuse, all16-pole edits, complete source0 file adoption, shared native coefficient/unchanged bits/equal-value patches/getter0/prior result reuse.64 actual CAD src inputs/no CADdist import-write/per-demo build; historical65 artifact modules are evidence only. No actual native build/runtime correction. MIN_VALUE-domain native point/source remains accepted while four actual before/after endpoint D1 arithmetic refusal statuses are reported separately; no invented tangent or coefficient validity denial.

GPU receives625 once after integrated624 at the coherent active626 Surface editor checkpoint. Exact host integration and interactive arbitrary3D Curve UI/pixels remain **pending**. CAD[627 rational Bezier one-step degree elevation](https://github.com/barocss/barocss/issues/627) is frozen from native625, dispatched once and acknowledged active: single-span original rational Bezier only, explicit1->2 or2->3, homogeneous interior coefficients/direct endpoint bits/original knot-domain identity/source0 adoption. No completed627 SHA/build/demo claim; general multi-span NURBS elevation/removal/reduction/fit/continuity remains backlog. GPU626 direct Surface control-net editor remains active;623 visible Revolve tool is integrated and already notified once. This dated checkpoint supersedes earlier active625 status while retaining history.

Broader unit/readers/packed/archive/parity/repository/package/gallery/workspace/numerical/performance/resource validation is **deferred**, not fully validated/commercial parity. Original coefficient authority/native D1 guards, local/private/source-first/Release0.12.2/inherited render/kiosk/all evidence are preserved. Commercial503 general parts/freeform/B-Rep/intersection/trim/Boolean/detail/feature/constraint/document/assembly/exchange/measured quality remains tracked.

## Use original3D Curve control-polygon edits625 — native implemented

```ts
import { editCurveControlPolygon } from '@barocss/cad';
const accepted = editCurveControlPolygon(curve, { poleEdits: [
  { index: 0, zMM: 2 },
  { index: 1, xMM: 4, weight: 0.8 },
] });
// Use an admitted Curve with at least two original poles.
// accepted.curve/source/model: actual adopted original single-Curve source0.
```

Exactly1..16 unique in-range integer indices, each with at least one explicit xMM/yMM/zMM/weight. Full transaction stages/adopts together; invalid one patch refuses all. Equal-value fields are admitted with actual changed-field count0. ASCII ID1..48/native degree1..3/poles2..16/open-clamped original knots-domain/coords +/-10000mm/weights1e-6..1e6,1024 own-value/depth6 admission remain. ID/degree/knots/count/order/domain and unrequested coordinate/weight bits/-0 remain. Original native serializer/compiler/evaluator and original D1 guards retain authority; derivatives may report actual arithmetic refusal independently from accepted point/source. No weight normalization, snapping/healing, pole/knot/degree operation or reverse update to originating sketch/meridian/Surface/feature inputs. Native constant/coincident data is not a regularity/solid certificate.

Actual command: `node examples/cad-nurbs/curve-control-polygon-demo.mjs --source`. One supported edited Curve's original extrusion/small5x5packet/native UV/ordinary JSON consumer is evidence, not coefficient file authority/raster or global numerical certification. GeometricValidity:not-certified, topologyCertified:false, solid:false; interactive editor integration and broader validation pending/deferred.

---

## 2026-10-07 current checkpoint: native splits integrated; Surface editor626 active

Native [622 Surface split receipt](https://github.com/barocss/barocss/issues/622#issuecomment-6030615290) and [624 Curve split receipt](https://github.com/barocss/barocss/issues/624#issuecomment-6030634527) are CLOSED/**prototype-integrated native APIs**.622 task `c2f6de014f3f5e7bb60d65533189b5ba89585284` -> local merge `4703bcbd139e80d9dc4b754e897fe51af91784b7`, exact pre2.711970s/post3.206814s exit0.624 task `2c8b74a833c96dfd285676f0d771af3cdc5580c9` -> coherent merge `4cf5bf38c3daa0dbda1d6d2201be9a4302f3909e`, pre2.605946s/post3.212542s exit0. Each immutable child delta reconciled once: affected CAD artifact build, original --source API/file/consumer demo and one actual source-host child-pair Model adoption passed. Four owned delta paths each; no module inventory/parent tests/frontend campaign. Original source0/retained bit/original-domain/shared coefficient/D1 guard limits from the function manuals remain. This native integration does not complete interactive split/trim/topological sew/solid or numerical certification.

GPU[626 direct NURBS control-net editor](https://github.com/barocss/barocss/issues/626) is frozen from coherent `4cf5bf38c3daa0dbda1d6d2201be9a4302f3909e`, dispatched once to the existing Work and acknowledged active. It upgrades the existing `/workspace.html#surface` Tool with actual619 direct X/Y/Z/weight pole edits for a supported single original source0 Surface, useful nonplanar rational quadratic seed and existing strict `barocss-cad-project` version1 accepted-source Save/Open. Planned usage: select original U/V pole pair, stage Object coordinates/weight across up to16 unique pairs, Apply/Discard, genuine accepted project file Save/Open. Existing source1/multi-object inspection/projects remain supported with direct-net controls unavailable when unsupported; no silent feature reverse-write/object drop/schema or separate modelling page. Original509 four parameter boundaries, accepted/native/draft/view transactions and actual GPU packet/upload remain authority. No completed626 controls/actual browser result claimed yet.

CAD625 general3D Curve pole/weight authoring remains active, no final native/build/demo receipt.623 Revolve editor remains prototype-integrated and already notified once; current live51208 verify-623 checkout is not automatically the new native/editor626 checkout. Preserve existing owner tabs/drafts, all full evidence/Release0.12.2/inherited render/kiosk/source-first package entries. Broader units/readers/packed/archive/parity/repository/package/gallery/workspace/numerical/performance/resource validation is **deferred**, not fully validated/commercial parity. Local/private development only. Commercial503 general parts/freeform/B-Rep/intersections/trims/Boolean/detail/feature/constraint/document/assembly/exchange/measured quality remains tracked.

---

## 2026-10-07 checkpoint: unified Revolve editor623 integrated; Curve split624 native;625 active

[623 visible editor receipt](https://github.com/barocss/barocss/issues/623#issuecomment-6030572486) is CLOSED/**prototype-integrated**. Task `bf716b43094fac8bf9bf64c25ba3ef21a358ae2f` from `3ef562bcbdeb1391254fd1cb94297437a3b68b80` -> local merge `77c99c723095031004fef399a345fc0ce06bab8d`. The same ONE actual source-native-file-upload-pixel browser flow passed task12.936885s/merge12.944233s exit0; final affected GPU artifact build passed at merge0.973516s, with unchanged CAD dependency not built. Real original612 document/613 Surface-preview/native GPU upload, edited pixels, genuine authored Save/Open/IDs/knots/fixedY-0, invalid-native versus valid-native Float32 display refusal retention, pending/view/dirty guards and one adjacent Box switch passed.19 actual GPU and61 CAD src inputs, GL0/errors[], actual SwiftShader; no dist prebuild/module inventory/parent or full-editor campaign. Original JSON-normalized expected-file witness lost -0; comparison corrected to actual native snapshot/signs, first failure evidence retained without native/schema healing. Final desktop/compact images inspected once. Fresh supported tab7 applied pole2 radius9mm/weight1.4 with original -0/IDs/knots retained, prior owner tabs/drafts not reloaded.

Usage: open [the unified editor Revolve tool](http://127.0.0.1:51208/workspace.html#revolve), select a meridian pole in the left list, stage radius(mm)/Z(mm)/weight(dimensionless) in Object, then Apply or Discard. Multiple selected-pole changes stage in one original612 transaction. Save downloads accepted authored meridian/feature data and excludes pending edits; Open strictly parses actual bytes and recomputes original Surface/packet/upload before adoption. View U1..2 per original meridian span/V2..8 per quarter, orientation, Fit/orbit/zoom/resize/parameter boundaries retain native and pending edits. Exactly three parameter boundaries, not B-Rep edges. Supported geometry is an open full-turn global-Z Surface with positive-radius XZ meridian; no caps/axis/apex/partial sweep/general axis/solid certification/pole add-remove/viewport picking/gizmo/history/mixed-scene persistence. Current live host PID21495/verify-623 serves the merge; it does not imply later queued native APIs are already on this live checkout. [Detailed actual tool manual](CAD-Manual-Preview-and-Workspace#unified-native-revolve-surface-editor623).

[624 native handoff](https://github.com/barocss/barocss/issues/624#issuecomment-6030571968) is **native-implemented**, clean `1edbbedf4510aaccba2436acddb2f11f7d963bd4` from immutable622 `7d4d9897693d8cd2854a44954d09517fc0eb946e`, four owned CAD/cad-nurbs paths. Final affected CAD build and ONE actual --source API/file/curved-pair extrusion5x5packet flow exit0:11 cases/10 limited controls,66 native point/66 child D1 observations, actual554/621/617 inputs, near15->16 and full16 C0, shared endpoint bits and actual two-Curve file Model adoption, native-valid unsafe617/overflow/getter0/caller reuse.63 actual CAD src inputs/no dist import-write/per-demo build; historical64 artifact modules are evidence only. Native-head/result/build/demo frozen hashes checked, no reruns or actual runtime/build correction. Native622->624 handed GPU once at coherent623 checkpoint; exact host integration and UI/pixels remain pending.

CAD[625 original3D Curve pole/weight edits](https://github.com/barocss/barocss/issues/625) is frozen/dispatched once from immutable624 and active. Planned editCurveControlPolygon stages1..16 unique arbitrary3D native pole edits, preserves unrequested ID/degree/knots/domain/coefficient bits and adopts actual source0. No final625 native/build/demo result is claimed. This dated entry supersedes earlier active/pending623/624 entries while preserving implementation history. Broader validation remains **deferred**, not fully validated/commercial parity. Local/private/Release0.12.2/inherited files/full evidence and commercial503 general freeform/B-Rep/trim/intersection/Boolean/feature/constraint/document/assembly/exchange/measured quality backlog remain.

## Use original Curve parameter split624 — native implemented

```ts
import { splitCurveAtParameter } from '@barocss/cad';
const pair = splitCurveAtParameter(curve, {
  parameter: 0.5, lowerCurveId: 'lower_curve', upperCurveId: 'upper_curve',
});
// Original Curve domain must strictly contain0.5.
// pair.lower / pair.upper retain increasing original subdomains.
// pair.source / pair.model contain exactly two admitted child Curves.
```

One strictly interior original parameter; original/lower/upper IDs distinct ASCII1..48. Native degree1..3/poles2..16/coords +/-10000mm/weights1e-6..1e6 and original open-clamped admission remain. Actual617 refines to degree multiplicity, or already-C0 directly copies without zero insertion. Required refinement over16 or unsafe original617 arithmetic rejects the complete split. Children directly retain the shared refined pole/weight and knot/coefficients bits; newly requested clamps versus inherited cut-zero signs are reported honestly. Both child Curves stage/admit and source0 adopts only after full actual Model/bit/order/domain comparison. Native C0 interior D1 refusal versus child one-sided endpoint D1 remains explicit. No reverse feature/meridian/Surface input repair, curve trim/topological sew/G1/G2/global bound certificate.

Actual command: `node examples/cad-nurbs/curve-parameter-split-demo.mjs --source`. Existing curved-child extrusions/small5x5 packets demonstrate a real downstream native consumer with actual UV positions/ordinary JSON. They do not establish UI/pixels or authored packet persistence. Broader validation deferred.

---

## 2026-10-07 native checkpoint: Surface split622 implemented; Curve split624 active

[622 durable native handoff](https://github.com/barocss/barocss/issues/622#issuecomment-6030449513) is **native-implemented**, clean `7d4d9897693d8cd2854a44954d09517fc0eb946e` from immutable621 `be2b3f484351898fcdc627f4b3be414dcfa2d0bf`. Four owned CAD/cad-nurbs paths, final affected CAD artifact build and ONE original `--source` API/file/child-pair packet flow exit0. Actual12 cases/11 limited controls passed:216 point,216 child D1 and60 original621iso/509 opposite-oriented shared-boundary observations; full16x16 already-C0 and near15x16 refinement, actual619/620 inputs, native-valid unsafe refinement/refinement-overflow refusal/getter0/caller reuse.62 actual CAD src inputs, no CAD dist imports/writes/per-demo build; historical63 artifact modules remain evidence only. Exact head/result/build/demo frozen receipt hashes checked, no reruns. No native runtime/build failure occurred.

GPU receives622 once after integrated621 at the coherent active623 editor checkpoint. Host integration and interactive Surface split/pixels are **pending**. GPU623 remains the active unified meridian/revolve editor claim; CAD[624 original Curve parameter split](https://github.com/barocss/barocss/issues/624) is separately frozen/dispatched once from native622 and acknowledged active.624 reuses actual617 insertion/direct-copy semantics and emits one two-Curve source0 Model with distinct IDs and increasing original subdomains. No completed624 native SHA/build/demo is claimed. Broader validation is **deferred**, not fully validated/commercial parity. Original coefficient data and one-sided child versus original/refined interior D1 guards remain honest; no trim/sew/topological edge/G1/G2/solid/global error certificate. All previous full evidence/local-private/Release0.12.2/inherited files are retained.

## Use original Surface split622 — native implemented

```ts
import { splitSurfaceAtParameter } from '@barocss/cad';
const pair = splitSurfaceAtParameter(surface, {
  axis: 'u', parameter: 0.5,
  lowerSurfaceId: 'lower_patch', upperSurfaceId: 'upper_patch',
});
// For a surface whose original U domain strictly contains0.5:
// pair.lower / pair.upper: admitted original-parameter child Surfaces.
// pair.source / pair.model: actual source0 Model, exactly two children.
```

One explicit original U or V strictly interior finite cut. Original and two child IDs must differ, ASCII1..48. Native degrees1..3/grids2..16 per axis/max256 poles, coordinates +/-10000mm/weights1e-6..1e6 and original clamped/multiplicity/domain admission remain. Required actual620 refinement reaches selected degree multiplicity; already-C0 directly copies the admitted net without a zero-insertion call. Refined axis over16 or unsafe arithmetic refuses the whole operation.

Children directly copy the same cut control row/column, weights, retained knots/degrees/nonselected domain and original outer endpoint bits. One new endpoint clamp per child uses the requested scalar; actual inherited cut endpoint +/-0 signs may differ and are reported, not normalized. Both children stage/admit and the actual two-Surface source0 compile adopts only after complete native bit/order/domain comparison. Original/refined C0 D1 query may refuse while child endpoint one-sided D1 is available. Matching point and621iso/509 opposite-oriented boundary observations are local evidence, not a sewn boundary or continuity certificate. Splitting generated data does not reverse-update meridian/ruled feature inputs.

Actual source command: `node examples/cad-nurbs/surface-parameter-split-demo.mjs --source`. Two supported child5x5 packets consume existing tessellateSurface/validator with actual native UV positions; ordinary packet JSON is display evidence. UI and raster stay pending; broader validation deferred. General trimmed/freeform/solid modelling remains the commercial503 backlog.

---

## Current checkpoint 2026-10-07: native Surface tools integrated; unified revolve editor623 active

This dated checkpoint supersedes earlier pending/active status entries below; retain those entries as implementation history.619/620/621 are CLOSED and **prototype-integrated native APIs**, after616/617, on coherent local merge `3ef562bcbdeb1391254fd1cb94297437a3b68b80`. Each immutable child delta was reconciled once. Affected CAD artifact build, the child's original `--source` demo and one actual source-host API adoption passed at task and merge. No dist inventory gate, parent suite or frontend campaign was run.

| Native feature | Task SHA | Local merge SHA | Actual pre / post run |
|---|---|---|---|
| [619 receipt](https://github.com/barocss/barocss/issues/619#issuecomment-6030293827) | `da4211f01fd3491261ceeeee33a0770b1c753c4c` | `4d96dcc021ffce69968dc1b6f331b85822901aba` | 2.550831s / 3.135921s, exit0 |
| [620 receipt](https://github.com/barocss/barocss/issues/620#issuecomment-6030312282) | `9f268eef68ccbab8f3cec65b3cd541b312838543` | `c677128fd63519975cdd49cd1656a1673e6e7cfe` | 2.614515s / 3.172143s, exit0 |
| [621 receipt](https://github.com/barocss/barocss/issues/621#issuecomment-6030338232) | `4fc3d2327628a0c1b769d05bf66cfe1275b0ae3b` | `3ef562bcbdeb1391254fd1cb94297437a3b68b80` | 3.162533s / 2.722599s, exit0 |

Native usage remains the documented original API:619 `editSurfaceControlNet(surface,{poleEdits})` edits1..16 unique pole pairs atomically;620 `insertSurfaceKnot(surface,{axis,knot,insertions})` refines one strictly interior U or V knot using actual617 strips;621 `extractSurfaceIsoCurve(surface,{fixedAxis,parameter,curveId})` returns the increasing original varying-parameter Curve. Source0 adoption, retained coefficient bits and original math/D1 guards remain authority. Degree1..3, grid axes2..16/max256 poles, finite coordinates within +/-10000mm and weights1e-6..1e6 remain native limits. Generated/refined data is not a reverse update to meridian/ruled feature inputs.621's internal basis export does not alter the math body or add basis to the package index; all ten previous public math exports remain. These APIs have no completed interactive Surface editing, trim/sew, solid or global error certificate.

[623 native meridian/revolve editor tool](https://github.com/barocss/barocss/issues/623) is frozen from this exact coherent base, dispatched once to the existing GPU Work and acknowledged active. It uses actual612 authored meridian feature files and613 native Surface preview inside the existing615/618 source-first unified editor. Planned usage: choose Revolve, select an original pole, stage radius/Z/weight changes, Apply, then genuine accepted authored Save/Open. The primary seed is a curved rational quadratic meridian; three paths are parameter boundaries. No completed623 controls or browser results are claimed yet. Existing618 Add/Move XY/selected properties/wheel zoom remains prototype-integrated; original owner tabs/drafts and live51208 verify-618 server are preserved.

CAD[622 original Surface parameter split](https://github.com/barocss/barocss/issues/622) remains active from native621 `be2b3f484351898fcdc627f4b3be414dcfa2d0bf`; no final build/run/native SHA is claimed. Source-first local package imports and existing `pnpm dev:cad` remain the development path.623's checkpoint is an affected GPU artifact build and ONE focused actual source-native-file-upload-pixel browser run, without rebuilding unchanged CAD dependencies per edit.

Broader unit/readers/packed/archive/parity/repository/package/gallery/workspace/numerical/performance/resource validation is **deferred**, not passed. No fully-validated or commercial-parity claim. Commercial503 parts, freeform, B-Rep/intersections/trims/Boolean/detail/feature/constraint/document graphs/assemblies/exchange/measured quality remains tracked. All work is local/private experimental; Release0.12.2, inherited render manifest/recordings and all prior full evidence remain preserved.

---

## Use original Curve knot insertion617 — native-implemented

[Native617](https://github.com/barocss/barocss/issues/617#issuecomment-6029883628) is clean `d8627a0cce75ac8e931ae5f52a672f0a36409cce` from616. Final affected artifact build and ONE actual source API/file flow passed, exit0; integration after616 and unified control-polygon UI are pending. It refines the original rational Curve control polygon through homogeneous insertion while retaining its original ID, degree and parameter domain.

```js
import { insertCurveKnot } from '@barocss/cad';

const original = {
  kind: 'curve', id: 'line', degree: 1,
  knots: [-2, -2, 3, 3],
  controlPoints: [[-0, 0, 0], [6, 3, 2]], weights: [1, 1],
};
const result = insertCurveKnot(original, { knot: 0, insertions: 1 });
// result.original: admitted original coefficients, not mutated.
// result.refined: same original ID/degree/domain, three poles and one added knot.
// result.source/sourceVersion/model: real adopted source0 and compiled Curve.
// result.provenance: unchanged index mappings and actual insertion steps/alpha.
// result.report: counts/multiplicity/domains, guarded knots and point observations.
```

Run the actual native demo from its checkout with existing installed dependencies:

```sh
node examples/cad-nurbs/curve-knot-insertion-demo.mjs --source /tmp/barocss-curve-refinement
```

The demo transforms src/index.ts with installed esbuild in memory write:false.58 CAD source inputs, no CAD dist imports/writes and no per-demo library build. The separate final artifact checkpoint used existing pnpm --filter @barocss/cad build:library once; isolated checkout tooling can use existing REPO_DEPS_ROOT. Historical59 emitted artifact modules do not create a per-source-edit registration requirement.

Limits: original degree1..3, final poles<=16, ASCII ID1..48, finite coordinates within +/-10000mm and native positive weights1e-6..1e6. Requested knot is strictly inside the actual original parameter domain; insertions integer1..3 and final numeric multiplicity<=degree. No endpoint insertion, automatic snap/rebase, degree raise, weight normalization or resampling. Mathematical knot equality counts +0/-0 together; untouched old knot/pole/weight bits are copied directly. Newly generated coefficients follow actual binary64 homogeneous interpolation and full native finite/range admission. Repeated insertion retains homogeneous state across steps. Unsafe/nonfinite denominators and native output range failures are refused without repair.

The actual six-case demo covered original554 rational quarter, quadratic/cubic/line, signed-zero existing/repeated knot and15-to16 pole refinement, with56 observed original/refined points,38 smooth native D1 witnesses, full original/source-file coefficient adoption and unaffected bits. Original610 and616 consumers retained45/25 observed Surface points with compatible refined basis.13 bounded refusals include a native-valid1e308 unsafe denominator case and getterCalls0; inputs/prior results remain reusable. These observations are not a global numerical error bound. Conservative native guards can refuse D1 at a newly inserted degree-multiplicity knot even when shape is preserved; no continuity certification or guard relaxation is added. GeometricValidity:not-certified, topologyCertified:false and solid:false remain explicit.

No general knot removal/degree operations, Surface refinement, general loft compatibility, control-net UI or certified solid is completed. Broader reader/parity/numerical/performance/resource/workspace validation is deferred. [619](https://github.com/barocss/barocss/issues/619) is the next assigned direct Surface coordinate/weight transaction, not an implemented operation yet.

## Current native preview integration613

[613 exact integration](https://github.com/barocss/barocss/issues/613#issuecomment-6029873858) task `6508a36533188dcc753cb440c9bee3926cc61ba4` -> merge `309f88385e65eda4243f69694a86f4643bdcb3fb` passed original affected build/demo/actual source-host API before/after, exit0.613 is now CLOSED/prototype-integrated as the original native Surface/packet/three-parameter-boundary API. The existing usage below applies to the integrated source graph. Editable meridian/files/raster consumer remains separately prepared, deferred while direct owner618 zoom/selected properties is active. No caps/solid/full PART03 claim.

## Use compatible original two-curve ruled Surface616 — native-implemented

[Native616](https://github.com/barocss/barocss/issues/616#issuecomment-6029703554) is clean `141ee972a8347cb5f666895cc1653e5adfc5f39d` from613. The exact affected artifact build and ONE actual source API/file demo passed, exit0. GPU received the child once for serial integration after613; exact host integration and unified-editor consumer remain pending. It builds a ruled Surface between two separate original 3D rational Curves with the same authored basis.

```js
import { buildCompatibleRuledSurface } from '@barocss/cad';

const first = {
  kind: 'curve', id: 'skew_first', degree: 1,
  knots: [-2, -2, 3, 3],
  controlPoints: [[-0, -0, -0], [5, 2, 1]], weights: [1, 1],
};
const second = {
  kind: 'curve', id: 'skew_second', degree: 1,
  knots: [-2, -2, 3, 3],
  controlPoints: [[1, 3, 2], [4, -1, 8]], weights: [1, 1],
};
const result = buildCompatibleRuledSurface(first, second, {
  surfaceId: 'ruled_surface',
});
// result.first/second: original adopted sections; result.surface: actual native Surface.
// result.model: two original Curves and the Surface compiled from source0.
// result.source/sourceVersion: actual literal source0 for file write/read/compile.
// result.construction.rows: original section/pole-to-Surface row bindings.
// result.report: domains, counts, guarded knots and finite point observations.
```

Use the actual native demo from the native616 checkout, with already installed dependencies available:

```sh
node examples/cad-nurbs/compatible-ruled-surface-demo.mjs --source /tmp/barocss-ruled-native
```

The demo reads src/index.ts through installed esbuild in memory, resolves original .js-to-.ts source imports, and records its real input metafile. It never imports/writes CAD dist or invokes a dependency library build. In an isolated checkout lacking visible installed tools, REPO_DEPS_ROOT points to the existing integration dependency root; no dependency installation is needed. The separately recorded final artifact build used pnpm --filter @barocss/cad build:library once. GPU615 owns complete editor/source-host/live-edit development, and this native demo does not prove that host checkpoint.

Both sections require the same degree, pole count, ordered knots and weights by Object.is. Common shifted U domain is retained; V0..1 interpolates sections. Degree1..3, poles2..16, finite coordinates within +/-10000mm, native weights1e-6..1e6, three distinct ASCII IDs1..48. Exact own-data options/inputs, no getters or unknown fields. Coordinates can be arbitrary 3D; sections need not share a plane. No automatic knot/degree/weight alignment, normalization, reversal, fitting or resampling. Even a +0/-0 common-knot mismatch is explicitly refused under this coefficient compatibility contract.

Each Surface row pairs the two original poles and common original weights. The original evaluator observes Cartesian section interpolation at V0,0.5,1, with bounded knot/end/span-midpoint samples. The actual seven-case demo also compared smooth native D1, original oriented parameter boundaries, actual translated-section extrudeCurve equality, caller/prior-result reuse and complete real source-file coefficient/ID/-0 adoption. Existing boundary extraction reverses v-max/u-min parameter direction; use its real mapping. Parameter boundaries are not certified topological edges. Sampled1e-7mm observations are not global accuracy bounds.

Coincident native sections were accepted as parametric data and yielded a singular section direction, without invented normals or a regularity/solid claim. GeometricValidity:not-certified, topologyCertified:false, periodic:false and solid:false remain explicit. Native-readable construction source/provenance is available; a new authored project/feature file schema, editable two-section UI and raster packet are not supplied by this constructor. Broader numerical/exchange/resource/parity validation is deferred. Future native selection/pole/file consumption belongs inside unified editor615, not another standalone page.

[617](https://github.com/barocss/barocss/issues/617) is the next assigned original rational Curve knot-insertion operation. General compatibility, knot removal/degree operations, loft/sweep/caps/trims/B-Rep/Boolean/assemblies and measured numerical quality remain backlog.

## Use original revolve Surface preview613 — native-implemented

[Native613](https://github.com/barocss/barocss/issues/613#issuecomment-6029399064) is clean `394089d811794b6e4cecec4bbfdd644d7c3230ad` from612. Affected CAD build and ONE actual `z-axis-revolve-preview-demo.mjs` passed, exit0, in the native613 checkout. Host integration, source-first editor consumption and actual raster UI are pending. The existing610 construction and612 authored meridian remain the authorities.

```js
import { tessellateZAxisRevolvedSurface } from '@barocss/cad';

const meridian = {
  kind: 'curve', id: 'meridian', degree: 1,
  knots: [0, 0, 1, 1],
  controlPoints: [[4, -0, 0], [4, 0, 6]],
  weights: [1, 1],
};
const display = tessellateZAxisRevolvedSurface(meridian, {
  surfaceId: 'revolved_surface', meshId: 'revolve_mesh', revision: 0,
  segmentsPerMeridianSpan: 2, segmentsPerQuarter: 4,
  orientation: 'forward',
});
// display.native: actual original610 construction/source/Model/Curve/Surface.
// display.packet: original PreviewPacket0; display.panels: UV/range/normal bindings.
// display.boundaryPaths/provenance: exactly three parameter boundaries.
// display.report: counts, sampled bounds, domains, options and actual limits.
```

The actual cylinder fixture above has32 panels/128 vertices/64 triangles and17/17/3 path points. U sampling splits every distinct original meridian knot span before subdivision1..2; V splits original circle quarters before subdivision2..8. Each four-vertex panel has one strictly interior native midpoint-D1 normal. Forward uses du cross dv; reverse changes the normal and triangle winding. These names do not certify global outward orientation. C0 point evaluation remains valid; D1 is not queried at guarded knots. The two endpoint rings retain distinct roles and one meridian seam retains both V0/V4 UV bindings. These are parameter boundaries, not invented Edge/Face/coedge incidence.

Maximum15 meridian spans *2 U cells *32 V cells gives960 panels/3840 vertices/1920 triangles; ring paths have at most33 points and the seam31. Original610 degree1..3/poles2..16/positive-radius XZ/full global-Z/native weight limits apply. Surface ID1..48, mesh ID1..64 distinct from native IDs, revision0..2147483647, exact own-data options. Bounds are sampled vertex extrema, not a guaranteed bound on the unsampled rational Surface. Periodic:false, certified:false, topologyCertified:false, geometricValidity:not-certified and solid:false remain explicit.

Native and represented world-Float32 triangles must retain finite nonzero area/winding; collapsed subdivisions or unsafe normals refuse display. Three actual native-valid display refusals were separately evaluated and saved/reopened through610/612 in the demo. Keep the authored meridian/accepted native state when display fails; a display refusal does not revoke native-file validity. Packet/provenance JSON is ordinary numeric display evidence and cannot replace the signed-zero-preserving authored612 file or original source0 authority.

The actual demo covered eight native cases, original parameter/point/D1/panel/winding bindings, actual612 edited input, maximum counts, actual source0 file compilation and packet/provenance readback. Ten bounded option/input controls and three native-valid display refusals passed. Broader numerical/resource/reader/parity validation is deferred. GPU received the exact native child once; editable pole/file controls and real source-to-pixel use belong inside unified editor615. No new standalone modelling page is planned.

[Next616](https://github.com/barocss/barocss/issues/616) is an assigned compatible two-original-curve ruled Surface constructor, not completed general loft functionality. [Current editor/source-first priority](CAD-Manual#owner-priority615--one-editor-and-source-first-local-development).

## Authored revolve612 — prototype integrated locally

[612 integration](https://github.com/barocss/barocss/issues/612#issuecomment-6029228024): native `293e6473e09863732479f51ec6ac94dea56718ab` -> task `7a0db528bab7f5685a7e16583a0a50249317c179` -> local merge `e088e7b476874ba1394badf1b9c67d480b1001a6`, after610. Exact affected CAD build, actual authored pole/native/source-file demo and ONE focused original host API import passed pre6.794951208s/post7.27200525s exit0.56 served proposal modules/55 runtime.612 is CLOSED/prototype-integrated. [Native usage and actual limits](CAD-Manual-Feature-Documents#use-authored-revolve-document612--native-implemented) now also apply on the current host. Full-turn global Z, authored positive-radius XZ Curve and unique1..16 pole radius/Z/weight edits preserve original IDs/knots/count/order/fixedY/-0; accepted authored-only files recompute sole610 geometry. No editable revolve GUI/caps/face/shell/solid certificate or full PART-03 completion.

CAD613 original knot-span/D1 preview remains active. GPU received [614 graph0 signed-zero input/file follow-up](https://github.com/barocss/barocss/issues/614) once from exact612 after becoming free. Current old circle graph0 finite reader uses the same HTML valueAsNumber pattern that caused the corrected611 capture defect.614 first records an actual old-route/native/genuine-file witness, then makes a minimal correction only if loss is demonstrated. No actual old-route failure is claimed yet; other workspace audits are outside scope. Next visible revolve editor waits for real613 packet/boundary evidence. Useful follow-ups:614 capture/files;613 native preview; visible meridian pole/file consumer;547 XY sketch;548 interactive circle/quarter authoring. Broader validation deferred, original full evidence preserved; commercial B-Rep/Boolean/detail/graphs/NURBS/exchange/assemblies and measured quality remain tracked. Local/private/Release0.12.2 unchanged. Earlier sections preserve chronology.

## Original revolve610 — prototype integrated

[610 integration](https://github.com/barocss/barocss/issues/610#issuecomment-6029177429): native `228537e3128769481a7b0ff423ec2ff68ee959c0` -> task `ca738b94ff174af1f1581a948ab5334ab3853326` -> local merge `79adc25584fa06373c4218b912b5f68c2b148a6b`, after visible611. Exact affected CAD build, original native/source-file demo and ONE focused original host API import passed pre7.111485333s/post6.653905791s exit0.55 served modules match original proposal/54 actual runtime modules. The initial host witness omitted required sourceVersion:0 for compileCadModel; consumer call corrected, original native math/source unchanged and initial receipt/log/artifacts retained.610 is CLOSED/prototype-integrated, with original Curve/Surface construction and source file recompilation available. No revolve GUI/caps/shell/solid certificate or full PART-03 completion.

612 native293e6473e09863732479f51ec6ac94dea56718ab has been handed to GPU once for the next serial integration; its exact final host receipt remains pending.613 preview contract is dispatched to CAD. The current visible prototype remains611. Broader validation deferred; prior full evidence and local/private/Release0.12.2 boundaries preserved.

## Authored revolve612 native completion and next preview613

[612 native handoff](https://github.com/barocss/barocss/issues/612#issuecomment-6029143286): clean `293e6473e09863732479f51ec6ac94dea56718ab` from immutable610 `228537e3128769481a7b0ff423ec2ff68ee959c0`; four CAD/cad-nurbs paths. Exact committed affected CAD build and ONE actual native document/pole/source/file demo exit0,10 cases/27 limited refusals. Original cylinder/frustum/rational quadratic/cubic/decimal meridians, atomic two/three-pole and full16-pole edits, complete actual610 equality, shifted original domains, explicit meridian pole-to-Surface row bindings and genuine authored/source file readback passed. No runtime correction required.56 built modules/new z-axis-revolve-document.js and index registration proposal supplied. Native-implemented; GPU received612 once for serial integration after610. Host integration/Issue closure and editable GUI remain pending.

[613 original revolved Surface preview](https://github.com/barocss/barocss/issues/613) is frozen and dispatched once to existing CAD from immutable612. Original610 construction/point/D1, every positive meridian knot span and circle quadrant feed native midpoint-D1 panels and THREE original parameter-boundary paths. No fabricated topology edge IDs. U1..2 per span/V2..8 per quarter bounds3840 vertices/1920 triangles; actual existing GPU packet maximum4096 vertices and64-point/path limit motivated the contract.613 is assigned implementation, not completed preview or GUI. GPU continues610->612; visible611 radius editor remains integrated. Five useful follow-ups:610 integration,612 integration,613 preview/next visible consumer,547 visible XY sketch,548 circle/quarter drawing. Broader validation deferred; general commercial B-Rep/Boolean/detail/graphs/NURBS/exchange/assemblies and measured quality remain tracked. Local/private/Release0.12.2 unchanged; earlier entries preserve chronology.

## Original full-turn Z-axis revolve610 — native implemented

`buildZAxisRevolvedSurface(meridian, {surfaceId})` accepts one strict original positive-radius XZ Curve. Use the actual built CAD module:

```js
import {buildZAxisRevolvedSurface, compileCadModel}
  from './packages/barocss-cad/dist/index.js';
const meridian={kind:'curve',id:'cylinder_meridian',degree:1,
  knots:[0,0,1,1],controlPoints:[[4,0,0],[4,0,6]],weights:[1,1]};
const result=buildZAxisRevolvedSurface(meridian,{surfaceId:'cylinder_wall'});
// result.source is actual generated literal native source0.
// Write/read that string, then compileCadModel(text,{sourceVersion:0}).
```

The original meridian is U and actual554 full-circle angular basis is V0..4. Adopted Curve/Surface/Model comes from actual source0 compiler. The tensor product preserves original radius/z poles, knots/domain, degree and weights; IDs remain stable on explicit rebuild. Result includes native source, model/surface/meridian, construction and actual endpoint/seam/boundary observations. Generated geometry source is separate from a future authored feature document.

Limits: degree1..3,2..16 poles; each[r,0,z] with r0.001..10000mm/z±10000mm; weights1e-6..1e6, valid clamped original knots/interior multiplicity<=degree and nonempty domain; distinct ASCII IDs1..48. Native product-weight floor can reject an otherwise admitted meridian; no normalization or healing. Strict own data1024values/depth6/array64/record8/string128. Full rotation about global Z only. Axis/apex/off-plane/constant meridian rejects. Repeated knots retain existing native D1 guard; no derivative invented at C0 interior knots. Seam closure observations do not imply periodic/topological certification.

Clean native `228537e3128769481a7b0ff423ec2ff68ee959c0`; [handoff](https://github.com/barocss/barocss/issues/610#issuecomment-6028990502). Actual cylinder, shifted-domain frustum, rational quadratic/cubic, piecewise line and signed-zero decimal meridians passed six cases.117 point/198 native D1 product-rule witnesses, actual complete source-file write/read/compile, same-ID radius/z/weight rebuild and17 limited controls/getter0/prior-output reuse. Affected build and ONE actual demo exit0; no runtime correction required.55-module native proposal includes newz-axis-revolved-surface.js; GPU integration pending after611.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/z-axis-revolve-surface-demo.mjs /tmp/barocss-z-revolve
```

Evidence `/Users/user/.barocss-ai/v3/evidence-610-cad`. No caps/trim/face/shell/solid, arbitrary axis, partial rotation, revolve UI or IGES/STEP claim. `geometricValidity:not-certified`, `topologyCertified:false`, `solid:false`; broader validation deferred. [612](https://github.com/barocss/barocss/issues/612) is the assigned distinct authored feature/pole-file lifecycle child; it is not implemented yet.



## Planned original revolve surface610

[610](https://github.com/barocss/barocss/issues/610) is assigned to CAD under534/537 and acknowledged active. Frozen input: original positive-radius XZ meridian Curve degree1..3/2..16 poles, full revolution about global Z using actual554 circle coefficients. Adopt the actual compiled source0 tensor-product Surface with inherited meridian domain/weights. Cylinder, frustum and rational curved meridians require actual point/D1 comparisons and real native source-file write/read/recompile in ONE demo. The function is not yet available. No arbitrary axis, apex, caps, trim, shell/solid, feature-document or interactive authoring claim. Broad validation deferred.



[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated native geometry, sampling and analytic D1 APIs. General curve/surface authoring UI is planned.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Purpose and procedure

Define original rational B-spline data or compile source. Validate it, obtain its original parameter domain, and query points or derivatives in that domain. Sampling and meshes are derived views.

```js
import { validateCurve, curveDomain, evaluateCurve, evaluateCurveD1,
  evaluateSurface, evaluateSurfaceD1, sampleSurface }
  from './packages/barocss-cad/dist/index.js';
const curve = {kind:'curve',id:'line',degree:1,knots:[0,0,1,1],
  controlPoints:[[0,0,0],[10,0,0]],weights:[1,1]};
validateCurve(curve);
console.log(curveDomain(curve), evaluateCurve(curve,.5));
console.log(evaluateCurveD1(curve,.5));
const surface = {
  kind: 'surface', id: 'patch', degreeU: 1, degreeV: 1,
  knotsU: [0,0,1,1], knotsV: [0,0,1,1],
  controlPoints: [[[0,0,0],[0,5,0]],[[10,0,0],[10,5,0]]],
  weights: [[1,1],[1,1]],
};
console.log(evaluateSurface(surface,.5,.5));
console.log(evaluateSurfaceD1(surface,.5,.5));
console.log(sampleSurface(surface,3,3).length);
```

Expected line midpoint `[5,0,0]`, D1 `[10,0,0]`; patch midpoint `[5,2.5,0]`, du `[10,0,0]`, dv `[0,5,0]`. The surface grid is U-major. The sampled result has three U rows.

## Input rules and errors

Coordinates are mm; knot parameters and weights are dimensionless. For N poles and degree p, use N+p+1 nondecreasing knots, exactly p+1 equal knots at both ends, interior multiplicity at most p and a positive domain. Curves have 2..64 poles; surfaces have 2..16 poles per direction. Degree is 1..5 and less than the pole count. Coordinates are finite within ±1e6 mm; weights are 1e-6..1e6.

Queries outside the original knot domain fail. Exact internal knots reject D1 when degree minus multiplicity is below1, even if a particular curve appears smooth. Endpoints use an interior one-sided derivative. A finite zero derivative is valid but cannot define a unit normal. There is no public epsilon nudge or left/right selector.

## Limits and supported scope

Sampling uses uniform original parameter spacing, not arc length or equal angle. Samples are 2..4096; surface sample count product is at most4096. These APIs return geometry and derivatives, not a certified face/solid or manufacturing tolerance. Periodic/trimmed/general topology operations need their own contracts.

## Evidence and related work

[#500 original geometry](https://github.com/barocss/barocss/issues/500) · [#507 analytic D1](https://github.com/barocss/barocss/issues/507). Reference: `src/types.ts`, `src/math.ts`, `src/derivatives.ts`.

Existing examples: `quarter-circle.css`, `quarter-cylinder.css`, `asymmetric-patch.css`, `derivative-demo.mjs` under `examples/cad-nurbs`.
# Original Surface control-net edits619 and next axis refinement620

[619 native handoff](https://github.com/barocss/barocss/issues/619#issuecomment-6030042985): clean native `e0072a2f3544af39397c81914a1b9da4250611c6` from immutable617 `d8627a0cce75ac8e931ae5f52a672f0a36409cce`, four owned CAD/cad-nurbs paths. Final exact-head affected CAD artifact build and ONE actual source API/file/existing-packet demo both exit0. Nine cases and14 bounded controls include full16x16/16 unique edits, signed zero, equal-value singular native data, actual619 edited Surface source0 adoption, original D1 guards and oriented boundaries. The one5x5 existing tessellator consumer compared edited native UV positions and ordinary packet-file identity.59 original CAD src inputs, no CAD dist import/write or per-demo dependency build. The earlier successful premature pre-demo-delta build receipt remains preserved; the final receipts include the correct demo delta. No core/runtime defect was reported.619 is **native-implemented**, queued once after616->617 for GPU integration at the owner618 editor checkpoint. Unified control-net UI/raster and broader validation remain pending/deferred.

## Use atomic original Surface control-net edits619 — native implemented

Use `editSurfaceControlNet(originalSurface,{poleEdits})` from `@barocss/cad` in the619 native checkout until the serial integration is complete. The API accepts actual Surface coefficients and edits1..16 unique existing U/V pole pairs. Each edit supplies at least one explicit coordinate or weight. All requested edits are staged and the entire final Surface is validated and compiled before returning an accepted result.

```ts
import { editSurfaceControlNet, type Surface } from '@barocss/cad';
const originalSurface: Surface = {
  kind: 'surface', id: 'patch', degreeU: 1, degreeV: 1,
  knotsU: [0, 0, 1, 1], knotsV: [0, 0, 1, 1],
  controlPoints: [ [[0, 0, 0], [0, 4, 0]], [[6, 0, 0], [6, 4, 1]] ],
  weights: [[1, 1], [1, 1]],
};
const accepted = editSurfaceControlNet(originalSurface, {
  poleEdits: [{ uIndex: 1, vIndex: 1, zMM: 2, weight: 1.25 }],
});
// accepted.surface is the actual compiled edited Surface.
// accepted.source / sourceVersion:0 / model preserve the native coefficients.
// accepted.provenance distinguishes requested and actually changed fields.
```

The original ID, U/V degrees, knot vectors, parameter domains, pole ordering/counts and unrequested coordinate/weight bits remain unchanged, including directly copied -0. Degrees1..3; rectangular grids2..16 on each axis/maximum256 poles; coordinates within +/-10000mm; weights1e-6..1e6; ASCII ID1..48. Unknown fields, duplicate indices, missing fields, invalid indices/ranges and getters refuse before adoption. Complete staged validation admits equal requested values and singular/coincident native data when original validators admit it. The source string is literal native source0 and the result Model is compiled from it; ordinary mesh/packet JSON is not authoring authority.

Editing a copied extrusion/revolve/ruled Surface yields a **directly authored detached Surface**. It does not repair or reverse-write the original meridian, section Curves or feature documents. Observed before/after UV point changes describe the effect of coefficient editing. They do not certify global shape bounds, regularity, continuity, normals, topology or a solid. Existing D1 guards and existing faceted/area-weighted preview approximation remain unchanged. `geometricValidity:'not-certified'`, `topologyCertified:false`, `solid:false`.

Actual source-mode example in the native checkout:

```sh
node examples/cad-nurbs/surface-control-net-demo.mjs --source
```

The recorded native run writes real original/edited Surface data, source0 files, compiled Models, provenance/reports and one ordinary edited packet. Private receipts: `/Users/user/.barocss-ai/v3/evidence-619-cad`. An affected final artifact build is a completion checkpoint; development source imports do not require per-edit dist builds. No fresh broad campaign was run.

[620 original rational Surface U or V knot insertion](https://github.com/barocss/barocss/issues/620) is frozen and dispatched once from immutable619. Planned `insertSurfaceKnot(surface,{axis:'u'|'v',knot,insertions})` reuses617 on original rational control strips, stages the complete net and adopts actual single-Surface source0. One axis per call, explicit1..3 strictly interior insertions, final multiplicity<=selected degree and final grid<=16x16. Original ID/degrees/domains/nonselected knots and directly unaffected bits remain the contract. This is **assigned implementation**, not completed Surface refinement or shape-preservation evidence. One affected build and one actual source API/file/small existing-packet demo are required; UI and broader validation are deferred. Knot removal/degree/fit/G1/G2, loft/sweep/caps/trims/B-Rep/Boolean/detail/graphs/assemblies/exchange and measured quality remain tracked.
# Surface axis refinement620 native-ready; parameter iso-Curve621 assigned

[620 native handoff](https://github.com/barocss/barocss/issues/620#issuecomment-6030167368): clean `9b68fcb8d3a15202dd67cd73d3e8262bf069961f` from immutable619 `e0072a2f3544af39397c81914a1b9da4250611c6`, four owned paths. Final affected CAD artifact build and ONE actual source API/file/existing5x5 packet demo exit0. Nine cases/13 controls include nonseparable rational nets, explicit U then V calls, cubic V triple insertion, shifted signed-zero/C0 knots,15x16->16x16, singular native data and actual619/554 consumers.213 native point and149 unguarded D1 observations, full actual617 strip coefficients/provenance, real source0 file identity and packet UV/ordinary JSON readback passed.60 actual CAD src inputs, no dist imports/writes/per-demo library build. No build/runtime correction; existing derivative guards retained.620 is **native-implemented**, handed to GPU once after619; native queue616->617->619->620 and owner618 editor priority remain. UI/raster and broader validation pending/deferred.

## Use original rational Surface axis knot insertion620 — native implemented

Use `insertSurfaceKnot(originalSurface,{axis,knot,insertions})` from `@barocss/cad` in the620 native checkout until serial integration. `axis:'u'` inserts in the original U knot vector, refining each fixed-V control strip; `axis:'v'` refines each fixed-U row. Every strip uses the existing617 rational Curve insertion API. All results are staged and compared before the complete native Surface/source0 Model is adopted.

```ts
import { insertSurfaceKnot } from '@barocss/cad';
// originalSurface is an admitted bilinear Surface with U domain [0,1].
const accepted = insertSurfaceKnot(originalSurface, {
  axis: 'u', knot: 0.5, insertions: 1,
});
// accepted.refined is the actual compiled Surface; U has one additional pole.
// accepted.source / sourceVersion:0 / model preserve its complete native data.
// accepted.provenance records actual strip generation and unaffected mappings.
```

Exactly one selected axis per operation, explicit insertion count1..3, finite strictly interior original parameter, final numeric multiplicity<=that axis degree, degrees1..3 and final grid<=16x16/256 poles. Original ID/degrees/domains/nonselected knot vector and directly unaffected pole/weight bits remain, including -0. Original selected knot bits/order are mapped to the refined vector. Generated binary64 coefficients are admitted calculated values. Coordinates within +/-10000mm and weights1e-6..1e6 remain required. Endpoint/outside knots, invalid axis/count, final grid/multiplicity overflow, unknown/getter data and unsafe strip arithmetic refuse the complete call. Original Surface inputs and prior results remain reusable.

U then V refinement is two explicit calls, not an unimplemented multi-axis transaction. Direct native Surface authority does not reverse-write the original meridian/sections or feature documents. Sampled original/refined agreement uses a local1e-7mm observation comparison; it is not a global shape-error bound. The existing Curve/Surface D1 guards can refuse a newly repeated knot even when sampled geometry is unchanged. No continuity, regularity, topology or solid certificate is claimed. `geometricValidity:'not-certified'`, `topologyCertified:false`, `solid:false`.

Actual native source-mode example:

```sh
node examples/cad-nurbs/surface-knot-insertion-demo.mjs --source
```

Private receipts: `/Users/user/.barocss-ai/v3/evidence-620-cad`. Real refined source0 files/compiled Models, original/refined Surface data and strip provenance/reports are retained. One existing5x5 tessellator consumer compared actual refined UV positions; ordinary packet JSON is display evidence, not authoring authority or raster proof. The final artifact build is a prototype completion checkpoint, not a per-edit development requirement.61 historical artifact modules remain evidence only; no fresh broad campaign.

[621 parameter iso-Curve](https://github.com/barocss/barocss/issues/621) is the next frozen/dispatched #537 SURF-08 child from immutable620. Planned `extractSurfaceIsoCurve(surface,{fixedAxis:'u'|'v',parameter,curveId})` holds one original parameter constant and constructs a native rational Curve in increasing order of the other original parameter. Existing math basis is reused; no fitted/sample polyline, replacement evaluator or invented trim/topology edge. Endpoint direct copies and interior homogeneous coefficient contraction, actual source0 Curve adoption, original D1 guard distinctions and one actual source API/file/existing extrusion+packet flow are the contract. **Assigned implementation**, no621 completion evidence yet. Broader refinement/removal/degree/fit/continuity/curvature, loft/sweep/caps/trims/B-Rep/Boolean/detail/graphs/assemblies/exchange and measured quality remain tracked.
# Native ruled/Curve integration616617; iso-Curve621 ready; split622 assigned

[616](https://github.com/barocss/barocss/issues/616#issuecomment-6030258127) is CLOSED/**prototype-integrated** as a native API: immutable native `141ee972a8347cb5f666895cc1653e5adfc5f39d` -> task `39175d258fdf2334e17400b69d4326bc0f3804d2` -> merge `f4d836ab00d57d15d44bdcc82f60648189ffa2b0`. Affected CAD build, existing committed source demo and ONE actual source-host API adoption passed exact task2.481675292s/merge2.523564750s exit0. [617](https://github.com/barocss/barocss/issues/617#issuecomment-6030279288) is likewise CLOSED/**prototype-integrated**: native `d8627a0cce75ac8e931ae5f52a672f0a36409cce` -> task `48ab6a9bd38272dac28ad1210691d2fc1108799c` -> merge `678ce69e70ae6d42ff83a9da137ae1302f3b3817`, same child-only build/source demo/actual source-host flow task3.143560625s/merge2.496000709s exit0. Original Models/point/source identity and real source graph are adopted; no parent replay, dist inventory or frontend campaign. Both visible unified tools remain pending; broader validation deferred.

[621 native handoff](https://github.com/barocss/barocss/issues/621#issuecomment-6030282194): clean `be2b3f484351898fcdc627f4b3be414dcfa2d0bf` from620 `9b68fcb8d3a15202dd67cd73d3e8262bf069961f`, five owned paths. Final affected artifact build and ONE source API/file/existing extrusion+5x5 packet flow exit0. Eighteen bounded native cases,118 point/88 D1 observations and8 controls include both fixed axes/endpoints/nonseparable nets/shifted-C0/full16x16/actual619620554 inputs, fixed-C0 Surface derivative refusal versus available Curve tangent,509 reversed boundary mapping and source/endpoint bits.61 actual CAD src inputs/no CAD dist imports/writes/per-demo library build. Original math basis body/all other math bytes unchanged; internal basis export stays absent from package API while all10 prior public math exports remain. No build/runtime correction or invented unsafe failing witness.621 is **native-implemented**, handed to GPU once after620; UI/pixels and broader validation pending/deferred.

## Use original rational Surface parameter iso-Curve621 — native implemented

Use `extractSurfaceIsoCurve(originalSurface,{fixedAxis,parameter,curveId})` from `@barocss/cad` in the621 native checkout until serial integration. Hold U constant to produce a Curve varying in original V, or hold V constant to vary in original U. The Curve runs in increasing original varying-parameter order.

```ts
import { extractSurfaceIsoCurve } from '@barocss/cad';
// originalSurface has V domain [0,1] and a different Surface ID.
const accepted = extractSurfaceIsoCurve(originalSurface, {
  fixedAxis: 'v', parameter: 0.5, curveId: 'section',
});
// accepted.curve retains original U degree/knots/domain/count/order.
// source/sourceVersion:0/model contain the actual compiled single native Curve.
// provenance records the original fixed parameter and coefficient construction.
```

Finite inclusive fixed-domain parameters are supported, including endpoints. Native degrees1..3, rectangular grids2..16 per axis/maximum256 poles, coordinates within +/-10000mm and weights1e-6..1e6 apply. Original Surface and new Curve IDs are distinct ASCII1..48. Endpoint poles/weights are directly copied including -0; interior coefficients use the existing basis and original rational homogeneous contraction. Generated coefficients require complete finite native Curve/source0 admission, without weight normalization/healing. Invalid axis/parameter/IDs/unknown/getter data refuses; original Surface/caller/prior results remain reusable. No external mesh or sampled polyline is authoring authority.

The iso-Curve is a geometric parameter construction, not a trim edge/wire/intersection or a reverse edit to generating features. Unlike509's reversed u-min/v-max oriented boundaries, its varying parameter always increases. At fixed C0, Surface D1 can refuse while the extracted varying Curve tangent remains available; all inherited guards stay unchanged. Observed Surface/Curve agreement has local1e-7mm comparison, not a global error/continuity/regularity/normal certificate. `geometricValidity:'not-certified'`, `topologyCertified:false`, `solid:false`.

Actual source-mode example in the native checkout:

```sh
node examples/cad-nurbs/surface-isocurve-demo.mjs --source
```

Private receipts: `/Users/user/.barocss-ai/v3/evidence-621-cad`. Real Curve source0/compiled Models/construction and one original Curve->extrusion->ordinary packet are retained. The packet consumer checks actual downstream UV positions; no raster/UI or new tessellation guarantee is claimed.62 historical artifact modules are evidence only, not a per-edit dist gate.

[622 native Surface parameter split](https://github.com/barocss/barocss/issues/622) is frozen/dispatched from immutable621. Planned `splitSurfaceAtParameter(surface,{axis,parameter,lowerSurfaceId,upperSurfaceId})` reuses620 to reach selected degree multiplicity (or directly copies already-C0 data), then stages two patches with directly shared control row/column and actual two-Surface source0 adoption. Original increasing subdomains/outer endpoint bits/nonselected knots remain authority; generated patches are not sewed B-Rep or arbitrary trims. **Assigned implementation**, no passing622 result. One affected build/one source API-file-small child-pair packet flow; UI and broad validation deferred. General trims/intersections/join/degree/fit/curvature/continuity, loft/sweep/caps/B-Rep/Boolean/detail/graphs/assemblies/exchange/measured quality remain tracked.


## Frozen native fixed-orientation sweep — #934

**Prototype-integrated:** [merged receipt](https://github.com/barocss/barocss/issues/934#issuecomment-6074362594), local SHA `481052f8de0b6d114b17deeb16dd9304a087f795`, clean child `45aa11956c33c10f1352ceb24524fc3b2bbdef93`. The frozen contract below is implemented in this bounded scope. [CAD934](https://github.com/barocss/barocss/issues/934) is a bounded PART-04/SURF-04 child, clean native parent `8e58999ee303dd1c1c197197166c9eea9a592396`. Nine runtime/type names cover `buildTranslationalSweepSurface`, `validateTranslationalSweepSurface`, Error/DiagnosticCode and Options/Provenance/Observation/Report/Result. CAD owns its new leaf/index/README and one source/file example; no external kernel or parser changes.

The frozen construction keeps the profile direction fixed in authored XYZ/mm and translates it along the actual native rail:

`S(u,v) = P(u) + R(v) - R(v_min)`

U and V retain independent original Curve degrees1–3,2–16 poles, knots/weights and nonunit native parameter domains. Anchor is actual rail evaluation at its domain minimum, not assumed parameter0 or guessed pole. Tensor poles are profile pole plus rail pole minus actual anchor; derived weights are original weight products without fitting, resampling or normalization. Product weights must stay within1e-6–1e6 and generated coordinates within±10,000mm; unsafe/lost shifts refuse atomically. It is a native rational tensor-product Surface, not a Frenet/moving-frame sweep, cap, B-Rep Shell or certified Solid. Degenerate/folded geometry is not certified regular.

The owned result retains both original Curves, actual Surface/source/three-object Model, original contributors and point/weight provenance. Source0grammar/Model16caps stay unchanged. Actual point/D1 relation checks use original knot boundaries and represented midpoints, at most31×31 pairs/961caller-budget observations; C0native derivative refusals and missing midpoint gaps remain explicit rather than invented. Local sample residuals will not prove global error/G1/G2/manifold/frame quality.

```
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/translational-sweep-demo.mjs --source <output-directory>
```

Six accepted independent Curve/source/file fixtures include bent and rational rails, unequal independent weights/bases/domains, real rail edits, original C0guards,256tensorpoles/961pairs and zero/folded cases. Merged Node22 CAD build and the source/native/file flow passed: six accepted results/22 refusals, 1,022 actual point pairs/341 successful derivative comparisons/681 genuine Surface D1 refusals. Maximum16×16 uses961 observation pairs; actual rail edit and selected original V3.5 isoCurve passed. Native/owned/Source0 evidence is linked in its receipt; no independent reader, packed/archive/parity/full campaign is requested by this manual. Broad PART-04/general transported-frame/path-feature/caps/solid and commercial quality targets remain open.

## Native affine Curve and Surface copies — #958

**Native implemented; local Integration and named consumers remain separate.** [Native receipt](https://github.com/barocss/barocss/issues/958#issuecomment-6077341245) records clean `c8261bf2159435305adbb22ac48a4df6a0745601` → `bc987aac55fe0c080cab2c3cb49d317081a50e92`. Planner verified the exact clean head/four owned paths, current source signature and saved summary without rerunning the producer.

Use `transformNativeGeometryAffine(original, matrix, {geometryId, maximumObservations})` and `validateAffineGeometryTransform(result)`. Original is a native Curve or Surface. Matrix is twelve row-major entries `[a00,a01,a02,tx,a10,a11,a12,ty,a20,a21,a22,tz]`; linear entries are dimensionless, translation is millimetres. The actual native control coefficients become `A*P+t`; original degree, knot/weight bits, parameter domain/order and original source remain unchanged. New ID is distinct; the source Model contains both original and copy. Result owns `original/matrix/options/geometry/source/sourceVersion/model/report`. This is a new native geometry copy, not an assembly query placement or display pose.

Curve degree1–5/poles2–64; Surface axes up to16/total256; bounded positive weights and clamped basis. Linear values are bounded by1000 and translations/generated XYZ by10000mm. Singular or cancellation-uncertain determinants and unrepresentable contributions refuse. Determinant sign reports preserved/reversed parity; original U/V order is retained. Native D0/D1 and local Surface cross products are compared to actual transformed originals; real C0 derivative refusals stay explicit. Neither full rank nor reflection parity certifies regularity, conditioning, B-Rep face orientation or sewn Solid. Observation budget0–961 must cover the complete selected knot/midpoint set; the maximum Curve used127 samples and the maximum Surface961.

First Node24 affected build and one source/native/file flow passed: seven cases/22refusals,132source inputs/133compiled JS, nine public runtime/type names and13cold Source0 files. Actual cases include bit-preserving identity/-0 Curve, reflected/translated rational quarter, rotated/translated cubic, sheared/nonuniformly scaled Plane, reflected Plane,64-pole Curve and16×16 Surface. Overall381derivative comparisons and734genuine C0 refusal pairs were recorded. Local point and derivative residuals are witnesses, not global numerical or manufacturing certification. Owned singular matrix refusal retains `OWNED` with the actual `MATRIX` cause; the static wrapper correction preceded the first successful gate.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/affine-geometry-transform-demo.mjs --source <output-directory>
```

These are the actual author receipt commands, not a fresh manual run. [Loader #961](https://github.com/barocss/barocss/issues/961) is planned operation-result consumption after integrated availability, with exact original/copy IDs, source bytes, preview admission/refusal and frame/unit/resource ownership. Own GPU render adoption has no receipt and its existing denial is preserved. General PART-08 feature-tree mirroring/patterns/topology/quality remain open.

## Integrated native affine-copy availability — #958

[#958 merged receipt](https://github.com/barocss/barocss/issues/958#issuecomment-6077380021) now accepts `15387424fd5e9280028678e7f71fc76b9fbaa4e8` on local develop. The immutable native `c8261bf2159435305adbb22ac48a4df6a0745601` → `bc987aac55fe0c080cab2c3cb49d317081a50e92` was applied once as its exact four-owned-path patch: parent history was not an ancestor, but starting blobs matched the parent and resulting blobs matched the child. No unrelated history was merged. Node22 affected CAD build and one actual source/native/file/compiled flow passed with seven accepted cases/22refusals and genuine native D0/D1/cross/C0 evidence. Earlier native-only/pending wording is superseded for this provider. [Loader #961](https://github.com/barocss/barocss/issues/961) now has an integrated dependency but still needs its own contract and actual target proof. Own GPU operation-specific rendering, B-Rep/Solid orientation and global quality remain unproven.

## Integrated native linear geometry pattern — #964

**Prototype-integrated; actual named renderer consumption remains separate.** Native [receipt](https://github.com/barocss/barocss/issues/964#issuecomment-6077797226) is clean `bc987aac55fe0c080cab2c3cb49d317081a50e92` → `d829d24760bf47fdf99c5eb15b92a0c25c6b538f`. [Merged receipt](https://github.com/barocss/barocss/issues/964#issuecomment-6077823462) accepts `0cb33f5adb4332dc9e16794acbc24eab5e4048e8`: one exact four-owned-path patch, because native parent history was not an integration ancestor but starting/ending blobs matched the parent/child. No unrelated history was merged.

Use `buildLinearGeometryPattern(original, {patternId,idPrefix,count,spacingMM,maximumCopyObservations})` and `validateLinearGeometryPattern(result)`. Original is an admitted native Curve/Surface; `spacingMM` is a raw authored XYZ millimetre vector. Count1–5 includes the unchanged seed at index0 and at most four actual copies, each made from that original seed through the public #958 operator. Reserve IDs and all translations/aggregate observations before copying. One complete Source0 Model retains original then copies. Whole owned validation reconstructs the complete recipe/result; no last-member failure returns a partial pattern. Recipe/member IDs are not persistent B-Rep topology references.

Curve degree1–5/poles2–64; Surface degree1–5/axes up to16. Spacing and every final translation are bounded by10000mm; count>1 requires nonzero spacing. Caller copy-observation budget0–3844 must cover all generated members before child work. Seed-only has zero copy/observation work while native validation/source work still occurs. Original degree/knots/weights/domains and actual D0/D1/real C0 refusals remain in each child's proof. No broadcast of first-member evidence or chaining from the previous copy occurs.

Node22 affected CAD build and one new source/native/file/compiled flow passed: six states/21refusals,133current source inputs/eight public runtime/type names. Actual states were seed-only rational Curve, five-member Curve, three-member Surface, same-role spacing edit,64-pole Curve and16×16 Surface maxima. Across the flow:4394copy observations,1458successful derivative comparisons and2936genuine native C0 refusal pairs; maxSurface required3844copy observations. A real member-index3 failure retained prior object/seed/files and its nested `REPRESENTABILITY` cause. Native preflight once refused an uncommitted demo before any build/runtime command; the actual final commands passed on their first execution. This first preflight evidence is retained, not relabeled as a runtime failure.

```sh
pnpm --filter @barocss/cad build:library
node examples/cad-nurbs/linear-geometry-pattern-demo.mjs --source <output-directory>
```

These are linked receipt commands, not fresh manual executions. Both GPU and Loader received exact clean native plus integrated availability once. [#966](https://github.com/barocss/barocss/issues/966) now has an integrated dependency and still needs its own actual Babylon proof; no own GPU operation-specific receipt is inferred. Assembly placements, Boolean union, circular/feature-tree patterns, persistent topology/Solid and global/manufacturing quality remain open.

## Frozen native circular pattern — #967

[CAD #967](https://github.com/barocss/barocss/issues/967) is module-selected and frozen active from native parent `d829d24760bf47fdf99c5eb15b92a0c25c6b538f`. Planned `buildCircularGeometryPattern` / `validateCircularGeometryPattern` reuse actual #958 affine copies from the original seed for count1–5 including index0, with explicit authored axis origin in mm, dimensionless axis direction, angle step in **degrees**, normalized direction and complete member matrices/source/proof. Positive rotation follows the authored right-hand axis; multi-member total angle stays below360degrees, no implicit closing duplicate/full-circle default. Seed-only still validates its axis. Precomputed rotation/anchor/residual and aggregate budget guards precede children; real native D1 refusals and atomic late failures remain explicit.

This is a frozen contract, not an executed or available circular function. Native build/file, Integration and target receipts are pending. No assembly placement, native continuous revolve, feature tree, Boolean union/Solid or global metric certification is inferred. The owner chose this next geometry scope; no Planner priority or approval gate.

## Quintic Hermite endpoint-D2 construction — #1026

[Native receipt](https://github.com/barocss/barocss/issues/1026#issuecomment-6082704348), clean3107af54. First affected build/source-file flow passed ten families/22 refusals. `buildQuinticHermiteCurve(endpoints,options)` and its whole-owned validator retain two original-parameter position/D1/D2 constraints, six degree5 polynomial poles, actual Source0 and endpoint nativeD2. Options curveId/maximumEndpointEvaluations require two evaluations before construction. Centered d=(h*T)/5,s=((h*Asecond)*h)/20 avoids a required standaloneh². Actual h2^-538/scaled-subnormal case passed Source0/BOTH nativeD2/cold/built proof despiteh²==0. Generated/input component caps10000 and disclosed1e-7 local residuals apply. Zero/stationary/constant curves remain native-conditional. No scalar-curvature/G2/global/renderer claim; adaptive samplers remain degree1..3.

## Regular original endpoint continuity inspection — #1031

[Native receipt](https://github.com/barocss/barocss/issues/1031#issuecomment-6083250978), clean39fe2200. First affected build/source-file flow passed eleven families/20 refusals. `inspectCurveEndpointContinuity(first,second,options)` takes sourceId/source/curve/endpoint for each independent Model1 context and evaluationId/maximumCurvatureEvaluations requiring2. Actual Source0 whole bits and actual native curvature/D2 are retained. The owned validator reconstructs everything. Regular endpoints of degree1..5/up to64 poles and coordinate/knot absolute10000 are admitted; native singularity/arithmetic causes refuse atomically.

Incoming first end+1/start-1 and outgoing second start+1/end-1 change D1/unitT signs; D2/curvature vectors stay unchanged. C0 is point contact, C1 also original-unit D1 match, C2 also D2 match. G1 uses same-directed unitT; G2 also matches inverse-mm curvature vectors. Explicit1e-7 policies/floors are local observations. Actual unequal speed givesG2true/C1false; rational quarter arcs giveC1/G2true/C2false. Existing667 formalC0 join STILL refuses actualjoinedD1/D2 at its guarded knot. Original endpoint inspection does not alter that representation or certify whole-Curve/Surface/manufacturing quality.

```sh
node examples/cad-nurbs/quintic-hermite-curve-demo.mjs --source EVIDENCE_DIR
node examples/cad-nurbs/curve-endpoint-continuity-demo.mjs --source EVIDENCE_DIR
```

Integration/consumers/publication remain separate from these native receipts.

## V-linear Surface–finite Plane section — #1069 native complete

[Native receipt](https://github.com/barocss/barocss/issues/1069#issuecomment-6084860680), repaired82bde19d. Final affected build/same source-file flow passed seven families/24 refusals/147sourceinputs/148compiledJS/EIGHTnames. Initial sorted-key and unselected-source negative-fixture failures remain; only demo fixtures changed. Core/proof unchanged. Integration/consumers separate.

`buildVLinearSurfacePlaneSection(surfaceAsset,planeAsset,options)` uses sourceId/source/surface assets and evaluationId/curveId/surfacePcurveId/planePcurveId/maximumObservations requiring5. Selected original surfaces match wholeSource0 bits; models up to16objects remain. UBezier1..2/V1,exact affine2x2 equalweights/originaldomains/spans>=1e-6 and strictopposite V-column plane signs admit one full parametric strip. Partial/tangent/coincident/V2/nonaffine/outside-chart inputs refuse.

ExactIEEE64rational rawPlane/Gram/HC products use homogeneous scales2/12 andUV2/3. Derivedweights must be exactlybinary64/native1e-6..1e6, no sourceweight normalization. CartesianCPs round nearest-even. WorldcurveSource0 degree2p and dimensionlessSurfaceUVdegreep+1/PlaneUVdegree2p sidecars remain separate. Wholepositiveweight control-hull/exactCPerror/Lipschitz bounds certify MODELgaps<=1e-7mm; UVhulls insidefiniteoriginalcharts. PrimarystoredWorld-toSurface/Plane UV-image upperbounds1.45e-15/1.33e-15mm. Actualtie1+2^-53→1 andMIN/2→0 withupwardpositiveboundMIN passedpublicsource/native/cold/built flow.

Five actualworld/twoUV/twoSurface D0/D1 observations/derivativechains are local measurements, distinctfrommodelgapproof. Fixedexactarithmetic/copy budgets andwholeownedreconstruction apply. Global evaluatorroundoff/regularity/embedding/manufacturing/generalSurface–Surface/trim/Solid/renderer areuncertified. Adaptivecurvesampling remainsdegree<=3.

```sh
node examples/cad-nurbs/vlinear-plane-section-demo.mjs --source EVIDENCE_DIR
```

## Complete Source0 selected-Surface edit — #1071

[Native receipt](https://github.com/barocss/barocss/issues/1071#issuecomment-6085094726), cleane9d59973. Firstbuild/source-file flow passed fivefamilies/27refusals/maximum64patches. `editSourceSurfaceControlNet({source,sourceVersion:0,surfaceId,edits})` preservesfullmixedModel/source, patchesonlyactualchangedASTnumberliterals andretainscomplete619child. PatchrangesareUTF16exclusive,returnedascending/applieddescending. Noopspellings/signedzero/modelname/order/degree5siblings/comments/Unicode remainexact. Fullownedvalidator recompilesbothsourcefiles andmatches allnative/child/patch/reportbits. SourceUTF8+UTF16 limits262144 andexistingselected619profileapply. Actualeditoradoption remainsseparate.

```sh
node examples/cad-nurbs/source-surface-control-net-demo.mjs --source EVIDENCE_DIR
```

## Local code availability — 2026-10-10

#1069 native `82bde19d3873de1b35b61e70d7563473e7ab08b0` is adopted at `1f4ba97f95dd0ae009d5e52398149b5127df2faf`. Status: **merged; integration validation pending**. Native receipts are preserved; integrated screen/file/recovery checks are pending. Dependent native implementation can use the actual code.

#1071 native `e9d59973512b06b7d67ed177487942b8ce6cb8c3` is adopted at `5c1d0c9ec84b0a692745c04ab25699092f7a8751`. Status: **merged; integration validation pending**. Native receipts are preserved; integrated screen/file/recovery checks are pending. Dependent native implementation can use the actual code.

## Curved section trim candidates

[#1083 native receipt](https://github.com/barocss/barocss/issues/1083#issuecomment-6086364869) records two original-Support trim candidates with an unchanged shared world/SurfaceUV section, opposite uses, four actual boundary and interval children and exact whole edge position model-gap bounds. See [Topology and Solids](CAD-Manual-Topology-and-Solids) for the retained-source/UV contract and current limits. [#1098](https://github.com/barocss/barocss/issues/1098) adds exact storedUV material queries; the [native receipt](https://github.com/barocss/barocss/issues/1098#issuecomment-6086602954) and local merge14f650de record completion. Integration screen/file/recovery checks remain pending.


[#1101](https://github.com/barocss/barocss/issues/1101) now implements the next restricted3D Boolean profile. See [Topology and Solids](CAD-Manual-Topology-and-Solids) for its native boundary/material/volume contract and current limits. The [#1101 native receipt](https://github.com/barocss/barocss/issues/1101#issuecomment-6086967511) now records eight passed actual3D results. General curved operands and integrated display/save/recovery remain separate.


### Original multi-span Surface–Plane section

[#1201](https://github.com/barocss/barocss/issues/1201) is native complete at `03d28fbf`. Use `buildMultiSpanVLinearSurfacePlaneSection(surfaceAsset, planeAsset, options)` for one through four original U Bezier intervals (Udegree1..2/Vdegree1). Keep full Source0 context and dimensionless UV sidecars; use `validateMultiSpanVLinearSurfacePlaneSection` after whole-result reconstruction. [Exact API, executed file flow and limits](CAD-Multispan-VLinear-Plane-Section) include strict crossings, exact derived-weight refusals and coefficient-model bounds. Local Integration availability and degree4 renderer/Loader support require their own receipts.


### Original multi-span stored-UV trim candidates

After `buildMultiSpanVLinearSurfacePlaneSection`, use `buildMultiSpanVLinearSurfacePlaneTrimCandidates(section, {evaluationId, resultIdPrefix, maximumBoundaries:4, maximumIntervals:4, maximumObservations:63})`. Preserve the complete section; prefix must be ASCII1..12. Native [#1212](https://github.com/barocss/barocss/issues/1212) receipt is `75dfdd49`; Integration availability remains separate.

The result contains two original-Support Face candidates, two four-use oriented loops, six vertices and seven edges. Both loops share the unchanged cut with opposite senses. World Source0 holds the complete selected Support and seven Curves; original whole operand Models remain separate. UV sidecars are dimensionless. Whole coefficient-model gap bounds and real native C0 derivative refusals are explicit.

Save the complete signed-zero-preserving request/result and original sources. Reopen/rebuild them, then use `validateMultiSpanVLinearSurfacePlaneTrimCandidates`. [Exact contract, actual source edit/rebuild flow and preserved first failure](CAD-Multispan-VLinear-Plane-Trim) explain the required per-span UV monotonicity, exact reflected knots and genuine native domain/representation refusals. Never clamp a rounded UV coordinate to make a refused Support query pass. This result does not certify physical embedding, Solid, ideal Plane-side material or general Boolean.


### Stored material on an original multi-span UV graph

Native [#1215](https://github.com/barocss/barocss/issues/1215) is complete at `662e8486`. Use `classifyMultiSpanVLinearSurfacePlaneTrimUV(trim, queries, {evaluationId,maxQueries,maxSubdivisions})` with 1..4 original dimensionless UV queries and 0..16 exact subdivisions. Keep the entire original trim and reconstruct saved results with `validateMultiSpanVLinearSurfacePlaneTrimUVClassification`.

The query selects an actual original span. Its U root is solved in that local positive-weight homogeneous curve; query U is not the curve parameter. Exact internal joins select the preceding endpoint and do not become chart boundaries. Each source-qualified Face receives `inside`, `outside`, `boundary` or `uncertain`. Preserve successful uncertainty and exact proof brackets. [API, executed flow and limits](CAD-Multispan-VLinear-Plane-Trim-Classification) distinguish stored UV material from physical Solid material and current Integration/consumer acceptance.


### Global constant-axis reproduction

Native [#1217](https://github.com/barocss/barocss/issues/1217) repair is complete at `b6af407d`. After the same existing native checks, Curve/Surface D0 and D1 points reproduce an axis whose full original authored coordinates are identical by `Object.is`. Uniform signed zeros and subnormal point bits are preserved; constant first derivatives/partials become generated `+0`. Mixed signed zeros, nearby different coordinates and local-only constants retain the previous computation. Samplers inherit the private D0 behavior.

The [original V6 failure and actual repair](CAD-Native-Constant-Coordinate-Reproduction) now rebuild the unchanged U[-3,9]/V[-2,6] section and trim: `[7,6.000000000000001,0]` becomes `[7,6,0]` at the recorded parameter. Genuine caller coordinates outside the original domain still refuse. No clamp or domain substitution is used.

An exact old owned observation snapshot is tied to its native numerical outputs. One preserved #1212 nonuniform trim passed unchanged; other saved artifacts remain separately checked. Loader #1213's 14 section files and planned #1222 operations are unrun here. Preserve old files and reconstruct a separately saved current result from original source when a real compatibility refusal requires it. D2 may inherit changed numeric inputs; no new D2 or global accuracy certificate follows.


## FIRST native1353 completion — 2026-10-11

[Receipt](https://github.com/barocss/barocss/issues/1353#issuecomment-6099507445).

#1353 native complete-source Curve knot insertion — ready for serial adoption

Clean `ed5084bcb443e4844524b21bb3ddd315366b2c97` → `6be84ff2b70be94298412e1efac8cebd33364ad6`, branch codex/cad2-source-knot-insertion, exactly FOUR frozen CAD package/example paths. FIRST affected `pnpm --filter @barocss/cad build:library` and ONE `node examples/cad-nurbs/source-curve-knot-insertion-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-source-curve-knot-insertion-cad2/demo-output` both exit0. No retry or first failure. Evidence `/Users/user/.barocss-ai/v3/evidence-source-curve-knot-insertion-cad2` contains full before-code contract/clarification, logs/exits/current source/metafile, output manifest, preserved emitted runtime and native-handoff with four exact blob IDs.

The public insertSourceCurveKnot and full owned validator insert ONE original interior knot into a selected degree1..5 Curve in its COMPLETE original Source0. Actual AST/IR/Model bits bind the selected three array patches. Every outside source span, Model metadata/order/ID and unrelated Curve/Surface remains exact. Real unchanged trusted Boehm helper, two complete source compiles, copied coefficient/knot/signed-zero mappings, first-bit union schedule, actual native D0/D1/C0 states and file-size fixed point are checked. Old degree1..3 insertion/refinement profiles and all compiler/parser/source/Model/native limits remain unchanged.

FOUR fresh families pass: MAIN independently weighted nonuniform quintic8→9 poles/9 stations (actual stored coefficient residuals nonzero); quartic5→6/5 stations; quintic existing−0 multiplicity4→5/5 stations with genuine after-only C0 refusal; unit-weight degree1 original63→64/128 stations with−0 and native constant-axis bits retained. Independent exact Fraction transformation and whole piecewise Cox polynomial coefficients prove the IDEAL homogeneous identity for all four. Quartic/C0/capacity actual represented homogeneous polynomial functions match their original functions exactly; MAIN is honestly rounded. Native evaluation comparisons remain local observations. The four initial results record147 stations,294 direct D0 calls and294 D1 attempts (170 evaluated/124 actual C0 refusals); owned/public/oracle replay calls are additional real work, not these per-constructor counters.

The actual newly generated MAIN pole2 is edited through unchanged1134 and cold complete source/Models remain bound. ONE current compiled same-MAIN constructor/owned replay and all eight runtime/types pass. 36 genuine refusals include16 nonnoop owned mutations; getters0/prior producer refusals0. Both unsafe-alpha collapse and finite-component but infinite D1 comparison norms genuinely reach REPRESENTABILITY with actual cause/reason. The norm gap was found and repaired by read-only review BEFORE FIRST execution, documented in comment6099398023; no native failure was hidden. Full request maximum2978 UTF8/result70643 UTF8 fits the NEW2MiB envelope; individual Source262144/Model16/native64/knots70 limits unchanged. 39 output files, 184 CAD source inputs and 370 emitted JS/d.ts hashes retained.

Scope is complete-source structural authoring and local native observation. No global shape/binary64 error, G1/G2, topology/Solid/manufacturing/editor/renderer/persistent topology or publication acceptance. Sole Integration adopts this exact delta once: two new leaf/demo blobs exact, compose additive index/README preserving mesh1348 if needed. Notify exact local merge immediately;1254/674 current-root and consumer checks separate. Planner handles once-only qualified GPU/Loader availability. No product push/PR/npm/deploy/release or broad campaign.

Next independent source-only candidate is complete-source degree4/5 Surface U/V knot insertion under537, reusing the same admitted strip kernel. Source/flow/math plans are being prepared; no Surface Issue/API/code/native pass is claimed yet.


## Exact local1353 adoption — 2026-10-11

Sole Integration adopted ed5084bc→6be84ff2 at `d9a4a6203b5c9f4f2114b7fb329a1a024083551a`. Two new leaf/demo blobs match exactly; native additive index/README groups are preserved in the full current files alongside1348/all existing APIs. Status: merged; integration validation pending. Complete-source Curve structural authoring is available; actual consumer and current-root screen/file/recovery1254/674 acceptance remain separate.


## FIRST native1363 completion — 2026-10-11

[Receipt](https://github.com/barocss/barocss/issues/1363#issuecomment-6099899308).

#1363 native complete-source Surface U/V knot insertion — ready for serial adoption

Clean `6be84ff2b70be94298412e1efac8cebd33364ad6` → `413df48a5b9f5fe13f949115261d97221a512050`, branch codex/cad2-source-surface-knot-insertion, exactly FOUR frozen CAD package/example paths. FIRST affected library build and ONE `node examples/cad-nurbs/source-surface-knot-insertion-demo.mjs --source /Users/user/.barocss-ai/v3/evidence-source-surface-knot-insertion-cad2/demo-output` both exit0. No first failure/retry. Evidence `/Users/user/.barocss-ai/v3/evidence-source-surface-knot-insertion-cad2` has frozen contract, logs/exits/source/metafile, full output hash manifest, preserved emitted runtime and native-handoff with four native blobs.

Actual public insertSourceSurfaceKnot/full owned validator/Errors/codes/four types insert ONE original U or V knot in a COMPLETE literal Source0 Surface of degrees1..5. Real original AST/IR/native bit binding and three array patches preserve all outside text, other knots (including genuine comments), full Model metadata/order/IDs and unrelated Curve/Surface siblings. Actual U columns/V rows use the unchanged trusted kernel independently; shared knots/maps/alpha steps agree while per-strip homogeneous geometry and weights remain separate. Private surface_strip_0 working ID genuinely coincides with an unrelated authored Curve and never enters the caller Model. Old620/compiler/parser/Source262144/Model16/native16×16/256 and Curve1353 caps unchanged.

Four fresh source families pass: MAIN U degree5×4 8×6→9×6/45stations/helper6/emissions231; SECOND V selecteddegree4 8×6→8×7/56/helper8/emissions236; U quintic C0 10×2→11×2/15/helper2/emissions105 with actual after-only wholeD1 refusal; unit degree1 capacity15×16→16×16/992/helper16/emissions1042. Capacity D1 states are actual629 evaluated/1355 refused across1984 attempts; C0 adds3 real whole-D1 refusals and both partial comparisons remain null. Initial four reports record1108 stations,32 coefficient-helper calls,2216 D0 and2216 D1 attempts (858 evaluated/1358 refused). NativeCurveD0/D1 and root rational calls0. Owned/public/oracle replays perform additional real work and are excluded from per-constructor counts. Finite du/dv difference/original/refined norms checked before division.

Independent exact sparse tensor Cox polynomials prove ALL244 union-cell IDEAL homogeneous identities/5736 coefficient residuals0; actual stored candidate residuals are separate (820/936/21 nonzero coefficient witnesses in MAIN/SECOND/C0; capacity0). No ideal equality substitutes for rounded actual models. Demo uses16692436 primitive fraction operations<20M, maximum515bits<8192, cache66bases; full Rootq0. Native actual stored points/analytic partials are independently observed. One real new MAIN pole U2/V2 is edited through unchanged1147 Wide; complete cold sources/Models, MAIN owned and ONE current compiled same-MAIN constructor/owned replay plus all8runtime/types/hashes pass.

32 genuine refusals include16 nonnoop owned mutations/getters0/prior producer refusals0. Selected16 overflow, realC0 multiplicity overflow, oppositezero/comments, private maps/weights/IDs/Source/Model/native/count/byte/falseclaim tamper and atomic previous bytes are checked. Strict-alpha collapse and finite-component but infinite partial norms genuinely reach REPRESENTABILITY with actual causes/reasons. Largest full request7896 UTF8/result544240 UTF8 fits NEW4MiB envelope, all full receipts retained; oldcaps unchanged. 40 outputs/185 CAD source inputs/372 emitted JS+d.ts hashes/runtime preserved.

Scope is whole-source raw Surface structural authoring/local native observations. No global shape/numeric error, G1/G2, normal/regularity/embedding/topology/Face/Body/Solid/manufacturing/editor/renderer/persistent topology or publication acceptance. Sole Integration adopts exact delta ONCE: leaf/demo blobs exact; compose native additive index/README groups preserving1348/1353/current APIs. Exact local merge notice immediate;1254/674 current-root/consumer checks separate. Planner handles once-only qualified GPU/Loader availability. No product push/PR/npm/deploy/release or broad campaign.

Next source-only proposal: complete-source proper Curve interval restriction with degree4/5 and safe native temporary64 capacity; duplicate/contract audit underway, no new API/Issue/code/pass claimed.


## Exact local1363 adoption — 2026-10-11

Sole Integration adopted6be84ff2→413df48a at `b8fe1a11e23b26934df2d6d24e5169b67525b2ff`. Both new leaf/demo blobs match exactly; complete native additive index/README suffixes are preserved in full current files alongside1348/1353/all APIs. Native complete-source U/V structural authoring is available. Status: merged; integration validation pending. Current-root screen/file/recovery1254/674 and consumer acceptance remain separate.


## Complete-source proper Curve intervals: native and local adoption, 2026-10-11

[Native receipt](https://github.com/barocss/barocss/issues/1378#issuecomment-6100335960), [verified local adoption](https://github.com/barocss/barocss/issues/1378#issuecomment-6100357776), [frozen contract and scope](CAD-Source-Curve-Interval-Extraction).

Native parent413df48a to final clean2e8c683447e9aae289008061d1e2b57b4d35c335; Integration develop0f17e67278e128f47c6fae03e0a621894f54f264. The two new leaf/demo blobs are exact. Native additive export/documentation groups remain intact in the current composition. Initial and final demo-only eligibility-fix checkpoints both passed affected build and the same ONE source/API/file/cold/owned/public flow. No native failure occurred; both successes and runtimes/logs remain preserved.

The complete-source degree1..5 proper-interval constructor retains full original/candidate sources and Models, unchanged authored ID/siblings/outside text, three selected array patches, staged child/copy/clamp maps and actual native cut D0/D1 evidence. Original/temporary/output remain native64 poles/70 knots; a fresh65-pole temporary refinement refuses. The complete request/result envelope is2MiB, with existing Source262144/Model16 and old split/interval profiles unchanged. Exact ideal restriction and actual stored rounding remain separate. In four executed cases, initial reports total292 D0 and292 D1 attempts;38 genuine refusals include16 owned changes/getter0. The rounded MAIN stored identity is false; three other stored cases are exact under the independent polynomial oracle. Source C0 refusal and a child endpoint's derivative availability remain distinct.

Evidence at /Users/user/.barocss-ai/v3/evidence-source-curve-interval-cad2 includes immutable path blobs, both checkpoints/runtimes,39 output files,186 source inputs and374 emitted JS/declaration hashes. Status: merged; integration validation pending. Current-root screen/file/recovery1254/674 and consumers are separate. No global error, smoothness, topology/Solid, editor/manufacturing/publication acceptance. Next owned native #1373 complete-source three-section knot-aligned Loft is implementing under its published contract with disjoint source/demo authors and bounded read-only math review; no Loft pass is claimed yet.


## FIRST native completion, 2026-10-11

[Completion receipt](https://github.com/barocss/barocss/issues/1373#issuecomment-6100505739). Clean parent2e8c683447e9aae289008061d1e2b57b4d35c335 to8bcb69dce2764566ae38ecfa33e7fd60b29e2398, exactly four frozen CAD package/example paths. FIRST affected library build and ONE fresh source/API/file/cold/owned/public flow0/0; no native failure or retry. Before-FIRST static enum/header and demo conditional corrections occurred during authorship; they did not change the frozen public schema/provider/caps or produce a native failure. All immutable blobs/commands/logs/exits, full runtime and output hashes are in /Users/user/.barocss-ai/v3/evidence-source-knot-aligned-loft-cad2/native-handoff.json and output-manifest.json.

Three complete independently weighted quintic original sources retain same Model/selected Curve names under distinct sourceIds. Three real public1353 insertions alignN8→9, then actual1139 produces the9×3 degreeU5/V1 native Surface in new Model4 with explicit ID-only construction copies. Every complete source/Model/sibling/metadata/outside text/child receipt and qualified binding is retained. MAIN child29stations/58D0+58D1, Loft21CurveD0+15SurfaceD0/15D1(12evaluated/3actualV-C0refused),12basis/286emissions. Independent ideal section proof288 coefficient residuals0; actual stored residuals82/86/63 are nonzero and separate. Actual stored aligned-section-to-Loft tensor proof384coefficients/eightcells is exact. The measured naive Cartesian-blend difference is2.161677950690158mm; rational denominators differ. Demo3,313,007primitive operations under20M;8192bits is an enforced limit, not an observed maximum.

Actual1134 edits generated aligned pole2; full aligned source continuation re-Lofts with0insertions and a changed actual station point. Reused unpadded p1 capacity admits28fullsteps/common16poles/658childstations/1316D0+1316D1(794evaluated/522C0refused)/2177jointemissions. Every next child uses the actual preceding source/AST. Same admitted geometry with legal escaped259000-character outside-array comments genuinely reaches aggregateFILE after fitting rootrequest; no receipts are stripped and no partial result published. New2MiBrequest/16MiBresult/4Mown admission is independent of individual parent fit; all old caps remain unchanged.

42genuine refusals include17nonnoopOwned/getter0/atomic prior objects+files, union17 preflight, donor +/-zero, comments, IDs/stations/own data and genuine trusted strict-alpha cause. ONE current compiled MAIN constructor/owned replay verifies8runtime/type names; cap/edit avoid repeated full MAIN proof/public campaigns.109output artifacts/187CADsourceinputs/376emittedJS+d.ts hashes. Largest complete saved request1,552,370/result537,399UTF8bytes. Native construction is qualified; Integration and Planner handoff tools accepted once, recipient read/adoption/consumer notice are separate. Serial adoption is ready now, integrated screen/file/recovery1254/674 later. No global shape/error, smoothG1/G2, topology/Body/Solid, editor/renderer/persistence/manufacturing/publication acceptance.

Next existing owned candidate #1385 complete-source p1..4→2..5 Curve degree elevation is under three bounded source/flow/math plans. Its broader arbitrary lower-multiplicity basis and unlike-degree Loft/structural graph remain separate; no degree-elevation code/pass is claimed yet.


## Verified local adoption, 2026-10-11

[Adoption receipt](https://github.com/barocss/barocss/issues/1373#issuecomment-6100535234). Integration develop `dc133251f835bd4e432586cc580971b440331afd` contains the one-commit/four-path native range `2e8c6834` to `8bcb69dc`. Local Git confirms exact leaf/demo blobs and complete native index/README additions in the current composition. Native FIRST success and all ideal-versus-rounded distinctions are retained. One nonsemantic whitespace diagnostic remains with the exact native source; no silent rewrite.

Status: merged; integration validation pending. Current Root build/flow and screen/file/recovery1254/674 are unrun. Validated adoption notices were accepted once by both thread tools. Recipient read and Planner consumer availability are separate. CAD2 continues #1385 under its existing scope; no new Work, publication or wider degree-elevation acceptance follows from this Loft adoption.


## Native completion and verified local adoption, 2026-10-11

[Native receipt](https://github.com/barocss/barocss/issues/1385#issuecomment-6100693853). [Adoption receipt](https://github.com/barocss/barocss/issues/1385#issuecomment-6100751067).

Clean native parent8bcb69dce2764566ae38ecfa33e7fd60b29e2398 to4129877d7364bfed52929ec50f1c3b67e43f9d94 changed exactly five frozen package/example paths. FIRST affected library build and ONE new source/API/file/cold/owned/public flow0/0. No native failure or retry. Integration develop b946e045bdbfbde73986bbf2fdad0440b69e26ed has the three new public/private/demo blobs exactly and the complete additive index/README groups in current composition. Private helper is absent from the public barrel; old627 and prior APIs stay unchanged.

The new complete-source one-step degree1..4 elevation admits a single Bezier or existing exact-C0 chain. It preflights final64/70 dimensions and complete quartile stations before new H arithmetic, then uses real original-global homogeneous Bernstein coefficients with directly copied endpoints/shared joins. All original knot slots remain; each block gets one new common-bit duplicate. Four actual AST value patches preserve all outside source, Model metadata/order/IDs and unrelated geometry. Mixed zero blocks and lower-multiplicity bases refuse; no fitting, normalization or hidden refinement.

Four constructions pass: weighted cubic3→4/poles4→5; nonuniform quartic two-span C0→quintic/poles9→11; actual1134 generated MAIN pole1 edit then allowed4→5/poles5→6; quadratic21-span capacity43→64/knots68. Initial104 stations/208D0/208D1 (166evaluated/42actualC0refused),455 decimal emissions. Ideal68 homogeneous coefficient identity and actual stored rounding remain separate. Demo256,558primitive operations under20M;8192bits/5000DTO are limits, not observed maxima. RootFraction0, no fictitious primitive counter. Both actual finite-component derivative norms genuinely reach REPRESENTABILITY in the norm guard; fixed coefficient alpha has no fabricated unsafe-alpha witness.

39 genuine refusals include17 nonnoopOwned/getter0/atomic prior object+file retention, quadratic22-span validoriginal→predicted67/71 pre-helper capacity refusal, protected comments, degree/basis/zero/version/ID/own data and finite-span controls. Initial message manual38 count was corrected once; published native receipt/JSON already recorded39. ONE current compiled MAIN constructor/owned replay verifies8JS/types.50 output artifacts/189CADsourceinputs/380emittedJS+d.ts hashes/fullruntime. Largest complete request2242/result85249UTF8bytes under new2MiB envelope; all original/candidate sources/Models/helper receipts retained. Evidence: /Users/user/.barocss-ai/v3/evidence-source-curve-degree-elevation-cad2/native-handoff.json and output-manifest.json.

Status: merged; integration validation pending. Current Root/consumer/screen/file/recovery1254/674 are unrun. Native and verified local-adoption notice tools accepted once to Integration and Planner; read/consumer notification are separate. No general lower-multiplicity elevation, automatic unlike-degree Loft, structural graph, global error/G1G2/Body/Solid/manufacturing/publication acceptance.

Next owned requirement: existing #533 shared structural knot-recipe graph. Fresh all-state audit found existing tracking comments and related closed scalar graph/alignment/reader/editor scopes; no executable matching shared-recipe leaf. Three source/flow/math plans check public1316/1353/1139 reuse and full validation-versus-selective work. No new graph Issue/code/pass is claimed yet.


## Native qualified shared recipe graph, 2026-10-11

[Completion receipt](https://github.com/barocss/barocss/issues/1395#issuecomment-6101274299), [first failure](https://github.com/barocss/barocss/issues/1395#issuecomment-6101251733). Clean parent4129877d to final317fdf24cfd86277ee441f9b17b82d30e1084302, two commits/four frozen CAD package/example paths. FIRST e312273b build0/flow1: demo compared sorted transaction keys to an unsorted expectation. Fifteen partial files, full emitted runtime and all first logs remain preserved. Demo-only repair; final retry1 same affected build and ONE new source/API/file/cold/owned/public flow0/0. No API/schema/producer change.

New literal authored V0 format persists three real complete assets with repeated original Model/Curve names, three actual1134 source edit recipes, shared1353 refinement and full actual1373 terminal with ZERO extra alignment and explicit copy bindings/nested1139. Old1316 is unchanged; its globally distinct selected-ID exploration was superseded before code. Asset/node/terminal arrays useB/C/A,A/C/B,C/B/A and resolve by explicit IDs.

Actualrevision0..6 lifecycle passes: .5→1.25 from currentN8 originals, suppress0refinement/N8, resume3/N9, authoredSave/coldOpen, originalmiddleBedit NEW1writer/1refiner/1terminal, explicitsamevalue noOp0newproducers, changedliteralintent/sameSource NEW1writer/0refiner/0terminal. Every current result equals fresh authored construction. Current retained counts are stable; actual priorcoldvalidation and new calls are separate. Active middle update includes prior7+new3 producers/24compiles; freshactive5logicalnodes/7directproducers/16compiles. Nested1139 is transitive, not an eighth direct node. BypassU16 is accepted; resume17 refuses before insertion. Protectedcomments bypass legally but active insertion refuses.

60 genuine controls include23 nonnoop current/update OWNED mutations/getter0/atomic prior objects+files, revision/ref/identity/basis/zero/comment/native/source/strictduplicate-key/malformedJSON+Unicode. ONE current compiledMAIN evaluate/owned16JS/type replay and real middleupdate/codec replay pass. No kernelFractionreproof.128 full output files/190CADsourceinputs/382emittedJS+d.ts hashes/runtime. Largest authored/current/update4852/123933/130142UTF8bytes under new2/16/32MiB admission; complete parents/terminal/source/Model/copy data retained. Individual16MiBterminalfit is not an aggregate16MiBwrapper guarantee.

Native graph/codec/selective update is qualified. Handoff tools accepted once to Integration and Planner; recipient read/localadoption/consumer availability separate. Current-root1254/674/screen/file/recovery and newreader/editor support are unrun. No expression/shared-source DAG/reorder/globalerror/G1G2/Body/Solid/manufacturing/publication acceptance. All129/eightstage requirements remain. Evidence /Users/user/.barocss-ai/v3/evidence-source-knot-recipe-loft-graph-cad2/native-handoff.json and output-manifest.json.

Next existing owned candidate #1401 complete-source Surface U/V axis degree elevation is under bounded source/flow/math plans. Sourceproposal reuses unchanged1385privatehelper with four real AST patches and explicittargetDegree, original/candidatefullSources/net/Models. No1401code/pass yet. Candidate1403 IGES import remains later, not an active claim.


## Verified local adoption, 2026-10-11

[Adoption receipt](https://github.com/barocss/barocss/issues/1395#issuecomment-6101310441). Integration develop1614fdf964806f2ab76f018145b33323bfdaf73c contains native4129877d→317fdf24, two commits/four paths. Local Git confirms exact leaf/demo blobs and complete native index/README additions in current composition. FIRST demo-key failure/15partials/fullruntime and final SAMEbuild/flow0/0 are retained.60controls/23OWNED/getter0/compiled16symbols/updatecodec remain native evidence. Current retained state and actual prior-validation/new-selective work remain separate.

Status: merged; integration validation pending. Current Root/consumer/newreader/editor/screen/file/recovery1254/674 are unrun. Validated adoption notice tools accepted once to Integration/Planner; recipient read and consumer availability separate. Parent533 stays open. Next1401 Surfaceaxisdegree elevation is being prepared; no widerDAG/globalerror/G1G2/Body/Solid/manufacturing/publication acceptance.


#1401 native completion — complete-source Surface axis degree elevation

Clean immutable parent `317fdf24cfd86277ee441f9b17b82d30e1084302` → `6d60a50894660ea16aa90e9e669219633e370027`, branch `codex/cad2-source-surface-degree-elevation`, owned worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. First affected CAD library build and ONE fresh source/API/file/cold/owned/public flow both exit0; no native failure or retry. Full command/stdout/stderr/runtime/output pins: `/Users/user/.barocss-ai/v3/evidence-source-surface-degree-elevation-cad2`; native-handoff.json and output-manifest.json are available.

Actual U4/V4 original5×5 →U5/V4 6×5 and independent freshU4/V5 5×6; nonuniform quartic C0 U9×V2→U11×V2; capacityU2five-span11×16→U3 16×16/256. Initial totals28 private coefficient calls/708 native slots/1416SurfaceD0+1416wholeD1 attempts, evaluated686/refused730;1417 actual scalar emissions. Curve sampling/publicCurve elevation calls0. Unchanged private1385 reused once per actual column/row, independent weights and full per-strip receipts. Four source patches preserve original fullModels/siblings/IDs/opposite fields/comments/bits.

Demo ideal whole-tensor336 coefficients across U/V/C0 are zero; actual rounded stored residuals are separately retained. Fraction primitive operations4,254,024;20M/8192bit/5000DTO values are limits, not observed bit maxima. Capacity has no Fraction campaign. Actual1147Wide generated U5 pole edit changes native output, preserves full siblings, then saves/cold compiles/validates. Both du/dv metrics remain null for actual whole C0 refusal. Genuine finite-component/infinite-du-norm fixture reaches REPRESENTABILITY; strict opposite midpoint also reaches its actual guard.

40 genuine refusals,18 non-noop whole-owned controls, getter0 and accepted prior objects/source/files retained. New4MiB request/result and1M owned-value refusal envelopes; actual largest request5139UTF8/result650134UTF8.50 files,191 CAD source inputs,384 emitted runtime/type files. Full eight exported names/types and real currentMAIN public constructor/whole validator replay pass.

Native construction completion only. Local Integration adoption and consumer/currentroot/editor/recovery/publication remain separate. Parent commercial/Surface targets stay open. Integration sole serial writer may reconcile this exact native delta once; no further source/helper/old API change or broad verification follows.

[Native receipt](https://github.com/barocss/barocss/issues/1401#issuecomment-6101507535). Native handoff notices were tool-accepted by Integration and Planner; recipient acknowledgement and local adoption remain pending. Next existing #1403 IGES import plans are read-only; no importer code yet.


#1401 local adoption verified

Integration adopted native `317fdf24cfd86277ee441f9b17b82d30e1084302` → `6d60a50894660ea16aa90e9e669219633e370027` at local develop `6ad37b27526ea7e755120dad3d968851f54c9caf`. I received its actual acknowledgement and inspected the fixed local Git commit. Both new files match native bytes exactly. The README15-line and index4-line native suffixes are preserved alongside earlier additions. The inherited private coefficient provider and actual source-editing providers remain unchanged.

Native FIRST build and ONE source/API/file/cold/owned/public flow passed0/0, with no retry. The40 refusals,18 whole-owned controls, zero getter calls,256-pole case and genuine1147 generated-pole edit remain preserved in `/Users/user/.barocss-ai/v3/evidence-source-surface-degree-elevation-cad2`. This closes only the bounded native importer-independent Surface elevation leaf. Integrated UI/file/recovery, consumer/current-root acceptance, global error/G1G2, Solid, manufacturing and publication remain separate and unrun here. Next existing #1403 stays in before-code planning.

[Local adoption receipt](https://github.com/barocss/barocss/issues/1401#issuecomment-6101537480). Both verified adoption notices were tool-accepted.


#1403 native completion: bounded IGES Curve and Surface import

Clean parent `6d60a50894660ea16aa90e9e669219633e370027` → `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` on `codex/cad2-native-iges-import`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. The first affected CAD library build and ONE new source/API/file/cold/edit/owned/public flow both exit0. No native failure or retry. Command logs, full emitted runtime, output hashes and native-handoff.json are preserved in `/Users/user/.barocss-ai/v3/evidence-native-iges-import-cad2`.

The actual mixed writer file contains an asymmetric weighted U5/V4 6×5 Surface and a weighted quintic six-pole Curve. Export selection order differs from Model order. Two distinct original IDs share an eight-character label. Long opaque printable metadata with punctuation and trailing spaces crosses Global records. Import independently verifies all file sections, complete Hollerith payloads, Directory/Parameter references, U-fastest weights/XYZ, domains and maximum-coordinate binding. Imported IDs imp_d1/imp_d3 derive from actual pointers. MAIN has32 records,230 tokens,217 numeric conversions,13 Hollerith fields and181 actual scalar emissions; native validation/domain calls are1 Curve+1 Surface, whole Source compile1, importer samplers/Fraction operations0.

MAIN raw file is2592 bytes, generated full Source1207, request2773 and result12471. All eight public runtime/type names and one current MAIN public import/whole-owned replay pass. Real1134 Curve edit,1147 Wide Surface edit and reopened Curve re-edit preserve the other changes through save/cold compilation. Supplied file negative zero survives Source/compiler with actual token count1. Known fixture exporter normalization is recorded separately from unknown original-ID/source/history/sign recovery.

The genuine two-Surface MIN_VALUE export is17820 bytes. Its Cartesian decimal Source lower bound500736 exceeds Source262144; the actual BUDGET guard refuses before append. No rounding, entity omission or partial source is returned. There are40 actual refusals, including15 OWNED refusals (13 non-noop mutations plus cycle/sparse), and zero getter calls. Prior accepted caller data, results and files remain intact.50 outputs,192 source inputs and386 emitted runtime/type files are pinned. Existing exporter, math, source editors, compiler and native caps remain unchanged.

This qualifies the strict current writer profile: printable80-column LF/finalLF, untransformed open126/128, mm/scale1 and fixed metadata. It does not qualify general IGES, CRLF, other units/entities/transforms, trimmed topology, Solid, assemblies, original author history, manufacturing or current editor/Loader/recovery/display acceptance. Integration adoption remains separate. The sole serial writer may reconcile this exact native delta once and notify its local adoption SHA immediately; later integrated validation remains tracked.

[Native completion receipt](https://github.com/barocss/barocss/issues/1403#issuecomment-6101679186). Native handoff notices were tool-accepted by Integration and Planner. Recipient acknowledgement and local adoption remain separate.


#1403 local adoption verified

Integration adopted native `6d60a50894660ea16aa90e9e669219633e370027` → `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` at local develop `b63a851fb3aa3decb921ec6c80538d7c18d485d3`. Its actual acknowledgement was received. Fixed local Git inspection confirms both new files match the native bytes; the README 11-line and index 4-line suffixes are preserved alongside earlier additions. Seven inherited providers match the immutable native parent. All 11 checks are recorded in `/Users/user/.barocss-ai/v3/evidence-native-iges-import-cad2/adoption.json`.

The native first build and ONE source/API/file/cold/edit/owned/public flow passed 0/0 without retry. Actual 40 refusals, 15 OWNED controls (13 mutations plus cycle/sparse), zero getter calls, full file/Model/Source binding, parsed negative zero, Source-expansion refusal and genuine Curve/Surface edit/re-edit remain preserved. This closes only the bounded current-writer native import leaf. General IGES, editor/Loader/current-root, integrated UI/SaveOpen/recovery, topology/Solid/manufacturing and publication remain separate.

Next work is the user's straight-Line width→actual Face direction. A bounded existing-capability probe passed at native7ec31c6c: existing ruled and parametric-Face APIs create centered100×5 and100×8 Faces, with closed incidence and cold source equality. New public width-intent/source ownership remains separate and unimplemented. No child or product code is authorized for it yet.

[Verified local adoption receipt](https://github.com/barocss/barocss/issues/1403#issuecomment-6103340692). Both adoption notices were tool-accepted.


#1417 FIRST failure preserved

Immutable initial head c1b22a1bf2baae464cfba87fecaf71c7bc3f5c80, parent7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95. Affected CAD build exited0; the ONE source/API/file/cold/owned/public flow exited1. Demo line147 assumed parseCadDocumentOwnJson was exported by the public index; actual TypeError says it is not a function. This is a concrete example integration error. Native full-flow qualification is not claimed.

The checkpoint runner preserved all11 partial outputs and the complete compiled runtime, plus full stdout/stderr/exits and build/runtime hashes. Evidence directory: /Users/user/.barocss-ai/v3/evidence-line-width-face-cad2. Keep checkpoint.initial.json, first-failure-source-flow.initial and first-failure-emitted.initial immutable. The first constructor/owned/source artifacts already written remain partial evidence only.

Assigned narrow repair changes only the new demo: explicitly import the unchanged private strict JSON parser through a source-only bridge. Do not expose another public API, clone the parser or change the Source width constructor. Root will commit the repair at a distinct clean SHA and run the SAME affected build/flow with a distinct output directory. This preserves the failure rather than rewriting it.


#1417 native completion: owned complete-source Line width Face intent

Clean immutable parent `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` → `6817bbaefc5eb9861206cce0c47f0ce07abbd948` on `codex/cad2-source-line-width-face`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. Initial `c1b22a1bf2baae464cfba87fecaf71c7bc3f5c80` build0/flow1 is preserved: demo called a private JSON parser as a public export. All11 partial files and the complete failed runtime/logs remain immutable. The demo-only repair imports the unchanged internal parser through a source-only bridge; no public export or source operator changed. SAME build and ONE flow at retry1 both exit0. [First failure receipt](https://github.com/barocss/barocss/issues/1417#issuecomment-6103531580).

Actual100mm original Line builds centered width5 forward, then ONLY width8 forward with the same original source/options/IDs, then separate width8 reverse. Diagnostic area500→800; actual parent geometry and12 Face bindings per case are retained. Upper/left natural boundaries stay unchanged; reverse Use order/senses act once. Equal original/Ruled Model names remain qualified by retained source field paths. Original complete source/Model/selected Curve and real siblings stay intact. Real Ruled Model3 and Convex Model5 source files cold-compile separately. Authored signed-zero request save/reopen uses the actual unchanged strict parser and fresh complete construction to restore Face topology; geometry source does not encode it.

Each accepted wrapper makes exactly7 direct delegations: original compile1, ruled1, boundary4, Convex1. Root geometry samplers/Fraction/source writers/child validators0. Child receipt counts9 observations/12 bindings/4 boundaries/4 pcurves/Model3/Model5 are not a transitive operation trace. One current MAIN emitted public build/whole-owned replay and all eight names/types pass.

Actual42 refusals, including18 OWNED (16 non-noop mutations plus cycle/sparse), getter0 and complete prior caller/result/file retention. The scalar-valid affine rounding input reaches real FACE cause 'non-affine bilinear patch unsupported'; no repair is applied. A raw valid Source200640UTF8 compiles to the same original Model, but its escaped request1201034UTF8 genuinely exceeds1MiB and reaches FILE. Source-string262145UTF16 reaches BUDGET. Complete-result2MiB overflow remains explicitly untested; no fabricated witness.

Main actual request1026/result23653UTF8; whole result envelopes1/2MiB and own1M remain refusal caps.52 success outputs, 193 actual CAD source inputs plus 1 virtual demo bridge (194 total),388 emitted runtime/type files. Evidence: `/Users/user/.barocss-ai/v3/evidence-line-width-face-cad2` with native-handoff.json, both checkpoints, output-manifest.json, distinct full runtimes/logs and preserved capability probes. Nine old providers remain unchanged.

Native completion only; Integration adoption, renderer/Loader/current-root/SaveOpen/recovery remain separate. Initial profile is a unit-weight two-pole +X Line at Y=Z=0 with positive-zero unit basis and bounded width. No arbitrary-direction/curved offset, Graph, Body/Solid, global error/G1G2/manufacturing or direct Face extrusion claim. Parent531 remains open. Integration may adopt this exact immutable two-commit delta once and notify the local SHA immediately.

[Native completion](https://github.com/barocss/barocss/issues/1417#issuecomment-6103575661). Native handoff notices were tool-accepted by Integration and Planner. Actual local adoption remains pending.


#1417 local adoption verified

Integration adopted the exact two-commit native range `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` → `6817bbaefc5eb9861206cce0c47f0ce07abbd948` at local develop `07dcddff5794734f37a2f5a1416c55ea860fba1a`. Its actual acknowledgement was received. Fixed local Git inspection confirms both new files match native bytes, README/index native suffixes are retained, and all nine inherited providers remain unchanged. Thirteen checks are recorded in `/Users/user/.barocss-ai/v3/evidence-line-width-face-cad2/adoption.json`.

Initial c1b22a1b build0/flow1 remains preserved with11 partial files and full runtime/logs. The demo-only source parser bridge repair at6817bbae keeps the public operator unchanged; SAME retry1 build/flow passed0/0. Actual width5 forward→ONLYwidth8 forward→separate width8 reverse, full original context/Model3/Model5 sources, authored request/cold rebuild and all eight public names remain qualified. There are42 refusals,18 OWNED, zero getter calls and real request/source cap guards. Complete-result2MiB overflow remains explicitly untested.

This closes only the bounded unit-weight two-pole +X Line/centerY=Z=0 owned width Face leaf. Parent531 remains open. General offsets, direct Face extrusion, Graph, Body/Solid, global error/G1G2/manufacturing and later renderer/Loader/current-root/UI/SaveOpen/recovery/publication stay separate. Direct original Face extrusion and the existing1426 seeded Surface intersection candidate are in read-only preparation; no next product code is authorized yet.

[Verified local adoption](https://github.com/barocss/barocss/issues/1417#issuecomment-6103610878). Both adoption notices were tool-accepted.


#1426 native completion: seeded paired Surface branch

Clean immutable parent `6eff873bbd1a6ae39ab03d26a83353c50b886925` → final `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` on `codex/cad2-paired-surface-intersection-branch`, worktree `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly four frozen paths. Initial `0f619522d8278ec8a831ed0df43411eeadbafe6d` build0/flow1 is preserved with38 partial artifacts, all logs, build hashes and full failed runtime: the demo expected CHART while the actual chosen-UA fixture returned CONDITION. A one-line demo-only assertion repair admits both declared chart refusals and records the actual code/context. Source, API, geometry, pivot policy and tolerances are unchanged. SAME retry1 affected build and ONE flow pass0/0. [First failure](https://github.com/barocss/barocss/issues/1426#issuecomment-6104031465).

Three actual traces retain both complete original sources, Models, siblings and selected Surface DTOs, original UV domains, both native D0/D1 chains, full LU charts/solves/corrections/trials and actual work. The polynomial MAIN has7 stations and independently known world(u,u²,u²); one actual1147 A[1][0].z−1→−0.875 edit gives the independently derived changed branch; a separate weighted3×3 rational pair has5 stations and independent homogeneous replay/known center. Equal selected IDs and Model names remain qualified by distinct source contexts. No Curve fitting or parameter normalization occurs.

MAIN and edited each perform42 D0 attempts,42 D1 attempts,14 accepted corrections and21 factorization/solves. Rational performs30/30,10 corrections and15 factors/solves. Each successful trace separately makes2 complete source compiles,2 selected validations and2 domain calls. Final sampled paired gaps are3.1401849173675503e-16,2.482534153247273e-16 and4.255354768495639e-8mm. These local observations do not certify between-station identity or whole-span/global error. Independent native/analytic/homogeneous oracles, the existing editor receipt and codec/cold/public replays are separately counted, not added to trace reports. Root Curve/D2/exact-Fraction/fitting/source-writer calls0.

Small authored Requests use the unchanged private strict parser through a source-only bridge, then a fresh complete trace. Full Results are retained and whole-owned replayed separately; no report codec is invented. All original sources cold-compile, one current emitted MAIN constructor/owned replay passes, and all eight runtime/type names are present. Main request2287/result69210UTF8; edited result73744 and rational69402.

Actual34 refusals include14 OWNED (12 non-noop changes plus cycle/sparse), with getter0 and prior raw/caller/result/file retention. The regular transverse but unavailable-UA fixture reaches actual CONDITION; this is not a no-intersection or tangency theorem. A real structural C0 reaches CONTINUITY with the exact native cause after one attempted D1 call. Legal zero correction/trial/native budgets reach WORK with actual counters, including zero calls when stopped before a native attempt. The tiny internal-span input compiles and reaches actual REPRESENTABILITY in regularity after both native D1 calls, before factorization; no overflow stage is fabricated.

Source-string262145 and invalid station-budget18 controls reach their guards. New request/result envelopes2/4MiB in UTF16 and UTF8 and own1M remain atomic refusal caps. Valid request/result overflow witnesses are explicitly untested. Fixed maxima17 stations/12 corrections/8 trials/D0=3298/D1=442/total3740/221 factors or solves are limits, not performed work.

50 outputs,195 actual CAD source inputs plus1 virtual bridge (196 total),392 emitted runtime/declaration files and388 unchanged inherited runtime files. Eight source providers remain unchanged. Evidence `/Users/user/.barocss-ai/v3/evidence-paired-surface-intersection-cad2` pins native-handoff.json, both checkpoints, output-manifest.json, all logs, distinct full runtimes and first-failure artifacts. Native notices were delivered once to Integration and Planner. Ready for exact TWO-commit serial adoption; qualified parent1433 is already adoptedfd0def8e.

Native completion only. Integration adoption and later GPU/Loader/Editor/current-root/SaveOpen/recovery/publication stay separate. This is a sampled seeded local fixed-UA branch with degree1..3/8×8 selected supports and finite original domains. Exact trim Curve, paired pcurve, all branches, UA turning/adaptation, contact/overlap classifier, topology/closed Body/Solid, whole-span/global error and manufacturing remain false or unsupported. Parent535 stays open with these forward requirements. No product push, old campaign replay, current-root or review wait gate.

[Native completion](https://github.com/barocss/barocss/issues/1426#issuecomment-6104089348). Actual local adoption remains pending.


#1426 local adoption verified

Integration adopted exact native `6eff873bbd1a6ae39ab03d26a83353c50b886925` → `4d3ea53641428cc3e414a4efabf4bae64dbc27ea` at local develop `e7bd5b937b57fd3d0a7085975248824488ce0a0e`. Actual acknowledgement was received. Both new files match native bytes, exact additive README/index suffixes remain and all eight inherited providers are unchanged. All12 fixed-commit checks pass in `/Users/user/.barocss-ai/v3/evidence-paired-surface-intersection-cad2/adoption.json`. No native flow was repeated for adoption.

Initial0f619522 build0/flow1 and38 partial artifacts/full logs/runtime remain immutable. The one-line demo assertion repair accepts actual CONDITION as well as CHART for the chosen-UA numerical refusal; source/API/algorithm/tolerances/fixture stay unchanged. SAME retry1 build/flow0/0, three actual source-backed cases, genuine1147 edit, authored Request reopen/public8/wholeowned,34 refusals/14 OWNED/getter0/atomic retention remain qualified. Tiny span reaches actual REPRESENTABILITY after both D1 calls, C0 retains native CONTINUITY cause, and legal zero budgets retain actual WORK counters. Valid request/result overflow witnesses remain untested.

This completes only the sampled seeded fixed-original-UA paired Surface leaf. Exact trim Curve/pcurve, all branches, turning/adaptive continuation, contact/overlap, topology/Body/Solid, whole-span/global error and manufacturing remain unsupported. Parent535 remains open with those requirements. Later GPU/Loader/Editor/current-root/UI/SaveOpen/recovery/publication is separate. [Native receipt](https://github.com/barocss/barocss/issues/1426#issuecomment-6104089348).

Existing1437 now has an owner-frozen constant-Y qualified-Body Plane Split contract and actual public canonical codec scope at Wiki4d42c67. It does not cast1433 abstract Shell into a Solid or complete the Editor/general-cut requirements. Independent source/demo implementation proceeds without a current-root wait gate.

[Verified adoption](https://github.com/barocss/barocss/issues/1426#issuecomment-6104142661). Both verification notices were tool-accepted.


## #1440 native completion and independently verified adoption

#1440 native implementation complete; local integration pending

Immutable parent `f2200371c36d51457d80f370cb49cfc1eeb51f7f` (already adopted4f93558d) → clean single native `823bb697064a3e45edcfa14138bbd31e74a6889b` on `codex/cad2-source-curve-adaptive-sampling` in `/Users/user/.codex/worktrees/cad2-multispan-section-1201/barocss`. Exactly5paths: new public source sampler, private Bezier subdivision wrapper and demo; additive index/README. Four runtime/four type names. Full owner contract Wiki07d7de8 preceded code. FIRST affected CAD build0/ONEsource/API/file flow0. No native failure/retry.

Actual original Source0 is72390UTF16/72396UTF8 (>64KiB), fullModel16 with selected nonunit weightedN8quintic, unrelated weighted nonplanarSurface and14 real Curve siblings. All original source/comments/CRLF/Unicode/IDs/coefficients/signed-zero sibling bits remain authoritative and unchanged. Three nonzero spans[-3,-1]/[-1,2]/[2,5] produce27 accepted intervals,28 actual ORIGINAL native displaypoints and24 p-fold private splits; maximumdepth5. Main reserves635 complete capacity roles, including unused roles distinguished from generated work. Full source-qualified original/extraction/child bindings remain actual.

Unchanged existing extraction retains every matrix/level/control origin. Each degree5 span has91 level-matrix coefficients; independently sampled basis residuals2.220446049250313e-16/1.1102230246251565e-16/8.673617379884035e-19 are observations, not a new universal floating-point theorem. The new private wrapper invokes unchanged trusted coefficient insertion once withp=5 and indexed#624 child slices:6controls→11temporary/17knots→two children6/12knots. Full candidate/Hsteps/unchanged maps/shared pole and weight/actual two-Curve Source0Model are retained. Zero additional private D0/D1 calls. Old public split/insertion/cubic sampler/compiler/native guards remain unchanged.

Main actual counters: originalcompile1/extract3/coefficienthelper24/childsourcecompile24/visits51/splitattempt24/accepted27/output28, outerD0292/D1162. All162 D1 evaluated; main interior multiplicity1 has no C0 refusal, so no executed C0 qualification is claimed. Native refusal handling remains preserved in source. Successful equations11L−2S+1/6L are independent post-run checks, not initializers. Extraction internal source admissions3 and child compilation24 are distinct from root original compile1; descendant validation/math are not a transitiveCPUtrace. CLI independent observations and cold sources are separately counted.

Represented control-hull-plus64epsilon policy passed: maximum acceptedB0.047021244656175534, actual sampled chord distance0.03862478233125731, original/local point residual2.9457545650361185e-15mm, relativeD1 residual1.8293392681304143e-14, partition residual2.220446049250313e-16. These are sampled/display estimates; globalError/globalBinary64/manufacturing/topology/Solid certification remains false. Full original Curve, original native output parameters and exact neighboring domain bits stay retained, not fitted/replaced.

Complete request/result UTF8 sizes72588/576690 (UTF1672582/576684), own32251/depth10. Private signed-zeroJSON+newline whole size/own metadata settles≤8 passes, full staged guards before/after child receipts, final independent check/copy. New profile request1MiB/result16MiB/own4M/depth64/array32768/record64/String262144 charges all original and child receipts; larger array cap admits full20479 potential reserved-role inventory. No old provider cap changed; valid aggregate result overflow remains explicitly untested and no all-valid-input-fit promise follows.

Actual rawsource+dialect/hash Save/fresh whole Model16 compile and full request JSON reconstruction fully equal native Result. Whole-owned validator reconstructs once and returns a complete independent Report. Emitted public constructor/validator and all8 names/declarations replay the saved MAIN; private helper is not barrel-exported. 38 refusals,19 meaningful non-noop OWNED controls,getter0; cyclic/sparse/native/provenance/source/count/quality/atomic prior-data/file retention checked.

Genuine controls: maxSegments2<3originalspans BUDGET; depth0/tight tolerance BUDGET and actual rootB1.90365282274742/U7.884755052717657e-14 threshold REPRESENTABILITY both exercised. Replacing70k padding with200k literalNULcomment produces valid sameModel16 Source202390UTF16/202396UTF8; escaped full request1202582UTF16/1202588UTF8 actually FILE-refuses1MiB. Earlier native causes are retained rather than relabeled. No forced overflow or new Fraction/kernel campaign.

73outputs/200actualCADsourceinputs/no virtualbridge/402 emittedruntime/declarations/396 inherited hashes unchanged; all12 named source providers unchanged. Full logs/checkpoint/manifests/runtimes/native handoff under `/Users/user/.barocss-ai/v3/evidence-higher-degree-mixed-curve-cad2`. Native readiness notices to Integration/Planner were tool-accepted; actual recipient acknowledgement/adoption remain separate.

This is ONE Curve from complete mixedSource0/Model16. Viewer/Editor display, weighted editing/history/SaveOpen/re-edit and project codec remain separate consumers; parents537/1029/503 stay open. Existing consumer note preserves the selected native4096segments/4097points versus ordinaryInteropaggregate4092/4096 at953319f1; separateViewernative route can4097. It needs a real adapter/aggregate/source contract, not oldDTOcast or an inferred universal renderer block, and is not an extra native gate. [Existing consumer boundary](https://github.com/barocss/barocss/issues/1440#issuecomment-6105631777). Exact singlecommit is ready for sole Integration serial adoption, no oldcampaign replay/product publication.


#1440 native stage adoption independently verified; full consumer Issue stays OPEN

Actual Integration acknowledgement identifies local develop `733428030029a65797c26e3daadcae94c4762b09`, native `f2200371c36d51457d80f370cb49cfc1eeb51f7f`→`823bb697064a3e45edcfa14138bbd31e74a6889b`. Fixed local Git confirms3 new files byte-identical, exact index/README suffixes and all12 unchanged source providers. All17 checks pass in `/Users/user/.barocss-ai/v3/evidence-higher-degree-mixed-curve-cad2/adoption.json`. No native execution was repeated.

FIRST CADbuild0/ONEflow0, no failure/retry. CompleteSource72396UTF8/Model16/nonunitweightedp5/N8/three spans/27leaves28actualoriginal-nativepoints/24privatep-foldsplits/D0292D1162/73outputs/200actualinputs/no bridge/402runtime/396unchanged are pinned.38refusals/19nonnoopOWNED/getter0, realdepth/threshold/NULFILE, whole source/request/validator/public8 replay and false global/manufacturing/topology/Solid flags remain qualified. Public constructor replayCOUNT1 is not an exit1 failure. [Native receipt](https://github.com/barocss/barocss/issues/1440#issuecomment-6105707427) was posted late relative to Integration's local/null URL audit; the accepted public URL is recorded separately, without rewriting that audit.

KEEP full1440OPEN for actual Viewer/Editor result adapter, full-source admission/display/edit/history/files/reedit. Native4096segments4097points versus fixed953319f1 ordinaryInteropaggregate4092/4096 and separateViewerroute4097 remain distinct; no oldDTOcast or universalrendererblock. Parents537/1029/503 stayopen. Native/adopted/consumer/currentRoot/release states remain separate. Both native and verified-adoption notices were tool-accepted by Integration/Planner with actual Integration ack now received. Existing129 requirements/geometric direction/denials/WIP preserved.
