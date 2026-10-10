# Physics rigid contact reference and first numerical failure

Updated: 2026-10-10. [Core target](Physics-3D-Engine-Target), parent [#1179](https://github.com/barocss/barocss/issues/1179), selected discovery [#1185](https://github.com/barocss/barocss/issues/1185).

## Status and start gate

The private1185candidate has now run. All three scenes fail the2mm pair penetration gate atstep6/0.05s. Native evidence4fdb3f1c awaits adoption; measured source9c4192e7 is immutable. Parent1179code was adopted at38cab with native proof. Current integrated screens/file/recovery remain pending674. No public cap extension or physical modelGO. Earlier mathematical preparation below is preserved; the current measured result and successor gate are at the end.

The selected question is whether the existing box-face manifold and response can support caller-configured eight-box stacks if ONLY the private persistent-body cap changes4->9. Actual public refusal remains evidence. Existing #820/#821 limits are not silently changed. Candidate inputs/order/materials/quality/refinement/cost thresholds remain in1185. Private state stays derived and experimental.

## First inputs and private ownership

SI metres/kg/s, right-handed XYZ/Y-up. Eight1kg cubes half(.25,.25,.25), positions y=.25+.5i, static floor half(2,.1,2) at(0,-.1,0), gravity(0,-9.81,0), restitution0, friction static1/dynamic.7. ALIGNED x0/identity; OFFSET x=i%2*.05/identity; YAW sameOFFSET x with yaw=(-1)^i*.05rad and quaternion(0,sin(yaw/2),0,cos(yaw/2)). Ten seconds/1200steps at1/120; existing8 solver passes. No joints/CCD/large mode/sleep. Exact initial state/commands/config/hash freeze before code.

Future code ONLY new examples/physics-rigid-contact-reference in an isolated Physics checkout. Copy world implementation privately, record raw source and admitted-cap difference; resolve original helper imports explicitly to frozen source or genuinely emitted compiled dependencies. Keep the candidate private source distinct from reused compiled public dependencies; do not label the candidate a compiled public entry. Public packages/root/lock/policy and old examples remain unchanged.

## Source/import preparation

Immutable original base9616f178fdf3fbc4d78d02a8e4c313fa5769e53f. Original world.ts SHA256 f34f79ee743dff7302b5c87c56407767b7dabb61c2715c90a60826c07637dc69. The direct/recursive relative-import inventory has21 existing source modules, listed below. This is static preparation, not a completed copied candidate. Recheck exact dependency availability at implementation start. No hidden pass-count, contact, material or threshold changes.

## Independent geometry contract

Use returned PhysicsBodyState positionM/orientation, never substitute the expected input pose. Local-to-world quaternion order(x,y,z,w) follows actual math.ts rotate: v + w*(2*qxyz cross v) + qxyz cross(2*qxyz cross v). This confirms the active right-handed convention. Reject nonfinite/zero quaternion and norm error over1e-9; record norm error before decoding normalized rotation for independent geometry. Do not modify the accepted producer state or repair a bad quaternion. q and -q must give the same geometry.

For normalized q, world axes:

- u1=(1-2(y²+z²), 2(xy+wz), 2(xz-wy))
- u2=(2(xy-wz), 1-2(x²+z²), 2(yz+wx))
- u3=(2(xz+wy), 2(yz-wx), 1-2(x²+y²))

For each of28 unordered cube pairs, delta=cB-cA. SAT candidates are three axes fromA, three fromB and nine cross products uAi cross uBj. Normalize each nonzero axis n. Support radius r(n)=.25*sum(abs(ui dot n)); signed escape depth s(n)=rA+rB-abs(delta dot n); s*=min(s(n)); pair penetration P=max(0,s*). This handles containment. Interval intersection width does not. For example intervals[-.25,.25] and[-.1,.1] intersect by.2m but need.35m to escape.

P is the minimum isolated-pair relative translation depth at fixed orientation. It is not a simultaneous stack correction or a Euclidean separation distance. Report all pair metrics and maxP; do not compare producer contact.penetrationM as though it had this independent definition. Use deterministic axis order/sign for ties. Strict separation needs additional positive displacement beyond touching.

Touch classification tolerance is1e-10m: s*<-eps separated, abs(s*)<=eps touching band, s*>eps penetrating. Retain raw signed depth and P; do not zero a positive raw depth merely because it is in the touching band. The quality ceiling stays.002m.

Exactly zero cross products are redundant. Every nonzero cross product must be evaluated; silently dropping small cross axes or padding support radii is not an exact reference. Near-parallel norm below1e-12 requires a separately frozen high-precision evaluation policy and analytical controls. If its sign/depth cannot be evaluated reliably, mark reference unresolved and do not pass GO. A reference precision failure is not automatically a producer collision failure. The policy was frozen before code at6094764546: independent Decimal80/120 with Float64-exact conversion and agreement within1e-12. All65analytic controls and63saved numerical states now pass reference resolution.

## Floor, footprint, tilt and contact reporting

For each returned cube, rY=.25*sum(abs(ui dot worldY)), yMin=cY-rY, floor half-space intrusion F=max(0,-yMin). Upright tilt=acos(clamp(u2 dot worldY,-1,1)); do not take absolute dot, which would hide an upside-down cube.

F measures forbidden half-space y<0, not penetration into the finite slab. It remains positive below the slab bottom and outside its footprint. Independently track finite-floor OBB SAT, XZ footprint containment and any complete below-floor escape. The eight-box fixture stays inside the2m footprint; initial/input and accepted horizontal drift/footprint gates must be explicit. Do not report an infinite plane as the collision model.

Report producer pair IDs/contact normals/manifold count separately. A geometric overlap absent from producer contacts is a diagnostic; final missed-contact/impulse reference thresholds still require pre-code freeze. No contact-force/material-load accuracy is established by this geometry metric.

## Analytical controls — expected values and now executed checks

| Synthetic control | Exact expected result |
| --- | --- |
| Aligned cubes delta(.5,0,0) | P0, touching |
| delta(.5+.001,0,0) | signed depth-.001m/P0 |
| delta(.5-.001,0,0) | P.001m |
| Coincident aligned cubes | P.5m |
| delta(.45,.45,0) | P.05m |
| Unequal contained interval control | Escape.35m, not intersection width.2m |
| Upright centreY.25 / .249 | FloorF0 / .001m; tilt0 |
| Z rotation pi/4 at centreY.25 | F=(sqrt(2)-1)/4m; tiltpi/4 |
| Z rotation pi/4 at centreYsqrt(2)/4 | FloorF0 |
| X rotationpi at centreY.25 | FloorF0; tiltpi |
| Sign-reversed valid quaternion | All metrics unchanged |
| Nearly parallel nonzero axes | Reliable high-precision result or explicit unresolved; no silent exactness claim |

All three initial eight-box fixtures analytically have seven adjacent touching pairs, other pairs separated, floor intrusion0 and upright tilt0; yaw leaves vertical support unchanged. These algebraic expectations were then checked by the65executed analytic controls; they all pass. This establishes reference controls, not physical stability of the candidate.

## Remaining freeze and acceptance

Before code: exact private candidate hash/import mapping; high-precision/rounding/error bounds; complete control inputs; contact signs/missed-contact classification; snapshot/raw field layout; original first-failure handling. Preserve all1185 quality ceilings. Base quality failure stops refinement/cost/Chrome. Actual numericalmodelGO and needed interface adoption remain required for future public/GPU/Viewer/host delivery. No extra Issue is created merely to repeat this preparation.

## Original module SHA256 inventory

| Original source | SHA256 |
| --- | --- |
| packages/barocss-physics/src/world.ts | f34f79ee743dff7302b5c87c56407767b7dabb61c2715c90a60826c07637dc69 |
| packages/barocss-physics/src/types.ts | e8befc80c94e1b109f5024581f056639acff2c19ed445f2875e20eaf2d3bf240 |
| packages/barocss-physics/src/limits.ts | 748bad886bb7acf5fedc21b8251243b018858b7e5de2478c99fb86a9276c54c3 |
| packages/barocss-physics/src/validation.ts | 5b0a3016c32ef19076984e6b7f529253af581c29eb9dd1adb19cc8dba185479f |
| packages/barocss-physics/src/math.ts | 6605633830fa7fdf39f9531fbf988b52e306a6835655a318c961eb44c6b05ff8 |
| packages/barocss-physics/src/joints.ts | 733db740db6cdfb079faab141ac876909cf57bdb372c8c018b6336d07b48528c |
| packages/barocss-physics/src/dynamic-fixed-joint.ts | 5e7c857c8b53536879c38ceb8728aaf43f2d840a9a1ceff8d5eb0d28690b021b |
| packages/barocss-physics/src/dynamic-anchor-pair.ts | 66db021e35e76fa8a785e4468b7ccde59cd330f15bcc322ec6bd945de7efe046 |
| packages/barocss-physics/src/dynamic-hinge-joint.ts | f41e935efcc92d931277c3d7ccc42921cc98049f2febcf5eee26cc7ba82aa171 |
| packages/barocss-physics/src/joint-motor.ts | 392b23cf5aab021b5af32fd56e3615e78bc64f8484f98f1281f0e709b99add2a |
| packages/barocss-physics/src/collision.ts | 2ba769697e5f9c5174f30a7a9ae8dceb61c1ba03c6fb507c24b6b6f7d4240388 |
| packages/barocss-physics/src/capsule-contact.ts | a9df21430e4e2a37b1055143a5954a6a3f997b758c46432daebc11998630f3cd |
| packages/barocss-physics/src/contact-manifold.ts | 4fc473bba47d820b040324d6cf6d0837001796ab34b63be444214030b8f504c4 |
| packages/barocss-physics/src/persistent-box-contact.ts | 4a176334c5cef1590505b53f81c8beed1658b0c00255e471ba88c438746a9c48 |
| packages/barocss-physics/src/ccd.ts | f989fa7d68a86eb3a311e402a1992822bcd4f51cb5efc8d2c5766b0f40256eaa |
| packages/barocss-physics/src/ccd-slab.ts | b82c219f0b4fd15bdc0f701a7b8b3b0779df7a128b4a57b152412f8bd7087cc9 |
| packages/barocss-physics/src/ccd-box.ts | b53a44c39fe127cd1e9b1962e2f51847709b40ecafb9a21b74a153af7513a46d |
| packages/barocss-physics/src/ccd-pair.ts | b193e9e6d18130989550566e0d478e510e2ca8f0fb48b303e2bb351bf20cece9 |
| packages/barocss-physics/src/broadphase.ts | b0cf2d8f2095a47707ac5dd5ac556b69db9084f774f9a97e41bb28180aac4cba |
| packages/barocss-physics/src/scene-profile.ts | 6db4a7e3a5e4485d2b4b1d2b8870ebbdb425a0c336f2d8ce1286352d539de39f |
| packages/barocss-physics/src/sleep.ts | bea9308d3f8dcff5d9bebf20ea3de47251bd9c86c7e245430e5919356534b104 |


## Current rigid-core result — 2026-10-10

The engine target stays a reusable, renderer-neutral 3D rigid-body library. Current public fixed profiles have not met that target. Parent1179 admission reference was actually adopted at **38cab806709d99568ec2b64e70b39ffbe1900ff6** with retained native proof. Local Integration later advanced to405997eb; inherited render/kiosk changes are preserved. The actual parent merge makes code available. Current integrated screens/file/recovery remain **merged; integration validation pending**, tracked in674.

[1185 native evidence](https://github.com/barocss/barocss/issues/1185#issuecomment-6094863704) now answers the first contact question: private admission cap4->9 alone is **model NO-GO**. Exact base38cab -> native4fdb3f1c, measured source9c4192e7, five commits/38NEW example-only paths. Original Physics build passes. Source, unchanged repeat and compiled-dependency runs agree on raw fields and first failure. The private world stays source in both modes; this is not a compiled public candidate export.

| Original frozen scene | First failing accepted step/time | Independent maximum pair penetration | Frozen ceiling |
| --- | --- | --- | --- |
| ALIGNED | 6 /0.05s | 2.110962872mm | 2mm |
| OFFSET | 6 /0.05s | 2.240780274mm | 2mm |
| YAW | 6 /0.05s | 2.246556736mm | 2mm |

All9trials retain7snapshots each. Independent Decimal80/120 geometry resolves all63raw-decoded states;65analytic controls pass and432reported contacts pass finite/ID/unitnormal/nonnegativeimpulse checks. No below-floor escape or footprint loss at the first failure. Contact force accuracy remains unqualified. Ten-second stability, settling, refinement, CPUcost and Chrome/Viewer gates are UNRUN because base-quality failure stops them. This is a measured failure, not a precision refusal or public solver extension.

Native1185 reference/evidence was adopted at **d2ad0f050c302e1d8082aedc48474064b625353b**. Exact38native modes/blobs and second parent4fdb3f1c verified. [Scoped1185closure6094953517](https://github.com/barocss/barocss/issues/1185#issuecomment-6094953517) preserves the numericalNO-GO; full goal1179 and family660 stayOPEN. [Next1188](https://github.com/barocss/barocss/issues/1188), [solver-phase plan](Physics-Rigid-Contact-Diagnostic), is PLANNED: unchanged six-step phase/pair traces must retain exact original final raw fields before any causal conclusion. The cause is not proven yet. Exact1185adoption and [pre-code trace/source freeze6094968071](https://github.com/barocss/barocss/issues/1188#issuecomment-6094968071) are now satisfied for private1188implementation; no public/GPU/Viewer implementation before a separately qualified physical model and interface.


## Actual phase diagnostic and next physical model

[1188 native phase proof](https://github.com/barocss/barocss/issues/1188#issuecomment-6095072079): exactd2ad -> **a43b0a4a84de2fc8b74009a6fd56ae10b39ac18b**,3commits/50NEWowned examplepaths. Producer866f7edf/analyzer80689a7d; actual CAD/Physics build/private strict types and root campaigns pass. All63accepted snapshots match1185raw bytes; all1,134copied phase frames match source/repeat/compiled-dependency graphs. Source uses20originalsrc/0dist; compiled dependencies0src/20dist. The private instrumented world remains source. Independent all36pairs/frame, raw/temporal/endpoint/continuity/Decimal80/120 checks and65+13analytic controls pass. Native diagnosticvalidity is distinct from physical modelGO, which remainsfalse.

At step6/pass7 eachscene detects b0/b1 with4manifold points and removes its own overlap. Floor correction then reopens b0/b1; b1/b2 correction increases that existing residual to the original first failure:

| Scene | Before own b0/b1 correction | After own correction | After b0/floor correction | After b1/b2 / final |
| --- | --- | --- | --- | --- |
| ALIGNED | 2.202602784mm | 0mm | 1.101301392mm | 2.110962872mm |
| OFFSET | 2.336689209mm | 0mm | 1.168344604mm | 2.240780274mm |
| YAW | 2.342667207mm | 2.593e-14mm, within touching band | 1.171333603mm | 2.246556736mm |

Later pair correction reopening a solved contact is a direct bounded causal observation. Only the36recorded detector decisions in this finalpass have missedDetect0/fallback0; this is not complete detection/manifold validation. Eachscene/pass has8neighbor reopen events and6existing-residual increase events. Eight outer passes reduce overlap but end above2mm. General convergence, velocity/force/material quality and10sstability remain unqualified. No solver change/cost/refinement/browser/publicAPI was implemented by1188.

1188native evidence awaits exact sole Integration adoption, remainsOPEN; current integrated validation then stays **merged; integration validation pending** under674. Next [1191 global position relaxation](https://github.com/barocss/barocss/issues/1191), [detailed plan](Physics-Rigid-Position-Relaxation), is PLANNED: one32fixed-sweep additional position stage after unchanged response, no velocity/orientation mutation, same caller3scenes/materials/8responsepasses and original10s/refinement/cost/Chrome gates. The32sweep budget is proposed, UNMEASURED. Exact1188adoption/retainedproof and pre-code module/hash/error/cost freeze required before code. A physical modelGO is still required before any publicCPU/GPU/Viewer delivery; fullgoal1179/family660remainOPEN.
