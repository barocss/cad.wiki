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
| [#978](https://github.com/barocss/barocss/issues/978) | Public cloth CPU world;30bad scenes/nine numeric faults, exact reference/copies/lifecycle/source imports, three warm p95 trials1.319042/1.234750/1.295083ms | `8dd457b9e976ad8cd19d8927ff91e79378caa84f` | [receipt](https://github.com/barocss/barocss/issues/978#issuecomment-6080225303) |
| [#979](https://github.com/barocss/barocss/issues/979) | Derived cloth actual WebGL2;10captures/17refusals/all handles0. CPU complete-frame submission p954.5ms/10008derived bytes; GPU timestamp time unmeasured | `2503bbcb50d4fde992be45a9cf85d4838185bcda` | [receipt](https://github.com/barocss/barocss/issues/979#issuecomment-6080295609) |
| [#986](https://github.com/barocss/barocss/issues/986) | Guarded local holed-Face material crossings;13families/14events/23refusals, actual source/file/eight public names | `fb9f919365787ec0ed0fa4b06eea5d890440686e` | [receipt](https://github.com/barocss/barocss/issues/986#issuecomment-6080332989) |
| [#982](https://github.com/barocss/barocss/issues/982) | Explicit16-object native/neutral CPU profile;12tests and actual Three four complete files/20objects/pairs0/12retained refusals and owned disposal | `7a05da10f71fee42a6a8d08251b2976fc35112c3` | [receipt](https://github.com/barocss/barocss/issues/982#issuecomment-6080581477) |
| [#983](https://github.com/barocss/barocss/issues/983) | Transformed frame clips; actual shader pixels/pointer/edit/refusal/5213-byte Scene24file/open/reedit and976background preservation | `c731a0fd2c3795c85dd2c566e0ec41662ca4b17f` | [receipt](https://github.com/barocss/barocss/issues/983#issuecomment-6080678028) |
| [#989](https://github.com/barocss/barocss/issues/989) | Material authoring reference;actual seven captures/fourretained refusals/public compiler/setter/exact reset/native buffers/allhandles0 | `efb5f7d0bbc41aae2a45def401af29e9f8072d6f` | [receipt](https://github.com/barocss/barocss/issues/989#issuecomment-6080756454) |
| [#993](https://github.com/barocss/barocss/issues/993) | Declared-density construction mass/inertia; sixanalytic families/26refusals/eightpublic names, exact source/bitwise centres/SI units | `574cd2496b2444533f54378ca04029f04094d74d` | [receipt](https://github.com/barocss/barocss/issues/993#issuecomment-6080994524) |
| [#1009](https://github.com/barocss/barocss/issues/1009) | Native curvature reference;actual nine captures/three retained refusals/original uploads/derived markers/camera/resize/allhandles0 | `9a16d872cf56c70fddc6c7f0ee45c334805afd5d` | [receipt](https://github.com/barocss/barocss/issues/1009#issuecomment-6081299511) |
| [#1012](https://github.com/barocss/barocss/issues/1012) | Actual construction principal inertia;eightfamilies/21refusals/eightpublic names,bounded rotations/residual/degenerate axis spaces | `c1bd3a48cf9ca89f5640952608b2b88bdb88e418` | [receipt](https://github.com/barocss/barocss/issues/1012#issuecomment-6081372343) |
| [#1010](https://github.com/barocss/barocss/issues/1010) | Sixsource-default manifests/39completepublish maps; sixbuilds/source231-0/compiled0-160/actualbrowser/cache edit-restore-dispose | `ab81aacade3def44e1736ab0b935a8f6b72278ae` | [receipt](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614) |
| [#1021](https://github.com/barocss/barocss/issues/1021) | Literal-only division; seven actual compiler/IR/file cases, 20 refusals and zero getter calls. Source metadata preserved. | `003e483d6e6ee1e8da81183f2a3e399f1176bfc6` | [receipt](https://github.com/barocss/barocss/issues/1021#issuecomment-6082163914) |
| [#1023](https://github.com/barocss/barocss/issues/1023) | Scalar mix to existing arithmetic; seven actual compiler/IR/file cases, 18 refusals and zero getter calls. | `8441907eb0e8ada796c90f9b79e7e7adc9214217` | [receipt](https://github.com/barocss/barocss/issues/1023#issuecomment-6082210275) |
| [#1014](https://github.com/barocss/barocss/issues/1014) | Actual section alignment/weighted ruled Surface; six families, 22 refusals, eight public names and unchanged952guard. | `fea84fe423c1ae91202ae2f546f242c2b8c8ab05` | [receipt](https://github.com/barocss/barocss/issues/1014#issuecomment-6082263428) |
| [#1013](https://github.com/barocss/barocss/issues/1013) | Exact opposite whole-boundary adjacency; three families, 21 refusals and ten public names. Open incidence only. | `1ec09f426c0355964feaf205d12e0ad6dcdc4367` | [receipt](https://github.com/barocss/barocss/issues/1013#issuecomment-6082305805) |

| [#1016](https://github.com/barocss/barocss/issues/1016) | Explicit compiled checkpoints; both clients 0 source/142 dist inputs, fresh CAD/GPU builds and one actual Curve flow with 9 captures/3 refusals; GL/logs/remaining handles 0. | `397ac1e591375d8b5ce67ffc859bebcbd98db409` | [receipt](https://github.com/barocss/barocss/issues/1016#issuecomment-6082494426) |

| [#1027](https://github.com/barocss/barocss/issues/1027) | Literal RGB bytes; 8 compiled CPU/source/IR/file cases, 20 refusals and zero getters. Existing canonical hex IR/lowering retained. | `e863f3ec3ae90ae34cec611c42f1e703f375d5ee` | [receipt](https://github.com/barocss/barocss/issues/1027#issuecomment-6083575260) |

| [#1030](https://github.com/barocss/barocss/issues/1030) | Material line comments; 10 compiled CPU/source/IR/file cases, 12 refusals and zero getters. Original source offsets and canonical IR retained. | `bc38df4cf2251f53101ae045e616012866b3e6b3` | [receipt](https://github.com/barocss/barocss/issues/1030#issuecomment-6083623404) |

| [#1034](https://github.com/barocss/barocss/issues/1034) | Scene line comments; 10 compiled CPU/source/AST/IR/shader/file cases, 13 refusal/getter controls. Original ranges and default Scene0 retained. | `24d35fb39624df419064bbd768117a747b5072af` | [receipt](https://github.com/barocss/barocss/issues/1034#issuecomment-6083655306) |

| [#1015](https://github.com/barocss/barocss/issues/1015) | Explicit assembly part replacement; 4 source/file/compiled families, 29 refusals and 10 actual point receipts. Existing stale-reference guard retained. | `421afe93917673bbe9f56a4dc714cf0516b85415` | [receipt](https://github.com/barocss/barocss/issues/1015#issuecomment-6083724136) |

| [#1026](https://github.com/barocss/barocss/issues/1026) | Native quintic Hermite construction; 10 source/derivative/file/compiled families, 22 refusals and eight public names. Actual subnormal-D2 case passed. | `e602d9cadd5d4c0858cb536ee67d0e4171bbfb87` | [receipt](https://github.com/barocss/barocss/issues/1026#issuecomment-6083768732) |
| [#1031](https://github.com/barocss/barocss/issues/1031) | Source-qualified endpoint C0/C1/C2/G1/G2 observations; 11 source/native/file/compiled families, 20 refusals and eight public names. Existing formal667 C0 retained. | `aa2d507a860748f422ed1de99047df74cdc7746b` | [receipt](https://github.com/barocss/barocss/issues/1031#issuecomment-6083797215) |

| [#1036](https://github.com/barocss/barocss/issues/1036) | Explicit nonadaptive degree5 preview; one actual GL flow, 6 captures/13 refusals, 3 saved-file reconstructions and all handles0. Provider assertion repaired; 0 own source/145 dist inputs. | `730e849b018c726f20e543cd93c0d78d3a8f85ec` + `6aacfbc0fe5539c509d2e12d0e188d03954ade13` | [receipt](https://github.com/barocss/barocss/issues/1036#issuecomment-6083874517) |

| [#1055](https://github.com/barocss/barocss/issues/1055) | Full-source selected uniform Curve preview; one actual GL flow, 5 captures/16 refusals, 4 saved-file reconstructions and all handles0. Original four-object authority retained. | `ecad28578745a1299833b385c77c8dc181efd496` | [receipt](https://github.com/barocss/barocss/issues/1055#issuecomment-6083951963) |

## Next selection

| Order | Existing Issue | Selection state and dependencies |
|---|---|---|
| NEXT AUDIT | [#1043](https://github.com/barocss/barocss/issues/1043): reusable CAD Editor package and actual shadcn app | New frozen native397ac1e5→dadc5bc7 and [completed author receipt](https://github.com/barocss/barocss/issues/1043#issuecomment-6083940974) cover35 new package/app paths. Audit exact manifests, partial1051 root commands/offline importers, then package/app builds and one real UI/file flow. Render1047 still has an actual context-restoration lifecycle defect and no completed final handoff; do not close1051 for both editors yet. |
| AUTHOR / CONTRACT POOL | [#1015](https://github.com/barocss/barocss/issues/1015), [#1026](https://github.com/barocss/barocss/issues/1026), [#985](https://github.com/barocss/barocss/issues/985), [#987](https://github.com/barocss/barocss/issues/987) | Existing source/default, native API and example contracts retain their own gates. Do not infer ready implementation from Issue existence. Source-aware explicit compiled checks are required after1010. |
| UNBLOCKED AUTHOR | [#980](https://github.com/barocss/barocss/issues/980): Viewer cloth bridge | Both978/979adopted and CLOSED. [Availability recorded](https://github.com/barocss/barocss/issues/980#issuecomment-6080296498). Use preserving FrameV1 and disclose native-only picking/bounds; its own implementation/real public-producer consumer remains pending. |
| AUTHOR / CONTRACT QUEUE | [#982](https://github.com/barocss/barocss/issues/982), [#983](https://github.com/barocss/barocss/issues/983), [#985](https://github.com/barocss/barocss/issues/985), [#986](https://github.com/barocss/barocss/issues/986), [#987](https://github.com/barocss/barocss/issues/987) | Existing roadmap cards cover direct16-object loading, transformed clips, SVG snapshot export, holed Face crossings and selected-body fit. Verify exact native completion/dependencies before selecting; their existence does not imply delivered APIs. #983 has accepted #970. |
| ROADMAP DEPENDENT | #825→#978 and #825→#979; #978+#979→[#980](https://github.com/barocss/barocss/issues/980)→[#981](https://github.com/barocss/barocss/issues/981) | The978/979branches are accepted.980can implement its actual public producer-to-Viewer bridge.981still requires980plus both adopted producers and the real clock/playback/display gate. Existing986is CLOSED; remaining author/contract cards retain their own readiness checks. |

The next selection is based on current dependency facts, not a permanent FIFO. A blocked candidate does not stop independent work. Suitable existing cards are available at this checkpoint, so Integration did not create a duplicate Issue or send a creation notification to Planner.

After the selected Issue completes: add its executed receipt here, refresh next selection, update the responsible detailed roadmap, and continue. Preserve inherited render/kiosk files, paused #629, current release work and existing monitor settings. The new roadmap ownership does not change publication authority.

## Earlier worktree status — before cleanup, 2026-10-09

Automatic post-integration worktree cleanup has not been implemented in this continuation. Read-only Git inventory found590registered entries,565existing directories,25missing/prunable registrations and10locked entries. These counts include older work and are not a count of completed/eligible worktrees. Five sampled clean heads966/973/979/982/989are already included in develop and remain on disk. Other worktrees are reused by active author branches. Temporary acceptance servers/browser tabs were closed; no worktree was removed or archived for this status question. Cleanup eligibility still needs current owner/claim, uncommitted and ignored-file/artifact/reference checks; merged ancestry alone does not establish eligibility, particularly for exact-delta CAD adoption. Inventory is retained in evidence-993-cad/integration/worktree-inventory.json.

## Executed worktree cleanup — owner request, 2026-10-09

The owner requested removal of unused worktrees after the status question. Integration removed **505** clean, unused working copies with ordinary Git worktree removal. Of these, **332** heads were already included in local develop. The other **173** copies belonged to closed historical Issues; their commits were preserved and this cleanup does not claim they were integrated.

Removed **25** registrations whose directories were absent, after saving Git administration records and commit references. Final snapshot: **72** registered and existing worktrees, **0** missing registrations and **10** locked entries. Three new checkouts appeared during cleanup and were retained. Original **363** named branch references still exist; **201** backup references were checked against exact recorded commits. No branch deletion or forced worktree removal occurred.

Retained active and chat-managed checkouts, open or unconfirmed work, live dependencies, uncommitted changes, unique ignored files, Integration, paused629, inactive Review and Release. Saved **820** ignored files from446/447 outside their removed worktrees and verified file/symlink digests. Inherited render/kiosk hashes and Integration HEAD `397ac1e591375d8b5ce67ffc859bebcbd98db409` are unchanged. No product build, monitor, schedule or publication change was made.

Local receipt and restoration manifest: `/Users/user/.barocss-ai/v3/worktree-cleanup-20261009/report.md`, `summary.json`, `retained.json`, both removal manifests and logs, `missing-refs.json`, `preserved-files/` and `missing-registration-backup/`. Historical native receipt paths can now refer to removed checkouts. Recreate a checkout from its retained branch, SHA or recorded backup reference before replaying its commands. This receipt records a completed cleanup; it does not announce a new automatic cleanup job.
