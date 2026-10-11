# GPU source and Material language roadmap

Direct human language request; source/compiler authoring proceeds independently of unrelated graphics consumers. Owner GPU maintains grammar/IR/trusted shader/provider contracts; CAD owns dimensional construction/native topology, Render/Viewer owns saved intent/node/TEN/history/adoption. Current source is authoritative; no external syntax imported. Preserve interaction1443 and light-object1445 scope.

| Deliverable | Actual existing provider | Current implementation stage / missing gate |
|---|---|---|
| Typed/unit parameters | Material float uniforms declared min/max/default, typed float/color locals; Scene0/1/2 literal lengths and Source1 explicit degree rotations | Typed dimensional scene parameters and unit arithmetic PLANNED. Exact length/angle/dimensionless units, original source, range and display conversion once must be selected. No reinterpretation of old numbers. |
| Calculations | Material scalar +/-/*/literal division, color/scalar mix, eleven builtins including smoothstep/pow; Source2 explicit scale | Material existing source capability; scene expression generation PLANNED and needs real refused input/control, dimensions, canonical IR and source-mapping contract. |
| Reusable pure functions | Builtins and16 inline locals already work; actual two-local U/V reuse-control accepted; parameterized @fn refused | READY1454 selected narrow expression sugar into existing IR, original source retained. No general function system. See exact selected contract. |
| Conditional generation | No generation statements; existing nested mix/clamp composes continuous values | PLANNED bounded constant generation conditions with all branches checked, reachability, collision/source ranges and generated IDs. Material discrete value choice separately planned, continuous mix already available. |
| Finite loops | Scene32 objects, source4096 ASTnodes/65536tokens, Material256 expanded work already bounded | PLANNED fixed integer count/end semantics and nested product caps before expansion. Stable source/index IDs separate from native topology; no while/recursion/data-dependent creation. |
| Material vector calculations | Existing distinct linear RGB color type/hex/rgb, scalar calculations | PLANNED vec2/3/4 scope and operations/component ranges/zero normals/type compatibility; color is not general vector authority. |
| mix and smoothstep | Existing typed scalar/color mix; literal ordered smoothstep edges/reciprocal<=1000, canonical expansion | Existing native/adopted source capabilities reused. No duplicate card. Actual GL qualification follows selected consumer. |
| Noise | Existing explicit sin/cos waves | PLANNED exact algorithm/seed/domain/range/precision/derivative/work, no CPU F64/GPU F32 bit-parity claim. Need actual requested source failure before one bounded issue. |
| Texture sampling |1184 generic CPU texture catalog/companion; language no sampler expression | PLANNED source resource IDs/colorspace/UV/sampler stage/derivatives/copies/dimensions/filter/mips/errors plus actual texture/frame lifetime; generic catalog is not native sampling support. |
| Material functions/layers | Existing builtin/locals/nested color mix; READY1454 pure float functions | Opaque named composition/layer sugar PLANNED after concrete need/control. Separate BSDF/alpha/pass/depth/PBR, no layered physical claim. |
| Value selection | Existing continuous scalar/color mix/clamp | PLANNED discrete comparison/selection semantics/range join/both-side type/work admission; no fake lazy unavailable texture branch. |

## Provider and compatibility stages

1432 nativeUV grammar,1434 full native geometry,1439 binding,1441 reflective cause ownership and1449 trusted shader strings are CPU native/code adopted separately.1449 native50b2ce8b/adoptff21085e, root6104449193. Attribute2 upload/program/frame/TEN/pixels/loss/resources remain missing; original denied52215 is not retried. Generic Engine evaluator1331 has its actual existing profile set; nativeUV evaluator is not claimed. Scene Source0/1/2 are literal ranged source families with distinct opt-in schemas/profiles, not native CAD generation. Original native F64/control/knot/rawUV/IDs stay separate from derived display/F32 buffers.

## Exact future gates

Before each selected implementation: actual accepted/rejected authoring source and existing composition control, all-state duplicates, exact syntax/types/units/IR/version/profile/frame/identity/copies/work/error/compatibility plus one acceptance. Then native implementation, affected build and ONE source/API/file/cold flow; immutable clean parent/head/result receipt to soleIntegration/actualconsumer once. Adoption does not prove linked shaders, rendered pixels, editor/history or publication. No broad campaign/version publication/newWork/kernel replacement.

One1454 acceptance uses independently authored U/V formula expansion, typed declarations and actual fresh reconstruction. Later conditional/loop acceptance must prove stable generated IDs and bounds at source IR before rendering. Texture/noise/layers each need their own exact selected provider; specifications are PLANNED until those actual dependencies and source controls exist. General records/dynamic arrays/imports/BSDF closures deferred.


## Prepared1456 — named palette return after actual1454 adoption

New [1456](https://github.com/barocss/barocss/issues/1456) / [[GPU-Material-Color-Return-Functions-Selected-Contract]] is PLANNED pending actualaccepted1454 parser/provider ancestry, not unrelatedgraphicsconsumers. Genuine native1454public probe accepts manualcolorlocal+twoU/V palette blends but @fn tint(t:float(0,1)):color(mix(#203040,#FFEEDD,t)); refusesTYPE Function result requires float UTF16[46,51]. This is one bounded authoredreturnkind reuse into existingcolor/mixIR/lowerer, no newkernel/export/IR/profile/budget/layer. Exact three futureownedpaths, sameonefloatparam/eightshareddefinitions/256work/depth16/nocapture/noauthor-bodycalls, originalsource/diagnostic/type/copy compatibility and one futuremanual-equivalent source-emitted-file-cold flow frozenbeforecode. No nativeimplementation oravailabilityclaimed beforeaccepted1454 dependency. READY1455pairedBodyexample continuesindependently.


## Actual1455 adoption / maintained next source specifications

Rootadopt [6105318419](https://github.com/barocss/barocss/issues/1455#issuecomment-6105318419) confirms actual6b86e45e exacttwo native8f4377ae blobs, parent515+1454adoptb1ee ancestry. No passedgates replay; CPU12Faces/groups/qualifiedray remainsseparatefromactualGL/Viewer1446/Root/editor/publication. READY1456 compilerimplementationnowusesacceptedb1ee provider (FIRSTGPUbuild0/933.1KiB; actualpaletteflownotyetrunatthisspeccheckpoint).

[[GPU-Scene-Typed-Parameter-Preparation]] deepens scalar/scene-length/deg proposals and origin-range/unit/copy/capacity decisions. ActualexistingSource2literalSphere/Torus .25sharedcoefficientcontrol accepts; proposedparameterdeclaration refusesUnsupportedscene UTF16[33,34]. Alternateproposedsyntaxnotfrozen/Sceneparametercodeunavailable. [[GPU-Scene-Bounded-Generation-Preparation]] freezesnothingbutlists precisefinitecount/branchall-check/cumulativebefore-expansion/generatedID/provenance/coldflowchoices; no runtime/nativeCADgenerationclaim. Existing [[GPU-Engine-Textures]] nowrecordsactualCPUcatalog/isolatedunqualifiedrenderer and authoringsamplerresource/UV/colorspace/work/lifetime gaps/onefutureacceptance; no duplicated1184card, nativeUVtextureavailability ornewshaderkernel. These are meaningfulpreparedspecifications while actualconsumer/providergates stayseparate, nottimerbacklog.


## Native1456 color-return source complete

[Receipt6105349229](https://github.com/barocss/barocss/issues/1456#issuecomment-6105349229): cleanacceptedb1ee4444->50cf5b70, exact3frozenpaths. FIRSTGPUbuild0/933.1KiB/syntax0/ONEnewactualpalette source-emitted-file-supportedCPUeval/nativebinding/coldflow0:26adm30ref/get0/reflection2/128exports/8cold/source276. No failure/repair. Sameonefloatparameter/colorresult intoexistingIR/lowerer/linearcolor, floatbranchunchanged; shared8/256work/depth16/nocapture/noauthor-bodycalls. Publicbarrel/manifest/leafDTS byteexact (SHAb10d863c). Oldfloatmessage Float expression required[68,73] observedfrombothsavedactualdiagnosticrows byread-onlyaudit, not anewgate orflowassertion. ResultSHA36de0596cd4be8c6f6a318d6dde85744ee25e4cbd4299a9282ae8ad583f4cd61, exactimmutable-handoff.json evidence-material-color-return-functions-gpu; testedfilescommittedunchanged. Oncehandoff soleIntegration+actualRenderMaterial1049/1029 acceptedbydeliverytools. Adoption/consumer/nativeevaluator/link/frame/TEN/pixels/lifetime/publication remainseparate; nativebindingselected, no1449shaderstage or1454/1455gate replay.

NextownedSceneparameter/sourcegeneration and existing1184authoredsampler preparations retainactualliteralcontrol/refusedproposedsource, exactmissingversion/AST/units/originmapping/work/copies/providers and futureacceptance. No code/readinessinvented forunselectedScenegrammar or12FaceRenderer1446. No Root/lock/static/policy/host/paused629/releasechange.
