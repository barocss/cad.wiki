# Integration roadmap and continuous delivery

Owner checkpoint: 2026-10-09, Asia/Seoul. Tracking: [#674](https://github.com/barocss/barocss/issues/674). Direction: [family goal #660](https://github.com/barocss/barocss/issues/660), [product vision](3D-Library-Product-Vision), [living specification](3D-Library-Specification).

## Current owner instruction

Execute Integration maintains this execution roadmap and verified progress. After each Issue closes, select the next suitable existing Issue. If none exists, find an unmet requirement in the product roadmaps, check duplicates, create one bounded Issue and continue it. Notify Planner only of new Issue numbers and titles. Routine work does not wait for Planner assignment or approval.

Before code or adoption, record owner, touched paths, real dependencies, API/version/units/frame/identity/ownership limits and a meaningful acceptance flow in the Issue. Module authors keep their active claims and own packages/examples. Integration alone adopts immutable native deltas serially and writes shared root/lock/static/policy. Native completion, verified local integration and publication are separate states.

This 2026-10-09 direct owner decision supersedes older Planner-owned roadmap/Issue/Wiki statements for Integration execution. Existing module roadmaps remain the detailed requirement sources. Update their task status when appropriate; do not duplicate an active module claim. Historical evidence keeps its original SHA and limits.

The owner also requires ongoing dependency checks and progress sharing. Three agents inspect CAD, Canvas2D and Loader/cloth Issues in parallel. Their audits are read-only; Integration verifies and adopts product changes serially. At each completion, report the verified result, the next ready Issue and any concrete unavailable dependency. A native receipt alone is not local integration.

## Product work lanes

| Lane | Detailed roadmap | Current bounded direction |
|---|---|---|
| CAD | [CAD product roadmap](CAD-Product-Roadmap), [feature backlog](CAD-Feature-Backlog) | Native derivatives, authored transforms/patterns and later geometry/topology requirements |
| GPU | [GPU roadmap](GPU-Product-Roadmap) | Compiler authoring and qualified shared-depth native geometry consumers |
| Loader | [Loader manual](Loader-Manual), [capability map](3D-Capability-Issue-Map) | Explicit native identity/axis/loss mapping for named targets |
| Canvas2D | [Canvas2D roadmap](Canvas2D-Product-Roadmap) | Declared retained scene fills/backgrounds and subsequent unmet product requirements |
| Viewer | [Viewer module plan](Viewer-Module-Plan) | Qualified selection, direct display pose and new declared consumers |
| Physics | [Physics roadmap](Physics-Product-Roadmap) | Bounded cloth discovery → CPU world → GPU mesh → Viewer → demonstration gates |

## Verified local completion

These receipts describe executed affected builds and actual consumers at the exact local merge. They do not claim product push or npm publication.

| Issue | Result | Local merge | Integration receipt |
|---|---|---|---|
| [#965](https://github.com/barocss/barocss/issues/965) | Canvas two-stop linear fill; actual pixels/pointer/save/open/retention | `c835e08181d5b1a7bdb2eb7df312b04126f01d4a` | [receipt](https://github.com/barocss/barocss/issues/965#issuecomment-6078843720) |
| [#967](https://github.com/barocss/barocss/issues/967) | CAD circular native patterns; seven states and25refusals | `61efe7d74d0890cc6b3eed189a79a3014bca9f18` | [receipt](https://github.com/barocss/barocss/issues/967#issuecomment-6079009674) |
| [#968](https://github.com/barocss/barocss/issues/968) | Water route; actual mounted/standalone WebGL2 and exact particle hashes | `cd03a361998d9ebe6ed0849cc746181442d0efd4` | [receipt](https://github.com/barocss/barocss/issues/968#issuecomment-6079076966) |
| [#966](https://github.com/barocss/barocss/issues/966) | Babylon linear pattern;24visible members, refusal and ownership/disposal | `d1a6cd97dbe51c5f30d85a367547ccb1b8281ced` | [receipt](https://github.com/barocss/barocss/issues/966#issuecomment-6079117267) |
| [#908](https://github.com/barocss/barocss/issues/908) | Five native Shell fixtures; actual same-target WebGL2 and lifecycle | `38ff3bcc1bfa16aa979e80f050cf8a36ed152892` | [receipt](https://github.com/barocss/barocss/issues/908#issuecomment-6079171142) |
| [#874](https://github.com/barocss/barocss/issues/874) | Four selected assembly instances; actual native/buffer/pixel/retention proof | `5e79457b37817d2a855940ab9b15b1c351e5be4d` | [receipt](https://github.com/barocss/barocss/issues/874#issuecomment-6079202709) |
| [#969](https://github.com/barocss/barocss/issues/969) | Surface/Curve yaw drag; actual input, draft/distance refusal and disposal | `2c7c00dce40390e834ec40b85f3490ba9797e550` | [receipt](https://github.com/barocss/barocss/issues/969#issuecomment-6079311875) |
| [#974](https://github.com/barocss/barocss/issues/974) | Opaque #RGB compiler; five cases/15refusals | `2b1ebab4bed2f8c56f146e1a7a3c652d4a2b0c21` | [receipt](https://github.com/barocss/barocss/issues/974#issuecomment-6079333498) |
| [#975](https://github.com/barocss/barocss/issues/975) | Typed compile-time locals; four cases/20refusals; shorthand preservation passed | `a1c89e604287d1204a8f6c1c7ad66f6507cbc759` | [receipt](https://github.com/barocss/barocss/issues/975#issuecomment-6079363842) |
| [#971](https://github.com/barocss/barocss/issues/971) | Analytic D2;23families/86queries/41refusals, exact D1 and cold files retained | `f44e5bb8967207acf8c029b54acaeccf6bee519e` | [receipt](https://github.com/barocss/barocss/issues/971#issuecomment-6079414207) |
| [#825](https://github.com/barocss/barocss/issues/825) | Cloth discovery GO; selected XPBD8×2 numeric/repeat/browser CPU gates and measured triangle display loss | `c87a64b5c576c27ec2693052fb457a83b65e337c` | [receipt](https://github.com/barocss/barocss/issues/825#issuecomment-6079444225) |
| [#970](https://github.com/barocss/barocss/issues/970) | Radial fill;14refusals, real pointer/pixels/download/open/reedit and existing linear shader retention | `58848034e126ec1a3ebe877d273e426d857546ab` | [receipt](https://github.com/barocss/barocss/issues/970#issuecomment-6079511183) |
| [#976](https://github.com/barocss/barocss/issues/976) | Background color/alpha;13refusals, actual pixels/download/open/reedit/PNG, radial preservation | `f217cd7060a22f44fcfa6612d701e5bf3e432942` | [receipt](https://github.com/barocss/barocss/issues/976#issuecomment-6079554425) |
| [#941](https://github.com/barocss/barocss/issues/941) | Qualified Shell shared depth; actual WebGL2 nine cases/six refusals, order-independent separated depth and all resource counts0 | `5009d18b871d1178e5655be39fcaddaddcd86061` | [receipt](https://github.com/barocss/barocss/issues/941#issuecomment-6079601746) |
| [#973](https://github.com/barocss/barocss/issues/973) | Pixi circular patterns;25visible native members/31owned meshes, seven invalid candidates and owned disposal | `d3b8530a20f2fd47ee962b10f850e970980c176e` | [receipt](https://github.com/barocss/barocss/issues/973#issuecomment-6079651949) |
| [#984](https://github.com/barocss/barocss/issues/984) | Native local curvature;10analytic families/41queries/18refusals, embedded D2 and cold files retained | `4c777c38d0c21e01c326a6f57891e4da24f529ac` | [receipt](https://github.com/barocss/barocss/issues/984#issuecomment-6079673002) |
| [#977](https://github.com/barocss/barocss/issues/977) | Kind filters; actual draft/selection reset, canvas pointer eligibility, one Curve pose and reload/disposal | `7e4e7c7da32b2c3cfb99f2d7e4b5cc32f11cddd9` | [receipt](https://github.com/barocss/barocss/issues/977#issuecomment-6080191390) |

## Next selection

| Order | Existing Issue | Selection state and dependencies |
|---|---|---|
| NOW | [#978](https://github.com/barocss/barocss/issues/978): bounded cloth CPU world | Exact four-commit native aggregate `f217cd70→22601b55` adopted; affected Physics build and current numeric/public-source probes in progress. #825 prerequisite accepted. Closure waits actual results. |
| NEXT | [#979](https://github.com/barocss/barocss/issues/979): derived cloth GPU layer | Clean native `5009d18b→d576a714`; genuine saved #825 arrays allow independent acceptance before public978. Additive FrameV1 required for future980; v0 replacement clears cloth. Native proof lacks requested CPU submission p95; Integration must record that separately from GPU completion before closure. |
| NEXT AUDIT | [#986](https://github.com/barocss/barocss/issues/986): holed planar Face crossings | New native aggregate reported `a7799039→74faa34f`. Parallel audit checks984bases and650/727/793 dependencies before selecting. |
| AUTHOR / CONTRACT QUEUE | [#982](https://github.com/barocss/barocss/issues/982), [#983](https://github.com/barocss/barocss/issues/983), [#985](https://github.com/barocss/barocss/issues/985), [#986](https://github.com/barocss/barocss/issues/986), [#987](https://github.com/barocss/barocss/issues/987) | Existing roadmap cards cover direct16-object loading, transformed clips, SVG snapshot export, holed Face crossings and selected-body fit. Verify exact native completion/dependencies before selecting; their existence does not imply delivered APIs. #983 has accepted #970. |
| ROADMAP DEPENDENT | [#978](https://github.com/barocss/barocss/issues/978) → [#979](https://github.com/barocss/barocss/issues/979) → [#980](https://github.com/barocss/barocss/issues/980) → [#981](https://github.com/barocss/barocss/issues/981) | #978 discovery prerequisite is available. #979 API agreement can proceed in parallel with #978; actual GPU/Viewer acceptance needs delivered inputs. #980 waits #978+#979. #981 waits all three integrated consumers. |

The next selection is based on current dependency facts, not a permanent FIFO. A blocked candidate does not stop independent work. Suitable existing cards are available at this checkpoint, so Integration did not create a duplicate Issue or send a creation notification to Planner.

After the selected Issue completes: add its executed receipt here, refresh next selection, update the responsible detailed roadmap, and continue. Preserve inherited render/kiosk files, paused #629, current release work and existing monitor settings. The new roadmap ownership does not change publication authority.
