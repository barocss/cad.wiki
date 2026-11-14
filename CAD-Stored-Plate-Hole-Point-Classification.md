# Stored-Rational Plate-Hole Solid XYZ Material Classification

Status: [#1190](https://github.com/barocss/barocss/issues/1190) created after native-complete #1176 and #1177. Native complete at9030c619; handed once to Integration. Shared execution remains separate. Roadmap BREP-05/07/09 under535 and product503. This prepares curved material predicates for actualBoolean, notgeneralBoolean completion.

## User outcome and actual gap

Given the real qualified stored-rational plate-hole Solid and a finiteoriginalXYZpoint, return inside, outside or boundary of its actual MATERIAL. A point inside the through-hole is outside material even on a cap plane. Ring/wall/cap/outerplane contact must use actualnativeidentity. Preserve the entire original Solid/bundle/parentreport/source and certificate.

Native1177 qualifies one stored curved boundary family. Existing1105 integer-cell pointclassifier requires an AxisBoxSolidBoolean parent;1098 works in V-linear originalUV trims. Existing650 admits onlystrictconvexdegree1Lineouter/innerloops. ExistingclassifyXYCirclePlanarFacePoint uses Math.hypot against authoredradius with1e-7 boundary/plane tolerance; it neither classifies1177XYZmaterial norcertifiesits storedrationalring. These unchangedproviderscannotreplace the newpredicate. Scopedsource/Issueaudit found no storedplateholeXYZclassifier.

## Exact stored-ring predicate

Read actualbottom ring fromqualifiedcertificate and retainedCurve, notanalyticradius ormesh. Storedright/left/top/bottom cardinalcoordinates yield separateexactrx+/rx−/ry+/ry−. Selectquadrant byexactquery-minus-storedcentre signs. Decode finitebinary64 values to exactfractions using unchangedrequest-localSectionRationalContext. Normalize nonnegativeX/Y by the selected storedaxisradius. No iteration/nativeD0/ray/epsilon/snap.

If X>1 orY>1, pointisoutsidehole. If X+Y<1, itisinsidehole. On X+Y=1 onlycardinal(1,0)/(0,1) areringboundary; otherpointsareinsidehole. For X+Y>1 use positive-branchconic

F=(X+Y−1)^2−4*w^2*(1−X)*(1−Y).

With storedpositiveweightw, F<0/0/>0 meansinsidehole/ringboundary/outsidehole. Derivation: rationalquadraticbarycentrics lambda0=1−Y,lambda1=X+Y−1,lambda2=1−X; positivebranchlambda1^2=4*w^2*lambda0*lambda2. Its strictmonotonicity separates the actualcurve. Do not useX^2+Y^2=1: storedw is dyadic, notexactsqrt(.5). NoncardinalD0roundedcoordinates neednotlieexactlyonthestoredconic.

## Product material and boundary provenance

Outside rectangle orZslab0..T meansoutside. Withinclosedrectangle/slab, holeINTERIORmeansoutsideincludingZ0/T apertures. Ringmeansboundaryin theslab; atZ0/T includeactualcap/wall junction. RemainingXY ismaterial: outerplanes/capsmeanboundary, otherwiseinside. UseactualnativeFace/Surface/sourcecontext IDs; preservewallseam andselfloopidentities. Freeze whetherCurve/Vertexboundaryprovenance isreturned beforecode; donotclaim a projection/nearestpoint orgeometryparameters werecomputed.

## Prepared input/work/ownership and verification

Candidateprofile<=8finiteXYZqueries withboundedexplicitIDs, no coordinate conversion. Fast exactbboxexit permitsfarfinitepointswithoutfloatarithmeticoverflow. OriginalPoint/-0bits retained. ReturnfullqualifiedSolid/request/queries/proof/classifications/counts, andvalidate byactualparent once plusexactqueryreplay. No fakeAxisBox report oroldqualityflagmutation. FreezeexactAPI, fields/options/limits/error/fraction/file/identity/boundary/workcontract beforecode. Snapshot/getter0/strictdata/atomicfailure followsexistingownedpolicy; reuseunchanged200000operation/200000GCD/8192bit arithmeticlimits.

OneaffectedCADbuild/newactualsource/wholeSolid/request/queries/independentrationalproof/file/cold/owned/publiccompiledflow atcleanimmutableHEAD. Independentcontrols: allfourcardinals; centreapertureoncap; cap/ringjunction; rectanglecorners/outerplanes; lowerchord; strictlyinside/outsidecurvedbranches; positiveheightends; signedzero/farMAX; actualroundednativeD0query withnonzeroEXACTF so itisnotfalselyboundary. NativeD0 isonlya separatefixturewitness, notqueryauthority. Source/report/query/implicitfraction/provenance/count/germ tamper andlimits refuseatomically; priorfiles unchanged. WholeJSONmustpreserveoriginalcoefficientandquerysignbits. This ispreparedfeasibility, notexecutedproof.

Ownnewnativeleaf/additiveindexREADME/newcad-nurbsdemo inownedimmutableparentcheckout; existing1177/section/oldclassifiers unchanged. SoleIntegration adoption/execution andconsumer/render/STEP acceptance remainseparate. Afterwardsproceedtoactualcurvedoperandintersections/trims/materialBoolean perPlasticity roadmap; classifyingonefamily doesnotimplementplate-minus-cylinder.


## Selected Issue and checkout

[#1190](https://github.com/barocss/barocss/issues/1190) was created after the Wiki-first specification at ba86c98. The fresh audit covered 954 Issues. Existing #1098 and #650 implement different UV and linear-boundary families. No duplicate provider was selected.

The owned checkout starts at adopted be6a902fe4e5bb9f915a93da6e23a8f8249aa071 on codex/stored-plate-hole-point-1190. Next: freeze the exact API, proof, boundary identity and actual flow contract before code. Parent providers and original files remain unchanged.


## Frozen contract and roadmap check — 2026-10-10

[Before-code API and proof contract](https://github.com/barocss/barocss/issues/1190#issuecomment-6095130012) fixes four owned paths, six public runtime names, six types, eight finite queries, full parent/source retention, exact stored conic branches and native boundary provenance. The implementation is active; no build or accepted query is claimed yet.

The owner again required Plasticity-level capability and continuous roadmap checks. This child fills a real material-classification gap for the curved family. It does not close BREP-05. The next selected gap must advance curved operand intersections, original UV trims and split-face/material Boolean. Fillet/chamfer, hollow/thicken, direct Face edits, continuity and editable exchange remain required. Keep all129 requirements; do not use a narrow child or mesh display as product completion.


## Native checkpoint — #1190

[Actual first build and flow receipt](https://github.com/barocss/barocss/issues/1190#issuecomment-6095213399): parentbe6a902f→clean9030c619884c14788dcd5f3e2495adf7992f3f6a, four paths/244 additions/one commit with verified easylogic cyberuls@gmail.com Author and Committer. FIRST affected CAD build and FIRST new source/parent/query/proof/provenance/whole-file/cold/owned/public-compiled flow passed. Eight batches/57 points/67 refusals/getters0,167 source inputs/168 compiled JS files, runtime6+type6 names.

The actual result preserves all four constructed parent Solids and all seven Source0 Models. Four quadrants, cardinals, cap apertures, native seam/self-loop endpoints, outer corners, chord, radius edit, far finite values, subnormal values and signed zero were checked against independent exact rational controls. Boundary batch reaches the actual56/120/80 Face/Edge/Vertex test caps. Actual arithmetic ranges1499..7327 operations/227..1362 GCD steps/max1078 bits; no float conversion or search. New predicates make zero direct D0/D1/source-compilation calls; the unchanged owned Solid validator is called once.

One rounded native D0 fixture has a NONZERO exact conic predicate and is correctly not boundary. Native evaluation is only a separate fixture witness. Full source/certificate/query/fraction/provenance/count/quality/codec negatives and previous-result/file preservation passed. Parent candidate solid:false and uncertified pi formulas remain unchanged. This does not certify general Boolean, ideal-circle accuracy, manufacturing, STEP or renderer picking.

Native complete; exact sole Integration adoption and current shared checks remain separate. Next source-backed task is being checked for actual multi-span curved Surface/Plane intersection and original UV correspondence. No new intersection operation or pass is claimed here.


## Exact local adoption

Adopted once at96e9c260de6687cce587b3b6a57f04de53a26e8c. CAD checked the four first-parent changed paths and every native final blob against9030c619. Status: **merged; integration validation pending**. Native build/query/file proof remains separate from unrun shared or consumer checks. [Adoption receipt](https://github.com/barocss/barocss/issues/1190#issuecomment-6095242611).
