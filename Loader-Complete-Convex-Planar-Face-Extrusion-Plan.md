# Loader complete saved Convex Planar Face extrusion — planned

Tracked Issue: https://github.com/barocss/barocss/issues/1436

현재상태: native1433 adoptedfd0def8e/leafcc70128c 확인, 소비자author와 실행계약 미선정/함수UNRUN. 아래초기계획과 최신availability를 함께 유지한다.

# Complete saved Convex Planar Face extrusion reader — PLANNED

## 실제 입력과 authority

Native CAD1433는 `6817bbaefc5eb9861206cce0c47f0ce07abbd948`→`6eff873bbd1a6ae39ab03d26a83353c50b886925`의 4경로다. 공개 `validateConvexPlanarFaceExtrusion`은 전체 입력을 다시 구성하여 Object.is로 비교한 뒤 Report만 별도로 반환한다. 원본 native Result는 `request/translation/walls/shell/bindings/report`의 정확한 6필드다. Request는 전체 ConvexPlanarFaceResult인 `face`와 `options`다. Options는 `evaluationId/resultIdPrefix/distanceMM/direction`이다.

전체 ConvexFace 10필드, translation의 원본·이동점·actualOffset 12매핑, full Ruled wall 4개, 전체 ClosedExactPatchShell 6필드, source-qualified asset6/pair12/pair proof12를 유지한다. Shell은 Face6/Edge12/Vertex8/link8/cornerArc24/global free boundary0의 실제 incidence 자료를 유지한다. geometricValidity not-certified와 solid/embedding/volumeCertified false를 그대로 유지한다.

`unit2x2`는 unit-weight 제어점 배열 2×2와 degree1/1·[0,0,1,1] basis다. 실제 사각형은 X0..100, Y−2.5..2.5, Z0으로 **100×5 mm**다. 양 native domain은 [0,1]이다. natural forward Face의 +Z 이동 거리만 10→12 mm로 변한다. 원본 전체 Face와 나머지 Options는 두 request에서 같다. report의 5000→6000 mm³는 axis-product 진단 DATA이며 volume 인증이 아니다.

## 선택한 원본 4개

| 원본 | 역할 | 바이트 | SHA256 |
| --- | --- | ---: | --- |
| main-distance10-result.json | 전체 양성 | 332685 | 1ff948f635cbff5925c08e79d728f30e1a62d7a2ebd6c1f02d96bdf5ab08334b |
| distance12-only-distance-edit-result.json | 전체 양성 | 332621 | 87e6cd2e9ae443adf1e0ed551244f8e06284d4dce652c49ebf60cba74da9d919 |
| main-distance10-request.json | request DATA | 12129 | 2307a854d42bb8f6a5cc738416133241ec7e73ac8ff7e1e79978af0293173f05 |
| distance12-only-distance-edit-request.json | request DATA | 12129 | aede968d1f0c38339f2931d9f220d8c77f73a0735723a9bc99d4a2c4620f9809 |

합계 689564바이트. 원본은 `evidence-direct-face-extrusion-cad2/demo-output`이다. Manifest와 실제 바이트의 SHA가 같다. handoff의 runtime resultHash는 별도 필드이므로 raw 파일 SHA로 대체하지 않는다. upstream width wrapper와 authored cold Face recipe는 DATA다. 전체 Face나 extrusion 입력을 대신하지 않는다.

## 좁은 Loader 준비와 제품 제안

선택 전에는 실행하지 않는다. Root가 실제 adoption, immutable author, clean baseline, map, install, DIST 없음과 before-code Issue/Wiki를 먼저 고정한다. supplied handoff는 adoption pending이다. 새 parent와 실행 수용은 아직 선택하지 않았다. Root가 중복 이슈를 확인하고 기존 또는 새 카드를 선택한다.

작은 private flow 제안: 두 원본을 strict decode하고 A/B·actual report를 독립 복사한다. Matching whole validator는 각 A에 한 번만 호출한다. full native와 actual report 및 원본 signs/ref를 비교한다. B-only mutation은 native에 제출하지 않는다. signed native-only 저장/같은 프로세스 codec reopen은 native0이다. native 거부 후보는 실제 translation.vector[2], walls[0].source, report.quality.solid의 단일 변경 3개다. 최종 Root 선택과 before-code 고정 전에는 recipe나 expected error가 실행 증거가 아니다. 작은 기존 7 codec controls만 제안하며 producer의 넓은 거부 campaign을 재실행하지 않는다.

한도는 native result UTF8/UTF16 **4MiB**, request **2MiB**, ownValues **1M**, depth64/record64/array8192/key128/string262144, 각 Source262144/Model16이다. 구형 2MiB codec을 그대로 사용했다고 4MiB native family 수용을 주장하지 않는다. 필요한 dedicated codec은 기존 strict 알고리즘을 고정하고 raw/canonical family4MiB만 별도 before-code 측정한다. 기존 codec이나 request/native provider 한도를 넓히지 않는다.

공개 제품 제안은 optional `convex-planar-face-extrusion` leaf의 parse/read, 반환 `{native,validationReport,profile,sourceText}`다. supplied native와 실제 반환 Report는 독립 mutable copy다. 공유 가능한 것은 깊게 동결한 profile뿐이다. codec 실패와 실제 NATIVE cause를 보존한다. renderer/URL/math/edit API는 없다.

범위 제안은 **10경로**: SDK+codec2, package+README2, verifier+typed consumer2, 원본 DATA4. Source before build, actual emitted JS와 strict published DTS, 별도 PID saved-file reopen은 미래 공개 완료 조건이다. Root가 이후 정확한 public count/한도/control/parent/문구를 게시해야 시작한다. 이 제안에서 이슈·Wiki·제품·실행파일을 만들거나 함수·빌드·브라우저를 실행하지 않았다.

**STATIC STOP. 새 수용·Solid·Boolean·Body·범용 Face/offset·GPU 인증을 주장하지 않는다.**

## 실제 의존성 및 시작 조건

Native publicleaf blobcc70128cbf2a52daf0f9ad027f301bf6435be91c/36404B/SHA779af963ff609c8037838e70bd3ec0281c7d2beecba0f601b369c35cbe76a496; runtime4+publictypes4 source availability only. Exact local adoption and clean executable author are still unselected. Start requires actual adopted/native author with exactkernel+publicexports+completeinheritedproviders, clean alltrackedSHA/currentALLmaps/fullREADME, Node22offlineinstall, ownDISTabsence, authentic4pins and measuredprivateFIRST, then finalpublic Issue+Wiki freeze. General3D publication and current1254/674 UI·SaveOpen·recovery are separate, not adoption prerequisite.

## 예정 API와 정확한 소유 경로

Proposed optional @barocss/cad-interop/convex-planar-face-extrusion, parseBaroCadConvexPlanarFaceExtrusion(text:string)/readBaroCadConvexPlanarFaceExtrusion(input:unknown), Read4 native/validationReport/profile/sourceText; ReadError/DiagnosticCode6categories proposed. Actual report schema barocss-direct-convex-planar-face-extrusion-report/version0 aftersafeCopy. Complete six rootfields request/translation/walls/shell/bindings/report only. Exactmessages/profile, rootmissingfield and publiccounts are frozen later. No directextrusion operation invocation or privateFaceRecipe parser is added to the public reader.

All10 paths under packages/barocss-cad-interop:

1. src/convex-planar-face-extrusion-json.ts
2. src/convex-planar-face-extrusion.ts
3. package.json
4. README.md
5. examples/convex-planar-face-extrusion-native-verify.mjs
6. examples/convex-planar-face-extrusion-native-contract.ts
7. examples/convex-planar-face-extrusion-native-data/main-distance10-result.json
8. examples/convex-planar-face-extrusion-native-data/distance12-only-distance-edit-result.json
9. examples/convex-planar-face-extrusion-native-data/main-distance10-request.json
10. examples/convex-planar-face-extrusion-native-data/distance12-only-distance-edit-request.json

SDK2/verifier1/typeDATA5 disjoint agents; Rootmetadata2/actualFIRST/gates/fileaudit/Gitserial. Integrationsole develop/root/lock/policy; no CAD/helper/oldcodec/barrel/dependency/peer/version changes. Preserve allactualparent maps, addsingleoptionalroute and exactmeasuredREADME suffix.

## 완료 기준과 순수 DATA 경계

Afterfinalselection, publicsource-before-ownDIST and actualpublishConfigJS flows each6primary+realnewPID2=8positive, exactlyfrozennativecontrols3+codec7+publicearly5=15refusals/23attempt11eligible/15primary+1child mutablepairs0 proposed. Directcounts distinguishedfrom real internalreconstruction. Privateproposal2positive3native7codec/5matching/4successfuldecode11copy/all7decode15copy/2sameprocesscoldzero-native is UNRUN; actualerrorclass/cause/earliestquota phase captured FIRST, unexpectedoutcome stops withoutalternativemutants. Matchingvalidator REPORT-only returnedreport independentcopy, fullsuppliednative retained. Caller/native/report/sourceText/profile/-0/full6SourcesModels5/12pairproofs/12translationmappings and all4pins/cold2files unchangedaftereachrefusal. Typedconsumer literalcaps/readonlyprofile/actualnativepublictypes; strictselectedpublishedDTS/noownsrcfallback; 5affectedgates; complete saved-artifact source-emitted semanticObject.is/filehash audit, exactownednativeparent→child/ONE674/exactlocaladoption thenboundedclosure. Renderer proof is not part of this CPUreader.

Stored18directdelegations and ShellchildSourcecompile24/Facevalidation24/boundary24/reversal12/observations36/CurveD0+D1each72 are authorDATA, not no-kernel telemetry. BottomUVtranspose is actualnativechartauthority, not newLoaderparameterconversion. Natural2×2 unit-weightcontrolnet is not a2×2mm rectangle; MAIN100×5mm/diagnosticvolume5000→6000 remainsuncertified. Request/result validenvelopeoverflow remains UNTESTED by nativeauthor; Loader quota controls cannotbe called producer-valid overflow proof.

## 중복 확인과 진행 정책

CanonicalALLstate Loaderextrusion search found onlyclosed olderBoolean/graph/propertycards937/928/936/914/919/905/920/913/910. LoaderConvexFace search empty; exactconvex-planar-face-extrusion in:title,body found CADproducer1433 only. OlderBooleanShell/qualifiedBody/wholeWidth1417 readers have anothernativeinputschema and cannotadmit thiscompleteResult6 by cast. This card preplans a real futureconsumer whileadoption ispending; no remoteproductpush/PR/npm/deploy/release, packed801HELD, newpublic/privateLoaderfunctions UNRUN. Rootmanages Issue+Wiki/roadmap; Planner receives creatednumber/title and majorresults only.

## 실제 native availability 갱신

Native1433는 exact Integration **ee28a1a7692650877e2359ddfac22a423d46c0cc → fd0def8e1a2c55ecfa66daf5116347c37185ba4b**에서 사용가능하다. RootpureGit가 native6eff873b와 adoptedleafcc70128c/36404B/SHA779af963... byteexact 및 runtime/type publicnames8을 확인했다. 위 최초제안의 adoptionpending 문구를 갱신한다. 소비자executableauthor/codec/전체Result reader/source-emitted/DTS는 여전히UNSELECTED/UNRUN. Nativeauthor의 실제build/flow와 Renderer/Loader 사용 증거를 구분한다. 외부1436-source-availability-audit.json; 입력원본4pins689564B/whole2/requestDATA2 unchanged. 정적계획 검토5157B/SHA10c2c4214ed4e70f779d96b004acec57bc2ba484a77726b9d7c8fdf8cd683450.
