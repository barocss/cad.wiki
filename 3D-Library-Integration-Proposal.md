# Proposed separation of GPU development and product integration

Tracking: [#674](https://github.com/barocss/barocss/issues/674).

Status: approved by the owner on 2026-10-08 ("이 운영안으로 전환해줘"). Execute Integration `01a119e4-00d7-7f93-92cd-40abb228e372` has completed read-only preparation. GPU remains the sole integration writer until its explicit recorded RELEASED checkpoint and Planner ACTIVATE handoff. No transfer has occurred yet. Existing module claims and monitor settings remain in force.

## Proposed responsibilities

| Role | Responsibility | Decision boundary |
|---|---|---|
| Planner | Overall priorities, module contracts/dependencies, bounded Issue assignment, release scope, manuals | Does not implement or merge product code |
| Six module Executes | Detailed design, implementation, affected build and short actual run within claimed package/example | May not change another module, shared policy or priority without the assigned contract |
| Execute Integration (created; awaiting activation) | Serial parent-to-child reconciliation, mechanical root/lock/registration changes, affected consumer checks, receipt recording | Does not invent features, change priorities/API semantics or authorize publication |
| Owner | Approves operating transition and later release/publication | Current implementation-first policy remains |

GPU continues to own GPU algorithms and public GPU backend requirements such as #670. After an approved handover, Execute Integration becomes the only writer to the integration branch and shared root/lock/static/policy. Shared feature design remains with the responsible module owner; the integrator applies only explicit agreed deltas. Semantic conflicts return to the author/Planner; mechanical conflicts may be reconciled with recorded changes. No broad deferred campaigns are reintroduced.

## Safe transition

1. Owner approval is complete. The dedicated Work was created and is ready in read-only preparation; writing remains gated on the actual handover below.
2. GPU finishes its currently active integration transaction to a recorded checkpoint: exact base/task/merge SHAs, affected build and short actual run, first failures, clean claimed product paths, preserved inherited render manifest/kiosk state, and current host/consumer availability. A fully empty backlog is not required.
3. Planner records remaining queue, immutable native parents/deltas, dependencies and dispatched counts. Existing authors continue their isolated branches. GPU function development moves to a GPU-owned feature branch and stops integration-branch mutations.
4. Under an approved transition Issue, create Execute Integration on the saved project and assign the exact checkpoint. Read/acknowledge current inherited state and queue. Record the sole active integrator and a handover token/time in the coordination state and Issue. Old integration writing stops before new writing starts; never two simultaneous branch writers.
5. New integrator adopts one ready queued child, runs only the authorized affected checks, records exact integration evidence and consumer availability, then continues the serial queue. An API mismatch returns to its owner. No duplicate original commit/delta adoption.
6. Review actual assignment and integration wait observations from several completed items. Keep the same single monitor and notification preferences. If a handback is needed, finish another recorded checkpoint and transfer the single writer explicitly; never restart the supervisor or add schedules.

## Common handoff record

Each Issue handoff records: Issue/owner; immutable parent and clean result SHA; owned paths and root proposals; exact dependencies; API/schema/unit/frame/ID changes and actual limits; commands, exits, first failures and evidence paths; current consumer support; remaining adoption/validation debt; ready timestamp. The integrator adds accepted base/task/merge SHAs, reconciled deltas, actual current consumer run, availability timestamp and acknowledgement. Local state/Wiki supplement the Issue.

## Measure different waits

- Assignment wait: last completed owned checkpoint/request for next scope -> frozen next Issue dispatched. Record reasons such as priority decision or missing contract.
- Dependency wait: native scope accepted -> required API/native/integrated dependency available. Report independently of integration queue waiting.
- Integration wait: complete native receipt accepted -> serial integration claim. Record queue and any real missing inputs; silence is not a blocker.
- Integration execution: claim -> successful current consumer checkpoint, with actual build/runtime repair time recorded separately when useful.

Use UTC timestamps and actual elapsed durations, never estimates presented as measured time. Add these fields to existing parent Issues and linked transition Issue; a new dashboard or timer is not required. Do not edit historical timestamp evidence.

## Expected gains and costs

Dedicated integration can keep GPU feature work moving while another owner reconciles ready children. A single writer retains clear root/lock ownership. The costs are one more Work, explicit queue handover and extra communication; serialization and slow dependency implementation still remain. Measure before adding another Planner or parallel integration branch.

Current queue observations must be refreshed at approval. At this draft: #668 is locally integrated; #663 is locally integrated at `ebad41a4aab50664777d6f0764c82e10a2903219`; #666/#667/#669/#671 have native receipts pending adoption; #670 Viewer needs the GPU transform backend. These are different queues, not an assertion that all waits have the same cause. Existing completion evidence stays immutable. Release 0.12.2, inherited user states and no-publication boundary remain unchanged.
