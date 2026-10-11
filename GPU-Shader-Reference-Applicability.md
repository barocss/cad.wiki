# Shader reference applicability — GPU owner, #1507

Read-only source assessment, 2026-10-11. GitHub identity easylogic was verified. No product, Wiki, Issue, dependency, backend or cache change; no API/build/browser/graphics gate executed. The current selected #1184 work keeps its order. This is the GPU owner applicability record; source assessment is separate from implementation and runtime qualification.

## Fixed primary sources

Repository shader-effects-inc/shaders, commit `81fd4ece5d493ca6c424a2af41f0e2c361ec8258`. GitHub contents metadata independently returned these exact blobs:

| Primary file | Blob |
|---|---|
| [uniformBridge.ts](https://github.com/shader-effects-inc/shaders/blob/81fd4ece5d493ca6c424a2af41f0e2c361ec8258/packages/core/src/gpu/uniformBridge.ts) | `05c6138f6b6f5e7b8ef40b696bf6e9d179dc5241` |
| [listProps.ts](https://github.com/shader-effects-inc/shaders/blob/81fd4ece5d493ca6c424a2af41f0e2c361ec8258/packages/core/src/utilities/listProps.ts) | `954e946e72439ceb15ddde6618d8e86b6dd8c234` |
| [pipelineCache.ts](https://github.com/shader-effects-inc/shaders/blob/81fd4ece5d493ca6c424a2af41f0e2c361ec8258/packages/core/src/gpu/pipelineCache.ts) | `1c87468be4c851c7754ae926cc4d28f15c051cd4` |

### Uniform bridge: source values and execution values

Lines100–143 retain a raw value with a GPU transform; dimensional resolution belongs to registration. Metadata carries compileTime and optional compileTimeWhen, with a remembered prior value. Lines202–226 separately expand lists into packed fields, count and CPU/raw mirrors. These functions prepare data; they do not independently prove the later renderer's validation, update or recompilation behavior. Null/default/emergency-zero fallback at lines101–114 is a reference policy, not BaroCSS admission. No reference callback becomes a caller-supplied GPU compiler option.

### Lists: capacity and active count

Lines87–118 resolve only the first maxItems and replace missing/invalid values with defaults or coercions. Lines131–144 allocate maxItems×4 numeric lanes per field but report count as items.length. Consequently packList alone is not an admission boundary; its count is bounded only when supplied by an appropriate caller. WGSL vec4 uniform-lane packing is backend-specific. Use the capacity/count distinction, not silent truncation, truthiness coercion, drivers or editor metadata as validation.

### Cache: readiness and ownership

Lines22–31 produce FNV-1a32 plus joined-string length, not exact equality; delimiter joining is not an injective serialization. Lines98–129 build synchronously, activate the first entry immediately and require caller markReady for subsequent promotion. No draw or successful-frame check happens inside markReady. Protected active/pending entries can prevent eviction, so configured capacity is not a strict resource ceiling. Previous entries remain until eviction; release/clear call a supplied disposer. The three files do not establish the complete caller invalidation set or cleanup-error contract.

## Actual BaroCSS baseline and application

Canonical #1507 baseline is Integration `50e7b50c12aa52621d367a2f267cc8b1041965ee` and GPU native `17d04240bb1b7707976075c63d4f8be177074d88`. The live Integration read now reports `01abac9763bd81b65405a3c3e872168408998cd6`; its Render package modification and kiosk recordings were preserved. Public source at this newer commit includes discrete compiler and evaluator exports. No authored sampler export/node appears in its Material module. This is source availability, not currentRoot, consumer, graphics or release acceptance.

Both fixed renderer.ts and primitive-scene-renderer.ts obtain WebGL2; current GLSL source and public inventory do not establish a WebGPU/WGSL backend. Reference TypeGPU/WebGPU packing therefore has no direct backend compatibility claim.

| Existing owned contract | Concrete current machinery | Bounded applicability and limits |
|---|---|---|
| Material #1246/#1262, discrete #1498/#1502 | Complete original IR/source reconstruction; finite declared uniform admission; generated mat_u_i layout; separately owned resolved data | Distinguish structural source/profile/expression/layout changes from numerical override changes. A future live override must re-admit own numbers/ranges and preserve original source. No validated live-GL update API or public callback is inferred from CPU preparation. |
| Texture #1184 | Adopted prepareEngineTextureBindings: scene/companion identities, opaque RGBA8 sRGB bottom-left nearest/clamp data, ≤8 textures/32 bindings, separately owned Uint8 upload copies | Proposed source sampler alias is authoring identity; textureId/materialId/sceneId remain external resource identities. Structural alias/layout changes and same-ID byte replacements have different effects. No catalog join, texture handle, upload, link or pixel support follows from compiler text. |
| Lighting #1243 and native #1472/#1479 | #1243 prepares one original world-light companion. Native catalog separately admits0..4 lights, including disabled entries. Shader emitter unrolls the actual admitted count and preserves slot indices; disabled execution intensity is0 | Do not replace these ABIs with a generic list/count uniform. In the current native emitter, count changes are structural. Value changes could be live only under a future selected frame/update contract. Every disabled item remains admitted; no truncation or metadata coercion. |
| Existing renderer/resource work #1183/#1184 and recovery #1334 | Accepted primitive renderer builds/presents a full candidate before replacement and releases prior resources. Appearance replacement also stages a complete frame. Isolated EngineSceneRuntime at61d68692 similarly creates/presents before commit, rolls back on failure and explicitly releases textures/programs/buffers/targets | Preserve the existing transaction and paired failure authority. It has no cross-update LRU/cache. Reference readiness is useful vocabulary, not a new capability. Retaining older GPU compositions would change owned resource peaks and disposal obligations; do not add it without an actual bounded need. |

## Exact composition/invalidation rule for future preparation

No cache is selected. If one is later justified, an acceleration hash must be backed by exact canonical structural equality. Shader source/profile, generated numeric and sampler layouts, coordinate/color ABI and selected target program must agree with invalidation inputs. Original resource identity alone cannot certify changed same-ID bytes, geometry or source; current texture runtime rebuilds complete replacement resources. Numerical values belong outside a structural key only when a real validated upload/update path accounts for them. Copy ownership, failed-candidate cleanup, accepted-state preservation and steady/candidate/retained resource peaks remain explicit. A caller readiness flag is not presentation evidence.

## Actual small source application — child #1508

The new current23321ac5 fixed-texture/numericUV control passed, while @sampler/sample source refused. All-state duplicate checks and exact before-code Issue/Wiki contract selected child [#1508](https://github.com/barocss/barocss/issues/1508), [[GPU-Engine-UV-Texture-Material-Selected-Contract]]: one source-owned alias, two typed admitted coordinates, genuine sample IR and generated sampler layout/text separate from external catalog/frame identity and values. Native implementation and FIRST affected build now pass; the ONE actual original-file/cold acceptance remains pending at this record. No reference code was copied into product. The private text helper reuses our own immutable1184 decodeSRGB body. This applies the structural-source versus resource-value boundary through existing typed admission; it does not select a cache or backend change. CPU catalog is adopted; isolated renderer61d68692 and prepared fixturef03f9502 remain source/preparation with graphics UNRUN; original52215 policy evidence stays unchanged. Native/adopted/compiler/resource/consumer/publication stages remain separate.

Paraphrase only; no substantial reference code copied. Any later substantial MIT copy must retain the original notice. No telemetry, wrappers, proprietary service, dependency installation or backend migration is adopted.

Inspection limits: the requested Wiki page was absent in the GPU-specific Wiki checkout; the actual maintained page was read at `/Users/user/.barocss-ai/v3/wiki/Shader-Editor-and-Engine-Reference-Assessment.md`. Sparse local paths absent for general renderer modules were inspected through their exact Git objects, not restored or executed.
