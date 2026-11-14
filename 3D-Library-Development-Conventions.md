# 3D library development and published entry points

## Current local implementation — 2026-10-09

**#1010 is CLOSED and locally implemented at `ab81aacade3def44e1736ab0b935a8f6b72278ae`.** [Executed receipt](https://github.com/barocss/barocss/issues/1010#issuecomment-6081921614) pins the exact metadata/common-consumer delta, first helper/consumer failures and limits. Source dev uses ordinary names and no source alias/condition. Registry publication is separate.

[Issue #1010](https://github.com/barocss/barocss/issues/1010) applies the existing BaroCSS package convention to all six current own 3D modules. Ordinary workspace imports use source entry points; pnpm exportable manifests override the complete entry map for compiled publication. No additional source-selection condition is required for development. The earlier opt-in `barocss-source` proposal in #1010 is superseded.

| Package | Required workspace entry points | Required published entry points | Current conversion status |
|---|---|---|---|
| `@barocss/cad` | `src` main/types/root export | `publishConfig` compiled `dist` JS/types | Locally accepted1010 |
| `@barocss/gpu` | `src` main/types and public exports | Complete compiled public entry map | Locally accepted; `/source` name retained, explicitpublishedcompatibility executed |
| `@barocss/cad-interop` | `src` root and all public adapter/native/document/model-set subpaths | Corresponding `dist` JS/declarations for every public subpath | Locally accepted; actuallyconsumedsubpaths/transitivecompiled entries tested |
| `@barocss/canvas2d` | `src` root and `/document` | Corresponding compiled root/document exports | Locally accepted1010 |
| `@barocss/viewer` | `src` root and transitive package-name imports | Compiled root JS/declaration | Locally accepted; actualsourcebrowser Surface/Clear/Restore/dispose |
| `@barocss/physics` | `src` root, cad-proxy, replay, fluid, cloth and fluid-cad | Complete compiled entry map | Locally accepted;811optionalcompatibility retained, actualclothsource/compiledstep |

Execute Integration implemented only agreed exact transferred paths and the commonconsumer; module runtime/API and otherREADME/feature claims remain their owners'. All 39 public keys have actual source files and matching generated JS/declarations. All six affected builds passed with their original tsconfigs; no configuration repair was required. Historicalnativefeature proof stays at its originalSHA and manifest scope.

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

pnpm replaces `exports` as a whole when creating the exportable manifest. Include every published entry explicitly. Historicalbrew9.15.4and actualNode22Corepack10.11.0implementations include main/types/exports in the whitelist. Integration isolated the realactive10.11overridefunction and applied it to allsixmanifests: completecompiledmaps replacedexactly. No pack or publication was run. See [official pnpm publishConfig documentation](https://pnpm.io/package_json#publishconfig). The existing legacy release workflow and its approvedscope remain unchanged.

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

The earlier574cd249dist-default inspection is historical. Allsixpaths were agreedbeforec1bd3a48→ab81aacaconversion. GPU's narrow989/1009compiled-referenceadaptations remain its separatelyowned [#1016](https://github.com/barocss/barocss/issues/1016), nowunblocked byactual1010availability.

## Runnable current source and compiled checks

Use Node 22 and the existing dependencies from the Integration root:

```sh
node examples/workspace-source/setup.mjs
node examples/workspace-source/source-probe.mjs --output /tmp/barocss-source
node examples/workspace-source/compiled-probe.mjs --output /tmp/barocss-compiled
node examples/workspace-source/serve.mjs --output /tmp/barocss-source-host
```

The bounded consumer declares workspace dependencies and creates ordinary local `node_modules` links. The root workspace and lock file are unchanged. Source resolution uses standard esbuild transformation, with no source plugin, alias or custom condition.

The executed source CPU and browser graphs contain 231 own `src` inputs and zero `dist` inputs. The flow uses the native Surface, Canvas bounds, GPU material compiler, one cloth API step and Viewer. The test-only compiled resolver reads each transitive package's actual `publishConfig` map. That flow contains zero `src` inputs, 160 `dist` inputs and 18 public entry resolutions. All 39 export maps and matching JS/declaration files were checked; all 39 APIs were not executed.

The first compiled helper incorrectly required cross-root error-class identity. The first browser consumer incorrectly called the qualified material setter on a legacy native scene. Both helper errors were corrected and their records preserved. No package runtime or build configuration was repaired.

One context tracks source inputs, six manifests and six tsconfig files. The unchanged request reused its bundle with zero transform time; its file scan took 24.873333 ms. The edited label appeared after reload and the original label was restored. The edit transform took 43.790917 ms and total request time was 70.192 ms. Restore took 56.859125 ms to transform and 87.923916 ms overall. These local observations do not prove a general speedup or GPU execution time.

The initial cold transform took 66.707416 ms, but that consumer then hit the API misuse. That is preserved first-run evidence, not a clean final performance certificate. Edits must finish between requests. Reload is manual; setup or host-tooling edits require a restart. The actual server and context closed, and the disposed Viewer rejected further clear calls.

Existing NodeNext declarations/rootDir configurations are retained first. A read-only inspection of TypeScript external-library source emission found no actual build failure and no basis for a preemptive config refactor. If a real affected build fails, apply only the agreed scoped repair. New explicit compiled checkpoints must read publishConfig and resolve transitive own dependency entries to compiled artifacts; a direct dist root followed by source-default dependencies is mixed evidence. Ordinary dev consumers need neither that compiled-check resolver nor a custom source condition. No broader packed/archive/parity campaign was run.
