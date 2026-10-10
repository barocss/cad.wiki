# Original implicit-scene bounds for camera framing

## Planned product capability

GPU Source1/Source2 compilers expose actual six-primitive dimensions and transforms. Render Source Studio #1290 needs Frame all / Frame selected after object, dimension and affine edits. Current gizmo projection radius and triangle EngineScene #1223 are not bounds for these original implicit objects. All-state source/bounds/frame title searches found no matching leaf. Existing #1297 renderer code/build/admission is separate; its actual graphics gate remains denied.

Proposed pure CPU API: `prepareSourceSceneBounds({sourceVersion:1|2,source,objectIds?})`. Compile through actual own `compileGpu` / `compileAffineSceneSource`; do not accept forged caller IR or prepared buffers. Source/IDs/version remain authoritative. Return copied per-object local/world boxes, aggregate bounds (null for empty selection/scene), actual IDs/scene name and declared scene-unit/frame/numeric policy.

## Functional contract

- Use the actual six kernel conventions: sphere ±radius; Box ±size/2; cylinder XZradius/Yheight; capsule component-wise original endpoint range plus radius; rounded Box outer half-size; torus XZmajor+minor/Yminor. Source1 uses original translation and RzRyRx; Source2 uses declared positive XYZ scale then that rotation/translation. Reuse current rotation coefficients, not another SDF/ray/normal/tessellation kernel. Freeze the precise Number transform convention before code.
- Derive Number boxes from eight local box corners per selected object, bounded by existing32objects / source64KiB and at most256 corner transforms. Handle empty, unique actual subset and unknown/duplicate selections explicitly. Preserve original source spelling/numeric signs; bound copies/values/keys, source admission, derived finite arithmetic and atomic errors. No source rewrite, silent clamp or camera mutation.
- State what is proved: boxes for declared original Number-space computation and primitive enclosure in ideal arithmetic. They are not certified Float32 shader/raymarch containment, exact CAD extrema, pixels, continuous animation bounds or safe culling certificates. Freeze outward margin/rounding/ambiguity semantics honestly; do not claim rigor from a hard-coded padding factor.
- Source2 legal extents may exceed the current camera range; return the original extent or a real arithmetic refusal, not clamped fake geometry. Camera fit and actual default renderer/frame proof are a subsequent Render-owned contract. Original graphics-policy denial remains respected; this implementation requires no DOM/renderer/browser.

## Ownership and checkpoint

GPU owns one new bounds leaf, additive public index/README and one `examples/gpu-scene` source/API/file flow. Preserve pending #1095/#1297 renderer paths; no renderer/kernel/codec/material/root/lock/editor changes. Up to three disjoint helpers may own admission/geometry, public types/doc and flow; primary composes shared files and final affected build. Freeze exact APIs/result schema/errors/frame/units/budgets/parent/paths and commands before code. Module chooses ready order.

Affected `pnpm --filter @barocss/gpu build:library` plus one real public source/API/emitted/file flow at a clean head. Cover actual six-kind admitted sources, asymmetric rotated/scaled Box, capsule endpoints/torus orientation, empty/subset/all union and unchanged originals; compare meaningful independent hand-derived numeric cases and guard all malformed/source/ref/overflow/copy failures. Keep source/emitted semantics, first errors, declared limits and no browser/frame pass claim. Existing compiled entry map and source-first development remain intact; no broad campaign.

No duplicate triangle bounds, no blocked-graphics workaround, and no general Spatial extraction. Native completion/adoption/Render Frame UI/current #1254/#674 acceptance/registry publication remain distinct. No product push/PR/npm/deploy/release.

