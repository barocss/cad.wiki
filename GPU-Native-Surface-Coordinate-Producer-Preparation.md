# #1432 next native Surface domain/attribute/binding stage

GPU-owned preparation. The exact #1432 before-code freeze selects READY CPU
grammar/IR/lowering and Native CPU grammar stage is complete at2c1e057a/receipt6103876109; Integration adoption pending. Its execution/native/
adoption result is not inferred here. Original-domain producer, native binding,
frame/vertex attribute/program, pixels/lifetime and1049 consumer remain PLANNED.
Only this note is written; no product/API/build/flow/Git/browser/remote action ran.

## What the frozen compiler supplies, and what it does not

Frozen identifiers surface_u01/surface_v01 denote readonly dimensionless float
inputs with interval[0,1] in the DISTINCT native-surface-opaque-uv01-fragment-v0
profile. The new IR remains exact seven fields; its source is MATERIAL source,
not CAD geometry Source0. shaderId is not a Surface/native resource identity.
Lowering declares in vec2 v_native_surface_uv01. That declaration cannot create
an attribute, authenticate a domain or cause a linked native fragment program.

The compiler's range is a backend/producer precondition, not a native Surface
certificate. New IR cannot enter legacy MeshMaterialBinding, EngineUV catalogs or
the legacy evaluator by casting or adding fields. The old frame0 binding family
and uniform-only1049 path remain valid. No grammar/operator/evaluator wish list
is needed for this next data seam.

## Existing capabilities and actual minimum missing boundary

Existing public CAD compileCadModel(fullSource,{sourceVersion:0}),
surfaceDomain(selectedSurface) and tessellateSurface already supply a complete
Model, original knot-derived domain and D0 packet. Caller code can normalize its
Number pairs. The arithmetic is available and absence of a GPU export alone is
not a unique capability refusal.

Actual Render1049 asks for authored coordinate-varying opaque programs on
ORIGINAL native Surfaces, retaining native domain/ID/source and sampled versus
interpolated meanings. Existing GPU validatePreviewPacket checks finite2V raw
parameters but no source/domain/grid correspondence. prepareMesh returns no
normalized vec2 view. Native Mesh/Primitive shaders and VAOs supply only position
and normal. No existing source-qualified normalized native attribute/binding is
admitted by the native material/frame boundary.

Minimum candidate: ONE source-driven native Surface attribute producer, from a
complete geometry Source0 string plus actual Surface selector and explicit
sampling counts/revision. It compiles/selects, obtains the actual domain,
tessellates and derives normalized pairs in Number before Float32. It retains
full source/Model/domain/original packet alongside the derived view. This can
close the authority/data portion of the named1049 binding requirement after exact
selection/probe/freeze. It is not a general packet normalizer and does not by
itself make native binding or rendering ready. Keep this stage PLANNED now; do
not create another Issue merely because the compiler stage exists.

## Distinct identity/domain contracts to settle before producer code

1. Geometry source authority: full immutable Source0/sourceVersion0, complete
   compiled Model/mm, actual selectedObjectIndex/kind/SurfaceID and model.name.
   Do not extract a selected-only fake Model or reuse materialIR.source as CAD
   source. Retain source bytes/spelling/knots/weights/control/negative zeros.
2. Domain authority: actual surfaceDomain from that selected native object,
   original U/V endpoint bits and no packet-extrema/pixel/texture/world-bounds
   inference. Domain numbers are dimensionless native knot parameters, not mm.
3. Sampling identity: explicit countU/countV/derived revision, original Number
   packet generated from this same selected Surface, native parameters and
   vertex/index ordering. A packet ID/revision alone cannot authenticate an
   earlier source with the same IDs. Reconstruct/compare source+selector+sampling
   before reusing a caller packet; do not trust a mutable prepared DTO.
4. Qualified caller identity:1049/Viewer1369 inventory has documentId/revision,
   nativeFrame,bodyId,assetId/assetRevision,sourceFrame,modelId,geometryKind/ID.
   A Source0 producer authenticates its own Model/selector, NOT all TEN external
   document pins. Host/Viewer must join those against its current canonical
   source inventory. Keep source namespaces distinct when Model names repeat;
   neither body/source/document ID substitutes for the admitted GPU modelId.
   Freeze any explicit host namespace-to-source-model mapping rather than silently
   renaming native Model metadata.
5. Candidate binding: new material may target ONLY a currently admitted VISIBLE
   Surface whose source/domain/sampling identity matches. Curves, hidden entries,
   previous candidates and same-ID different source must refuse. Poses/camera/
   mmToSceneUnit do not alter parameter coordinates.

## Proposed bounded producer data and arithmetic

Freeze exact public fields/profile/error class before code; the previous private
prepareNativeSurfaceParameterCoordinates name is still a proposal. Input should
not accept arbitrary Surface, domain, packet extrema, callbacks or Read/prepared
objects. Own scalar/source guards and counts precede compiler/generation.

An existing-capability intersection can use source<=65536 UTF8/code units,
complete native Model1..16/selected degree1..5, countU/V2..64,V<=4096 and existing
packet revision0..2147483647. These need final Root selection. Model4 belongs to
the selected-Curve preview profile, not Surface source authority. No native/GPU
budget is widened by this proposal. Full native source constructor limits and
unsafe D0/triangle/normal refusals still apply.

Direct work is one full compile, one explicit domain operation, one actual
tessellation, then2V normalization conversions. Inherited native validations and
tessellation work remain real, not a zero-cost domain assertion. At9x9 the native
Surface tessellator samples81 D0 plus320 deviation probes=401; this is inherited
functional work, not performance or kernel telemetry.

Compute widths in Number: u1-u0 and v1-v0 must be finite positive represented
values. For each actual packet pair compute (u-u0)/uWidth,(v-v0)/vWidth; require
finite within[0,1] before Float32. No raw-F32 subtraction/clamp/heal; retain all
raw domain/U/V signs separately. Freeze canonical+0 normalized endpoints,
interior rounding/underflow and any no-collapse rule with a genuine source-based
witness. Do not substitute index fractions for actual normalized samples.

Actual CAD parameterAt uses exact endpoints, then
(1-fraction)*left+fraction*right. Packet order is U outer/V inner:
pairIndex=2*(uIndex*countV+vIndex). Normalize in this order; generic Plane lattice
order/UV has different meaning. Finite endpoints can still yield nonfinite width
or arithmetic cancellation, so this selected profile may refuse finite native
domains. Declare limitations rather than demand all original domains fit Float32.

Minimum inspectable producer output: copied source request/full Model/selector;
frozen copied original domain and packet; frozen original Number normalized pairs;
independently owned mutable Float32 normalized pairs/counts/bytes. Do not
implicitly freeze caller native authority or share mutable data across calls.
A later binding/upload must re-admit source and rederive, never trust mutated
returned Float32 or domain/source metadata. Native UV remains original parameter
data, not an automatically sampled texture coordinate layer.

## Binding/profile seam after producer

Material and geometry source are separate authorities. A future native binding
must source-reconstruct the exact new1432 IR, independently resolve bounded
declared uniform values/defaults/canonical+0, and bind its inputs to the admitted
producer identity above. There is no public new binder in1432. Existing legacy
validateMeshMaterialBinding must continue refusing this new IR. Reuse safe private
uniform logic with explicit profile validation; never override a validator or
accept an unchecked IR/source+domain shortcut.

Choose an explicit new companion or frame/profile version before consuming
coordinate material data. Do not silently widen PrimitiveSceneFrameV0.materials
or MeshMaterialBinding. Shader source/IR, uniform values, native source/selector/
domain/revision/counts and qualified target are independent cache/invalidation
inputs; shaderId alone is insufficient. CPU declaration cannot certify renderer
compatibility, device limits or Surface field availability.

Errors need a frozen phase mapping: descriptor/source/count budget; actual CAD
compile diagnostics; missing/wrong-kind selector; native domain/tessellation;
finite ordered width/normalization; Float32 representation; wrong profile/ref or
uniform value. Preserve actual Error/code/cause and source UTF16 offsets.
Do not borrow compiler IR or generic EngineUV error labels for every geometric
failure or manufacture a cause on a local numerical check. Refusal must leave
prior source/domain/packet/material/frame/views and saved intent unchanged.

## Resource arithmetic is proposed, not allocated

Normalized vec2 consumes8bytes per vertex:648bytes for81V;32768bytes at4096V;
four Surfaces add131072bytes. Existing maximal native geometry583728bytes plus
this view gives714800bytes; four bound Surfaces would have16 geometry/attribute
buffers instead of12. These are NEW-profile planning values, not current native
allocation budgets or successful resource observations.

Future backend supplies a matching vec2 vertex attribute and out/in varying,
actual trusted new fragment variant and existing native lighting/gamma/opaque
semantics. Freeze descriptor/layout/precision, per-Surface ownership, cache keys,
steady/candidate peaks, new firstmount and update/recovery1334, terminal loss and
cleanup before code. Do not add hidden buffers to uniform/Curve/Shell paths.
Compiler input[0,1] versus perspective-interpolated hardware values requires an
explicit fragment range/rounding policy and real shader/pixel checks; Number
normalization and a varying declaration are not that proof. Fragment input is a
sampled interpolant, not exact native D0/D1/inverse-query evaluation.

## ONE future genuine acceptance flow and readiness split

Use the existing complete nonunit Source0 from owned area-revision1 fixture:
Modelplane_original/Surfaceplane_nonunit, U[-3,7]/V[2,5],2x2 degree1/1 controls,
238bytes/SHA25656985f37e763f01325ac7e91ba2cf251accfa92efad9e5200b8619dc58545dc8.
Full document4187bytes/SHA256
6f35abeed85c7743e69fd2ec98f099cb325f14a55b2a9bddffb90afbe6a8652f
remains caller provenance; the producer receives the complete asset Source0,
not a fabricated packet or a selected-only rewritten source. Control Z=-0 stays.

After exact producer selection: ONE source/emitted/DTS/source-file/cold CPU flow
compile/select/domain/9x9 packet -> normalized Number/F32 data; independently
known endpoint/midpoint/order/width mapping, full source/native signs/IDs/UV,
count/648byte/copy checks. A legitimate same-ID original-source edit rederives
domain/samples rather than reusing stale packet/coordinates; one wrong selector/
source/width/count/reflection refusal preserves accepted files/data. Freeze
actual controls and error precedence before execution, not guessed case counts.

That CPU receipt can qualify the producer portion only. Native binder/frame
compatibility needs its own source/profile/reference/default/range flow; actual
native attribute/program/gradient pixels/firstmount/update/loss/disposal need the
permitted original target after policy recovery and proof-port owner release.
Viewer/Render then owns TEN pins, saved display context/material mapping/source,
accepted-state eligibility and Save/Open. No alternate host/tool/origin bypass,
native domain from arbitrary extrema, EngineUV cast or public-normalizer claim.

Current status:1432 compiler SELECTED READY/Root execution in progress; native
source-domain producer and binding are concrete NEXT PLANNED boundaries with
before-code decisions still open; renderer/consumer are PLANNED with actual
missing gates. No new Issue, permanent Work or ready producer availability
invented. Continue owned source/compiler authoring through actual frozen stages,
keeping uniform1049,1018/1019,1391 raw and original graphics refusals separate.

## #1434 READY source-qualified native Surface UV01 geometry CPU

[Issue1434](https://github.com/barocss/barocss/issues/1434) now freezes [[GPU-Native-Surface-UV01-Geometry-Selected-Contract]] before code: original complete Source0/Surface selector -> actual domain/D0 packet -> copied original native authority and normalized Number then owned Float32. Actual probe238B/U[-3,7]/V[2,5]/81V128T/648B confirms existing arithmetic; unique newseam source revalidation/identity/domain/data boundary for1049, no arbitrarypacket normalizer. Parent646ab8ee91a23cb762fb4d54f948cdde7c2c3585. FOURisolatedGPU/example paths/root+disjointworkers. No1432runtime dependency;119+2nativeexports121. Binder/frame/attribute/link/GL/consumer/publication remainPLANNED. Old plannedproducer decisions are superseded only by this exact selectedCPUcontract.

## #1434 native source-qualified coordinate producer complete; adoption pending

[Native receipt6103962663](https://github.com/barocss/barocss/issues/1434#issuecomment-6103962663): accepted646ab8ee91a23cb762fb4d54f948cdde7c2c3585 ->clean d6c3392b512d61d66c5ea7831ac2a5b1f23c0dcf, EXACT4paths. FIRSTbuild0/915KiB; FIRSTflow1 exampleSource0exponentSyntax/sourceExpected]/span124..125; decimal-onlyauthoringrepair, SAMEflowretry0/12adm40refuse/52parentcalls/get0/reflection2/8cold/121exports/source271. GenuinecompleteSource0/originalnonunitdomain/Number-before-F32/fullnativeModel/siblings/signs/same-IDsourceedit/maximum64x64/32768B/fullModel16/copies/file-retention andactualnative/source/width-refusals passed. ResultSHA2b19a8002c60e54e850f9b4c124c165626d3cc18dda51d7bb7b3a698f95dd1e5. ImmutablehandoffonceIntegration+actualRender1049. This independentparent lacks1432; serialadditiveadoption must preserve1432index/README additions. Compiler andproducer are separate qualifiedCPUstages; no nativebinding/frame/attribute/link/pixels/loss/consumer/publication. Next [[GPU-Native-Surface-UV01-Binding-Preparation]] describes real remaining source-to-material seam without claiming availability.
