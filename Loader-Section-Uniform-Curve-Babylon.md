# Original section context in a Babylon uniform Curve loader

Issue: [#1138](https://github.com/barocss/barocss/issues/1138). This planned contract was published before product code.

## Status and product requirement

**Planned; code dependency pending. No implementation or Babylon acceptance yet.**

Users must be able to load the original CAD Curve in Babylon.js through an optional public package entry. The existing adaptive Babylon entry does not provide the #1078 uniform Curve contract. This card follows #1089 Three adoption and keeps the complete original #1069 section context.

Targeted open/closed title searches for `Babylon uniform` returned no equivalent card. Existing #1007, #1070 and #1076 cover other Babylon profiles; #1089 covers Three. #801 remains held.

## Actual input authority

Use the five unchanged originals from `/Users/user/.barocss-ai/v3/evidence-vlinear-plane-section-cad/demo-output/`, total 31,991 bytes:

| File | Bytes | SHA-256 |
| --- | ---: | --- |
| polynomial.actual-world.source0.css | 253 | e81ab0a741e21c7e67fef91474fbc8af6e00bbdad55601d3637c943b58bfc0aa |
| polynomial.authored-request.json | 1425 | e03e88358163c3b9dbf10644af97fd61cd3fbbb5f97be17b4dbfdbb44356332c |
| polynomial.owned-section.json | 29713 | fed476d35708334073dfe85d564af4813dad144b42f212bf974201c9315cd2c0 |
| polynomial.surface-uv.dimensionless-sidecar.json | 310 | d303318d3f1d8597afc61891e7bfc72c92af4f28e3deb892c47d2dd1ad37d676 |
| polynomial.plane-uv.dimensionless-sidecar.json | 290 | cb271feaa6557dc8136e7753f1e4e9770662a6486ac6a0ad5f637dd6e98b22fc |

Reconstruct with public `buildVLinearSurfacePlaneSection` and validate the complete saved result with `validateVLinearSurfacePlaneSection`. Retain all nine fields, the complete Surface parent Model with both sibling Curves, the complete Plane parent Model, the original degree-4 world Curve and both dimensionless UV associations. Keep all five original D0/D1 observations, chain vectors, residuals and exact proof separately from the sampled polyline.

Render only the native world Curve: 129 uniform samples, original XYZ, identity object pose, one conversion of 0.001 display units per millimeter. Never compile, scale or upload the dimensionless UV sidecars as world geometry. Keep the parent and UV context in CPU data and the readout.

## Proposed API and owned scope

Proposed optional entry: `@barocss/cad-interop/babylon-uniform-curve`, with a plain `BaroCADUniformCurveBabylonLoader(options)`, `parse(source, scene)` and bounded `loadAsync(url, scene, transport)`. Names and precise TypeScript signatures must be frozen against the actual integrated parent before code.

Reuse #1078 neutral uniform sampling and the public descriptor-safe `validateBaroCadUniformCurveSourceOptions` delivered by #1089. Save an independent validated constructor option snapshot. Preserve the complete native result and add an owned Babylon LinesMesh with idempotent disposal. Require an actual right-handed caller Scene; preserve the caller engine, canvas, camera, marker and existing scene resources.

Allowed planned paths, all under `packages/barocss-cad-interop/`:

1. `README.md` and `package.json` (additive optional source/JS/declaration export maps).
2. `src/babylon-uniform-curve.ts`.
3. `test/babylon-uniform-curve.test.mjs` and `test/babylon-uniform-curve.types.ts`.
4. Seven independent example modules: `examples/section-uniform-curve-babylon.html`, `.mjs`, `.config.mjs`, `-fixture.mjs`, `-checkpoint.mjs`, `-observer.mjs`, `-verify.mjs`.
5. Five exact input copies under `examples/section-uniform-curve-babylon-data/`, with the filenames and hashes above.

These are 17 planned paths. Do not modify existing native-uniform-curve, adaptive Babylon, transport, Three, CAD, GPU, Viewer, root, workspace, lock or policy paths. Integration owns shared adoption. The root import remains engine-free.

## Dependencies and start conditions

Current observed local develop: `dc6f5006a4603ff9729c867deae341cc9b087b13`. #1069 and #1078 are integrated. The public option validator from #1089 exists only in immutable native child `a2e251cb19f7646fd50b1946a2c91c1e22b9ec83`, parent `a2c647e3be7c46862775e3e277114dd0e71a7de5`; its exact local merge is pending.

Start implementation only after that public API is present in an actual local merged parent. Do not compose an unmerged #1089 branch. Pending integrated UI validation alone does not block code availability.

Before any product writes, freeze the actual clean parent SHA, current AGENTS/identity, complete input pins, all 17 paths, exact API/result/error contract, Babylon version and right-handed coordinate behavior, material/geometry ownership, candidate staging, transport cleanup, camera and viewport derived from genuine bounds, refusal recipes, evidence commands and one visible flow in this Issue and Wiki. A planned camera or API is not an executed target proof.

## Completion criteria and actual flow

- Run an independent source-before-dist consumer through ordinary public imports. Reconstruct and validate the whole #1069 result, cold Models and all five byte/hash pins; check full native parameters/points/intervals/quality and target Float32 positions. Record actual own-source/dist graph counts.
- Test actual Babylon CPU objects, constructor option snapshot and getter refusal, count boundaries, invalid source/profile/position scale, right-handed Scene refusal, caller survival, detached candidate cleanup and double disposal. Freeze exact error names/codes/causes and resource ownership before code. Do not invent internal call counts.
- Run affected CAD/interop builds, the new compiled public entry and a strict emitted-declaration consumer with no own source fallback. Check all matching source/published export keys and exact JS/type files; record actual counts, not an assumed fixed total. Run affected type-check and lint.
- Run one own headed browser with real HTTP originals and Babylon WebGL2. Observe the original curved line, native parent/UV readout, synchronous and actual transport refusals, fresh cold reopening and double cleanup. Retain accepted native data, references, camera and full frame after every refusal. Verify actual line pixels, restored frame, caller marker pixels, request headers/hashes, console and GL checks.
- Record actual accepted/partial resource counts, peak live resources and every owned mesh/geometry/material disposal separately. Babylon auto-created materials require explicit ownership proof. Dispose only owned resources; retain native CPU data after cleanup. Controlled staged refusal is separate from an unexecuted engine allocation failure.
- Preserve each first failure and repair in a separate evidence directory. Commit a clean immutable parent-to-child delta; publish receipt in this Issue and one #674 handoff. Update the Wiki contract, 3D specification and Loader roadmap directly; notify Planner of the new card and major result.

Native completion, exact local adoption, required integrated screen/file/recovery checks and npm publication are separate stages. This card does not certify adaptive error, native picking, whole parent visuals, Solid/manufacturing, other engines or all-entry runtime parity. No product push, PR, npm, deploy or release.

## Wiki and next roadmap slot

Contract: `Loader-Section-Uniform-Curve-Babylon`. Roadmap: `Loader-Product-Roadmap`.

After this target's owned work, check duplicates and actual prerequisites for a bounded Pixi3D uniform original-section consumer. Keep that slot as a roadmap plan until its real camera, line primitives and disposal contract are established. Independent ready Loader work can precede a code dependency wait.
