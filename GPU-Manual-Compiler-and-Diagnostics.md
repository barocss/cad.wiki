# GPU compiler, render IR and diagnostics

[Manual index](GPU-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated compileGpu for separate scene and indexed-mesh inputs. Renderers use the same pipeline.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Select an input

| Input | Compilation | Execution |
|---|---|---|
| `{kind:'scene',source}` | Ranged AST→name/type/default/cascade→IR→fixed GLSL | SDF scene/shaders |
| `{kind:'mesh',packet,options}` | Validated packet/options→IR→Float32/Uint16 preparation | Indexed mesh; AST null |

Success is `{ok:true,ast,ir,execution,diagnostics:[]}`. Failure is only `{ok:false,diagnostics}` with no partial execution. IR schema is `barocss-gpu-render-ir`: source0 SDF and indexed mesh use version1; explicit source1 SDF rotation uses version2. The pipelines are alternatives, not mixed depth rendering.

```js
import {compileGpu} from './packages/barocss-gpu/dist/index.js';
const bad=compileGpu({kind:'scene',source:'@scene bad {version:9;sphere #ball;}'});
console.log(bad.ok,bad.diagnostics[0].code,bad.diagnostics[0].range);
```

Expected `ok:false` with version/source diagnostics. Scene ranges use UTF-16 offsets and one-based lines/columns. Mesh errors have range null and a dataPath such as packet/options/execution.mesh. Check `ok` before accessing IR/execution.

## Ownership and errors

AST, immutable IR and execution own data independently. Typed execution buffers are writable owned outputs; changing them does not make a new valid authoring input. No public authored-IR/cache/raw-GLSL ingestion exists. `parseScene`, `compileScene`, `prepareMesh` and original validators remain supported conveniences.

Semantics fail before shader/buffer lowering. Float32 collapse is a lowering failure. Compilation does not allocate GL resources; renderer updates separately own presentation transactions.

## Limits

64 KiB source,65,536 lexer tokens,4,096 syntax nodes,32 objects,128 rules,512 declarations and two grammar levels. No callbacks, eval, source imports or arbitrary shaders. GPU imports no CAD package; CAD can supply the [shared packet](CAD-GPU-Manual-Transfer).

## Evidence and related work

[#552 pipeline](https://github.com/barocss/barocss/issues/552). Reference: `src/gpu-compiler.ts`, `src/scene-front.ts`, `src/gpu-data.ts`.

## Prototype source1 checkpoint570

Explicit `{kind:'scene',source,sourceVersion:1}` requires header1, creates owned frozen Scene1/IR2, and preserves default source0 output. IR2 records `rotationOrder:'X-Y-Z'`, `angleUnit:'deg'` and each draw's `rotateDegrees`. [Usage](GPU-Manual-Scene-Language). [Actual merged build/run receipt](https://github.com/barocss/barocss/issues/570#issuecomment-6019266700). Broader checks remain deferred. Cylinder573 and capsule574 are prototype-integrated; source1 rounded-box593 now follows the same original pipeline. [Usage and exact current evidence](GPU-Manual-Scene-Language#source1-rounded-box593--prototype-integrated).

## Rounded-box compiler checkpoint593

Actual source1 rounded-box uses original ranged AST, final cascade/default/type admission, owned Scene1/IR2 and existing fixed shader lowering. The new draw retains outer size/radius and inverse rotation; semantic and Float32 radius failures occur before adopting a new frame. Old source0 sphere/box shader byte fixtures were observed unchanged in the same short smoke, not a whole-regression result. [Usage and receipt](GPU-Manual-Scene-Language#source1-rounded-box593--prototype-integrated).
