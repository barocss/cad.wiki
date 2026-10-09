# 3D library development and published entry points

## Owner decision — 2026-10-09

[Issue #1010](https://github.com/barocss/barocss/issues/1010) applies the existing BaroCSS package convention to all six current own 3D modules. Ordinary workspace imports use source entry points; pnpm exportable manifests override the complete entry map for compiled publication. No additional source-selection condition is required for development. The earlier opt-in `barocss-source` proposal in #1010 is superseded.

| Package | Required workspace entry points | Required published entry points | Current conversion status |
|---|---|---|---|
| `@barocss/cad` | `src` main/types/root export | `publishConfig` compiled `dist` JS/types | Planned #1010 |
| `@barocss/gpu` | `src` main/types and public exports | Complete compiled public entry map | Planned #1010; existing `/source` is historical compatibility |
| `@barocss/cad-interop` | `src` root and all public adapter/native/document/model-set subpaths | Corresponding `dist` JS/declarations for every public subpath | Planned #1010 |
| `@barocss/canvas2d` | `src` root and `/document` | Corresponding compiled root/document exports | Planned #1010 |
| `@barocss/viewer` | `src` root and transitive package-name imports | Compiled root JS/declaration | Planned #1010 |
| `@barocss/physics` | `src` root, cad-proxy, replay, fluid, cloth and fluid-cad | Complete compiled entry map | Planned #1010; completed #811 source condition is retained historical support |

Execute Integration coordinates this convention and serial adoption. Module authors own their manifest/config/README deltas after agreeing exact paths; active claims and native parents remain intact. Each module chooses ready work. This page specifies a contract; it is not a completed conversion receipt.

## Manifest pattern

The following root-only illustration is not a replacement for a package's complete public subpath map:

```json
{
  "main": "./src/index.ts",
  "types": "./src/index.ts",
  "exports": {
    ".": { "types": "./src/index.ts", "import": "./src/index.ts" }
  },
  "publishConfig": {
    "access": "public",
    "main": "./dist/index.js",
    "types": "./dist/index.d.ts",
    "exports": {
      ".": { "types": "./dist/index.d.ts", "import": "./dist/index.js" }
    }
  }
}
```

pnpm replaces `exports` as a whole when creating the exportable manifest. Include every published entry explicitly. The installed pnpm9.15.4 implementation was inspected and includes main/types/exports in its override whitelist. See [official pnpm publishConfig documentation](https://pnpm.io/package_json#publishconfig). The existing legacy release statically uses pnpm pack before npm publishes the produced tarballs; that observation does not expand its approved four-package release scope.

## Development execution and evidence

A workspace dependency link plus source-default exports lets an existing TypeScript-capable bundler or runner consume the package by its ordinary public name. Do not use an unrestricted source wildcard that exposes internal modules. Relative `dist` imports bypass the manifest and require conversion in the selected development consumer.

Source loading still transforms TypeScript. Plain Node22.19.0 importing Physics src/index.ts failed because its internal types.js specifier requires TypeScript-aware resolution to types.ts. A manifest alone does not provide that resolver. Browser rendering still requires the actual WebGL/canvas host.

The Planner's read-only audit imported all six root namespaces through an in-memory esbuild source map:221 own input files,0dist inputs, no output/product file writes. Transform plus import took321ms once. This proves root namespace loading in that working-tree observation only; it is not all-subpath functionality, a rendered flow, a clean committed package receipt or a comparative speed benchmark.

Use one bounded representative consumer to show package-name imports, transitive source inputs, an actual API flow and a short actual host run without package prebuild scripts. Reuse Vite's module graph or dependency-aware esbuild context invalidation and disposal for repeated edits. CAD/GPU legacy routes currently build on each request; source-default manifests alone do not remove that transformation cost.

## Completion and publication boundaries

Source execution verifies source behavior. Affected compiled builds and one explicit compiled API import remain checkpoint proof for emitted JS/types. Declaration-build rootDir/resolution failures must be repaired in the scoped build configuration. Packed/archive/parity and broader regression campaigns remain deferred.

Record exact native and integrated SHAs, first failures, actual input paths, commands and limits in #1010 before changing this page's status. Registry publication requires separate authorization. Preserve existing public configuration, user scenes/recordings, paused #629 and approved Release0.12.2.


## Ownership readiness — all six modules

All six exact conversion scopes are recorded in [#1010's current ownership table](https://github.com/barocss/barocss/issues/1010#issuecomment-6081039846). The last Viewer transfer is [receipt6081108118](https://github.com/barocss/barocss/issues/1010#issuecomment-6081108118): package.json and only an actually required minimal tsconfig repair. Viewer README/source/examples remain author-owned. CAD and Canvas transfer only their manifests; the other exact scopes and frozen native/README overlaps are in the linked table. Sole Integration has one current all-six readiness handoff. No extra human or Planner approval is a gate.

This is ownership readiness, not conversion completion. At inspected local `574cd2496b2444533f54378ca04029f04094d74d`, all six ordinary manifests still selected dist. Integration records actual selected parent/files/build/source flow/compiled proof before changing the status table above. GPU's two specific compiled-reference adaptations are separately tracked in [#1016](https://github.com/barocss/barocss/issues/1016), after actual #1010 availability.

Existing NodeNext declarations/rootDir configurations are retained first. A read-only inspection of TypeScript external-library source emission found no actual build failure and no basis for a preemptive config refactor. If a real affected build fails, apply only the agreed scoped repair. New explicit compiled checkpoints must read publishConfig and resolve transitive own dependency entries to compiled artifacts; a direct dist root followed by source-default dependencies is mixed evidence. Ordinary dev consumers need neither that compiled-check resolver nor a custom source condition. No broader packed/archive/parity campaign was run.
