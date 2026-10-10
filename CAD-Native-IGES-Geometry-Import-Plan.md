# Native IGES geometry import — bounded first product contract

PLANNED candidate under #503/#539 XCHG-05. Preserve active CAD2 #1395 and planned #1401. CAD2 selects its ready order; this is not a fixed assignment gate.

## Missing capability and real dependency

Existing #500 exports native selected Curves/Surfaces as IGES and #1121 reviews export in the editor. ALL-state IGES title searches found those two cards and no native importer. Inspected packages/barocss-cad/src/iges.ts at actual Integration d71c50f46b45c12d023df870228e7bf55b14df85 exports types126/128, printable ASCII, millimetres/scale1, open/nonperiodic flags and no geometry transforms. Native Surface grid is [u][v]; serialized weights/XYZ vary U fastest. Parsing external records and rebuilding native editable geometry is a product capability, distinct from another independent-reader validation campaign.

## Proposed scope and ownership

Execute CAD2 owns a new native IGES import/parser leaf and bounded source demo under packages/barocss-cad/** and examples/cad-nurbs/**, plus additive index exports and README. Freeze exact API/error/report/source module paths, clean immutable parent, grammar/budgets and observable CLI before code. Reuse actual validateCurve/validateSurface, source serialization and compileCadModel; do not change the exporter, compiler, math kernels, old schemas or package/root registrations. Integration alone reconciles shared changes and adopts the exact delta.

Proposed importIGES(text,options) is not an available API yet. First profile admits the actual writer's126 Curve and128 Surface geometry family: ASCII S/G/D/P/T records, supported delimiters and Hollerith fields, mm/scale1, open/nonperiodic flags, zero transform reference. Require genuine directory/parameter pointers, counts, section/order/continuation consistency and finite represented numeric tokens. Unsupported units/scales/transforms/periodic or closed flags/other entity kinds refuse explicitly. No string-search-only comma split, silent flag dropping or fabricated topology.

Copy and retain the original admitted file text and declared metadata. Explicit caller import namespace/model name plus deterministic directory-based native IDs distinguish entities, including duplicate eight-character labels. Keep directory-to-native/parameter mappings and original labels. Native writer truncates exported labels to8 characters and String serialization canonicalizes negative zero: importer cannot recover full original native IDs, original source spelling, features/history or exported signed-zero bits without external authority. Report losses honestly; retain supplied represented coefficients rather than guessing missing originals. No implicit use of an export sidecar as file geometry authority.

Freeze raw byte/UTF16/record/token/own/allocation/work/source-output caps before execution. Suggested first count is1..16 entities within current native Curve/Surface admission; measure actual generated Source0 and full result envelopes instead of inheriting another operation's budget. Admit degree/pole/knot/domain/weight/net constraints using current actual native providers; refuse over-cap data before allocation. Decode128 U-fastest arrays back to native [u][v] once. Reconstruct whole Model, emit complete literal Source0 and cold compile to verify actual coefficient/domain/identity mapping. Generated Source0 is imported geometry, not recovered original author intent.

## One actual completion flow

One affected CAD library build plus one genuine API/file/source flow at a fixed native SHA:

1. Use actual public exportIGES on an admitted weighted quintic Curve and nonplanar weighted Surface, including two labels with a common8-character prefix and negative-zero originals. Freeze concrete allowed degrees/net/data through actual provider readiness before code; do not invent exporter acceptance.
2. Import the actual file bytes through the new public entry, validate native Curves/Surfaces, directory references and grid orientation. Compare coefficients against what the file actually represents; report original-ID/source-history/sign loss separately.
3. Make a real imported native pole/weight edit through existing public source editing APIs, save complete imported Source0, fresh compile/reopen and re-edit. Retain unrelated imported objects and accepted state after refusal.
4. A few meaningful malformed references/counts/numeric tokens, unsupported units/flags/transforms/entity and generated-capacity controls refuse without partial accepted output.

Record exact parent→child, original file/source pins, actual API/limits/loss report/build+run exits and first failures. Native completion, local adoption, editor/Loader consumers and current #674/#1254 qualification remain separate.

This first importer is geometry-only, not trimmed Faces/B-Rep/Solid, STEP import, arbitrary IGES conformance, assemblies, manufacturing/global-error/device parity or complete commercial exchange. Those original targets remain open under #539/#503. No external CAD kernel, new permanent Work/model/schedule, product push/PR/npm/deploy/release or broad suites/readers/archive/parity campaigns.

