# Authored EngineUV texture resource join preparation

Owner Execute GPU; existing parent #1184 / #660. Status PLANNED: #1508 native qualification is complete at ff2934dd/receipt6106934096; actual serial adoption is still required. This page proposes the next CPU composition stage, not an available binding API. Current accepted fixed catalog and numeric Material controls are separate; #1508 declares an authoring alias and produces trusted text, without a resource join. No GL prerequisite is asserted for future CPU implementation.

## Existing capabilities and minimum gap

Reuse actual `prepareEngineTextureBindings` for complete scene/catalog admission, original scene/texture identity, mutable derived upload bytes and inherited budgets. Reuse #1508 complete-source validator and public lowering only after adoption. Existing numeric Material binders reject its distinct IR8/profile; they cannot be repurposed by casts. No new registry, sampler algorithm, evaluator, renderer, cache, backend or editor is proposed. All-state sampler title search finds only #1508 and texture search finds existing #1184; deepen that owned scope rather than create a duplicate card.

## Proposed exact surface and identity

`prepareEngineUVTextureMaterialBindings(sceneInput:unknown, textureInput:unknown, materialInput:unknown):PreparedEngineUVTextureMaterialBindings`.

New material companion exact4: format `barocss-gpu-engine-uv-texture-material-bindings`, version0, sceneId, bindings. Each of zero..8 bindings has exact3 materialId/material/uniforms; material is original complete-source EngineUVTextureMaterialIR. IDs refer to the admitted scene and its existing materials. Do not infer texture IDs from alias names.

Proposed prepared exact8: scene, textureBindings, materialBindings, resolvedBindings, loweredBindings, samplerBindings, textures, pixelBytes. Resolve the single declared name from reconstructed source and textureId from the texture companion entry with the SAME materialId. Each sampler binding has exact4 materialId/name/textureId/glslName; glslName is `mat_s_0`, not a device unit. Freeze exact resolved/lowered entry shapes and exported type names before code.

Selected preparation decision: require an actual texture binding for every authored material, including an unused declared alias. #1508 retains declared sampler layout; this is an explicit stricter new composition contract, not existing renderer behavior. Admit hidden and unused entries fully. Empty authored bindings remain valid. Two differently named material-local aliases may explicitly share one existing texture ID.

## Admission, copies, frame and budgets

Proposed precedence: bounded new companion/header/IDs and array length before enumeration; entry headers and aggregate source/uniform limits; own-data snapshots; per entry actual material validation once, safe uniform resolution and public lowering once; actual texture provider once including its scene; cross-scene/material/texture references; complete candidate output. Validator plus lower means TWO source reconstructions per entry, at most16; no private trusted shortcut. Reuse returned provider scene instead of calling a second scene/catalog preparer.

Preserve original source and supplied numeric signs separately from normalized/defaulted values. Supplied overrides must be ordinary own finite records, at most16, known and inside declaration bounds. Reject unsafe `__proto__` including declared defaults; resolve safely with own entries/Object.fromEntries, canonical resolved zero+0. No caller mutation/freezing/cache/partial publication. Permit explicitly documented internal provider texture references; outputs from separate calls and mutable Uint8/F32 buffers remain independent. Do not recursively freeze/copy the whole prepared result: inherited typed views remain mutable derived execution data.

UV stays dimensionless; geometry stays existing right-handed-y-up scene units. Preserve original pixel bottom-left order and scene/material/texture IDs, with no native parameter/frame conversion. Proposed material limits: entries8, aggregate source64KiB UTF16+UTF8, declared/supplied uniform totals128 each, per-entry own snapshot8192/depth24 and compiler work256/depth16. Inherit textures8/bindings32/dimensions1..1024/aggregate4,194,304 pixel slots. Proposed material-companion JSON2MiB and aggregate lowered-material JSON1MiB; a small whole-result JSON ceiling cannot apply to inherited geometry/pixel payloads. Set exact text/copy totals and guard ordering before READY.

## Errors and owned paths

Proposed dedicated bounded error codes INPUT/VERSION/BUDGET/REFERENCE/UNIFORM/MATERIAL/TEXTURE/SCENE. Local refusals have no fabricated cause. Actual material provider errors retain their diagnostic/error chains. Actual texture provider errors retain EngineTextureBindingsError; preserve SCENE/BUDGET/REFERENCE, otherwise map TEXTURE. Narrow fresh raw reflection wrappers retain exact cause; local guards outside catches. Freeze exact messages/spans/reflection/precedence and the complete error/type names before implementation.

Proposed four paths: new `packages/barocss-gpu/src/engine-uv-texture-material-bindings.ts`, additive index, README, new owned example. Existing #1184 catalog/renderer/example paths and #1508 compiler/helper remain immutable. Root owns core and final evidence; scoped helpers can own additive docs/barrel and the new qualifier. Sole Integration serial adoption remains separate from native qualification.

## One future acceptance and stage gates

After exact contract and actual #1508 adoption: affected GPU build, ONE source/emitted/API/original-file/cold flow with two materials/instances, distinct aliases sharing one original2x2 texture, defaults/overrides, independently expected alias-to-material-to-texture mapping/layout, unused-alias missing-binding refusal, same-ID source/pixel replacement, original signs and independent buffers, retained refused inputs and genuine complete-source/catalog cold reconstruction. No old producer qualifier or broad parent campaign.

Native CPU source/catalog composition -> serial adoption -> actual consumer -> actual WebGL program/upload/frame/pixels/update/rollback/loss/dispose -> publication. No sampled RGB, shader link, allocation, pixels, UI, GPU precision, current Root or publication is claimed by preparation. Before READY still required: actual #1508 adoption, exact exported DTO/type/error names, resolved/lowered entry fields, aggregate copies/text caps and error/reflection precedence. Pending graphics/Physics/Viewer/Shell do not block this bounded CPU contract preparation.
