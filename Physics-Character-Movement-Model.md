# Physics character movement model

## Current scoped discovery closure — 2026-10-10

[830closure6094528695](https://github.com/barocss/barocss/issues/830#issuecomment-6094528695): **CLOSED**, exactdc6f5006→a102d9ee original5commit/62pathaggregate adoptedonce at **cff9ee87df6517d58e0cc51ed7e61f001935b47f**, parents9e76/a102. Authorverifiedall62nativechildblobs. OriginalreactivewallNO-GO andselectedsame-raylookaheadboundedGO bothretained; no rewriting. Rootauditsunchangedpublicquery/nooverlap/protectedrenderkiosk; actualcurrentreferenceflowNOTRUN. Latestpolicy separatescodeavailability fromlater **merged; integrationvalidationpending** under674; closureisboundeddiscoverydecision/adoption, notcurrentRootfullvalidation/publication.

Public1062/1064areactualavailable,1064CLOSED; actual1065host [native6094492409](https://github.com/barocss/barocss/issues/1065#issuecomment-6094492409) stillrequiresitsownexactadoption. Itprovidesactual3Dproof independently; nativeprivateChrometableisnotRootViewerproof. Nextindependent826question [6094502750](https://github.com/barocss/barocss/issues/826#issuecomment-6094502750), [plan](Physics-Soft-Compression-Work-Budget), isPLANNED/UNMEASURED; publicsoftchildrenremainmodelgated.

## Earlier immutable discovery history


Updated2026-10-10. Physics-owned private discovery in existing [#830](https://github.com/barocss/barocss/issues/830), before public [#1064](https://github.com/barocss/barocss/issues/1064). **Current stage: successor same-ray-lookahead MODEL GO for eight fixed scenes; native code adoption pending. First reactive-only model remains NO-GO; public1064 remains PLANNED.** Actual query code is available at Integration49372f48; [query adoption](https://github.com/barocss/barocss/issues/1062#issuecomment-6092454328) is a code dependency, not movement evidence.

## Question and ownership

Can a bounded upright gameplay controller use only the adopted public static-box sweep to walk, reject a steep slope, clear one0.10m step and refuse insufficient headroom while preserving requested horizontal displacement? It has copied controller state and fixed steps. It is not a force-driven rigid actor, a fake dynamic sentinel or a native CAD edit. A step assist is an explicit gameplay rule; its vertical movement is not an engineering force result.

After a pre-code freeze in830, write only NEW examples/physics-character-controller-reference/** on an isolated Physics branch from an exact current adopted parent. Public Physics/controller exports, kernel, old references, manifests, providers and shared Integration stay untouched. The candidate calls actual @barocss/physics createUprightCapsuleQuery; independent geometry references are verifier-only. No new Issue is needed because830/1064/1065already cover discovery/public delivery/actual host.

## Fixed first profile

| Parameter | Frozen first value, now measured |
|---|---|
| Capsule/basis | r0.15m, centreline half-length0.35m, totalheight1m, uprightworldY/XYZ; quaternionidentity |
| Time | Exactlydt1/120s,240acceptedsteps; no automaticwallclock |
| Request | Original+X1m/s, RESTzerohorizontal; WALL_SLIDE[sqrt(0.75),0,0.5]m/s; horizontalnorm<=1 |
| Gravity | [0,-9.81,0]m/s², privatefallvelocity; no mass/inertialforce claim |
| Skin/snap | Skin0.002m, downwardgroundprobe0.02m |
| Walkability | NormalY>=cos(10degrees); classifyfromquerynormal, not authoredplane metadata |
| Step | Maxrise0.10m, previewforward0.152m, previewdown0.12m, temporaryassistmax20frames |
| Work caps |4slideiterations,32actualpublicqueries/step, no scalarcapoverride |
| State bounds | Positioncomponentswithin±5m, finitevelocity; actualverticalstepmovement<=0.10m/step; quaternionupright |

Original REST/FLAT/STEP10/SLOPE15 fixtures, starting positions, gravity and requests are reused numerically from raw830. Box DTO conversion preserves each original position/half/XYZW/ID bit. The controller replaces raw dynamics only as a separately labelled candidate; raw model/hash/failures are immutable. No fixture, tolerance, target or warmup search after failure.

## Candidate policy to freeze before code

1. Validate the copied scene and starting pose with the actual public query. Zero-displacement spawn overlap refuses through INITIAL_OVERLAP; do not silently depenetrate or move a rejected start.
2. Each fixed step clones the full accepted private state, uses the fixed request/gravity, and collects all actual query inputs/results/errors in a local trace. Commit only after all probes and state gates pass. Invalid dt/request/stale/step-cap/query/numeric failure retains position/velocity/support/assist/revision/cursor/trace exactly. Dispose is idempotent.
3. A movement hit uses normalclosing=-dot(normal,delta). Safe fraction=max(0,toiFraction-skin/normalclosing) whenclosing>0. Do not turn a distance alongtravel into normalclearance. Apply only tested movement; residual motion removes components entering an allowed contact.
4. For an unwalkable surface, reject incoming horizontal motion using its horizontal normal. Downward gravity into an observed positive-Y unwalkable contact stops in this first policy rather than generating an untested downhill rollout. Mark blocked and not walkable-grounded. This explicit kinematic rule needs independent outcome proof; it is not a claim of rigid slope friction.
5. Touch0evenaway/parallel is intentional in the adopted query. Replay a departure with one known contact exclusion only when its normaldotmovement>=-1e-12. Re-evaluate every other box. Additional unresolved contact cannot be hidden through scene removal or multiple invented exclusions; refuse the whole candidate when the bounded policy cannot resolve it.
6. A grounded horizontal block may attempt a step: query up<=0.10m, require full previewforward0.152m clear, then probe down0.12m at the preview point. Require a walkable result and a query-derived target height no more than0.10m above the accepted support height. No authored step height/plane projection substitutes for the query.
7. If all step probes pass, commit only verified up movement plus the remaining requested horizontal displacement. The forward preview is a probe, never a committed horizontal teleport. Store upcoming support/targetheight and allow temporary assist only while current forward request and fresh preview remain valid, at most20frames. A walkable down hit at the current pose ends assist and supplies real grounded support. Before that hit, changed/reversed/zero request, invalid preview, a blocking headroom/forward probe or expired20frameassist refuses the entire candidate with a private UNRESOLVED_ASSIST/STEP_ASSIST_LIMIT code and retains the previous pose/assist/cursor. No guessed drop or forced support is committed. A candidate cannot cross an untested segment.
8. Ground snap uses the actual down query and normal; only walkable surfaces may supply grounded/support. It changes only Y: targetY=currentY-downLength*toiFraction+skin/normalY, preserving requested X/Z. Do not add a horizontal normal offset at a rounded edge. This local normal-clearance construction must pass the independent geometry gate; it is not an exact-distance theorem. Copy returned normals/IDs/revision. Requested horizontal distance remains bounded by speed×dt, including during assist. Report derived actual velocity and separate private fallvelocity so a step lift is not mislabeled continuous gravity integration.

Partial step probes that resolve to blocked or unwalkable simply reject the step attempt and enter the bounded slide rule, without committing any preview pose. Query failures or exhausted work budgets refuse the whole step. Assist cancellation is explicitly a full-candidate refusal; further user input can repair it without changing accepted state. The selected rule is not generic stair/ledge/terrain support. No public controller contract is inferred from it until all frozen discovery gates qualify.

## First scenes and independent gates

| Scene | Fixed source/intent | Proposed acceptance |
|---|---|---|
| REST | OriginalrawREST,zerohorizontal, actorY0.505 | X/Zunchanged,upright,aftergroundsettlesYabout0.502;no unexplained drift |
| FLAT | OriginalrawFLAT |240stepsprogress1.9..2.1m; finite/upright/independentnooverlap |
| STEP10 | Originalraw0.10mstep | Clear/cross authored step, progress1.9..2.1m, upright; all actual segments probed; no extra requested X |
| SLOPE15 | Originalraw15degreefloor/start | PeakpositiveXadvance<=0.02m; query-normal rejection, no authoredplane lock |
| HEADROOM | OriginalSTEP10 plus full ceiling box with bottomY1.055m | No step through ceiling; independent capsule-ceiling separation, blockedinstead ofteleport |
| TOO_HIGH15 | Originalstep footprint, top0.15m/centreY0.075/halfY0.075 | No successful stepassist or clearance through the0.15mblock; independentseparation |
| WALL_SLIDE | Originalflatfloor plus wallcentre[0.5,0.6,0]/half[0.05,1,1] | Xwalllimitabout0.298m, Zprogressabout1m; preserve tangentialrequest and no overlap |
| SPAWN_OVERLAP | Flatfloor actorY0.495m | Exact genuine INITIAL_OVERLAP before any accepted replacement; no outputpose |

Every accepted step must be finite, in public-query bounds, upright<=5degrees and independent capsule-OBB residual overlap<=0.005m, with a recorded stricter1e-6reference check where resolved. Independent Hamilton/piecewise segment-box reference checks all accepted poses outside the solver. Flat/wall planar analytic limits, original surface/corner/quaternion controls and requested displacement constraints provide separate evidence. Do not claim an exact MTD/global CCD theorem from these checks. All7accepted scenes must complete240steps for first-model GO; spawnrefusal is expected. First failure stays visible; no selective passing subset permits public1064GO.

## Evidence and execution gates

- Freeze exact current parent, policy choices, helper fileownership, profile/fixture formulas, inputs, errors, statefields and gates in830beforecode.
- Own source dependencies resolve actual public query; no source alias/custom condition, candidate-example query import or dummy world. Any new public package change requires separately scoped1064delivery after GO.
- Save state0/60/120/180/240 plus all first violations and actual query/error traces. Include originalinputs/positions/velocities/supportnormals/assist/revision/cursor in portableLE/hash+sidecars; independent decoder verifies complete buffers, IDs/errors/reference gates and exact repeat.
- Actual malformed/nonfinite/dt/stale/cap/query-error/afterdispose/caller-copy/step241 controls retain the whole accepted private state. Fault/internal small-cap probes are labelled internal, not genuine publiccap64failures.
- Two complete runs/scene are exact. Canonical Node after helpers stop numericalwork: one full untimed240step run, then3serial240steptrials, combinedcandidate+allpublicqueries/copiedoutputs p95<=8.33ms. Construction/oracle/hash/IO excluded; save median/spread, counts and every first failure.
- Conditional actual Chromium public-query/private-controller numerical table/cost/repeat/raw/console/ownedcleanup only after allNodebehavior/numeric gates pass. This is not a rendered Viewer scene.
- Preserve exact parent→clean measured source→native/first failure relationships. GOqualifies only this first profile; actual public1064implementation/source+compiled/build remains its own gate. Actual Viewer1065poses/pixels/lifecycle/playback is later.


## Review additions before the exact pre-code freeze

Read-only review found no contradiction in the selected ceiling/high-step geometry or explicit assist cancellation, but requires the following executable proof. This is still an unmeasured model draft, not GO.

- **No preview teleport:** every accepted frame checks actual horizontal displacement norm<=requested speed×dt+1e-9m. Also check the directed forward component; a0.152m preview is never stored as the actor pose. Independent trace reconstruction distinguishes inspected points from committed segments.
- **Whole trajectory:** slope peak positiveX<=0.02m uses all240poses, not just the finalpose. Wall/headroom/high-step blocking and overlap gates use everyacceptedpose plus final progress. Record the first violation and its preceding accepted state.
- **Vertical order:** start from a copied accepted state. If previously grounded or assisted, privatefallVY=0; otherwise update fallVY by-9.81×dt BEFORE forming dy=fallVY×dt. On blocked positive-Y unwalkable contact, set privatefallVY=0 under the explicit gameplayrule. After accepted motion, apply the current-pose walkable down snap, commit its Y-only height and support, then end assist/setgrounded/resetfallVY. Derived outputvelocity is totalacceptedposechange/dt, including explicitlift/snap. A rejected candidate retains velocity/grounded/contact/support/assist/cursor/trace as well as pose.
- **Fresh touch:** departure exclusion uses only a fresh fraction0hit at the current pose, with its actualID/normal and normaldotmovement>=-1e-12. Never exclude a cached previous-frame support. A second unresolvedtouch with the single exclusion yields fullframe refusal; verify all retained fields and later repaired input.
- **REST and gravity:** source initialY0.505m stays exact atstate0. After first accepted walkable snap, Y=0.502m within1e-6m on the flatfloor; every REST X/Z drift<=1e-12m. Before support/assist changes the candidate, log the free-gravity predictor fallNext=fallPrev-9.81dt, deltaY=fallNext×dt and compare with an independent scalar recurrence. Snap is explicitly a separate gameplaymovement, not relabelled gravity acceleration.

All these constants/rules and the exact scene formulas must enter the parent830freeze before code. The source hierarchy owns query only; a private model candidate adds no public controller API until full behavioral/numeric proof.

## Executed first model — native NO-GO

[Clean native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6092917982) records exact parent `dc6f5006a4603ff9729c867deae341cc9b087b13` → child `0d8c580407e33f0ff90a6333039d9acac6e03415`, measured clean source `923828e3e6c2cdb4074d83a40772239b97cafbf7`. Only29 NEW paths in examples/physics-character-controller-reference. Query dependency is actually adopted; no public controller/package/provider/root changes. Exact first pre-code freezes6092634930/6092671506 and proof-only6092784749 remain authoritative. Draft language above describes that first profile, not an unmeasured present result.

| Scene | Actual native result |
|---|---|
| REST | PASS; settledY0.502m, no X/Zdrift |
| FLAT | PASS; progress~2m |
| STEP10 | PASS; progress~2m, rise0.10m,13 assisted frames |
| SLOPE15 | PASS; peak positiveX0.00877757707666782m |
| HEADROOM | PASS; blocked, no assist/overlap |
| TOO_HIGH15 | PASS; blocked, no assist/overlap |
| WALL_SLIDE | FAIL; firstframe180 X0.29903810567665556m >0.298001m |
| SPAWN_OVERLAP | Expected genuine INITIAL_OVERLAP before accepted state |

All seven accepted scenes complete240steps, and two full runs repeat exact poses and original raw bits. Independent all-frame geometry/trajectory/request/gravity/support/budget proof passes except the named wallskin bound. No overlap and Zprogress~1m do not erase this failure. Actual Node22.22.0/esbuild source flow resolves29 owned source/0dist; all private modules pass syntax checks. No product source/build change occurred. Twelve actual/private-labelled refusal controls pass, along with complete accepted-state retention, separate rejected attempts, copies, getter0, step241, disposal and fresh reconstruction. Private cap/fault tests are not genuine public64scalarcap failures.

Decoder imports no candidate. It independently reconstructs all original input bits/formulas, replays1687 accepted-state records and2364 actual hit witnesses and consumes819000LEbytes. Input1488bytes SHA256 feda47adb6facf25db155ea6ae7d25451d3bc6f2c214b21b94e71c8fc6c1b1ad; output817512bytes SHA256 ee25acf34dfece215992eca012e8abaf54b8feea24184799983a0bc0b4f84b74. Raw matches retained working run. First dirty failure remains; full canonical report is lossless gzip with separate-temp replay documented in native README.

At180 the actual requested sweep is clear; full movement commits with wallgap0.0009618943233444m. At181 hitfraction0.1332839871635743/normal[-1,0,0] makes skin subtraction clamp travel0, preserving that too-small gap. **Inference:** subtracting skin only at collision cannot reserve skin before a preceding clear endpoint. This is a policy gap, not evidence of penetration or a query contract failure.

**OverallNO-GO.** Combined CPU costUNMEASURED; conditional browserNOTRUN; actual ViewerNOTRUN; public controllerNOTIMPLEMENTED. No selective passing-subset measurement or relaxation of the original target. Latest observed Integration b92dae929e687db4cbbdb620e680fe5ca16d8b98 has querydd8 ancestry but lacks this new range and Viewer980/049a. Native evidence is ready for adoption once; failed model adoption does not establish controllerGO. Prior adopted code remains merged; integration validation pending under674.

## Next question — bounded lookahead, PLANNED and UNMEASURED

Keep the first model immutable. Next existing830 question: can an extra same-ray public query detect an upcoming contact early enough to reserve2mm skin without adding requested horizontal displacement? The first consumer stays the same developer walk/step preview. Public1064 and actual Viewer1065 remain downstream of full modelGO. Existing Issues already cover these boundaries; do not create a duplicate.

Before any successor code, freeze a distinct additive examples/physics-character-lookahead-reference/** path, exact adopted parent, algorithm and input/output/trace/error proof in830. Reuse original8fixture bits, all240step behavior/geometry/request/gravity controls, query32/slide4/assist20 caps, exact8.33ms conditional cost and full raw decoding. No scalar kernel override, new public query contract, authored wallplane shortcut, backward depenetration or teleport. The proposed lookahead extends a nonzero slide request by a fixed0.02m along its unit direction; it is inspection only. Convert actual hit fraction/normal into travel distance, subtract normal skin, clamp committed distance to the original request, and slide only the remaining original request. A clear probe never commits the extension. Every committed prefix remains proved by a same-origin actual query.

The exact rule for contact outside the request, zero/tangent closing, query-bound/error rollback and unchanged step-assist interaction must be frozen before implementation. The reference must reconstruct prefix/query evidence independently and keep the old firstwallfailure alongside its new results. No universal oblique-contact2mm guarantee is assumed from a0.02m lookahead. If any unchanged scene/control fails, record newNO-GO and do not run conditional cost/browser or public1064implementation. This proposed algorithm has not run.

## Successor executed — named-scene native MODEL GO

[Pre-code freeze6092968568](https://github.com/barocss/barocss/issues/830#issuecomment-6092968568) and [native receipt](https://github.com/barocss/barocss/issues/830#issuecomment-6093024441) establish the separately labelled successor: exact0d8c5804→a102d9ee, measuredclean8d72af1f.33newlookaheadreferencepaths; firstfailedmodel/constants/fixture/metrics remain unchanged. The proposed0.02m same-ray inspection/prefix rule above is now measured for ALL original8scenes; it is not a retuned firstresult.

Node22.22.0 and actualChrome155.0.8059.39 resolve actualpublicquery29ownsrc/0dist. Sevenacceptedscenes complete240steps; expectedspawnINITIAL_OVERLAP passes. WallmaxX0.29800000000000004m/finalZ~1m, stepprogress1.9999922645502624m/rise0.1m/14assistframes, slopepeakX0.00877757707666782m. Alloriginalbehavior/geometry/requestprefix/gravity/support/velocity/query/cursor/trace gates pass. Twofullruns and actualNode↔Chrome fullscene/control/rawoutputs are exact.12actual/private-labelledrefusals pass; newUNRESOLVED_LOOKAHEADguard remainsunobserved, not a fabricated publicrefusal.

Unchanged independentdecoder replays1687states/2489actualhitwitnesses/852432LEbytes withoutcandidateimports. InputSHAfeda47adb6facf25db155ea6ae7d25451d3bc6f2c214b21b94e71c8fc6c1b1ad matches failedfirstmodel; outputSHAe22a39b24738f0b5e58b026082150566c8951f3cbbd7b6a16fc63c567988c11c matchesNode/Chrome. Fulllosslesssavedreport/manifest/buffers separatelyreplayed and timingrecords independentlyrecomputed. Firstb4cleanpass is retained; correct rawgate sequencing beforecanonicalcost, with no movement/fixture/targetchange.

Onefullwarmup+3serial240steptrials ineach7scene: every21p95≤8.33ms; Nodeworst0.11637499999994816ms, Chromeworst0.10000000894069672ms withclockincrement0.09999999403953552ms. Actual8rowtable/pixelsinspected, consolewarning/error0/pageerror0, ownedbrowser/serverclosed. Browserstdoutrecords combinedcost/console/cleanupGO. NodeGOandcross-runtimeparity were enforced by the author's sequential command/assertions and savedparityreceipt; browser.mjs itself does not independentlygate a suppliedNodefolder. No actual3DViewer/GPU/FPS result.

Selected MODELGO is limited tothese8scenes; firstNO-GO stayshistory. LatestobservedIntegration716e84428bd0f5145b6c6aac9c0a63254b14a5fa lacks0d8/a102/Viewer049a. SoleIntegration can adopt complete still-unadopted dc6→a102aggregate62newpaths once, oroldrangeonce thenadditivechildonce; no duplicates. PendingcurrentintegratedUIfollowups remain under674. Next [publiccontrollerdraft](Physics-Upright-Capsule-Controller) details1064config/state/command/errors/copy/lifecycle/source+compiled/nativegates; exactpre-codefreezestillrequired. Actual1065host followsadoptedpublicfields/nativeGO. No newIssue/routinePlannermessage/publication.

## Downstream public implementation now verified

[1064 native receipt6093307603](https://github.com/barocss/barocss/issues/1064#issuecomment-6093307603) ports the selected policy to the shared production core and genuine public facade, with source/fullcompiled/Node/Chrome8-scene/raw/cost evidence. Exact native716e8442→92c1f77f; actual adoption pending. This delivery does not replace the immutable first-model NO-GO or selected private reference receipts. [Public contract/status](Physics-Upright-Capsule-Controller) and [planned actual Viewer host](Physics-Character-Viewer-Host) track the distinct next stages.
