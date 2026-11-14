# #826 새 비용 후보: 계산 대응 통과, 비용·체적 실패

**최초 실행과 독립 파일 판독을 완료했다.** 원래1,924프레임과 위치·속도·비시간 기록이 같다. 오류 제어37raw도 같다. p95는90.728/88.86125/85.518667ms로 세 번 모두8.33ms 기준을 넘었다. 체적20.312463%도 원래20% 기준을 넘었다. 따라서 arithmetic PASS, cost NO_GO, physical BASE_NO_GO다. 공개 엔진·GPU·Viewer·발행 GO로 올리지 않는다.

실제 소스 `e48edb815d444b8489647ea23d8e586a91fc5695` → clean native `9eacb14c9675119fa310892170a6c8685328b9f0`; 기준 `798737bc419f619d826533bbc21bea705f493212`. 정확한3커밋/137새경로만 `examples/physics-soft-continuum-compact-cost-reference/**`에 추가했다. 기존13,240파일은 그대로다. 모든 새 경로의 mode/type/Gitblob/SHA ledger `/tmp/physics-826-compact-native-handoff.json`, SHA `a10b1beaf49636bba922e262a9550e715be93b81de8894e2cd9eda78af769798`.

처음 native PID10160 exit0/192.052749167s, 처음 decoder PID66953 exit0/.992682292s. 각각 stderr0이며900s/30s 감시에 걸리지 않았다.85파일/18,982,101B와1,924프레임을 판독했다. 최종 custody106파일/21,047,673B, manifest SHA `03feff996eab4f4f0133c7eb8d36e3faccc46c0e2afa4a20e7bf10167d2c9fce`. 원래 bank는 DATA로만 사용했고 이전 World/native/참조/FD는 재실행하지 않았다.

추가 DATA 감사는 시간 식을 n/120로 써서 처음 assertion이 실패했다. 원래 소스의 n*(1/120)로 감사 식 하나만 수정했고 저장 자료 대응은 통과했다. 원래 결합 traceback·명령·tool receipt와 수정 기록을 보존했다. 별도 원래 stdout/stderr/PID는 수집되지 않았으며 그대로 미확보다. 캠페인이나 처음 decoder 실패로 표시하지 않는다.

최신 확인 Integration `86b1d7aeba0591eda0d09e79225af6ed20bdf9e8`에는 원래 연속체World/새비용 경로가0개다. 정확한 채택은 미확인이다. #826은OPEN이며1003–1006은계획 상태다. 다음은 [원래 체적 실패의 두 단계 조사](Physics-Soft-Continuum-Volume-Phase-Plan)다. 임의의 재질·반복·법칙·통과 기준 변경을 하지 않는다.

## 전체 native 결과와 증거 범위

# #826 compact cost FIRST result

## Result

**EXACT_ARITHMETIC_PASS; COST_NO_GO; PHYSICAL_BASE_NO_GO.** The new storage candidate completed all four480step flows. All1,924 saved positions/velocities/non-time records match the same original flow bit for bit. Observed controls match too. Native process success is distinct from cost or physical GO. WholeWorld/publicAPI/Viewer/GPU/release GO is false.

Actual source `e48edb815d444b8489647ea23d8e586a91fc5695`; base `798737bc419f619d826533bbc21bea705f493212`; before-code contract `fe10110c7ad3161033b1dd14c822fe00c95fc97f`. Only the new private compact-cost prefix changed. The complete28file source freeze passed24syntax checks;13,240inheritedfiles and14copiedproviders remain unchanged. Source-freeze SHA `aa1920286a9d1852c3d93884d4f325deaf29cf2f55fbe443b6b3e4d11dd3b060`.

## Actual original-scene population

| Gate | Measured result | Required / outcome |
|---|---|---|
| Four fresh480flows | 1warmup+3timed,481frames each,1920main accepted steps | Complete and raw/non-time repeat/correspondence true |
| Volume peak / first fail | .20312463135624437 at121, first120 | .20; FAIL remains exactly original |
| Edge extension | .07209259300789395 | .25; PASS |
| Final recovery / volume | 1.1480509855612769e-6m / 2.644031255716328e-6 | .005m / .02; PASS |
| Trial1 p95 | 90.728ms | 8.33ms; FAIL |
| Trial2 p95 | 88.86125ms | 8.33ms; FAIL |
| Trial3 p95 | 85.518667ms | 8.33ms; FAIL |
| Qualification | New9evaluate/3project; full raw paths/signs match,46actual negative zeros | Limited arithmetic/copy PASS |
| Rest/cache | New384preparations/returns; same old numerical metadata | Historical input-only Fraction384 proof reused; newreference0 |
| Decoder | 85files/18,982,101B/1924frames;37controlraw/34,214numbers/2nonfinite | File-only PASS; models/reference0 |

Bounds/finite/positivevolume/exactpins/plane pass in the recorded frames. The original volume failure is preserved; no law/material/tolerance/substep/iteration search, fine960 or browser follows. The new p95s are lower than the historical99.058916/109.015625/111.1295ms, but these are separate local executions, not a paired benchmark or a GC/hotspot cause proof. Scratch allocation reuse did not meet the required CPU budget.

## Actual execution and first errors

Native FIRST PID10160 exit0, 192.05274916699273s;900s watchdog not reached; stdout785B/stderr0. File-only FIRST decoder PID66953 exit0, 0.9926822919806s; stdout1428B/stderr0;30s watchdog not reached. Exact commands, original scripts, file hashes and receipts are in evidence/first/custody. The decoder received ONLYmanifestarg; no new launcher/numerical/decoder failure occurred. The original parent argv failure remains in the inherited parent archive.

Two concrete pre-execution static fixes are recorded in CONTRACT: control raw basenames need their report directory; any new numerical refusal must be EXECUTION_FAILURE because the original completed that trajectory. They are source fixes before FIRST, not failed execution receipts. Mandatory unknown-throw/candidate rejection controls retain their expected errors and copied rollback data.

## Counts and ownership

Observed constructor ATTEMPTS7 comprise2refused+5successful Worlds. Hostattempts1933, accepted1921=1920main+1control; blockattempts=returns47,407,104=47,185,920main+221,184control. Controls12stepattempts cover3admissionrefusals+1accepted+8post-modelrefusals, with9full calculations; completedwarmup cap adds1admissionattempt. Qualification9/3 remains separate. Internal evaluation/projected determinant, World cache preparation/hotrest0 and eightlambdaresets are source-inferred, not independently instrumented.

All borrowed scratch belongs to one admitted host step inside the unchanged timer. Full guards/energy/Piola/grouping/order are retained. External DTOs copy; saved output mutation/cross-call retention and actual error/getter/World outcomes pass. Old native/World/primitive/reference/FD replay0. Historical cacheJSON cannot prove383unseen inverse signed-zero bytes; the NEWcache packet retains its actual full signs, numerical metadata correspondence and old qualified proof are labelled separately.

## Durable evidence and Integration

Original measured files are byte-copied into the owned prefix. Final custody manifest106files/21047673B, SHA `03feff996eab4f4f0133c7eb8d36e3faccc46c0e2afa4a20e7bf10167d2c9fce`; source/input/provider hashes were checked without model replay. RESULTS.json carries full machine receipts.

Current observed Integration86b1d7ae has0new originalWorld or compact-cost paths. Exact adoption remains unconfirmed. Native readiness, exact code adoption, composed Integration screen/file/recovery and publication are distinct. No productlibrarybuild or Viewer was run; this is private Node22 ESM syntax plus its actual own flow. #826 remainsOPEN; public1003–1006 stayPLANNED. Next is the separately selected original-source volume-phase diagnostic, not a supported soft-body API.

## Separate terminal DATA audit: original arithmetic-expression error retained

An extra read-only audit initially compared stored time with n/120 and failed an assertion. Original source computes n*(1/120); binary64 operations need not give the same bits. Only this audit comparison expression was corrected, and all saved frames/control packets/file hashes then passed. The campaign, source, decoder and data are unchanged; model/reference/decoder replay0. Original exact stdin script/command/combined traceback/tool receipt and corrected audit are retained under evidence/first/analysis/terminal-data-audit. Separate original stdout/stderr/PID receipts were not collected and remain unavailable; no new run was used to fabricate them. This is an audit-method failure, not a hidden campaign or first-decoder failure.
