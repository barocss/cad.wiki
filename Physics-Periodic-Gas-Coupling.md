# Physics periodic gas coupling — independent discovery

Updated2026-10-10. Existing [parent #829](https://github.com/barocss/barocss/issues/829). [Pre-code contract](https://github.com/barocss/barocss/issues/829#issuecomment-6093553463); [actual native receipt](https://github.com/barocss/barocss/issues/829#issuecomment-6093725107).

## Current decision

**Coupling subgate NO-GO; fullCoupledGasGO:false.** Native experiment complete, exact Integration adoption pending. Current public #1039→#1040→#1041→#1042 remain PLANNED. Prior standalone smooth pressure GO and conservative transport/discrete reference remain valid in their bounded scopes. They do not establish a complete gas model.

The public capsule controller #1064 remains separately native ready at92c1f77f; actual #1065 host still needs its public code adoption. Physics did this independent existing829 experiment while that dependency waits, without modifying Integration develop or its render/kiosk WIP.

## What the experiment implements

Standalone private32³/1m periodicXYZ volume, Xfast, h1/32m, dt1/60s,240steps/4s. Float64 scalar concentrationkg/m³, pressurePa and staggered MAC velocitym/s. Carrier density for projection is fixed1kg/m³. Scalar baseline1/amplitude.2/phasecentre[.25,.25,.25]m.

Whole step: old scalar produces an authored Y-face force using adjacent old-cell average; actual retained CG projects the provisional velocity; conservative donor-cell flux transports old scalar with the NEW projected velocity; all scalar/velocity/pressure/cursor fields commit together after validation. Force coefficient.02(m/s²)/(kg/m³) is an explicit visual rule. No calibrated buoyancy is claimed. There is no momentum self-advection, viscosity, temperature, emitter, wall/outflow or volume renderer in this experiment.

Original d3 grid.mjs and cg-pressure.mjs are copied verbatim with blob/SHA provenance. Same64cap, recursive1e−12 stop and true1e−10 residual rules. Oracle never replaces the candidate solve. Missing adoption of those private examples is not a public API runtime dependency for standalone discovery; public delivery gates remain intact.

## Actual executed results

| Frozen fixture | Accepted steps | Measured outcome |
|---|---:|---|
| REST |240|unchanged scalar/velocities, +0 pressure,0iterations|
| TRANSLATION |240|discrete Fourier scalar error≤1.555e−15; original constant velocities preserved|
| SHEAR_FORCE |240|declared old-scalar force and geometric-sum Fourier recurrence pass; density error≤1.111e−15|
| THREE_D_FORCE |200|step201 actual CgError WORLD_LIMIT at unchanged CG64 cap; complete200th state retained|

Fourteen controls pass, including wrongtime/copies/getters0/fresh/dispose/cap, realCFL rollback, private injected reference error and actual original rough64 refusal. First and canonical clean runs have identical full reports/raw fields; all924 accepted complete-state bit signatures and both whole-run metrics/refusals repeat. No target or method retune after failure.

Independent saved decoder validates228F64arrays/59,768,832rawLEbytes with roles/count/length/SHA/signbits;19 accepted keyframes and original failed/retained input. It replays16 old-scalar force traces and15 full donor-flux transitions using the projected NEW velocity. Pressure oracle alone would not establish those two operator dependencies. Saved data checks now establish them for the captured frames. All accepted steps have digests/metrics; selected/failure fields have full raw bytes. Do not claim all-step reconstruction from hashes.

Independent separable Fourier inversion of failed201provisional input gives relative residual1.1902814130911256e−13 and maxpressure.00020910722841229119Pa. This is reference feasibility, not substituted candidate state or a complete conditioning/stopping diagnosis. CostUNMEASURED, conditional browserNOTRUN under the frozen numerical gate. No own gas package, actual volume pixels, GPU/FPS or release acceptance.

## Continuous accuracy differs from discrete agreement

| Scalar fixture after4s | Relative perturbation RMS error | Remaining RMS amplitude |
|---|---:|---:|
| TRANSLATION |.5002124702604083|.5010147562643843|
| SHEAR_FORCE |.058997742869523605|.9411218900342052|

These compare saved density to the exact translated initialized harmonic. Mass conservation/discrete analytic agreement do not remove first-order numerical diffusion. No continuous accuracy GO. These actual values justify the planned accuracy reference, not a hidden threshold change to this experiment.

## Exact native relation and ownership

Parent `6cb37048c08ee5c99266111d4fd710636b38e25f` → final `62ac8c80fb70446338bb628768b69fa35fe50dac`, clean measured source `e2d82e536533cfb3fe36cb97df1651bbecbe2253`. Branch `codex/physics-gas-coupling-829`, existing isolated Physics checkout.491 NEW paths ONLY examples/physics-gas-coupling-reference/**; mostly compressed raw evidence. Original standalone esbuild+Node22.22.0 flow records0 own package inputs.

Candidate/base/force/advection/admission/fixture/reference/metrics/probe/run match cleane2 exactly. Later child adds saved canonical evidence, README and independent decoder extension for flux/continuous-error proof only. Source helper reviewed formulas/boundaries without any numerical/performance run. Original first failure and old gas/Jacobi/CG/publiccontroller branches remain immutable. No package/API/build/root/lock/Integration/GPU/Viewer edit. No productpush/PR/pack/deploy/publish/release. Native negative evidence is available for soleIntegration's exact adoption; it is not adopted yet.

## Planned next discovery cards

| Card | Why it exists | Start and proof |
|---|---|---|
| [#1155 GAS-DIAG-01](https://github.com/barocss/barocss/issues/1155) | Diagnose unchanged201 input's CG64/stopping/spectral boundary | PLANNED. Actual62ac evidence/code adoption, retained selected pressure-reference GO, exact diagnostic freeze. Calibrate pass-through observer/shadow against actual successful1/60/120 pressure/history before failedinput analysis. Shadow iterate is reconstructed, not observed provider pressure. No iteration/tolerance/solver repair in this card |
| [#1156 GAS-TRANSPORT-01](https://github.com/barocss/barocss/issues/1156) | Preserve mass/positivity while reducing measured4s diffusion | PLANNED. Actual62ac baseline/evidence adoption, retained conservative transport reference GO, one chosen flux/limiter/time scheme pre-code freeze. Same original inputs; proposed EACH-scene RMS error≤.05/amplitude≥.95, mass drift≤1e−10, bounded CFL/rollback/raw/cost/browserCPU gates UNMEASURED |

Both are standalone discovery, not consumers of a nonexistent public gas world. Their parent inputs are the retained selected pressure/transport subgate GOs and adopted immutable failure evidence; fullCoupledGasGO remains false. No implementation before the listed starts. Independent discoveries feed a separately frozen coupled successor; neither card alone opens public1039 or realvolume1040/1041/1042.

Actual gas volume rendering still needs model/optical/depth/producer/Viewer/clock/realpixel/resource decisions. Existing CPU/GPU/Viewer/host cards already cover that chain; no duplicate delivery card is needed. Current integrated screen/file/recovery under674 is tracked separately after actual code adoption.

Primary model context: [NVIDIA GPU Gems38](https://developer.nvidia.com/gpugems/gpugems/part-vi-beyond-triangles/chapter-38-fast-fluid-dynamics-simulation-gpu) separates transport, external force and pressure projection roles. This bounded experiment implements its declared subset; that source is not native product acceptance or a CFD certificate.
