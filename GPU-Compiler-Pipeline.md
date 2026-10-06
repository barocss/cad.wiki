# Independent GPU compiler and render IR

Usage reference: [CAD feature manual](CAD-Manual) · [GPU feature manual](GPU-Manual) · [real CAD → GPU transfer](CAD-GPU-Manual-Transfer).

## Current executable GPU language plan (2026-10-06)

The owner's latest direct request is to continue original GPU features/grammar, using gss-lang as a reference horizon and this Wiki next plan. This takes priority over immediately resuming queued native CAD integration. Completed own compiler552 and camera556 remain foundations; completed568 editor is preserved. Older next-queue/full-test paragraphs below are chronological history, not current dispatch instructions.

**NOW — [#570 capped cylinder language](https://github.com/barocss/barocss/issues/570)** is ready and assigned to Execute GPU. Add original `cylinder #id;`, radius/full height/translation/color, a new typed cylinder discriminator in the own semantic/IR/execution pipeline and an actual SDF Example. Cylinder is centered on Y, radius default1, full height default2; dimensions are positive finite<=1000 with valid Float32 radius/half-height. `radius` applies sphere/cylinder, `height` cylinder only, `size` box only. Old sphere/box records and generated shader bytes remain unchanged. Root remains canvas+Example. Implement -> affected GPU build -> one short actual cylinder source-edit/invalid-retention/browser run -> next feature. Broad validation is deferred.

```css
@scene posts {
  version: 0; background: #101820;
  cylinder #post; box #block;
}
cylinder { radius: 0.6; height: 2; color: #e08040; }
#post { translate: -1 0 0; }
#block { size: 1 1 1; translate: 1 0 0; color: #4090e0; }
```

This is planned syntax until570's actual committed build/run/visible result is recorded. It is an original GPU primitive, not a CAD native cylinder, GSS dependency or GSS parity claim. Planner's direct official reference URL read was unavailable; the executable contract is grounded in the actual own sphere/box AST/IR/SDF pipeline and the Wiki GPU-primitive horizon, without delaying implementation for a generic research task.

**NEXT — gated named candidates:** local primitive rotation with explicit order/angle/normal semantics; capped capsule primitive with explicit segment/radius bounds; actual native polygon-shell edge consumer from569; workplane sketch authoring UI547. Each needs a bounded contract and real dependency before ready status. Group transforms/instances, typed scene parameters/expressions, authored cameras/materials, CSG and animation remain wider planned language stages; no blanket implementation or compatibility claim.

Immutable native566/567/569 handoffs remain in the serial GPU integration queue for suitable checkpoints. CAD569 currently owns actual shell Surface/Curve-to-packet/original-edge production. GPU570 owns only the independent language slice; avoid duplicate CAD construction or another editor claim. Development stays local/private and the owner's build/run-only policy preserves old full evidence and separate Release0.12.2.

## Owner decision and current implementation

Owner2026-10-06 asked GPU to own grammar, parser, compiler and transformers beyond CAD support. Execute GPU confirmed actual scene.ts/parseScene, compiler.ts/compileScene and mesh-packet.ts/prepareMesh on develop56f851df. The current `@scene` language supports bounded spheres/boxes and styles; its original GLSL backend and independent indexed-mesh backend are already implemented. AST/explicit semantic analysis/common render IR are the next bounded architecture feature.

[Feature552](https://github.com/barocss/barocss/issues/552) is the authoritative executable contract. 526 exact native-box/current-host gates are completed at53479e; revised543 exact native/current-host --full pre/post is CLOSED at e62930.552 is now READY/assigned once priority6 as the next independent GPU implementation; [readiness record](https://github.com/barocss/barocss/issues/552#issuecomment-6011405680). GPU owns one552implementation claim and separately handles queued545 native/current source2 host integration serially.545 must pass actualpixel/reader/finalhost gates before its own closure; it does not block552 readiness. Reconcile552 branch to actual current develop after any545integration. Priority6 precedes practicalBox546priority10.

## First pipeline

```mermaid
flowchart LR
  A[GPU scene source] --> B[Original ranged AST]
  B --> C[Symbols types defaults cascade]
  C --> D[GPU render IR]
  E[Validated packet and explicit view options] --> D
  D --> F[Existing SDF GLSL lowering]
  D --> G[Existing indexed mesh preparation]
  F --> H[Original GPU renderer]
  G --> H
```

compileGpu accepts tagged scene-source or mesh-packet/options input. Its result includes independently owned AST (null for packet input), versioned barocss-gpu-render-ir, discriminated execution and structured diagnostics. Render IR explicitly selects SDF0..32 primitives or exactly one indexed-mesh descriptor with packet mm provenance and explicit conversion/material/camera. This first schema does not compose the two pipelines in one frame. No native validity or commercial performance claim follows from a rendered packet.

Syntax parsing does not perform cascade, shader generation or GPU allocation. Semantics resolves actual declarations/ID selectors/types/defaults/cascade before lowering. Rendering uses the same stages. Old GPU parseScene/compileScene/prepareMesh/mount APIs retain current behavior and output; there is no owner instruction to remove those names. The separate CAD owner instruction removes only its parseModel/compileConstruction legacy layer. Native CAD AST/model IR and GPU render IR have different responsibilities and versions.

## Supported bounds and failure controls

Current source64KiB UTF8,32 objects,128 rules,512 declarations and numeric/radius/full-extent/opaque-color behavior stay fixed. Scene coordinates use dimensionless scene units and normalize signedzero as existing parser does. Imported packet keeps mm/native-source metadata with an explicit scale/translation and camera; no automatic fitting/welding/axis rewrite. Token/AST/allocation budgets must be measured against maximum valid source, then documented with boundary/negative controls.

Keep invalid-source/semantic/allocation/shader/link/draw/update/context-loss/disposal and packet-normal/index/winding/bounds/Float32-collapse controls. AST/IR/execution/input/previous outputs cannot alias, including writable typed arrays. Actual primitive pixels/shader bytes, mesh arrays, packed consumers and current real CAD box/history/project/source/selected IGES readers prove behavior at exact committed and merged HEADs. Software SwiftShader proves functional pixels only.

## Named next queue

1. 552: independent GPU AST/semantic render IR/lowering, after526 and revised543 final gates.
2. 546: practical closed-box authoring/dimension edits/whole-box projects and history, after actual526 foundation; reconcile compiler baseline first.
3. 547: bounded XY sketch/profile authoring after546, with disjoint native/host ownership.
4. 517: explicit native point/tangent queries, retained lower priority after current project/history lifecycle reconciliation.
5. Future render-IR multi-mesh/instances/material/camera authoring: planned domain only; no ready Issue or mixed-render claim until real need and fixed supported draw/identity/lifetime scope.

Typed CAD parameters545, curve profiles548, driving dimensions549, constraints550 and feature graph551 continue in the prelisted CAD functional backlog. GPU compiler ownership is an independent axis and does not replace those native features.

GPU alone owns packages/barocss-gpu/**, examples/gpu-scene/**, examples/cad-preview/** and exact shared/static host integration. CAD retains native package/cad-nurbs. Planner only prepares Issues/Wiki. No package publication, new dependency/download/live model/extra Work/schedule/release is authorized by this compiler feature.


## Completed checkpoint552 and later opt-in view556

552 is CLOSED at46bdb799 with own AST/semantic/render IR/original lowering in both renderers,exact full/packed/browser/native/current-host gates and original byte/value parity. [Final evidence](https://github.com/barocss/barocss/issues/552#issuecomment-6012179085). The original no-camera fixed view is preserved. Separate direct-owner556 now adds opt-in SceneRenderer view data/uniform orbit without authored grammar/IR semantic change; its own final gates are pending. The local default page is the verified minimal12-example gallery;editor tools remain/workspace.html.

## Completed all-example camera checkpoint #556

[#556](https://github.com/barocss/barocss/issues/556#issuecomment-6013653360) is CLOSED/done. Task72974068 is integrated at `1e887191fd491ac2803dbcc5d5011e98ffe501f1` from verified gallery baseline74e659e4. Exact committed pre3 and clean merged `--full` postcheck exited0; Planner matched both retained log hashes and exit receipts. Actual12-example gallery checks, sphere/box/combined/native-box drag, camera-only resource identity, invalid view/draw rollback and loss/disposal pass. Existing42GPU/46host tests,3 packed consumers,3 GPU browser suites,59 actual CAD workspace/source2/box/file/history/selected-reader states and405 original host comparisons pass. This is software SwiftShader functional evidence, not physical-GPU performance.

Live `/`, `/gallery.mjs`, `/workspace.html` and `/gpu.js` return200 with exact final verified bytes. Minimal canvas+Example root and the separate existing workspace remain. Optional runtime camera preserves default no-camera source/IR/shader semantics; no authored-camera grammar is introduced. GPU was sent one concrete resume message for its existing serial #553 -> #554 -> #555 native integration queue. CAD #557 feature-document implementation continues;184 native tests and edited/reopened document controls are interim progress, with full/reader gates still active. No child integration/GUI document migration or commercial readiness is claimed.
