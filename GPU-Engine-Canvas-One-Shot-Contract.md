## GPU claim before code — EngineScene one-shot Canvas composition

Owner: Execute GPU. Parent: `5b420f842687fa06ef4a47b13e4a4f8c80a950ea` (fresh origin/develop, 2026-10-14). This direct successor follows the new owner handoff; obsolete local automation remains deleted.

Current #1939 is MERGED at dcbb3831a2513bb13954ba5009a38058eb1cac23; exact PR head aaf3f79a04b4bb68efe1942c7e9f327e408baea6 / CI38429656777 is SUCCESS. Source contains disposal aggregation and the registered terminal suite imports the completeness suite. #1905/#1928 will not be replayed.

Existing-capability/duplicate check: current GPU sources have separately callable private renderEngineWebGPUOnce, configureEngineWebGPUCanvas and presentEngineWebGPUColor. They have no single Canvas transaction or shared context claim. Public mountEngineScene remains WebGL2. All GPU open PRs and EngineScene WebGPU PR history were read; no competing Canvas composition PR exists. This scope reuses the existing leaves, shaders and source admission.

Original #1512 IAB target lookup returned `Tab not found in browser 3` for exactly http://127.0.0.1:52215/. No navigation, server, alternate browser/tool/origin/port/HTTP/CDP/proxy was attempted. Existing denial and human PARTIAL receipt remain; physical acceptance is UNRUN.

### Frozen contract

Private module `engine-webgpu-canvas-once.ts`: renderEngineWebGPUCanvasOnce(device, context, original EngineSceneV0, width, height, rgba8unorm|bgra8unorm). No public barrel export, new DTO/schema/profile/version, fallback, device acquisition, canvas backing mutation or timer. Caller provides an exclusively owned context, matching backing dimensions and a live device; serialization of other device error-scope activity remains caller-owned.

Original schema0/right-handed-y-up/scene units, geometry/material/node IDs, F64 source and existing F32 execution/indices/colors/ABI/limits stay unchanged. Snapshot source synchronously before asynchronous compilation. Dimensions must be safe integers1..2048 within maxTextureDimension2D; format exact two values. Invalid input refuses before any GPU/context operation. A private WeakSet leases each context from the first asynchronous stage until disposal or failure; duplicate/concurrent use refuses before touching the device.

Render the original copied scene offscreen using existing one-shot leaf, configure context with existing COPY_DST|RENDER_ATTACHMENT lease, copy and await existing queue completion. Success returns an immutable private result containing drawCount, geometryCount and idempotent dispose. Retain frame resources and configuration through pending queue completion and successful lease lifetime; dispose attempts both frame disposal and canvas unconfiguration, releases the context claim even if either throws, then reports AggregateError for surfaced cleanup failures. Failure cleans only resources/configuration acquired by this operation and preserves its original cause, then releases the claim. The caller's device and browser-owned current texture are never destroyed. Existing leaf cleanup swallowing is preserved; this result cannot certify driver destruction success.

Not supported by this scope: public mounted viewport; repeated update/resize/render; accepted-pixel rollback; GPU validation scopes; device-loss/timeout recovery; readback/picking; consumer acceptance; physical pixels or resource reclamation. Existing asynchronous leaf waits remain without a new timeout. No full-viewport or #1183 completion claim.

### Owned paths / acceptance

Exactly three paths: NEW packages/barocss-gpu/src/engine-webgpu-canvas-once.ts; NEW packages/barocss-gpu/tests/engine-webgpu-canvas-once.test.mjs; additive import in registered packages/barocss-gpu/tests/engine-webgpu-canvas-config.test.mjs. No root/lock/manifest/shared policy or other lane writes.

Affected build + changed-source lint + ONE emitted-module structural source/API flow in the registered Canvas test graph: original scene/two visible meshes sharing one geometry, queue blocked then completed, actual leaf draw and copy command ordering, immutable input snapshot during compilation, exclusive claim, invalid source/extent refusal, allocation/configuration/presentation/queue refusal cleanup and original error identity, idempotent dispose and cleanup-error claim release. Software structural handles are explicit; no adapter/browser/pixel claim. Record first failure and repairs, clean parent/head and checks. Create a normal non-Draft PR and await its exact-head protected CI. Sole Integration owns serial adoption; no feature merge or release by GPU.
