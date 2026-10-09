# Prepared Viewer roadmap card — qualified native Shell leaf inspection

## User result

A caller or CAD graph inspection host clicks a filled Shell preview and identifies the exact current graph output leaf. It can then show the original graph/feature/output-slot association next to the source. Existing #998 first adoption deliberately has no Shell picking; Surface/Curve picking cannot describe this native authority. This prepares the next real inspection step in the CAD/render library roadmap, without claiming a complete editor Apply/Save/Open result.

## Existing capabilities and minimum gap

GPU #941 owns one shared-depth qualified native scene and copies full native mesh provenance, accepted camera/options/bounds. Its existing public prepareBooleanShellBuffers and prepareCamera can supply the same displayed Float32 positions and camera matrices. #1019 is a GPU-owned source/ownership preparation card, not a missing mandatory runtime API. #998 establishes Viewer-owned whole current graph/native meshes and same-canvas Shell mode; no fake Surface retag, alternate renderer or native union is needed.

Current Viewer pick/pickGeometry selects only primitive Surface/Curve refs. In Shell mode those methods explicitly refuse. There is no public Viewer-owned bounded qualified Shell screen query or source inspection host. All-state duplicate searches found #998 and GPU1019 but no separate Viewer consumer implementation card. Reuse providers and own the query in Viewer; do not duplicate GPU selection/appearance work.

## Stage and entry conditions

PLANNED, public names/DTO are not yet frozen or implemented. Native/actual #998 completion and separate Integration receipt/public copied state are required before its public consumer contract is chosen. Exact current GPU/CAD APIs must still be inspected at the selected immutable base. This card is useful during serial Integration waits; it is not an implementation claim or approval gate.

## Author decisions to freeze before code

1. Choose one explicit Shell query command and exact own-data input/result types. Do not overload old primitive kind filters or forge primitive refs. Input must use finite bounded CSS coordinates and the current real canvas CSS/intrinsic dimensions; decide outside/offscreen/empty behavior. Preserve the whole current accepted qualified tuple graphId/graphRevision/featureId/outputSlotId.
2. Use the actual accepted camera plus lowered Float32 display positions. Transform one native mm scale exactly once. Freeze perspective ray, near/far clipping, two-sided triangle testing, closest-depth ordering and equal/near-equal ties with explicit ambiguity. Return display-only approximate hit/triangle information; native topology IDs/source association remain a separate copied qualification. Do not promise raster/polygon-offset/Depth24/edge-rule pixel equivalence or certified native precision.
3. Decide current-generation/stale result policy and read-only semantics. A query must preserve source, native arrays, camera, layer mode, selection, pixels and resources. Current graph refs cannot certify cross-revision geometry history or persistent topology naming. Caller mutation must not alter internal authority. Refuse accessors/symbols/sparse/foreign input as applicable without invoking getters.
4. First result is leaf inspection only unless a real requirement and exact feedback contract justify selection highlighting. Appearance binding is GPU1018's separate work; constant entry colors already exist. Decide whether the bounded host marks an inspected row while keeping GPU colors unchanged. Explicitly document edge previews and covered-face/near/far/empty behavior.
5. Define normal lifecycle, resize/CSS changes, graph replacement/Clear, primitive/Shell switch, context loss and disposal. No automatic context recreation; only current accepted Shell mode is queryable. Preserve #998's normal complete-candidate rollback, CPU copies and deliberate primitive API boundaries.
6. Freeze package/helper/example paths and one actual acceptance. Own Viewer code and the Viewer Shell host only; no root/lock/static/policy/GPU/other editor path changes. Explain declared operation/triangle caps from existing four-leaf bounds without a broad performance certificate.

## Future actual acceptance

Original authored #927 graph files → public current graph parse → #998 Viewer scene → actual permitted Chromium WebGL2. Record original byte hashes. Use an independently projected known interior point on near/far native cap controls, real shared-depth occlusion and reversed input order. Returned nearest qualified leaf must match the independent native depth expectation; ties must be declared. Show a real hole/no-hit and disconnected components, true empty versus zero selected leaves, nonunit mm scale, camera/resize/CSS controls and native source/full refs retained.

Physical click in the inspection host must show the current qualified source row. Query-only snapshots/pixels/GL resource counts remain equal. Test wrong mode, loss/disposal, invalid/getter input and replacement/stale handling. Record first failures and narrow repairs. One context, GL0, browser warnings/errors0, normal sevenresourceclasses0 after cleanup. Source and fully transitive compiled imports are separate receipts. Native implementation, actual Viewer verification, sole serial Integration and publication remain distinct.

No Shell editing, material language, topology/solid certification, persistent face naming, physical collision inverse, assembly-pose query or whole CAD editor completion is implied.

Prepared Issue: https://github.com/barocss/barocss/issues/1063
