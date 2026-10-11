# 공개 PhysicsWorld: 분리된 구체 힌지 쌍

이슈 [#1489](https://github.com/barocss/barocss/issues/1489). 부모#1179/#660. **계획 상태다. 구현과 새 수치 실행은 아직 시작하지 않았다.**

기록 재생 샘플의 완료 다음에는 실제 공개 패키지 소비자로 진행한다. 기존 입력 검사만 풀면 검증된 계산 단계를 사용할 수 없으므로, 입력·구성 매핑·계산 단계·보고·원자적 커밋을 함께 계약으로 정리한다. 실제 native f401 채택과 새 계약 고정은 시작 조건이다. 현재 통합 화면 검증 대기는 별도다.

## Goal and current evidence

Parent #1179; engine family #660. The product target is a reusable renderer-neutral public 3D rigid world. Private numerical HINGE2 and saved-data Viewer results do not complete that target.

Private native `f40123da0eedb19245688557f865e1beb09d47ef` passed the original four-sphere/two-disjoint-hinge fixture for1200 steps/10s in source, repeat and genuine compiled Physics graphs. Recorded Viewer native `9330df8f`, evidence `ba4f0683`, passed independently without Physics calls. Public `createPhysicsWorld` still refuses the original configuration. Original #1279/#1399 failures remain unchanged.

Status: **PLANNED. Contract/reference preparation is permitted. Product implementation and new numerical trials have not started.**

## Start conditions

1. Confirm exact f401 native adoption, retained numerical proof and unchanged required providers. Pending Integration screen/file checks alone are not a code blocker.
2. Freeze the public admission, component map, phase order, commands, reports, caps, error precedence, rollback and source/emitted/reference contracts before implementation or trials.
3. Separate the already qualified literal fixture from proposed identifier/order variants. A fresh variant needs its own bounded independent model/phase GO before public support. Do not infer general input support from parser ceilings.
4. Physics owns isolated `packages/barocss-physics/**` and new `examples/physics-public-disjoint-hinge-reference/**`. Integration alone writes develop. No Viewer/GPU/root/lock ownership is transferred.

## First consumer and physical scope

A developer imports the package's public `createPhysicsWorld(config)`, steps two separated dynamic sphere hinge pairs, and reads copied accepted states using the existing public API. There is no private World import, renderer dependency or alternate demonstration factory.

Baseline is the unchanged original HINGE2: dt1/120s; gravity0; radius.1m/mass1kg; identity orientation/zero initial velocity; positions[-.1,0,0],[.1,0,0],[-.1,0,1],[.1,0,1]; restitution0/friction1/.7; local anchors±.1m X; world axis+Z; angle limits±.8rad; motor speed.5rad/s, impulse cap.0001Nms and correction cap.01Nms. SI/RH-Y-up remain. Native baseline IDs/order pairA0,pairB0,pairA1,pairB1 and hinge0,hinge1 remain the immutable reference.

The reusable identity question is explicit: can the same physical components use other valid stable IDs and input order without changing the physical law or accepted meaning? Freeze one rename and one permutation control before numerical calls. Their current status is UNMEASURED. Product support must use body/joint maps and disjointness, not recognize names such as pairA0/hinge0 in solver code. If these controls fail, retain the failed result and do not expose guessed support.

No general translation/rotation, mass/material/gravity variation, connected joint graph, fixed/static/kinematic mixture, additional bodies, CCD, large mode or persistent-box combination is included. Those remain explicit future model contracts. Existing single-pair centred and offset modes and fixed/static branches keep their current admitted input and numerical semantics.

## Source-backed blockers and proposed implementation split

- `joints.ts` rejects dynamic configurations other than one joint/two spheres.
- `dynamic-hinge-joint.ts` offset check assumes absolute Z0; current World checks only the first dynamic hinge.
- Existing public projection occurs inside the8-pass contact loop. Qualified native phases are motor once → free integration once → contact8 → each pair projection once → report once → atomic commit.

Changing admission alone is not adoption of the measured model. Separate component admission/mapping, paired phase execution, state/report copying and qualification harness modules. Reuse qualified mathematics; do not place the entire feature in world.ts or copy the private factory wholesale.

Commands and reports need explicit pre-code treatment for both pairs. The numerical baseline GO is empty commands only. Axis-aligned angular command support needs bounded independent qualification; force/linear/off-axis commands remain refused. Preserve strict caps, unknown thrown identity and known refusal behavior. Per-stage motor/work diagnostics can remain qualification evidence; do not add private observer or force-calibration fields to the public schema without a separate contract.

## Required verification and completion

- Actual owned Physics/CAD builds, strict types, complete consumer/provider source and emitted provenance, real source and genuine public compiled import graphs.
- Original public HINGE2 must admit and complete unchanged1200 steps/10s. Reuse archived independent inputs/certificates as authority where valid; the public graph is new and requires its own actual result.
- Compare named states, geometric angle/anchor/axis/momentum fields and native raw bits under frozen mapping. Distinguish report angle and actual pose, correction impulses and physical forces. Keep first limit197/time1.641666667s distinct from final step1200/time10s.
- Qualify only the selected rename/permutation controls and their deterministic ID/state mapping. Do not claim every valid ID/order, cross-platform replay, dt refinement or admitted commands from unexecuted cases.
- Meaningful old single-pair and fixed/static compatibility controls; complete copied-output ownership, per-pair command refusal, overlapping component refusal, strict-cap rollback, known error preservation, unknown thrown identity, step/time/query/event/dispose behavior. Freeze exact cases/counts before execution.
- No cap/tolerance/physical-law tuning to make a failure pass. Preserve first failures and bounded repairs.
- Exact Integration adoption and native receipts close this bounded card under current owner policy. Record `merged; integration validation pending` for remaining #674/#1254 checks. New public live Viewer usage follows actual API adoption and its own selected contract; saved-data Viewer proof is not that flow.

Full #1179/#660, general engine quality, Box3D parity, performance and release remain OPEN. No product push/PR/deployment/publication is authorized.

## Links

[Roadmap](https://github.com/barocss/barocss/wiki/Physics-Product-Roadmap)
[Detailed plan](https://github.com/barocss/barocss/wiki/Physics-Public-Disjoint-Hinge-Plan)
[Native World](https://github.com/barocss/barocss/wiki/Physics-Hinge-World-Native-Result)
[Recorded Viewer](https://github.com/barocss/barocss/wiki/Physics-Hinge-World-Recorded-Viewer-Result)

All-state duplicate checks for HINGE2/public hinge/two disjoint hinge/multi-hinge/admission found no public delivery card. #1279 remains private reference; #1073 remains a distinct one-joint Viewer consumer.

## 2026-10-11 실행 전 상세 준비

에이전트3개가 ABI/구성 매핑, 독립 저장 입력 참조, 기존 호환성/오류를 나눠 작성했다. [Root 선택 계약](Physics-Public-Disjoint-Hinge-Selected-Preparation)이 초안의 단계/명령/횟수 제안보다 우선한다. 새4/2는 빈 명령과 no-cross-contact 영역이다. 기하Z0→Z1 순서와 caller-order 출력을 구분한다. 공개main3,600단계와 두 변형의 첫 단계6회는 계획일 뿐 실행 결과가 아니다. 저장 BEFORE/AFTER/raw/certificate를 실제 새 결과와 연결해 재사용하고, 같은 수치 캠페인을 다시 계산하지 않는다.

[실시간 공개 Viewer #1490](Physics-Public-Disjoint-Hinge-Viewer-Plan)을 미리 만들었다. #1489의 모델/API GO와 정확한 코드 반영이 시작 조건이다. 새 공개 source·compiled 흐름의 실제 물리 승인 cursor와 마지막 확인 display cursor를 구분한다. Viewer 실패 뒤 물리 rollback을 거짓으로 표시하지 않는다. 기존1073의 단일 관절 소비자는 유지한다. 새 GPU/backend 변경의 근거는 없어서 중복 패키지 이슈를 만들지 않았다.
