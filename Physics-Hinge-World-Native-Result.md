# 두 힌지 쌍 월드: 검증 결과와 다음 작업

## 현재 결과

**고정한 네 물체·두 힌지 쌍의 네이티브 월드 검증을 통과했다.** 소스, 반복 소스, 실제 컴파일 의존성은 각각 1,200단계와 10초를 완료했다. 실행 종료코드는 0이다. 전체 실행 시간은 503.032437667초다. 실제 실행 소스는 `a341f222`이며, 최종 증거 커밋은 `f40123da0eedb19245688557f865e1beb09d47ef`다.

| 항목 | 현재 상태 |
| --- | --- |
| 고정 HINGE2 월드의 세 경로 수치 검증 | 통과 |
| 원시 데이터·참조 응답·출처 검토 | 통과. 에이전트 3개가 저장 자료를 각각 검사했다. |
| 최초 Initial 오류와 수정 기록 | 보존. 완료한 검사는 재실행하지 않았다. |
| Integration 코드 채택 | 대기. 현재 확인한 `3833ded7`에 신규 133개 경로가 없다. |
| 승인 기록을 사용하는 네이티브 Viewer | 다음 작업. 아직 미측정. |
| 현재 Integration 화면·Save/Open·복구 | #674/#1254에서 별도 추적. |
| 범용 공개 Physics 엔진 | 미완료. #1179/#660은 OPEN이다. |

두 모터는 197단계 동안 실제 임펄스와 일을 기록했다. 관절 보고 각도는 197단계, 1.641666667초에서 0.8 rad에 도달했다. 198단계부터 모터를 차단했다. 자세 raw hash는 199개다. 정지 자료만 검사한 결과가 아니다. 10초 기록 완료와 관절 한계 도달은 다른 상태다.

다음 [기록 재생 Viewer 계약](Physics-Hinge-World-Recorded-Viewer-Preparation)은 #1179에서 계속한다. 기존 공개 Viewer API로 네 물체 ID, 두 관절, 실제 자세, 보고 각도와 원시 각도, 모터·보정 임펄스·단위를 표시한다. Play/Pause/Reset/자연 종료/자원 정리를 검증한다. 화면 검증을 위해 Physics를 다시 실행하지 않는다. 소비자 코드를 작성하기 전에 전체 자료·API·오류·빌드·화면 계약을 고정한다.

[정확한 네이티브 전달 자료](Physics-Hinge-World-Native-Handoff). 원래 #1279와 #1399의 물리 NO-GO는 유지한다. 이번 결과는 공개 조합 월드, 일반 관절망, 접촉과 관절의 전체 조합, 전체 CCD, 성능, Box3D 동등성 또는 발행을 증명하지 않는다.

## 보존한 상세 결과

# Two separated hinge pairs: native World result

## Result

**HINGE2_WORLD_GO for the fixed private four-sphere/two-disjoint-hinge World.**

Actual consumer `a341f2224ac4bd0b1167f4a9059ab32ab331aac2` completed once with exit0, stderr0 and elapsed503.032437667 s. SOURCE, distinct SOURCE-repeat and genuine compiled Physics dependencies each accepted and independently qualified1200 steps/10 s. All graph first/secondary failures are null. This is native numerical completion; exact Integration adoption and the new native Viewer consumer are not claimed.

| Graph | Physics SRC / DIST inputs | Main accepted / qualified | Protocol controls | Current child replies |
|---|---:|---:|---:|---:|
|SOURCE|39 /0|1200 /1200|26 /26|1242|
|SOURCE-repeat|39 /0|1200 /1200|26 /26|1243|
|Compiled dependencies|0 /15|1200 /1200|26 /26|1243|

SOURCE reuses one actually completed Initial response from the separately recorded process. The current child receipt excludes that process. Repeat and compiled run their missing complete graph once. Canonical reference journals compare every actual byte to the completed-Initial plus continuation composite; all16 repeat/compiled aliases authenticate full hashes, lengths and EOF. No original detached14/93 or completed contact1399 campaign was rerun.

## Motion and quality

Each original motor has target0.5 rad/s, impulse cap0.0001 N*m*s and reaction cap0.01 N*m*s; limits remain[-0.8,0.8]rad. Both report angles first reach0.8 atstep197/time1.641666667 s. Motor impulse is nonzero in197 recorded steps per pair and blocked from198 onward.199 distinct projected body-frame hashes show actual movement. Atstep100 the report angle is0.39791546289052054rad; step1200 remains0.8. Maximum recorded motor work per pair is4.7493252237898124e-5J. This is not a static or unreachable pass.

All1200 SOURCE steps measured COM/plane/anchor/axis extrema0 under the unchanged gates. Raw and normalized whole momentum budgets retain their initial zero targets. The saved-data audit authenticated7201 body frames,1199 raw state-chain links,2400 full parent certificates and38400 recorded native contact checks. Maximum independent parent expected position error is9.268549897485484e-18m and expected quaternion error2.2887833992611187e-16. No physical law, cap, original fixture or tolerance was tuned after results.

## Build and provenance

Actual original CAD/Physics build and strict private types measured source `9f7d32c37b0cbd6505a7375708ac4181ebced8b0`; later Python admission-context and MJS continuation/reporting changes did not alter the289 frozen producer TS files. Those build/type receipts are reused, not represented as new builds at the consumer head. Changed syntax receipts remain separate.

Current510 source pins SHA `f25d064ebb082e556202491000f545f41726eef3c8e426a1452a66814e6d7954`. Actual554 emitted file ledger SHA `00d78b5e5cf8d60ae77efb69eb520e9578b436009cd5f3815f3a894a83e9cad7`. Each bundled input and actual ignored emitted file remains authenticated. Own ignored CAD/Physics DIST and dependencies are kept for evidence; shared Integration files were not modified.

## Actual controls and resources

Per graph controls retain28 step attempts,19 calculation observations,13 accepted steps,19 observer callbacks,9 queries and2 dispose calls. SOURCE logical private constructor29, new actual12, historical18 and recovery1 are separate; combined actual30. Repeat/compiled each have29 actual control constructor attempts. Main has an additional fresh constructor once per graph. Across all current graphs:3728 actual independent requests; the prior successful Initial completion and original failed Initial add two distinct historical requests. Logical canonical successful journals have1243 requests per graph. Unknown observer identities/retained state, admission errors and genuine cap refusals remain distinct from main accepted states.

SOURCE charged main480973665B, fixed/control8743348B, emergency0. Actual physical SOURCE proof files489726396B include9383B of result/composite metadata outside charged stream accounting. Repeat/compiled metadata exclusions are6653/6693B. All actual totals remain inside the selected limits; no extra budget or dropped payload is used. Archive compression is performed after terminal execution and is separate from runtime storage.

## Preserved failures

The original039f Initial REFERENCE_INPUT / IPC_REPLY_SCHEMA_INVALID and subsequent SIGTERM remain in `evidence/first-world-039f4852`. The one precision-context repair and actual saved3536B initial completion at04ff remain separate in `evidence/saved-initial-04ffb17a`. SOURCE retains the original20 passed native records/416 raw bytes without rerunning their tests. Original formatting failure, prior1279 step197 NO-GO and1399 contact World NO-GO remain unchanged.

## Durable evidence and next action

`evidence/completed-world-a341f222/manifest.json` authenticates43 actual run/gate/launcher artifacts:490540001 original bytes,20698816 archive bytes, byte-exact decompression. Manifest SHA `60e389dbce2640f7f28378927f54cd6d2d8af203bcf374d54177a957b91d2191`. Independent saved-data composite, numerical and provenance audits are kept under `evidence/final-data-audits/`; they do not rerun Physics.

Next: `VIEWER-NEXT-PREPARATION.md` freezes a recorded accepted-frame native Viewer consumer using existing public Viewer APIs. It will display four body identities, both joints, actual motion, the197-step joint limit and the1200-step replay stop. Its screen/build/resource evidence is unmeasured. Current composed Integration screens/SaveOpen/recovery remain #674/#1254.

The public Physics API still refuses original HINGE2 admission. This private GO does not establish unified public joint/contact composition, general networks, calibrated force accuracy, full CCD, performance, GPU Physics, Box3D equivalence or release. #1179 and #660 remain OPEN.
