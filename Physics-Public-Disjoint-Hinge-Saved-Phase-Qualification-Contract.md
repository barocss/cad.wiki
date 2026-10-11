# #1489: Selected saved-phase qualification contract

Status: **SELECTED BEFORE-CODE CONTRACT; execution UNRUN**. Root selected this contract after three source-only agent reviews on 2026-10-11. No product code, model/reference/provider/import/build/browser execution was performed for this preparation. Source reading and DATA hashes are the evidence. Prior drafts/reviews remain historical proposals. Observed Integration `726266ac1aaf18fe7dc7376546ee4f3a14135fb4` has zero native World and soft-budget paths. Exact adoption and the existing #1489 start conditions remain required.

Authority: immutable f401 under `/Users/user/.codex/worktrees/physics-hinge-world-1179/barocss`. Paths below are relative to that root. Published saved-reference11-key request, actual6-key DTO, reference6-key payload, authentication receipt, historical parent9-key replies and deferred actual rule are unchanged.

## 1. New qualification seam; exact grammar

Do not reuse/edit full-World `reference-reply.mjs.qualifyReply`. It requires actual whole-World checks and request.outcome, absent from saved-postcontact. New qualification-only adapter must not call `world_observation.compare/observe_parent`, `P.evaluate_physical`, `P.at_precision` beyond selected derive calls, `exact_model`, `output_certificate` or another pose/row/solve evaluator.

Outer EXACT8 keys remain `{ok,resolved,executionFailure,referenceStatus,metrics,reference,violations,error}`. Reference EXACT6 keys remain `{derived80,derived120,pairModels80,pairModels120,historicalPairReplies,bank}`. Full models preserve tagged Decimal/Fraction values; historical replies are not new actual proofs.

Selected metrics EXACT8 keys:
`{actualCompared,pairActualCompared,checks,projectedErrors,pairErrors,reportErrors,capErrors,precision}`.

actualCompared:Boolean; pairActualCompared:dense Boolean[2] in canonical Z0/Z1 order. These indicate NEW actual comparison only; complete RETURN requires true/[true,true]. A prediction/bank discrepancy before actual access retains false/[false,false].

checks EXACT21 keys, Boolean|null each:

Input/expected-only:
`inputMappingMatch,sourceInputBitsMatch,postContactInputBitsMatch,bankBeforeMatch,derivedPostContactMatch,derivedExpectedMatch,bankCertificateCorrespondence,independentExpectedPhysicalQualified`.

New actual:
`callerBodyOrderMatch,callerJointOrderMatch,actualIdentityMatch,actualRawMatchesJSON,projectedBankBitsMatch,jointReportsBankBitsMatch,bodyCorrectionsBankBitsMatch,reportCapsBankBitsMatch,callsMatch,reportBaselineIsPostContact,reportBMatchesCorrection,reportTargetAuthorityMatch,capDecisionMatch`.

Null means UNREACHED, never success. Complete RETURN requires ALL21 true. Flags have explicit authorities: immutable directed endpoint map; input source/POSTCONTACT raw+metadata; full prior report memory; derive-versus-bank numeric correspondence; exact expected certificate correspondence; source-extracted expected physical gates; actual caller layout/IDs/raw representation; exact actual-versus-bank bits; observed phase counters2/2; actual corrections from POSTCONTACT; B correction used in public report; report target matches independently derived target at1e-9, not raw final twist exact equality; independently recomputed strict cap. No flag asserts full World actual calls, work/contact observations or new actual native certificates.

projectedErrors: null before actual comparison, otherwise EXACT `{positionM,quaternion,velocityMps,angularVelocityRadps}`. Finite Number>=0 maxima across4 canonical bodies; gates p/q1e-12,v1e-10,w1e-9. Source: world_observation.py:73-89 and reference-reply.mjs:58-72.

pairErrors:dense2 array in canonical order; each EXACT `{postContact,projected}`. Each phase entry null iff not measured, otherwise EXACT8 fields `{positionM,angleRad,quaternion,velocityMps,angularVelocityRadps,linearMomentumKgMps,angularMomentumKgM2ps,energyJ}`, ALL finite Number>=0 and ALL<=1e-12. Complete RETURN requires all4 entries/non-null fields. postContact is authenticated INPUT measurement; projected is measurement recomputed from new actual raw. Neither is a newly observed producer-published diagnostic.

Exact source route: after expected/bank complete, unchanged `M.pair_metrics(bodies,joint,restOrigin)` then unchanged `M.pair_error(measured,derived120.pairs[i].phaseMetrics[phase].raw)`. Reconstruct INTERNAL mass/inertia/metadata from authenticated config/input, not new actual fields. Rest origin is [0,0,componentZ], not moving midpoint. Grouping is original motor reference.py:576-582: anchors/gap/COM; twist/axis/limit; qnorm; A/B/relative anchor velocities; B−A omega; P vector; orbital/spin/total L; native KE. The pair angular1e-12 metric gate coexists with body-frame omega1e-9; one cannot replace the other. Source World compare_pair:208-218 and validator:75-87.

reportErrors:dense2 entries; null until that pair's actual report/corrections read, otherwise EXACT `{angleRad,linearImpulseNs,angularImpulseNms,motorImpulseNms,bodyLinearImpulseNs,bodyAngularImpulseNms}`. Finite nonnegative maxima; angle<=1e-9, all impulse/correction fields<=1e-12 in named SI units. body* include BOTH corrections. Compare against independent expected and recomputed actual jumps; retain the MAX of both errors as original observation does. capErrors:dense2 entries; null until cap read, otherwise EXACT `{angularReactionNormNms,maxReactionNms}`; finite nonnegative, norm<=1e-12/maxReaction errorEXACT0 and valuebits exactly.01. Boolean cap branch is separate, never coerced to number.

precision: null if not reached, else unchanged EXACT `{algebraMaxDifferenceByUnit,scalarRepeatMaxDifferenceRad,algebraResolved,scalarResolved}`. algebra dictionary EXACT9 keys `{positionM,quaternion,velocityMps,angularVelocityRadps,linearMomentumKgMps,angularMomentumKgM2ps,energyJ,impulseNs,angularImpulseNms}`; complete RETURN all finite>=0/non-null and<=1e-25. Scalar finite>=0<=1e-12rad. Resolved flags strictBoolean true for RETURN. Use unchanged `world_observation.precision(low,high,low_models,high_models)` at world_observation.py:29-66 once on already returned values per request. No optional additional precision evaluator is selected. Model problem/exact equality is required. Preserve full precision proof in selected reference payload.

## 2. Input-derived physical qualification: exact model-field extraction

`independentExpectedPhysicalQualified` is conjunction over BOTH low/high pair models and BOTH raw/normalized modes below. Use returned model fields; do not call a gate helper that recomputes low/high solves. Existing function has no exported gate-only API, so a small source-provenance extraction is NEW authored qualification code, frozen before trial.

| Gate | Already returned field and unchanged limit |
|---|---|
| Expected pose/q | model.after[mode].anchorGapM<=1e-9; quaternionNormError<=1e-9 |
| Report/limits/axis | after limitExcessRad<=1e-9; abs(reportedAngleDifferenceRad)<=1e-9; axisDeviationRad<=pi/180 |
| POSTCONTACT conservation | model.metrics[mode+'ComChangeM']<=1e-12; LinearMomentumChangeKgMps/AngularMomentumChangeKgM2ps/GeometricAngularMomentumChangeKgM2ps<=1e-7 |
| Kinematics | magnitude(after.anchorRelativeVelocityMps)<=1e-9; magnitude(after.relativeAngularVelocityRadps[:2])<=1e-9 |
| Eligible stop | problem.stopKind determines upper/lower sign; signed outward after relativeOmegaZ<=1e-9; none has no outward constraint |
| Raw/normalized agreement | model.metrics.rawNormalizedGeometryDifference<=1e-12 |
| Energy/objective | after energyJ/geometricEnergyJ finite>=0; model objectiveDecimalJ and exact.objectiveExact finite/nonnegative as source representation allows |
| Original prediction bounds | every model.actualRecords p component<=10000,v<=1000,omega<=1000,q<=1 in absolute value, all finite; these are expected records in no-output mode |
| Exact expected certificate | already returned exact rank==rowCount11/12; primalZero/stationarityZero/stopKktPassed true, objectiveExact>=0; low/high problem and exact equal; authenticate historical expected certificate equality; no new certificate evaluation |

Source velocity reference.py:413-434,531-538,553-607. Specifically DO NOT copy no-output default flags actualFrameCertificatePassed,actualNativeCertificatePassed,changedComponentsAgree,identityBitsPreserved,branchAgreement,sourceCursorRetained as new actual results. Do not treat null model.actualFrame/model.actualCertificate as a passed certificate. Only exact RESULT ALREADY COMPUTED in model.exact is used.

Retain original WHOLE expected-World safeguards separately from pair POSTCONTACT conservation. Source `world_derivation.py:169-183`: complete derive must reach report-ready with expectedRefusal:null; all projected p/v/omega finite within10000/1000/1000; raw quaternion norm error<=1e-12 (STRONGER than parent observation1e-9); source→projected Euclidean movement<=10m; both original caps not exceeded. Do not relax to parent qnorm or drop displacement. Fields are available from derive.frames/source, not new actual.

Apply source-extracted original World expected quality from world_observation.py:228-262 to retained derived phase observations: final raw/normalized anchor<=.002m, qnorm/limit/report<=1e-9, axis<=pi/180, COM distance from original rest origin<=1e-5, source→final P delta<=1e-7 and L delta minus original command angularImpulse+torque*dt<=1e-7; body plane drift<=1e-12 and full source displacement<=10. The stronger pair anchor<=1e-9 is ALSO retained, not replaced by.002. Commands here are authenticated historical FIRST inputs, not new public commands. Use retained raw/normalized phaseMetrics/source/actions, no extra optimization or native call. Final independent separation and its80/120 precision are already retained in derive.contactChecks.final; require recorded noHit and original1e-25 precision. No new native final detector observation is claimed.

Failure labels identify precision/pair/mode/field and actual measured value in retained models; no opaque True from historical/default flags. Expected independent/bank bit differences are recorded but add no NEW gate: derive-versus-bank uses original numerical gates and exact certificate correspondence. Exact actual-bank bits remain a separate REQUIRED reuse criterion.

## 3. Actual correlation and late access

Until input authentication, both derives, precision, expected physical gates and bank correspondence finish: inspect only outer key names, not actual value/descriptors/shape/raw, nor negativeZeroPaths.actual list. Restore only config/sourceState/postContactBodies roots before derivation. Two schema controls fail here before parent arithmetic. Then validate actual6 keys and restore actual signs/raw; malformed actual is REFERENCE_INPUT, not physical GO. No unknown thrown native payload enters the wire.

Actual pair metadata comes from immutable config and public raw identity. projected raw416B must match projectedBodies JSON restored signs. Complete caller IDs with wrong array order are a resolved order mismatch, not silent sorting of public state. Missing/duplicate/unknown body IDs and invalid raw lengths/types are representation errors. Actual output does not seed expected calculations.

Recompute actual correction for each A/B using the original scalar operation order exactly: `M.scale(M.sub(projected.velocityMps, incoming.velocityMps), 1.0 / incoming.inverseMass)` and `M.scale(M.sub(projected.angularVelocityRadps, incoming.angularVelocityRadps), incoming.inertiaKgM2)`. Do not replace reciprocal-then-scale with per-component division. Incoming is authenticated POSTCONTACT. Compare both submitted corrections with this actual baseline AND independent expected, <=1e-12. Public B report vectors must agree with actual B correction at same gate. Report target compares independent derived target at1e-9; motorImpulse compares independently derived j at1e-12 and bank bits. Recompute norm from ACTUAL B angular correction; submitted norm must agree<=1e-12, maxReaction exact.01, Boolean exceedsCap matches norm>.01 and independently expected branch. Source world_observation.py:182-207 and motor report.ts:33-56.

Every projected13 field/report/correction/cap number and sign must also match authenticated old bank bit-exact under external mapping; metadata/booleans match exactly. These checks link the historical FULL certificate to identical input/output. They are not new native solver certificate checks. Numerical tolerance pass cannot repair a failed bit link. No actual work/energy payload exists; do not fabricate old workErrors or World contacts/counters.

## 4. Exact null/reached and status rules

- Complete RETURN: metrics all8 keys; actualCompared true/pair flags[true,true]; all21checks true; projectedErrors present; pairErrors both phases2pairs present; reportErrors/capErrors2present; precision complete/resolved true. No requirednull. ok/resolved/executionFailure=true/true/false; error:null; violations[]; reference EXACT6 complete. Qualified phase+bank reuse only.
- Well-shaped actual numeric/bit/order/branch/call/correlation failure: flags=false or error exceeds gate, violations nonempty; ok/resolved/executionFailure=false/true/false; status MISMATCH; error:null; complete reached metrics/reference. Stop physical prefix; bank reusefalse. All finite metrics remain actual values, never clamped.
- Resolved expected/bank/physical failure BEFORE new actual: status MISMATCH with false/true/false, error:null/nonemptyviolations. actualCompared false/pairflags[false,false]; actual checks null; projectedErrors null; pairErrors.postContact may be measured INPUT, projected null; reportErrors/capErrors null. precision/reference retained if reached. At least one reached failing expected check; do not read actual to populate it. Full phase qualificationfalse.
- Independent precision/reachability/model problem/exact discrepancy unresolved: status UNRESOLVED, false/false/true; metrics null or valid explicit reachedpartial; reference genuinepartial ornull; error:null; nonemptyreasonviolations. EXECUTION_FAILURE, not a resolved physical gate failure.
- REFERENCE_JSON or REFERENCE_INPUT: status UNRESOLVED,false/false/true; metrics/reference null,violations[], error EXACT `{code,message}` with selected original literals. These qualify ONLY explicit negative control receipts; otherwise EXECUTION_FAILURE. No parent solves for input negatives.
- Unknown exception/childnonzero/missingreply/partialEOF/storage failure: preserve actual raw stdin/stdout/stderr/exit/prefix; no invented reply. EXECUTION_FAILURE.
- PRODUCER_REFUSAL is NOT successful saved-postcontact status: actual6 has no refusal payload. Native phase throwing stops existing producer handling; do not fabricate actual/calls. A resolved independent safe refusal contrary to successful bank is MISMATCH; genuine unresolved resource is UNRESOLVED.

New qualifier enforces exact keys/dense counts/strict types/finite nonnegative errors/no Number(null) or Boolean conversion; unknown/missingkeys/status contradictions are reply-schema EXECUTION_FAILURE. MISMATCH requires a failing reached gate/check and nonemptyviolations; okfalse with no evidence is invalid. A required field cannot become null to avoid failure. SOURCE6 compares actual once; compiled6 reuses expected and independently compares DATA with same rules, additionalIPC0. Their receipts remain separate.

## 5. Counts and unchanged limits

Selected6 cold positives invoke immutable derive12times and pair at_precision24times. Two input guards invoke none. New measurement/gate-only source reads use returned models/data and do not add solves, pose passes or native calls. Native internal SOURCE6+compiled6 phases invoke projection/report24each; Angular/motor/FREE/contact/World0 for these phase calls. No old14/93 replay, new public admission claim, or typed current-world error scope is added by this qualification draft. Root selection is complete for this qualification seam. The actual adapter source, full provider closure and emitted provenance must still be frozen before any execution. This contract selection is not model GO, implementation completion or code adoption.

## Source identity and next action

The seven-file source-only provenance ledger below is not a whole execution freeze. Its original JSON is 2631 bytes, SHA256 `045408562c5412bfb1d28f7db854a4b4f2a2b2f2e4e8ca640a0f7b4d312e3739`. All files are read from clean native f401.

```json
{
  "kind": "SOURCE_ONLY_QUALIFICATION_PROVENANCE",
  "commit": "f40123da0eedb19245688557f865e1beb09d47ef",
  "calls": {
    "World": 0,
    "model": 0,
    "reference": 0,
    "build": 0,
    "browser": 0
  },
  "files": [
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/reference-reply.mjs",
      "bytes": 9825,
      "sha256": "e096aef831c3721239226498b5340c62135748526cda8dc5fdae2e4719c8ec5d",
      "gitEntry": "100644 blob 9a7a63a7b671e27ff89cd8c4ebf66e06fddc69a9\texamples/physics-rigid-hinge-velocity-world-reference/reference-reply.mjs"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/world_derivation.py",
      "bytes": 14635,
      "sha256": "c7762592fb6d2830d5c737e16781c4cfdae95b15c14213e1dc416f588f922220",
      "gitEntry": "100644 blob 6710adfbb53b81442c388d35bb805993dbbe23ad\texamples/physics-rigid-hinge-velocity-world-reference/world_derivation.py"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/world_observation.py",
      "bytes": 28443,
      "sha256": "b952b48312f8c706c347d0f401d6d52ff97e9b4c5355ba19ffefe41a440f4e66",
      "gitEntry": "100644 blob 1136ec1682eb4346e5fd8358f68b0b978616f4a5\texamples/physics-rigid-hinge-velocity-world-reference/world_observation.py"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-world-reference/world_schema.py",
      "bytes": 19432,
      "sha256": "35ab3d77efff2e284db32bce9d92c5395d47abdf91967ed0d0a4afc74f89264e",
      "gitEntry": "100644 blob 3f88aaabc46979ca9a699cfa74f710faac07a6db\texamples/physics-rigid-hinge-velocity-world-reference/world_schema.py"
    },
    {
      "path": "examples/physics-rigid-hinge-velocity-reference/reference.py",
      "bytes": 42467,
      "sha256": "2e062eadbaa1283f2626e51cf240f07f6c4e6714f5e409fcc443b58a24e518cc",
      "gitEntry": "100644 blob 37cfff38146095939dfec6c70ae314c64d89dc39\texamples/physics-rigid-hinge-velocity-reference/reference.py"
    },
    {
      "path": "examples/physics-rigid-hinge-motor-reference/reference.py",
      "bytes": 52948,
      "sha256": "c4642fa0f06ca6a11a05fee3de80bb6ad19b5a29d27da423e69715bb706489fc",
      "gitEntry": "100644 blob bb1947b32bb44f79953a13c38211842ee2bea144\texamples/physics-rigid-hinge-motor-reference/reference.py"
    },
    {
      "path": "examples/physics-rigid-hinge-motor-reference/report.ts",
      "bytes": 3688,
      "sha256": "b687dadc56d3bd12dabe7938bfba141344f3899a0415e6cd93f5f43a9bcd2b01",
      "gitEntry": "100644 blob 426c6529aa399f2ec2d8dce92318f64b13784f21\texamples/physics-rigid-hinge-motor-reference/report.ts"
    }
  ]
}
```

Next: verify exact native f401 adoption, then freeze the new qualification adapter and product transfer sources/providers/emits, run the selected model/phase qualification, and implement only the proven public mapping. Public #1489 and live Viewer #1490 remain PLANNED. The completed private 1200-step runs, previous input authentication and #826 budget campaign are not repeated by this preparation.

[Selected input/reference grammar](Physics-Public-Disjoint-Hinge-Saved-Reference-Contract), [selected public preparation](Physics-Public-Disjoint-Hinge-Selected-Preparation), [CPU issue #1489](https://github.com/barocss/barocss/issues/1489), [roadmap](Physics-Product-Roadmap).
