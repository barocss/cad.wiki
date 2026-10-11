# Complete-source Line width Face intent

Status: **prototype-integrated native API/source/file function; actual consumer use separate**. #1417 immutable parent `7ec31c6c53d8489e9aa1bcac7f776af0b0bfaf95` → initial `c1b22a1bf2baae464cfba87fecaf71c7bc3f5c80` → clean native `6817bbaefc5eb9861206cce0c47f0ce07abbd948`. Exact local adoption is `07dcddff5794734f37a2f5a1416c55ea860fba1a`. GPU and Loader received native and integrated availability once each; actual consumer use is separate.

## Public usage

```ts
import {
  buildSourceLineWidthFace,
  validateSourceLineWidthFace,
} from '@barocss/cad';

// Keep your complete original Source0, including unrelated objects.
const request = {
  source: originalSource,
  sourceVersion: 0 as const,
  curveId: 'original_line',
  widthMM: 5,
  options: {
    lowerCurveId: 'width_lower', upperCurveId: 'width_upper',
    surfaceId: 'width_surface', loopId: 'width_loop',
    boundaryCurveIds: ['width_b0', 'width_b1', 'width_b2', 'width_b3']
      as [string, string, string, string],
    face: {
      faceId: 'width_face', evaluationId: 'width_evaluation',
      resultIdPrefix: 'width_result', orientation: 'forward' as const,
    },
  },
};
const face5 = buildSourceLineWidthFace(request);
const face8 = buildSourceLineWidthFace({...request, widthMM: 8});
const report = validateSourceLineWidthFace(face8);
```

The actual native example's original_line is a unit-weight degree1/two-pole Line from `[0,-0,0]` to `[100,0,0]`, knots `[0,0,1,1]`, inside the complete original source with an unrelated weighted Curve and nonplanar weighted Surface. The usage outline follows that executed request; this documentation edit ran no additional API flow. Width changes rebuild from the same original Line and Source, not the previous generated Face.

Runtime API also exports SourceLineWidthFaceError/SourceLineWidthFaceDiagnosticCode; types are SourceLineWidthFaceRequest/Options/Report/Result. Validation rebuilds once and compares whole owned data, returning Report only. It is not a public JSON codec.

## Authority, units and ownership

Request has five fields source/sourceVersion/curveId/widthMM/options. Options have six fields including the existing nested Convex Face options. Result has seven fields request/originalModel/originalCurve/ruled/face/bindings/report. Original source spelling, signed values, IDs and unrelated siblings stay in originalModel/request.source. Ruled source/Model3 and Convex source/Model5 are separate full actual child receipts; do not claim original siblings belong to these derived Models.

References are qualified by retained source/model field path plus actual Model.name. Equal Model names across contexts are valid. Bindings retain actual original World Curve, generated support/boundaries, UV pcurves, edges, Uses and orientation. Native geometry source encodes geometry; complete authored request/options and fresh reconstruction restore Face topology/orientation. Do not infer topology from face.source alone.

World units are mm. Centered width uses Y±widthMM/2 with Z0; positive X is the only initial Line direction. A Face is not an extruded Shell/Body/Solid or a constant-distance arbitrary curved offset. Direct calls are compile1+ruled1+boundary4+Convex1; retained child work and whole validator reconstruction remain separate from those seven direct delegations.

## Actual limits and refusal

Selected Line: literal unit weights, degree1/two poles, positive-zero `[0,0,1,1]` basis; Y/Z numeric0, positive X span≥1e-6, coordinates±10000. Width finite1e-6..10000; represented upperY−lowerY must equal requested width. No rotation/normalization/snap/clamp or unrestricted workplane/offset claim. Existing Convex affine arithmetic can refuse otherwise admissible scalar inputs; preserve actual FACE cause.

Complete original Source≤262144 UTF8/code units and Model≤16 remain unchanged. New compact authored request≤1MiB, result≤2MiB in both UTF8/code units; wrapper owns1M/depth64/array8192/record64/key128/string262144 guards. Duplicated retained occurrences count. These are refusal caps, not an all-parent-fit theorem. Actual valid200640B Source produced an escaped1201034B request and refused FILE. Genuine Source overflow refused BUDGET. Result2MiB overflow was explicitly not exercised; do not fabricate a witness.

## Actual native evidence

[Author receipt](https://github.com/barocss/barocss/issues/1417#issuecomment-6103575661): first build0/flow1 called an internal JSON parser as a public barrel export; eleven partial files/full runtime/logs preserved. Demo-only source bridge repair leaves public provider unchanged. SAME retry1 affected build and one source/API/file/cold/owned/public flow passed0/0.

Actual width5 forward→only width8 forward→separate width8 reverse, original+Ruled+Convex source cold equality and full authored strict-parser rebuild passed. Forty-two refusals include eighteen owned controls (sixteen mutations plus cycle/sparse), getter0. MAIN request1026B/result23653B UTF8;52 outputs,193 actual CAD source inputs plus one virtual bridge,388 runtime files and compiled JS/types hashes retained. The demo uses an unchanged private parser through a source-only bridge; no public saved-result codec or installed compiled demo is claimed.

Function flow: `node examples/cad-nurbs/source-line-width-face-demo.mjs --source <fresh-output>`. Preserve prior successful/failed evidence; no optional replay for this manual update. Source availability, exact serial adoption and target consumer execution remain separate. #531/#533/#534/#536 retain arbitrary frames, graph persistence, extrusion and general offsets. Current #1254/#674, numerical/global topology/performance/device quality and release remain unproved/deferred; no npm/publication authorization.
