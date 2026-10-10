# Rigid response velocity diagnostic

Issue [1197](https://github.com/barocss/barocss/issues/1197). Parent [position stage](Physics-Rigid-Position-Relaxation).

## Status: PLANNED — causal diagnostic, no new solver claim

Parent [#1191 native NO-GO6095243303](https://github.com/barocss/barocss/issues/1191#issuecomment-6095243303) (private position-only model); reusable target #1179 and family#660. Duplicate check: contact820/821/1185/1188/1191 do not own a velocity-phase diagnostic of the new32sweep candidate. Public/GPU/Viewer delivery still needs a qualified physical model.

### Measured need

The unchanged three source inputs in1191 pass the2mm penetration ceiling through their first failed states, but finite-floor footprint fails ALIGNED step913/7.6083s, OFFSET step495/4.125s and YAW step618/5.15s. Position repair alone is not ten-second stability. Preserve exact original/follow-up failures and all raw accepted states; don't infer that warm start, a manifold or velocity impulse is wrong from those final values. The smallest next question is the OFFSET step15 event: b3 angular speed changes .017613 -> .187241 -> .002257rad/s at steps14/15/16, its Z angular velocity reverses sign, and b3/b4 tangent-impulse norm changes .002011 -> .034402 -> .000703Ns while independently observed maximum accepted-state pair penetration stays below.366mm (original response contact metadata has a different encountered-depth meaning). Which ordered response phase produces the angular change? These saved observations locate an event; they do not establish its cause or prove it causes eventual floor exit.

### Start conditions and ownership

- Sole Integration adopts exact1191immutable native delta with retained actual builds, own controls, independent geometry, raw/repeat/compiled-helper proof and modelNO-GO. No current-integrated-screen-only wait.
- Verify current original helper/private module hashes and actual emitted compiled dependencies. Before code, freeze precise instrumented copied-source hashes, recorder fields, selected steps/counts/raw limits and exact comparison protocol in this Issue.
- GO is ONLY observational diagnostic; parent physicalNO-GO does not become solverGO. No velocity/material/order/pass/position-stage change.
- Physics owns ONLY NEW examples/physics-rigid-velocity-diagnostic/** in isolatedcheckout. Copy exact1191privateworld/32sweepmodule with inert copied hooks; no older examples/package/shared/root/lock/policy edits. Integration alone writes develop.

### Inputs, selected trace and output contract

Reuse ONLY original OFFSET SI/Y-up9bodyworld, fixed1/120, masses/materials/initialposes/order/8responsepasses/32positionsweeps and original stopping decision495. All496accepted snapshots/raw13LEFloat64components and copied projection counters must reproduce1191OFFSETsource/repeat/compiled-helper trials through that original first failure. Other1191scenes remain original evidence, not re-run or newly qualified by this diagnostic. Independent original28+8SAT/finitefloor/control definitions stay exact. No extended lifetime or tuning.

Freeze selected OFFSET steps14/15/16, b3 and observedpair b3/b4 before code; these are DESCRIPTIVE event locations before8s, not settling violations. At those steps, trace after free integration, after each8responsepass and before/after32sweepstage. Only those3steps receive pair diagnostics for all36sortedpairs in eachpass. At eachactual detection/manifold decision, record copied beforepair, afterwarmstart, afterpointresponse and afteroriginalpairpositioncorrection body states; hitnull/fallback/nullmanifold must be explicit. A single-point fallback uses original combinedsolve (velocity and position); label that combined phase and do not invent a separate positional stage or modify helper internals. At most4point phases perpair; nohit records labelled skipped phases rather than invented impulses. Freeze pointcache IDs/previous and resulting impulse fields/counts, detector geometry and exact timestamp/order at pre-code boundary. Do not expose or mutate solver arrays/PointImpulse values; no callbacks or feedback. No missed-detect inference from empty copied contacts. This distinguishes coarse response stages; it does not distinguish all eight inner point iterations without additional evidence.

Bound trace to 3selectedsteps*8passes*36pairs*4pairphase +3*(integration+8passends+stagebefore/after)=3489frames/OFFSETgraph maximum, plus all unchanged acceptedstates. Exact actual hook count/schema is frozen beforecode. Save all raw and metadata/full reports with source/import/compiled hashes; source/repeat/compiled-helpergraphs must have same hook/raw/metadata result. A mismatch makes diagnosticINVALID and ends causal claims.

### Independent analysis and refusal/stop criteria

Compute copied per-body linear/angular velocity and their phase differences at Decimal80/120; retain individual axes/signs. Record where a selected body's first angular threshold is crossed. Compare warmstart vs pointresponse vs positional stages; orientation/velocity changes in a position-only stage violate observational invariance. Position stage may affect later geometry/lever arms, which is a separate hypothesis. Record actual pointIDs/cache entries and contact geometry without declaring force accuracy.

Track kinetic/potential energy only as a defined observable using the exact1kg cubes and original box inertia/gravity. Gravity work and positional correction prevent an automatic conservation or dissipativity claim. Freeze any energy calculation beforecode; a sum alone is not proof of a defective warm start. Independent allpair geometry stays separate from producerhitmetadata.

Actual original CAD/Physics build, strict privateinstrumentation types/bundles, original65geometrycontrols and actual copiedstate/refusal/lifecycle own flows required. Root alone runs candidatecampaign; helpers only pureofflineanalysis. Diagnostic validity requires unchanged raw accepted public fields/projectionstats, correct hook counts/order/copy/time/precision and at least one reproducible named phase/body observation, or an explicitINCONCLUSIVE limitation. Native and merged results remain distinct. No modelquality/refinement/cost/Chrome/Viewer campaign or solverretune in this Issue.

### Completion and downstream contracts

Close ONLY this diagnostic after exact adoption; retain1191physicalNO-GO and pending integrated validation under674. It may select ONE minimum justified response/cache/manifold/position interaction model question with a separate contract and full unchanged10s/refinement/cost/actualconsumer gates. No passcount sweep, relaxed stability target or publiccap change. CPUpublicAPI/Viewer/actualhost remain conditional on modelGO/interfaceadoption; GPU requires a measured bottleneck. Parent1179/fullfamily660remainOPEN. No productpush/PR/deploy/packagepublish/release.


## Actual position-stage result and next diagnostic

[1191 native NO-GO6095243303](https://github.com/barocss/barocss/issues/1191#issuecomment-6095243303): exact8df9b338 -> clean **768042e2**,2commits/37NEWownedexamplepaths. Measured26a4966a/frozenworld3ac5de63/module484abee2; actual CAD/Physicsbuilds/private strict types0. ONErootcampaign0:9source/repeat/compiled-helpercases and6,087acceptedstates match raw13LEFloat64/signbits/publicmetadata/projectionstats/independentgeometry/firstfailure. Source39src/0dist; compiled0src/21dist, privateworld/module sourceboth. Original65geometry and6two-boxanalyticcontrols plus actualcopy/refusal/disposal/two-boxownflowsPASS.

| Scene | First failed acceptedstep / time | Largest observed pair depth throughfailure | Decision |
| --- | --- | --- | --- |
| ALIGNED | 913 /7.608333333s | 1.711412096mm | finitefloorfootprintNO-GO |
| OFFSET | 495 /4.125s | .710090310mm | finitefloorfootprintNO-GO |
| YAW | 618 /5.15s | 1.064816062mm | finitefloorfootprintNO-GO |

Positioncorrection meets the observed2mmceiling but does notqualify stable10sstacks. Noexact8sbaseline/last2ssettling/refinement/cost/Chrome/Viewer executed; no tuning. Allraw/fullreports/hashes/graphs/logs/controls/manifest retained atnativeevidence/native-26a4966a. 1191isOPEN/nativecomplete; exactsoleadoptionpending, then **merged; integration validation pending** under674. No publicsolver/cap/API/modelGO or publication.

[Next1197 responsevelocitydiagnostic](https://github.com/barocss/barocss/issues/1197), [detailedplan](Physics-Rigid-Velocity-Diagnostic), isPLANNED from savedOFFSETsteps14/15/16: b3angularspeed.017613/.187241/.002257rad/s with Zsignreversal, b3/b4tangentimpulsenorm.002011/.034402/.000703Ns. Independentacceptedstate maximum pairdepth<=.366mm; producerencounteredcontactdepth~1mm has a differentmeaning. These are descriptive pre8sevents, notsettledfailures or proof ofwarmstartdefect/escapeorigin. Trace onlyunchangedcopied warmstart/pointresponse/positionphases, all36pairs/8passes at3selectedsteps and exactoriginal496acceptedOFFSETsnapshot/rawparity; no solverchange. Exact1191adoption/retainedproof and precisehook/hash/count/refusal/precisionfreeze requiredbeforecode. PublicCPU/GPU/Viewer remainconditional on futurephysicalmodelGO/interfaceadoption. Full1179/family660OPEN. Planner sent only1197number/title.


## Current delivery: position reference adopted, velocity diagnostic running

Physics independently verified [#1191 adoption and scoped closure](https://github.com/barocss/barocss/issues/1191#issuecomment-6095298473) at **63aeed09c67ffdbc481756bd727d687007993c2a**. Its second parent is native768042e2; all37owned file modes/blobs and current ancestry match. The original build, own numerical flow, raw parity and three finite-floor failures remain recorded. The private model is **NO-GO**. No public solver, cap or API was added. Current integrated checks remain **merged; integration validation pending** in#674.

The next existing issue[#1197](https://github.com/barocss/barocss/issues/1197) is now running from actual63aeed code. [Pre-code freeze6095298824](https://github.com/barocss/barocss/issues/1197#issuecomment-6095298824) fixes source hashes733a197c/2f7258d1/484abee2, OFFSET steps14–16, copied cache/phase fields and exact3489frames pergraph. Onlynewownedexamples/physics-rigid-velocity-diagnostic paths are used. Original CAD/Physics builds and strict private types pass. Producer and independent offline analysis are separate; no phase result is claimed yet. Pending integrated screens/files do not stop this work.


## Response phase result and next cache model

[#1197 native proof6095511146](https://github.com/barocss/barocss/issues/1197#issuecomment-6095511146) is adopted at **4f6a8ce1cf51b1cd671b4fb8274db4fca7f827e4**. All33native modes/blobs and current ancestry match. The scoped diagnostic is closed. Original build/private types and one rootproducer pass;1,488accepted states and10,467copied phaseframes retain original raw fields and floor failure495 across source/repeat/compiled helpers. Independent raw/order/continuity/endpoint/position-only/Decimal80–120precision pass,12phase controls pass. Initial validator assumed a nonexistent summary.scene; firstINVALID is retained and onlytheactualgraph-schema reader wasfixed. No producer/model/threshold rerun. PhysicalModelGO remainsfalse; current integrated validation pending674.

At OFFSET step15/pass0,b2/b3 has2manifold points against4cachedpoints. Warmstart changes b3angularspeed **.017612644 ->1.261174263rad/s**; originalpointresponse reduces it to~.114964862. Later b3/b4 andotherpasseslead to original accepted.187241262. Allposition-only stages preservevelocity/angular/orientation; nofallback inonly864traceddecisions. Thislocates a coarse update stage; it doesnotprove a cache bug, correctforces or origin ofeventualescape.

Next existing[#1204 complete-patch cache model](https://github.com/barocss/barocss/issues/1204), [detailed plan](Physics-Rigid-Cache-Reference), is running in a separate managed Physics checkoutfromactual1191source63aeed. Its [pre-code freeze6095539010](https://github.com/barocss/barocss/issues/1204#issuecomment-6095539010) sealsworld53d7a3ce/cachemodule3e17801c/unchangedprojection484abee2. Onechange: newcurrentstepentries reuse previousimpulses only whenfullnonempty point-IDsets match. Existingcurrentstepentries,8responsepasses/8pointiterations/32projection/materials/geometry/errorsstayoriginal. Same3callerinputs andfulloriginal quality/refinement/cost/Chrome gates; resultUNMEASURED. No integratedscreen/filewait orpublicsolver/cap/API/physicalGO. Full1179/family660OPEN. Plannerreceivedonly1204number/title.


## Current result: cache model fails; held-row residuals measured

[#1204 native proof6095663431](https://github.com/barocss/barocss/issues/1204#issuecomment-6095663431) is adopted at **584d742dce9f0d1a173a5960740367ea62fe1bdb**. Physics verified all37current bases/final modes/blobs and ancestry. Scoped1204isclosed with physicalNO-GO retained. Actualoriginalbuild/strict-types/9casecampaign pass as executions;5,730acceptedstates/raw/privatecounters/reference/firstfailure parity agrees across source/repeat/compiledhelpers. ALIGNED leaves finitefloor at799/6.658333333s, OFFSET504/4.2s, YAW604/5.033333333s. All observed pairdepths remain<=2mm, but fullstabilityfails before8s. No settling/refinement/cost/Chrome/Viewer or retune. Currentintegratedchecks remain **merged; integration validation pending** under674.

[#1209 independent residual proof6095951061](https://github.com/barocss/barocss/issues/1209#issuecomment-6095951061) isnativecomplete: exact4f6a8ce1 -> **9e7384de**,2commits/10NEWownedpaths. Measured36723a7b; purePythonarchiveconsumer0/51analyticcontrolsPASS. Existing1197data/raw/phase input isrevalidated; no worldrerun/productbuild. All3archivegraphresults agreeatDecimal80/120<=1e-25. Step15,two selectedpairs/8passes give16visits,52localrows and44matchedfreshrows.2,938closing-held-frameobservations are repeatedrowstates, notuniquereopeningevents.

For b2/b3pointb2:1:1:0, response-endu=+9.255459713e-6m/s. Holdthatrow: neighborb3/b4warmstart makesu=-.3645946871; neighborresponse endsu=-.05222741137. Correspondingtranslated-arm terms are~1e-19, so velocitychange is observedbeforefreshrowgeometry. Localcomplementaritymaximum1.356918815e-5m/s means no exactlocalsolve/forcecertificate. Separately b3/b4point1pass5→6 hasvelocityTerm=-.09192187761 andgeometryTerm=+.07518889276m/s, total=-.01673298485, identityerror4e-121. Bothtermsare measurable underrecorded-IDcorrespondence; equalIDdoesnotcertify aphysicalfeature. Original1197only, no guarded1204causaltransfer. FullphysicalmodelGO remainsfalse.1209exactadoption/scopedclosurepending; laterintegratedchecks stay674.

Next existing[#1219 fixedglobalcontactisland](https://github.com/barocss/barocss/issues/1219), [detailedplan](Physics-Rigid-Global-Contact-Reference), isready. SourceAPI alreadyadopted1204at584d; validated1209nativeproof requiresno runtimeAPI. Ownedisolatedbranchcodex/physics-rigid-global-contact-reference-1219 startsat584d. Source/class drafting proceeds now; exacthash/error/stat freeze remainsbeforetrackedimplementation/trials. No integratedUIorPlannerreply wait. Proposed64fixedglobalpoint sweeps withgeometry heldduringvelocitysolve, followedby8originalposition-onlysweeps+unchanged32projection; originalcallers/materials/fullgates retained. This is UNMEASURED. No publicsolver/cap/API or newforce/engineGO. Full1179/family660OPEN. Plannerreceivedonly1219number/title.
