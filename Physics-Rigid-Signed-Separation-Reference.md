# Signed separation-row reference — planned #1344

## #1344 실제 분리 간격 참조 GO와 다음 월드 — 2026-10-11

**#1344의 지정된 과거 입력 검증이 통과했다.** 기준 `d6b552f9` → 원형 `4db625ff` → 전체 소스 `8a9ec82c` → 제어 검사 수정 `76236492` → 기록 표기 `44262cc2` → 두 몸체 전송 형식 수정·측정 `a67f30a0` → 네이티브 `2ef09ad2ac481bbe5c84ff7850c54115a69fc655`다. 커밋 6개와 새 파일 90개만 추가했고, 원래 추적 파일 11,359개의 mode/blob를 유지했다. [실제 결과](https://github.com/barocss/barocss/issues/1344#issuecomment-6100225725), [통합 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6100225967)에 증거와 범위를 남겼다. 정확한 통합은 아직 확인하지 않았다.

ALIGNED5·OFFSET3·YAW4의 보관된 PRE 위치에서 기존 6·6·7행에 누락 쌍 2·2·1개를 더해 각각 8행으로 풀었다. 새 행의 법선과 음의 간격은 PRE 자세의 새 조회에서 계산했다. 실패 후 쌍 목록은 **사후 선택 자료**이며, 새 결과나 법선으로 쓰지 않았다. 2 mm 미만 누락 두 쌍도 포함했다.

세 실행 경로의 9개 문제, PRE·가상 결과의 전체 쌍 관찰 648개, 선택 행 조회 72개가 통과했다. 최대 원시·정규화 침투 깊이는 다음과 같다.

| 장면 | 원시 최대 깊이(m) | 정규화 최대 깊이(m) |
|---|---:|---:|
| ALIGNED | 3.3202289982045505e-16 | 3.3211003823696395e-16 |
| OFFSET | 2.0781481200616897e-16 | 2.0782161714761664e-16 |
| YAW | 2.495685890466367e-16 | 2.496367524740224e-16 |

모두 구현 전 고정한 `1e-12 m` 이내다. 위치 참조 오차 최대 `8.023096076392733e-18 m`, 목적함수 오차 `3.7269449679189215e-20 kg·m²`다. 정확한 Fraction 인증 값 0과 실제 Float64 잔차를 구분했다. 새 가상 위치는 PRE에 이동을 한 번 더한 값이며, q/v/omega와 정적 몸체 비트는 유지했다. 각 원시 자료는 936 B, 세 경로는 정확히 일치한다.

첫 빌드와 타입 검사는 통과했다. 첫 `-0`·JSON `0` 기대값 비교와 다음 두 몸체 전송 길이 오류는 로그·소스와 함께 보관했다. 수학·입력·허용값은 유지했고 검증기 숫자 비교와 네 곳의 208 B 전송만 수정했다. 당시 실제 장면 문제 수는 모두 0이었다. 수정 뒤 한 번의 실제 9개 문제 흐름이 통과했다. 최초 시도가 모두 통과했다고 표시하지 않는다.

독립 검토는 현재 소스 671개, 실제 빌드 파일 524개, 원래 진단 409개 소스 해시·38개 증거와 원래 월드 356개 소스 해시·63개 증거를 확인했다. 기존 JS·Fraction 계산 순서·피벗·허용값·256개 마스크는 그대로다. 증거 64개와 로그 10개를 Git에 보관했고, manifest SHA256은 `ac4542622ca95781198a01f9ba4da4ba43bf5555f15f0a860188a1b256eda90f`다. 기존 #1264의 실제 월드 실패는 그대로 유지한다.

GO는 **세 과거 입력의 사후 선택된 분리 간격 참조**다. 현재 상태만으로 행을 고르는 실제 월드·36행 일반 솔버·각/마찰 법칙·힘 하중 보정·10초 안정성·Viewer·비용·공개 엔진·발행은 별도다.

**다음 계획 이슈 #1384를 만들었다.** [현재 위치만 쓰는 분리 행 월드 계약](Physics-Live-Signed-Row-Closure-World-Plan)은 실제 #1264의 속도 계산 64회와 위치 단계 1회를 유지한다. PRE·가상 자세만 보고 행을 하나씩 추가하며 최대 8행·9회 선택으로 제한한다. 실패 쌍 목록을 미래 예측에 쓰지 않는다. 정확한 #1344 통합과 새 API·오류·힘 기록·원자적 거부·리터럴·수치·참조 고정이 시작 조건이다. 아직 World는 구현하거나 실행하지 않았다. Planner에는 새 번호와 제목만 알렸다. 기존 #1179의 힌지 월드 준비와 구분한다.

## 시작 조건 갱신 — 2026-10-11

부모 #1308의 실제 통합과 원래 증거를 확인했고 범위 이슈는 CLOSED다. 기존 #1344는 OPEN이다. 화면·저장·복구 검증과 코드 준비 상태를 구분한다. 새 모델·API·수치·오류·입력·참조 계약 고정은 계속 필수이며, 아직 새 구현이나 실행 결과는 없다.

## 분리 간격 진단 완료와 다음 계약 — 2026-10-11

**#1308 진단 검증을 통과했다.** 기준 `63d20195` → 측정 `3f66079c` → 네이티브 `5f9444606dac11dc8087c3073c42cfb574a831a5`다. 로컬 커밋 2개와 새 파일 58개다. [실제 결과](https://github.com/barocss/barocss/issues/1308#issuecomment-6098751069)와 [Integration 전달](https://github.com/barocss/barocss/issues/674#issuecomment-6098751497)에 증거와 정확한 범위를 기록했다. 정확한 통합은 아직 확인하지 않았다.

972개 쌍 관찰, 324개 전후 관계와 9개 Fraction 참조가 세 실행 경로에서 일치했다. ALIGNED의 `b4/b5`, OFFSET·YAW의 `b1/b2`는 보정 전 독립 기하 계산에서 분리돼 있었고 현재 솔버 행에 없었다. 기록된 이동 후 깊이는 각각 `0.0034315556403973985`, `0.0021964824677117244`, `0.0021317300099907652 m`다. 이 쌍들은 이전 단계 행에는 있었다. OFFSET의 선택 축은 같지만 동률 축 집합은 줄었다. 전체 축·쌍·반올림 관계를 기록했다. 진단 GO가 월드 통과를 뜻하지 않는다.

**다음 #1344를 계획 상태로 만들었다.** [음의 분리 간격 참조 계약](Physics-Rigid-Signed-Separation-Reference)은 현재 접촉 행에 보정 후 겹친 누락 쌍을 더한다. 2 mm 미만 쌍도 포함하므로 행 수는 `6+2`, `6+2`, `7+1`이다. 원래 8행 한도를 유지한다. 선택은 이미 기록된 실패 결과를 이용하는 사후 선택이다. 실제 월드의 미래 접촉 예측으로 표시하지 않는다.

원래 비음수 깊이 솔버는 유지한다. 새 `boundM` 서명과 새 분리 쌍 SAT 조회를 별도 소스에서 정의한다. 새 조회는 현재 자세에서 축·간격을 계산한다. 이전 접촉 법선이나 참조 계산기의 답을 후보 입력으로 사용하지 않는다. 세 입력의 가상 결과에서 전체 36쌍의 침투가 `1e-12 m` 이하인지 검사하는 목표를 고정했다. 아직 측정하지 않았다.

#1344는 정확한 #1308 통합과 새 API·소스·입력·오류·참조 고정 뒤 시작한다. Viewer·비용·공개 솔버·실제 월드와 발행은 별도다. Planner에는 #1344 번호와 제목만 알렸다. #1309는 별도 소스와 참조를 고정했으며, 타입 설정·타입 좁히기의 원래 실패를 보관하고 실제 수치 실행 전 검사를 진행 중이다.


## Complete contract

# PHYS-ENGINE-CONTACT-14: Qualify signed separation rows in a detached position reference

**Status: PLANNED.** Do not implement or execute before exact #1308 adoption and the complete private API/source-difference/input/error/reference freeze. Native diagnostic GO supplies the measured gap; it is not a world repair.

## Root selected contract and evidence

Parent #1308 native **5f9444606dac11dc8087c3073c42cfb574a831a5**, measured3f66079c, manifestSHA **89e005c04d48a0397cc4f92bfcf655ae2286b75897c11be457d5b36c8c4c8020**, [actual result6098751069](https://github.com/barocss/barocss/issues/1308#issuecomment-6098751069). Actual972pairframes/324transitions/9Fractionchecks resolve. Original1264world physicalNO-GO remains. All omitted post-overlap pairs, INCLUDINGbelow2mm, give6+2/6+2/7+1 rows. This is retrospective archive-derived selection, not a live future-pair detector.

Root selects separately named signed `boundM` schema and owned minimal JS/Fraction copies. Parent1263nonnegative admission/algorithms/error receipts remain unchanged. Preserve bodycap9,rowcap8,256masks,pivot1e-14,feasibility1e-12,objectiveTie1e-24. A new private original-arithmetic pre-SAT readout is required because originaldetect/selector returnnull for separatedpairs. It keeps original15axis order/rawquaternion/skip rules, continues past separation and returns firststrictmin/allties/support/projection/normal/signedmargin. Independent SAME-AXIS raw/normalized80/120 checks certify it, with all nonzero axes retained independently. No stale normal or oracle-fed candidate vector.

Apply candidate u ONCE to detached copied PRE positions. Root freezes **all36hypotheticalpair nonpenetration <=1e-12m**, agreement1e-12m andprecision1e-25m. These are new UNMEASURED targets; no widening of old2mmworld gate or old1263profile. Exact current/original signedaxis/refusal/invalid/singular/infeasible/copy/static/bodybounds/mask/certificate messages and literal controls must be enumerated with full source BEFOREcode/run. Any >8row or unresolvedaxis/gap attribution refuses; no truncation or new closureloop.

Firstconsumer: three recorded first-failed preframes, nine acrossgraphs, eightfreshlycorresponded rows each. 648pre+hypotheticalall-pair observations,72row correspondences acrosssource/repeat/genuinecompiledhelpers, separateexactFractionobserver. No PhysicsWorld/step, cache/velocity phase replay, changed normal/material/inertia/acceptedarchive, forcecalibration or publicsolverclaim. Nextliveclosure/world model requires its own contract; retrospective success cannot admit it.

OwnedONLYNEW examples/physics-rigid-signed-separation-reference/**; separate profile/axis/rowbuilder/kernel/observer/control/harness modules and separateindependentworker. Exact1308adoption+1264/1263interfaces/nativeproof required; current674/1254screen/file/recovery alone isnotcodewait. No productpush/PR/deploy/npm/release. Root manages detailedWiki and parentlinks; Planner receives onlynewnumber/title.

Fresh duplicate checks: allstates signed-position/separation-coupled andCONTACT-14 searches, plushelperallstateaudit; no duplicate implementation successor. Closed1252diagnosis/current1308diagnosis and1263positive-rowreference are distinct. First malformed combined ghsearch invocation was rejected and corrected with explicit--repo; no permission/dependency claim is inferred from that syntax failure.

## Complete selected plan

# DRAFT — CONTACT-14 detached signed separation-row reference

Source-only planning. Root has not selected a new Issue or implementation. No code, solve, oracle, world, build, trial, Issue/Wiki or remote write follows from this file.

## Measured gap and duplicate check

#1308 recorded DIAGNOSTIC_GO at measured source3f66079c2e4acf10d48422d6511b46c031b27ca8, chosenbase63d20195a9d980a31930c682ed56e8be87d5a11f. Saved /tmp/physics-1308-canonical reports resolve972pair-frame observations,324pre/post transitions and9exact Fraction problems across source/repeat/genuine compiled helpers. No world or JSsolvePosition ran. Original1264world remains physical2mmNO-GO; detached1263linearGO remains scoped.

Every above2mm failed pair was independently separated before the coupled phase, originaldetectnull, omitted from its row problem, and became overlap after recorded translations. ALL omitted-pair post-overlaps, including below2mm, are:

| Scene/pre-coupled step | Existing rows | Added retrospective pair | Independent pre signed SAT margin(m) | Independent post depth(m) | Pre minimizing/tied axis |
|---|---:|---|---:|---:|---|
|ALIGNED5|6|b4/b5|-3.156180493744504e-5|0.0034315556403973985|index12 A.edge.2xB.edge.0|
|ALIGNED5|6|b6/b7|-6.3032497104617706e-9|0.00001996098126396614|index4 B.face.1|
|OFFSET3|6|b1/b2|-1.0413778432673823e-6|0.0021964824677117244|index1 A.face.1; tied A.edge.0xB.edge.2|
|OFFSET3|6|b6/b7|-3.8298767181736916e-12|0.00048443782102639764|index12 A.edge.2xB.edge.0; tied B.face.1|
|YAW4|7|b1/b2|-1.63821455891384e-5|0.0021317300099907652|index4 B.face.1|

These numbers/labels are authentic existing1308independent records. They are not a fresh candidate signed-axis query or a new solve. The tiny OFFSETb6/b7gap and tied axes must remain explicit; no threshold-based removal or rounding to zero.

All-state signed/separation title and coupled+gap/Physics+signed searches found no signed position-row successor. Existing1263(nonnegative rows),1264(worldfailure),1308(archive correspondence),1252(oldfailurediagnosis) and1309(hingelaw) are separate. Recheck duplicates when root creates a card.

## Smallest next question

Can one DETACHED mass-weighted position solve on each first-failed PRE-COUPLED nine-body frame retain its original6/6/7fresh contact rows and add ONLY its independently identified2/2/1omitted post-overlap pairs as signed separation rows, remain within the original8-row cap, and yield copied hypothetical poses whose ALL36pairs are independently nonpenetrating?

This row selection is explicitly retrospective: the archive's failed final geometry identifies the added pairs. A live world has no such future data. A GO cannot establish live pair prediction, continuous collision handling, row closure or ten-second stable world quality.

No model change to original velocity, angular, material, cache or historical accepted data. Apply candidate translations only to detached copied PRE-COUPLED positions. Do not start from the failed final positions, combine corrections with the old result or replay a world.

## New private schema and signed law

Proposed private function solveSignedPositionReference(problem), schema version1/profile signed-separation-position-v1:
- bodies: copied stableid/inverseMass; atmost9; inverseMass0or original1e-6..1e6 bounds.
- rows: atmost8; stableaId/bId; finite dimensionless unit normalAtoB within original1e-12; `boundM` finite in proposed[-10,+10]m, plus separately copied source/pair/axis provenance.
- Positive bound means an admitted current overlap must be separated; zero means touching; negative bound permits only the available gap to be consumed.

Constraint `n·(u_b−u_a) >= boundM`. Minimum objective `1/2 Σdynamic massKg*|u|²`; staticu=0. A current signed SAT margin on the selected fixed axis is `s = radiusA+radiusB−n·(centreB−centreA)`, with normal oriented so preprojection>=0. Set boundM=s. Equivalently, positive separation gap g uses boundM=−g. Do not call a negative value penetration depth.

For fixed orientations/support radii, this row requires postprojection>=radiusA+radiusB and preserves separation along that actual selected axis. Candidate geometry must be checked independently after the copied translation; a row certificate alone is not nonlinear/worldGO. Candidate signed bounds/normals use fresh original Float64 pregeometry; independent references certify their correspondences. The saved1308decimal winners above are context, not constants to feed the candidate.

Units: u,bound,primal margin in m; inverseMass1/kg; multipliers kg*m; objective/complementarity kg*m²; stationarity kg*m. Multipliers are not force(N) or impulse(Ns). No dt scaling or calibrated response follows.

## Existing solver limitation and explicit algorithm-copy contract

Adopted1263linear-solver.mjs validates `depthM>=0 && depthM<=10`; its exact Fraction reference has the same nonnegative domain. Feeding a negativeRHS to either accepted function must continue to return its original INVALID_INPUT. Do not patch either parent, relabel outputs, monkeypatch admission or pretend a new negative row was previously supported.

The active-set algorithm itself enumerates<=256masks, builds the same incidence/Gram from inverse masses, solves active RHS, keeps nonnegative multipliers/feasible margins and chooses minimum mass-weighted objective. Its KKT algebra permits signed RHS; actual admission, raw arithmetic stability and independent geometric qualification are UNMEASURED until this new reference runs.

Minimum proposed implementation: owned `signed-linear-solver.mjs` copy with an exact source-difference ledger. Change ONLY separately named schema/admission and RHS field dispatch (`boundM` rather than penetration `depthM`); preserve original incidence,Gram,pivot/elimination/mask order/ties/objective/certificate/arithmetic. Keep rowcap8/bodycap9/pivot1e-14/feasibility1e-12/objective tie1e-24. Old modules remain unchanged. If kernel factoring would alter parent APIs, use the explicit owned copy instead. Record equal nonnegativeproblem results/raw arithmetic before any signed claim.

Independent owned Fraction reference permits signed boundM in its own decode; preserve exact Fraction elimination, rank/singular diagnostics and exact KKT certification, independently from JS. Do not import the JS candidate. New problem/response names must make the admission difference visible. Unknown exceptions propagate; expected unsupported/malformed/infeasible outcomes remain distinct.

## Fresh original signed SAT interface gap — must resolve before code

Current originalcollision.detect/boxBox returnsnull at the first overlap<-1e-12 and exposes no axis/gap for separated pairs. AdoptedselectBoxSATFeature also returnsnull early. Thus an omitted pair has no CURRENT public/original signed-axis result to reuse. A last-frame contact normal, saved candidate translation direction or scalar oracle's chosen normal is not an original pre-query result.

Proposed NEW PRIVATE read-only `inspectSignedPreBoxPair(a,b)` under the new example. Reuse original math.rotate/dot/cross/scale and original validated Body poses. Mirror actual original15-axis order, original raw-quaternion basis and originallength<1e-12skip. Continue the same original arithmetic across all admitted axes to report signed margin/support/projection EVEN WHEN SEPARATED. This is an explicit API/admission gap; it is not the unchanged originaldetect API. Preserve original detector result as its own control, including its early-null semantics.

Freeze candidate selection: first strict minimum among original admitted axes, deterministic original order; report all candidate records, skipped axes, exact/tolerance ties and A-to-B sign. Do not claim a unique physical separating feature. For added rows require original selected bound<0 and independent raw ANDnormalized pregeometry separated. Match the chosen candidate label/index, normal/sign, support radii/projection and signed margin to independent Decimal80/120 SAME-AXIS calculations within1e-12m (normal1e-12). Independently retain all nonzero axes, including nearly parallel axes skipped by the original code, and report any whole-SAT/candidate-axis convention discrepancy. Unknown/incompatible/tie attribution is an explicit unresolved/refused case, not a stale-normal fallback.

For oldcontact rows, rerun ORIGINALdetect on the same restored PRE frame and verify original row endpoint/order/normal/depth correspondence before converting its nonnegative depth to boundM. No saved previous-step normal enters either row family.

The selectednormal is frozen for this detached solve only, because quaternions stay fixed while positionstranslate. It is not a futureworld-staleness guarantee.

## Explicit retrospective rows and immutable inputs

Read verified1264manifest/raw streams and verified1308manifest/reports. Actual1308final native/evidence manifest must be pinned when root seals it; current/tmprecords alone do not authorize implementation. Preserve recorded original row IDs/order, body inverse masses and all metadata.

On each FIRST FAILED pre-coupled state, select originalpresentrows plus every omitted pair whose actual1308recorded final independent raw/normalized depth is>0 and whose pre raw/normalized margin is<0. No2mmfilter: include ALIGNED/ OFFSETb6/b7. Fix the exact addedpair sets in the table; candidate rereads fresh pregeometry for values. Stable pair order, originalnormal orientation and source labels are preserved. Resulting rowcounts are8/8/8. Refuse if additional ambiguity/disagreement/corruption produces>8rows; never silently drop rows or expand the cap.

Only3first-failed inputframes pergraph,9total, three candidate problems pergraph. Check all36original pair geometries on authenticpre frames and all36on detached translated hypothetical frames:108pre+108hypothetical observations pergraph;648total across3graphs. Compare unchanged repeat/compiled original helpers. Selectedrow8×3×3=72row correspondence records. Original archive1264failedfinalposes remain read-only explanatoryinput; no worldclock increment or accepted state is created.

## Proposed strict guards and errors

Archive/input correspondence uses originalArchiveError ARCHIVE_INVALID with separately frozen signedmanifest/raw/frame/row/axis/source messages. Fresh original boxes use originalPhysicsError for structural/config/query failures as applicable. New mathematical error class proposed SignedPositionReferenceError with PROFILE_LIMIT/INVALID_INPUT; explicit result status INFEASIBLE with no partial translation commitment. Proposed exact strings must be pinned before code:
- signed position reference admits at most nine bodies and eight rows
- signed row bound must be finite and between minus ten and ten metres
- signed position reference requires a fresh supported pre-SAT axis
- signed position reference result is invalid

Preserve copied prior archive/source/result on invalid/limit/refusal. Validate finite dense/plain/body-ID/normal/signedbound/mass inputs; finite matrices/masks/active indices/translation/staticzero/certificates. Keep per-body correctionnorm<=10m and original coordinate safety bounds on detachedhypothetical copies. No hidden repair/canonicalization/default zero fromnull. Record actual rounded Float64 prePosition+u, actualfinal−pre delta and rounding residual separately. Parent exactFloat64 inputs/signedzeros remain.

## Gates and literal controls to freeze

- Signed input/RHS, selected originalnormal/axis/radii/projection/bound correspond with independentraw/normalized Decimal80/120. Precision<=1e-25m; original-vs-reference signedmargin/depth<=1e-12m and raw/normalized<=1e-12m, allties preserved.
- Float64 versus exact Fraction translation<=1e-12m; objective<=1e-12kg*m²; originalcandidate feasibility/complementarity/stationarity/negative multiplier<=1e-12 in statedunits, exact certificate/rank-consistency values0. Preserve original256maximum masks and thresholds, no adaptive solve.
- Nonnegative oldlinear literal controls preserve originalaccepted outputs; negativeinput remains rejected by OLDsolver/reference. Newnegative-bound controls: nootherforcing=>u0/λ0; positivecontact forcing consumes separatedgap until negative row becomesactive; redundant/singular signed rows; negative static/static rowfeasible; positive static/static rowinfeasible; opposing incompatiblebounds; zero/touch;9rowlimit and malformednonfinite/null/sparse/body-ID/normal/bounds/mass/reflection controls. No runtime parameter sweep.
- Apply the certified translations once on copied prepositions, preserve q/v/omega/mass/material/staticfloor exact. All36hypothetical pairs must pass independently. Proposed new postnonpenetrationtarget<=1e-12m, not a claim already measured. Root must explicitly freeze this choice; parent1263's historical1e-9hypotheticalgeometry target must not become a1e-9agreement gate. No original2mmworld quality tolerance is widened.
- Source/source-repeat/genuine compiled originalhelper rows/problems/results/refusals/copies/certificates/rawFloat64/hypotheticalgeometry agree exactly in declaredruntime. Candidate signedkernel/axisadapter remain ownedsource; originalpublic/parentsunchanged.

One actualmodel flow after complete freeze: originalaffectedCAD/Physicsbuild, strictadaptertypes, measuredsourcecommit, rootverified/publishedemittedledger, then ONE three-scene source/repeat/compiled detached signedconsumer with independentFraction andall36SAT checks. First solver/profile/reference/postgeometryfailure is preserved. No further rowaddition/closure/pass/normal/cap/tolerance tuning or retry follows. Compiler/harness failures remain separate from physical/modelNO-GO.

## Ownership, start and disposition

Proposed ONLY NEW `examples/physics-rigid-signed-separation-reference/**`, isolatedPhysicslane. Sourceprofile/axisadapter/rowbuilder/signedkernel/copy/consumer/controls separated. Independentworkerowns only newFractionreference/referencecontrols and optional independent same-axis wrapper; do not edit parents.

Start requires rootadoptedIssue/fullcontract, exactsealed1308DIAGNOSTIC_GO/nativeblobs plus exact1264/1263interfaces/adoption, current genuine originalmath/detector/selector graph, frozenpairedframe inputs/retrospectiverowset/axischoice/signedschema/source-difference/units/errors/gates. Current674/1254UI/file/recovery is separate code availability debt. No parent campaign replay.

GO means only retrospectiveDetachedSignedRowsGO on the3named archivedpreframes. `liveRowClosureGO=false`, `fullWorldGO=false`, `publicPositionSolverGO=false`, `general36rowSolverGO=false`; noangular/friction/forcecalibration orstable10s claim. Positive/nonnegative1263reference and1264worldNO-GO stay intact. A laterliveworld must discover/protect currently separated pairs without access to failedfutureposes, define growing-row/closure/refusal/cap behavior and run actualnewworld gates under a separatefrozencontract. This draft authorizes none. No browser/cost/productpush/PR/deploy/release.

## Concrete interface decisions still required

1. Confirm owned signedschema/errorclass (`boundM`) and exact minimal copied-kernel difference rather than modifying accepted1263or an undocumented negative-depth adapter.
2. Confirm NEW private full original-arithmetic pre-SAT query (current APIs returnnull), deterministicfirststrict-min candidate choice and handling of independentminima/ties/skipped-axis disagreements; stale normals prohibited.
3. Freeze actual1308finalmanifest/native and retrospective ALLpost-overlap set, including the tiny OFFSETb6/b7gap. Any>8orunresolvedrows is refusal, not truncation.
4. Choose andfreeze new hypotheticalpostgeometry limit (proposed1e-12m) before code. Keep agreement1e-12/precision1e-25 and oldkernelthresholds fixed, independent of this chosen target.
5. Define exact bounds/result/certificate/rounding/copy messages and refusaltransaction record. No public/world/static-contact material claim follows from the mathematical output.
