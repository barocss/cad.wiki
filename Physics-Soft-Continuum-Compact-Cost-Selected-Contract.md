# 현재 상태: 최초 실행 완료

[실제 결과](Physics-Soft-Continuum-Compact-Cost-Native-Result): arithmetic PASS, cost NO_GO, physical BASE_NO_GO. 아래 내용은 최초 실행 전에 선택하고 고정한 계약이다.

# 현재 상태: 새 비용 후보 소스 고정, 최초 실행 전

실제 소스 `e48edb815d444b8489647ea23d8e586a91fc5695`, 기준 `798737bc419f619d826533bbc21bea705f493212`, 먼저 선택한 계약 `fe10110c7ad3161033b1dd14c822fe00c95fc97f`다. 새 소유 경로는 `examples/physics-soft-continuum-compact-cost-reference/**`다. 세 에이전트의 소스를 합쳤다. 28개 파일·24개 구문 확인이 통과했다. 기존13,240파일과14provider복사본이 그대로다. 고정 자료 SHA256 `aa1920286a9d1852c3d93884d4f325deaf29cf2f55fbe443b6b3e4d11dd3b060`.

새 수치·World·참조·비용·화면은 아직0회다. 다음 최초 실행은 원래 네480단계 flow와 각481프레임을 직접 비교한다. 새 p95는 각각8.33ms 기준이다. 물리 체적 실패20.312463%와20% 기준은 유지한다. 원래 native/참조/FD는 재실행하지 않는다. 사전12개 새 DTO,384개 rest준비와 원래 controls만 실행한다. 전체900초/64MiB 상한을 유지한다. 판독기는 파일만 읽고 manifest인자 하나를 받는다.

최신 확인 Integration `1786d8b4ab4c40439cec447d2b299b7998b896b7`에는 새 연속체 World/비용 경로가0개다. f401 공개 소비자#1489/#1490는 원래 시작 조건을 유지한다. 이번 후보는 #826의 독립 비용 발견이며 공개 API·GPU·Viewer GO가 아니다.

## 코드 전에 선택한 계약과 실행 전 정적 수정

# Root selection / before-code ownership

Base798737bc419f619d826533bbc21bea705f493212, managed physics-soft-continuum-compact-826/barocss. Sole new prefixexamples/physics-soft-continuum-compact-cost-reference/**; inheritedWorld136paths immutable. Existing #826 private discovery, no new duplicate Issue. Selected900s watchdog before code with64MiB/256MiB bounds; no pilot or expected speedup. Strict preserve reflection/guards. Cost questions are independent of physical volume repair.

Root selected API: createScratchCore() returns borrowed evaluate(entry,positionsM) and project(entry,positionsM,inverseMassesKgInv,oldMultipliersKgM2,innerDtSeconds) matching original complete core keys. Core buffers belong to one host-step projector; create inside existing world.step timing, not constructor. External scratch DTO adapters export evaluatePreparedTet/projectPreparedTet, instantiate privately and fully copy outputs exactly originalcached-dto shape before return. Current12/weights4/oldlambda2 gather scratch buffers are ordinary dense Arrays. No trusted structural-check bypass. No extra reference process or old graph execution. Reuse unchanged rest-cache source/selected input with saved384expected DATA and qualified independent proof, without claiming unseen old cache signed-zero bytes.

Ownership: A scratch-core.mjs/scratch-matrix.mjs/scratch-errors.mjs/scratch-dto.mjs/TRANSFER.md; C projector.mjs/world.mjs/controls.mjs; B qualification.mjs/decode.mjs; Root CONTRACT/README/run/copies/witnesses/provider+baseline/freeze/exec/archive/Wiki. All agents are not alone and preserve others' changes. Syntax-only checks before rootFIRST, no numerical imports/models/World/reference/decoder until fullfreeze. No product/root/shared/Integration writes.

New qualification12, existing Worldcontrolpopulation and4×480 only. No new optional successful alias calls: mutate captured outputs after their packets, then verify copiedstate/cache/input; use already required subsequent calls when retained prior-DTOneeds acrosscall proof. Input-first parentDATA correspondence for every new frame and fixed cached/control packets. New counts observed separate from inferred; physicalVerdict BASE_NO_GO remains; arithmeticCorrespondencePassed and costGatePassed separate. Explicitfine960/browser0 becauseoldvolumeNO_GO. Initial olddecoderCLI admission failure retained, newdecoderCLI receives onlymanifestargument and printsJSONstdout; nooutputpositionalargument. Strict firstmismatchstop/prefix preservation.

# #826 compact scratch cost question — selected before-code record

Selection status at the time of this record: ROOT SELECTED before code; next FIRST unrun. No code, model, World, reference, import, benchmark or browser execution had run at selection. Source is now being written under the selected ownership. Only syntax checks are permitted before the complete source freeze. FIRST source7cd449491a30ce1d655cd485a0c7051155a4221f and its command-only corrected decoder evidence remain immutable. The initial decoder launcher failed argument admission before DATA; later decoderPASS is not a first-command claim.

## 1. Exact question and unchanged failure

One question: can reuse of private per-host-step scratch arrays/objects reduce the fixed model's measured step cost while preserving its arithmetic, guards and actual trajectory bits? The proposal is an allocation change, not a volume-error repair.

Saved FIRST completed four480 flows, repeat=true. All four have peak local volume error0.20312463135624437>.20, first failure120; peak stretch0.07209259300789395. Timed p95s99.058916/109.015625/111.1295ms exceed8.33ms. These totals show failures; they do NOT locate a causal hotspot or prove garbage collection is the dominant cost. Source contains per-block allocations; their removal's effect is UNMEASURED. Exact-bit correspondence necessarily retains the same volume NO_GO.

## 2. One bounded candidate

NEW private prefix only, proposed `examples/physics-soft-continuum-compact-cost-reference/**`. Preserve every current native/provider/evidence path. Retain original125nodes/384tets/604observededges/25pins/mass/raw; E1000/nu.3 and independently rounded mu/k/gamma; dt1/120,8substeps×8sweeps; same topology order, damping/plane,lambda reset/accumulation, bounds/positivevolume,strictCholesky/condition/residual and atomic accepted-state commit. No iteration/substep/material/tolerance search, algorithm replacement, new trusted-input bypass, Float32/SIMD/parallelism, alpha precompute, stress/energy omission or recovery setter.

Choose private scratch lifetime **one host step**, not shared across Worlds/host steps. Keep the current projector/multiplier-bank lifetime per step and all eight resets. Build dense plain Array scratch buffers once at that step; no caller supplies scratch. Every buffer element is overwritten before use. Scratch return data is borrowed only until the next block; World consumes projected positions and updatedlambda fully before the next tet. Public/private DTO adapters copy every retained array/material field before returning it. No scratch enters accepted state, copied failure observer, old bank or caller buffers.

## 3. Source-to-source allocation transfer

Source authorities under immutable FIRST `examples/physics-soft-continuum-world-reference/`:

| Allocation sites | Selected new ownership/action | Unchanged scalar/guard behavior |
|---|---|---|
| projector.mjs projectSweep current12/weights4/readTet oldlambda2 per tet | Distinct per-step dense scratch arrays, fill all entries each tet; gather exactly oldcorner/axis order | Same global/local indices,progress inputs,counter increment boundaries and scatter; oldlambda buffer separate from updatedlambda |
| cached-core.mjs evaluateCore readDenseNumbers clone/current edge/F/cofactor/transpose/gradient arrays/material object | Private into-buffer variants, fixed complete buffers; material dictionary copied/frozen per step, DTO copies remain | Perform ALL original dense/prototype/descriptor/finite/bound checks in original order; same original property reads/reflection exceptions; no input-type broadening |
| nodalGradient/multiply3/cofactor3/edgeMatrix/transpose3 | Into-buffer writes with separate incoming/projected F and separate H/D gradients | Preserve row/column order, parentheses,three-term sums,division/unaryminus and signedzeros. Do not replace multiply's3term expression with reordered dot reduction |
| projectCore matrixA4/rhs2/corrections12/projected12/updatedlambda2/solve delta2+result object | Fixed separate scratch, full write before validation; no operand/result alias | Same whh/whd/wdd node reductions; same alpha division timing/order; input block guards BEFORE incoming evaluate; evaluateonce; projected determinant-only once |
| scaledCholesky temporary abs maps/result object | Explicit fixed-index abs/max expressions and scratch result storage | Same s0/s1/product/rho/q/condition/forward/back/unscale/residual expressions and every finite/positive/error test in original order |

A per-step frozen material object is allocation-only metadata; do not move/remove any constitutive expression or change the six values. Keep two transpose write sites at their original use points rather than adding another constructor cache. Incoming evaluation vectors must remain intact while projected determinant is computed. In particular, do not overwrite incomingF with projectedF before DTO serialization.

Original `readDenseNumbers` reflection still runs; an into-buffer variant changes only destination allocation, preserving own Array prototype/dense enumerable-data checks and rawinput access order. Plain dense arrays are deliberate: substituting typed input arrays would fail or broaden the original API. Keep selected Error/RangeError class/message/priority, unknown thrown identity and stop boundary. Allocation/OOM/runtime faults remain execution failures; no successful generic catch/fallback masks them.

Save a transfer ledger per function: exact original SHA/line range→new function, storage allocation removed/moved, arithmetic/guard sequence retained, scratch lifetime/alias rules, DTO copy seam and counter boundaries. Source review alone does not qualify it.

## 4. Inputs, outputs and acceptance

Authenticate immutable FIRST manifest, qualification12actual packets/input/rawsigns, all384cache rest/input proofs, control packets and four complete trajectories. New candidate produces its OWN results. Never invoke old native/World/Python reference/FD or copy old AFTER into candidate state.

First, NEW scratch DTO9evaluate/3project once use exact historical inputs and compare every complete numeric path/key/material/F64bit/sign to saved FIRST actual. Their external9/3 and source-derived3incoming evaluations remain separate. Reuse old independent80/120/Fraction/FD evidence only for identical input/output. All384 rest construction uses unchanged qualified helper/source and original input; retained new cache metadata must match old numeric records, with explicit historical JSONzero-sign limitation. Do not claim383 unseen old cache sign bytes exist. Preserve original rest/mass raw authentication and old rest-vs-constitutiveV0 distinction. No fresh independent rest/reference population is added without Root selection.

Next, NEW World controls keep the same bounded13 step attempts/3 constructor attempts and recorded errors/rollback/copies/reset. Do not replay old factories. Compare raw control results with FIRST where meaningful; new unknown sentinels require identityMatched receipts, not Object.is against a deserialized old object. Scratch ownership is checked by mutating existing captured returned DTO/getter arrays AFTER saving actual packets and verifying input/accepted-store/cache unaffected; no extra successful evaluations. A refused working scratch is discarded; next step starts fresh scratch/lambda and accepted state stays unchanged.

One fresh warmup+three serial timed480 flows, Node22.22 same selected timer boundary. All481 p/v frames/counts/metrics/witnesses per new flow must equal the SAME named FIRSTflow raw/record data exactly (exclude elapsedMs). Compare inputs/accepted BEFORE first, then actual AFTER; old data never seeds a missing state or expected intermediate. Existing independent determinant/edge/pin/plane/recovery observer and file-only decoder remain byte/source-qualified. Full trajectory correspondence does not claim every transient block's old bytes were stored: FIRST has host frames and selected control working packets, not47million block outputs.

Stop first arithmetic/raw/schema/error/retention/reference/IO disagreement and preserve prefix. Transient physical volume failure120 remains truthful and continues native-valid480 just as FIRST. No960refinement/browser because original volume gate still fails. CPU8.33ms is still required separately for each NEW timedtrial; old times are historical context, not a paired benchmark or causal allocation profile. Report a measured cost change only after new calls. No whole-frame energy/stress additions.

Suggested separate result fields, for Root to choose before code: `arithmeticCorrespondencePassed`, `costGatePassed`, `physicalVerdict:'BASE_NO_GO'`, `wholeWorldGo:false`, `publicApi:false`, `browserExecuted:false`. A cost pass cannot turn volume NO_GO into modelGO/public1003–1006 readiness.

## 5. Observed vs inferred ledger

| FIRST evidence | Authority |
|---|---|
| Qualification9eval/3project,12matchedactuals; cache384/384; independentFraction1process/384entries | Observed qualification report/child receipt; historicalnative/refreplay0 |
| World constructor counter7 | Observed ATTEMPTS:2 refused+1 successful control constructor+4 successful flow constructors; completedWorldinstances5, not7 |
| Hostattempts1933/accepted1921 | Observed: controls12(1accepted/8postmodel/3admission),cap1 onactualwarmup,main1920accepted |
| tetBlockAttempts=Returns47,407,104 | Observed projector increments. Main47,185,920 plus control221,184; cachequalification3projects separate |
| evaluateCoreonce per project, projected determinant-only once | SOURCE-INFERRED; not independent runtime call instrumentation |
| World cache384 per successful constructor/hotprepareRest0/reset8 per fullstep | SOURCE-INFERRED except qualification's actual384/384 WeakMap read; synthetic reset2/model0 is separate observed control |

New source must retain these labels. Cannot infer completed evaluations from a refused attempt before block admission. Attempts increment immediately before projectCore; returns immediately after it, before scatter/commit. Source-based scratch allocation-site counts are not measured allocated bytes/GC time.

Timer start→world.step return includes workingcopies,newprojector/bank/scratch,currentgather/fullguards/constitutive+solve/scatter/pinplane/velocity/checks/commit/returnedstatecopies. Construction/cache, pre-step getter, metrics/witnesses/serialization/hash/files are outside. Failureelapsed includes copied failure observer/callback before throw; it is not a successful p95 sample. Keep this boundary unchanged when moving allocations to perSTEP scratch; do not allocate that scratch outside timer at World construction to hide cost.

## 6. Bounded proof and disposition

Same64MiB cap/2MiB emergency/256MiB free-space/900s FIRST watchdog are a proposed upper bound, not runtime proof. Saved FIRST output was88files/19,277,335B/1924frames with decoderPASS after the command correction; reuse its manifest/locators, do not duplicate parent archives. New actual raw/record/control files and complete stdio/exit/hash/EOF are retained. Alias only after actual new bytes were compared, never as a skipped execution. Fourflow/controls/newcached call counts are recorded separately; only syntax before full source/input/provider/runtime freeze.

Root decides whether this single storage-only candidate is worthwhile. It does not solve the constitutive volume miss, identify a causal hotspot, change physics law or authorize public/Viewer/GPU work. If exact correspondence fails, stop; if cost fails, bounded costNO_GO; if costpasses, preserve physicalvolumeNO_GO and select any later physical-law question separately.

## Root harness literals and result schema selected before FIRST

New wrapper Error literals: Scratch parent source authentication failed; Scratch control correspondence failed; Scratch trajectory correspondence failed. Old numericalError/RangeError literals/unknownthrowidentity remain. Manifest continuum-compact-cost-raw-v1 keeps originalkeys; report additionally arithmeticCorrespondencePassed,costGatePassed,physicalVerdictBASE_NO_GO,wholeWorldGofalse,publicApifalse. Eachflow has correspondenceFrames counting saved+matched accepted frames; completed4flow require481each. EveryBEFORE p/v/time/count input matches sameoldflow without seeding fromoldoutput; eachnewAFTER is saved BEFORE exact raw/six-key minus timing correspondence gate. Initialcontrolreport/raw and realwarmupcapreport/raw compareoldDATA; newunknownsentinels use identity receipts only. Firstcorrespondencefailure stops/preservesnewprefix, no newphysical runretry.

Static source review found that control raw descriptor filenames are relative to each control report directory. Root corrected both new and historical read paths to include that directory before FIRST. This is a pre-execution source correction; no native or decoder failure is claimed. The original control source and population are unchanged.

The cost candidate's catch always records EXECUTION_FAILURE, including a new known numerical refusal. Such a refusal differs from the historical completed trajectory. Its original error/class/working snapshot/retention remain stored. BASE_NO_GO is reserved for four complete matching flows with the unchanged physical volume failure. This classification was corrected during static review before FIRST; no new failed execution occurred.
