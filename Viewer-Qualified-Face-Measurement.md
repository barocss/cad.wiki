# Viewer qualified Face native measurement —1120

Issue: https://github.com/barocss/barocss/issues/1120

# Viewer plan — pinned native point measurement across original Face assets

## User task and observed gap

CAD #540 ENG-01/ENG-08 require native measurement with source-geometry identity. Viewer #683/#689/#807 cover bounded primitive-native points and derived labels. New #1080 admits2..6 complete original Face assets whose original model name, face_local, loop_local and c0..c3 IDs repeat. Its correct initial contract refuses legacy unqualified native queries. The host can inspect one copied asset through public CAD, but a caller cannot ask the Viewer for two current source-qualified original points and their mm/display distance through one checked facade.

This child addresses that concrete six-source identity/unit gap. It does not complete angle/radius/engineering drawings, native screen intersection, selection, globalShell/Solid, persistent naming or saved Editor history. Whole original sources/native Face geometry remain authoritative; no aliases/union/fakeprimitive inventory.

## Proposed bounded scope — contract preparation, not final API

- One query-only native two-point measurement, tentatively `measureQualifiedFacePoints(first,second)`. Freeze the exact input/result names before code.
- Each input explicitly identifies the current `sourceId`, expected originalFaceID and exact expected original Source0 string, plus a Surface u/v or Curve t query on one retained original geometry ID. Mandatory current-source pin prevents silently measuring the replacement F source. Source equality is a content pin for the current admitted asset, not a revision/hash/history certificate.
- Resolve only one current copied qualifiedFaceScene asset; compare its original model/Face/geometry association. Evaluate with already public original CAD Surface/Curve math under original parameter domains. Do not sample GPU preview vertices, use packet IDs as native identity, infer model from duplicated name or invoke a new constructor.
- Return copied full source-qualified original refs/parameters, both original native `pointMM`, both derived `pointScene`, straight-point `distanceMM` in this explicitly common authored-XYZ profile, and `distanceScene`. NativeMM→Viewer.mmToSceneUnit followed by scene translation occurs once. The shared translation cancels in distance. This is a straight chord, not Curve arc length, geodesic or native ray hit.
- Whole current assets/native refs/F64/source/UV remain untouched. Query does not write selection, measurements, camera, GPU, request generation or host draft. Counts/colors/resize/view changes with unchanged original sources retain pins. Authentic source edit with previous source pin refuses. Both point outputs and refs are caller-owned copies.
- Plain own bounded data, source65536UTF8 bytes, finite native parameter/domain checks, explicit wrong mode/source namespace/Face ID/geometry kind/foreign object/stale original pin/nonfinite or out-of-domain refusal. Getter calls0. No recursive source model passed by caller.
- CPU queries may continue while qualifiedFaceScene CPU authority is retained after actualcontextloss or presentation-unavailable. GPU promises remain blocked. Clear, mode replacement and Dispose invalidate scope/pins; legacy unqualified methods remain refused.
- Extend existing #1080 example with two explicit current source/Surface-or-Curve parameter rows and read-only local/display point+distance result. Show source IDs and units. A successful source replacement/Clear/Dispose clears stale host output; failed replacement retains accepted output. No click-to-exact-point/highlight/material/picking facade.

## Entry conditions and ownership

Use actual #1080 original admitted mode and unchanged public CAD evaluation APIs. External consumers need real code availability; native parent proof alone is not published SDK adoption. The Viewer author may prepare the child on its retained immutable native chain, preserving separate exact serial Integration deltas. Required external GPU1072 code is already merged711aa374 with native proof6085106477; unrun integrated UI alone is not a code gate under674/6085589830. No Physics or SDF backend dependency, no new GPU math/shader/API.

Freeze exact API/state/refusal/lifecycle and acceptance in Issue/Wiki before implementation. Proposed ownership: a small Viewer native-measurement helper, additive Viewer index/README and additive existingqualifiedFace example app/index/README only. Do not edit providers/root/lock/manifest/config/shared Integration/WIP. Root collects final affectedbuild+actual proof; helpers have disjoint ownership.

## Actual consumer acceptance before native handoff

1. Authentic #1080 six originals retain same local IDs but distinct sourceId. Select two original Surface points and two original boundary Curve points across A/F or B/F. Independently evaluate public CAD D0 and calculate distances from original binary64 coordinates; verify declared native-mm versus scene units and once conversion at.12 and a second legal scale.
2. Authentic F interior source edit changes native Surface point/distance; old Source0 pin refuses and keeps current copied frame/camera/state/pixels/resources. A..E original data remain bit-identical. Camera/color/grid/resize retain original points/pins while scene positions track current complete display translation correctly. No state/GPU write during query; record actual setter/draw/resource counters unchanged.
3. Original full refs/output copies, different sources with repeated model/Curve IDs, same-source pairs, Surface/Curve kinds, signed-zero where authentic source includes it, domain boundaries, getter0/nonfinite/stale/foreign/wrong-mode/clear/disposal refusals. Do not invent a signed-zero fixture claim when the saved source lacks it.
4. Physical current row selection/parameter entry/measure/source replacement/refusal/Clear; read-only source and explicit units, no phantom selection. Normal1context/GL0/sevenresources0/actualconsole0.
5. Ordinary source with0own dist and fully transitive actualpublishConfig compiled with0own src. Actual retainedCPUquery after loss→callerrestore and presentation-unavailable; GPU remains sticky-refused, Dispose invalidates and clears host output. Lost explicitdelete0 not claimed.

Plan/preparation, native implementation/own actual proof, exact local merge/code availability, later integrated checks and release are separate. Current stage is PLANNED / CONTRACT PREPARATION. No implementation or native measurement delivery is claimed by creating this card.
