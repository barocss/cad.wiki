# General engine UV texture material — planned #1184

Owner: Execute GPU. This is useful specification preparation while the actual #1183 renderer and its authorized browser flow remain unavailable. It does not declare a texture API implemented or a dependency ready. The existing card is reused; no new Issue or Planner notification is needed.

## Existing capability and actual dependencies

At native `27042b72ece1a85182a1e5df0e99f96d88e0f16e`, `EngineSceneMaterialV0` is exactly `{id, type: 'unlit', colorSpace: 'linear', color}`. Scene draws carry original material and geometry references, with original UV arrays distinct from execution Float32 arrays. These are real CPU capabilities. `MeshMaterialBinding` contains material IR and numeric uniforms, not an image texture expression. Current `createTexture` calls in the own renderers allocate internal frame targets; they do not admit public material images. The new general renderer now has isolated source at e8bdb209 with first build/import admission receipts; its required GL receipt and native completion remain pending.

Required providers: actual #1181 UV geometry, #1182 scene/resource IDs, and the completed #1183 common-depth renderer with its resource transaction and real shader binding. The current same-target browser denial remains #1095 receipt6094863823. No alternate browser, origin, port or CLI is a verification substitute. Integration code adoption is separate from these native and graphics receipts.

## Proposed composition boundary

Use an explicit versioned texture-binding companion to an unchanged original scene0. This keeps the exact scene0 material and native source formats intact. A material's original linear RGB becomes its tint; a separate binding selects a texture by material ID. Unbound materials retain ordinary unlit RGB. The texture-backed result is still opaque and unlit. This is a proposed contract, not a currently accepted scene input or an authored material-language extension.

Proposed runtime surface: `prepareEngineTextureBindings(sceneInput: unknown, bindingsInput: unknown)`, `mountTexturedEngineScene(canvas, sceneInput, bindingsInput, options)`, and `TexturedEngineSceneRenderer`. Its renderer has `getScene()`, `getTextureBindings()`, `render()`, atomic `update(sceneInput, bindingsInput)`, `resize(width, height)`, `readPixels()` and idempotent `dispose()`. Options use the #1183 explicit width/height contract. Both getters return fresh frozen original copies. Update always supplies both originals; no hidden preservation, coercion or source mutation is inferred when material IDs change. The ordinary #1183 mount/update signatures remain valid.

Do not duplicate scene or geometry preparation. Re-admit the scene through the actual `prepareEngineScene`; the textured renderer reuses the completed own renderer's resource/staging machinery where its concrete implementation permits it. Public handles, subclass promises and new renderer hooks are not frozen before that implementation completes its required actual graphics flow.

## Proposed exact companion source

Root has exactly five fields: `format: 'barocss-gpu-engine-texture-bindings'`, `version: 0`, `sceneId`, `textures`, `bindings`. `sceneId` must equal the admitted original scene ID. IDs follow the existing ASCII identifier rule, 1..64 characters. All records are exact own enumerable plain data. Arrays are plain, dense own data arrays; getters, symbols, hidden fields, sparse arrays and coercion are refused without executing getters.

Each texture has exactly ten fields: `id`, `width`, `height`, `format: 'rgba8'`, `colorSpace: 'srgb'`, `rowOrigin: 'bottom-left'`, `filter: 'nearest'`, `wrapS: 'clamp-to-edge'`, `wrapT: 'clamp-to-edge'`, `pixels`. Width and height are explicit integers 1..1024. Pixels are original Number array bytes, each integer 0..255, exactly `width * height * 4` entries. Every alpha byte must be255. The first stored row is the row at v=0; no image decoding, flipping or conversion changes the original array. Prepared upload bytes are a separate owned Uint8Array. Caller mutation cannot alter accepted source or uploaded resources.

Each binding has exactly two fields, `materialId` and `textureId`. Both references must exist; duplicate material bindings and duplicate texture IDs refuse. Multiple materials and instances may share one texture. Every catalog texture and binding is validated, including unused or hidden ones. No implicit URL, DOM image, browser ImageBitmap, network fetch, clock, native Surface parameter or glTF extension is accepted.

## Sampling and colour proposal

Use original geometry0 UVs, with its existing range and Float32 execution rules. Values outside [0,1] sample with clamp-to-edge; do not modify original UVs. NEAREST sampling, one base level, no mipmaps, anisotropy, repeat or interpolation promise. Upload RGBA8 bytes with explicit unpack alignment1, flip-Y false and premultiply-alpha false. The texture's row-origin contract is explicit and needs actual browser verification.

Texture bytes are encoded sRGB. The fragment shader decodes each sampled RGB component with `c <= 0.04045 ? c / 12.92 : pow((c + 0.055) / 1.055, 2.4)`, multiplies by the original linear material tint, then uses the #1183 standard sRGB output encoding once. Alpha remains1. Use an ordinary RGBA8 input texture and explicit shader decoding; do not combine this with automatic SRGB8 texture decoding. Background continues the original renderer rule. Old legacy gamma/material IR meanings remain unchanged. No PBR, lighting, transparent sorting, ICC or physically certified display claim follows.

## Proposed budgets, ownership and failures

Catalog textures <=8; bindings <=32; aggregate catalog texels <=1,048,576; original pixel slots <=4,194,304. Preflight all lengths and aggregate counts before pixel copies or typed allocations. Source numeric storage has a logical ceiling33,554,432 bytes; derived upload copies <=4,194,304 bytes. These are separate from existing scene preparation budgets and are not measurements of JS/driver memory.

One GPU texture per used texture ID per candidate frame; shared by all referencing instances/materials. No across-update cache by ID: unchanged IDs with changed pixels rebuild resources from original source. Texture parameters provide the fixed sampling state, with no separate sampler objects. Additional steady GPU texture bytes <=4,194,304 and handles <=8. With the proposed #1183 maximum, steady logical GPU bytes <=49,283,072 and accepted-plus-candidate <=98,566,144. Steady handles <=92 and candidate-plus-accepted plus two transient shaders <=186. These totals must be reconciled against actual #1183 resource records before code freeze.

Proposed typed diagnostics: INPUT for exact data/byte shape; VERSION for unsupported metadata/profile; BUDGET for admitted counts; REFERENCE for source/scene/material/texture identity; TEXTURE for dimensions, alpha or byte domain; SCENE preserves the actual scene preparation cause. Error precedence: root shape/metadata, collection and aggregate preflight, scene admission, complete texture values, then complete reference validation. An admitted texture source is never converted into a public mutable execution authority.

Native preparation refuses before GL allocation. Renderer resource failures retain the existing GPUError/cause; atomic update stages the complete scene and texture candidate, presents before commit, then releases old owned resources. Partial upload/late allocation/failed presentation deletes only candidate resources and restores the accepted live frame where possible. A rollback failure retains both errors and accepted CPU originals, marks graphics unavailable, and claims no retained pixels. Actual context loss, external backing changes and caller canvas lifetime follow the explicit #1183 limits. Disposal releases only owned textures/resources/listeners and the exclusive canvas claim.

## ONE future acceptance flow

After the actual providers and same-target browser access are ready, build the affected GPU package and execute ONE new original-source/API/browser/file flow. Use an independently authored 2x2 checkerboard with four distinct opaque texels in bottom-left row order. Declare projected interior windows and UV quarter coordinates before observing pixels. A white tint proves orientation; a second nonwhite linear tint proves decode/multiply/encode against independently computed byte expectations within2 UNORM8. Two materials/instances share one texture, and actual GL allocation/draw/texture binding counters establish sharing and common depth. No CPU output is substituted for sampled pixels.

In that same flow, change pixels under an unchanged texture ID, update both complete originals, save and cold-remount the originals, then exercise a genuine empty/hidden scene. Refuse wrong scene/material/texture references, byte counts, dimensions, alpha and unsupported profile. Declare a late real-GL texture-allocation/upload fault through a scoped forwarding wrapper on the exclusively owned test canvas, preserving accepted source, dimensions, default pixels and live resources. Keep source arrays, UVs and IDs unchanged. Read live console before closing the owned tab; verify actual live-context GL errors0 and owned handles0 after double disposal. Record context-loss extension availability separately. No broad gallery, parity, performance or provider replay campaign.

## Decisions that remain open before implementation

1. Reconcile the proposed companion mount and resource sharing against the actual #1183 renderer rather than inventing a producer hook now.
2. Confirm the renderer's real texture/program attachment records and the exact shader variant/binding seam; then freeze final public types, errors and path claim in this Issue and Wiki before code.
3. Actual acceptance still requires the original authorized browser target after administrator-policy restoration. Texture admission or CPU tests do not release that graphics gate.

Proposed owned paths: new GPU texture-binding, textured-renderer and shader modules; additive GPU exports/README; one new texture flow example. Exact filenames are frozen after #1183 exists. No simultaneous edits to its active renderer paths, shared root/lock/policy, old hosts, native kernels, editor or Loader paths. #1184 stays PLANNED. Code adoption, current integrated validation, consumer use and publication remain separate stages.
