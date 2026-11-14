# #826: 저장 자료의 최대 stretch 위치

기준 측정 소스: `afd0b8d8b3d26299132f70c492bb9a56b4b07ce4`. 저장된 22 raw 파일의 byte 길이와 SHA256을 확인했다. 모델·World·projector·독립 참조 재실행은 0회다.

## 위치

| iterations | peak step / time | edge / endpoints | endpoint roles | edge extension | 같은 frame 전역 volume error | 해당 edge tet 최대 volume error |
|---|---|---|---|---|---|---|
| 8 | 122 / 1.0166666666666666s | 263 / [59, 64] | middle-unpinned, middle-unpinned | 0.30226105224717825 | 0.13332469232818212 | 0.038566937563244405 |
| 16 | 121 / 1.0083333333333333s | 263 / [59, 64] | middle-unpinned, middle-unpinned | 0.32889797158957035 | 0.11125288742951001 | 0.029707759741121543 |

endpoint의 rest/current 좌표·raw offset/24-byte hex·pin/top/middle 역할, exact 계산 tie와 상위 8 edge, 연결된 모든 tet의 같은 시각 signed volume은 JSON에 있다. 두 profile 모두 각 peak 시각에서 같은 edge/tet를 비교했다.

- iterations8: step122, donor edge263, exact 계산 tie [263]. 저장 peak와 계산 peak 차이 0. 첫 edge gate 실패는 저장된 step106다.
- iterations16: step121, donor edge263, exact 계산 tie [263]. 저장 peak와 계산 peak 차이 0. 첫 edge gate 실패는 저장된 step100다.

## 판정과 한계

기존 후보16의 **NO_GO**를 유지한다. 저장된 CPU 판정은 별도로 기록했다. volume error가 줄었다는 사실이 stretch 기준 통과를 뜻하지 않는다. 이 위치 분석은 원인, 새로운 법칙, material calibration 또는 다음 모델의 GO를 입증하지 않는다.

JSON: `/tmp/physics-826-soft-strain-localisation.json` (111427 bytes, SHA256 `296126c12b1ff0884aceea38a7876f86111d009dcdc33af255d12375fa84440f`).
입력 manifest SHA256: `80b971fb0caeb1dbefd0d676123375ce2fb92c70cfe399936d2251ab9f2a4675`.
입력 report SHA256: `fbf8c222bc6337b07f9062706480edbecdc0739bab33c4fed4e65c892ba8f425`.

## 다음 모델 계약의 필수 소비자와 시작 조건

기존826의0.4m/0.2kg 압축·복구 프리뷰를 유지한다. 같은125node/384tet/604edge와 고정면·plane 시간·단위·원래25% 신장/20% 부피/복구/비용 기준을 사용한다. 다음 질문은 정해진 재질/제약 모델이 이 중간층 edge의 국소 변형과 부피를 동시에 만족하는지다. 정확한 법칙·독립 예상·오류·실행 한도를 먼저 선택한다. 현재 위치만으로 원인이나 대체 모델을 확정하지 않는다.16→32반복·stiffness 검색·strain clamp로 조건을 우회하지 않는다.

새 모델의 whole480steps/4s, 모든node/tet/edge 검사 외에 node59·64와 incident tet138/140/235의 같은 시각 값을 반드시 보존한다. peak121/122와 최초 기준 실패100/106은 기록을 찾는 시각이며 새 초기 상태가 아니다. 이후 입력은 원래rest fixture에서 시작한다. candidate AFTER를 예상 초기값으로 쓰거나, 이 edge만 통과하면 전체 기준을 통과했다고 표시하지 않는다. 공용 soft1003–1006은 실제 전체 모델GO와 공개 계약/필요코드반영 전까지계획이다.

## 완전한 저장 자료 관찰

아래JSON은 저장된 raw의 관찰 자료이며 새로운 World 실행/솔버 참조 인증이 아니다. 원래native4dcd457c와소스afd0b8d8는그대로 유지한다.

```json
{
  "format": "soft-budget-saved-strain-localisation-v1",
  "savedDataOnly": true,
  "modelCalls": 0,
  "worldCalls": 0,
  "projectorCalls": 0,
  "providerImports": 0,
  "referenceReruns": 0,
  "causalClaim": false,
  "newLawProposed": false,
  "nativeMeasuredHead": "afd0b8d8b3d26299132f70c492bb9a56b4b07ce4",
  "nativeVerdictRecorded": "NO_GO",
  "rawInputsAuthenticated": [
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-positionsM.bin",
      "file": "raw/mesh-positionsM.bin",
      "type": "Float64Array",
      "elements": 375,
      "bytes": 3000,
      "sha256": "e9c804b40814408911277de23b0ea38e74083d51f9389baad0416b2f01a22ea6",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-massesKg.bin",
      "file": "raw/mesh-massesKg.bin",
      "type": "Float64Array",
      "elements": 125,
      "bytes": 1000,
      "sha256": "16ce8ecc2c31f15e36e10fb448d1461c0afc0bc42bf99c3afba80cdbefbff267",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-tetrahedra.bin",
      "file": "raw/mesh-tetrahedra.bin",
      "type": "Uint16Array",
      "elements": 1536,
      "bytes": 3072,
      "sha256": "a1bca9afa2c8695a15f07a2d7c1e8a64e5f5908e19e5f47f9f1a1ed1f03fab9a",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-edges.bin",
      "file": "raw/mesh-edges.bin",
      "type": "Uint16Array",
      "elements": 1208,
      "bytes": 2416,
      "sha256": "ec562a090fb81ea3e110254621d24502b636df3443dc4104dab81cbc9c591014",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-fixedVertexIndices.bin",
      "file": "raw/mesh-fixedVertexIndices.bin",
      "type": "Uint16Array",
      "elements": 25,
      "bytes": 50,
      "sha256": "1e266269227c463a09b39978b52f38b0a26d27a86c1fe34e88ee63aef19fcc90",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/mesh-restVolumesM3.bin",
      "file": "raw/mesh-restVolumesM3.bin",
      "type": "Float64Array",
      "elements": 384,
      "bytes": 3072,
      "sha256": "39748a071859293142e9b1ed0612ab41565252a388b03eb706f05d833bad4386",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-warmup-positions.bin",
      "file": "raw/iterations8-warmup-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "5ac82b4b3099e29ba19cf8f606e08decdcdc18475d9c94192ed70560e437c598",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-warmup-velocities.bin",
      "file": "raw/iterations8-warmup-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "3a09408f27e61fa4a3b4c586f29ec892210b4b8f34340c1195ace1ef0ea76efb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial1-positions.bin",
      "file": "raw/iterations8-trial1-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "5ac82b4b3099e29ba19cf8f606e08decdcdc18475d9c94192ed70560e437c598",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial1-velocities.bin",
      "file": "raw/iterations8-trial1-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "3a09408f27e61fa4a3b4c586f29ec892210b4b8f34340c1195ace1ef0ea76efb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial2-positions.bin",
      "file": "raw/iterations8-trial2-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "5ac82b4b3099e29ba19cf8f606e08decdcdc18475d9c94192ed70560e437c598",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial2-velocities.bin",
      "file": "raw/iterations8-trial2-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "3a09408f27e61fa4a3b4c586f29ec892210b4b8f34340c1195ace1ef0ea76efb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial3-positions.bin",
      "file": "raw/iterations8-trial3-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "5ac82b4b3099e29ba19cf8f606e08decdcdc18475d9c94192ed70560e437c598",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations8-trial3-velocities.bin",
      "file": "raw/iterations8-trial3-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "3a09408f27e61fa4a3b4c586f29ec892210b4b8f34340c1195ace1ef0ea76efb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-warmup-positions.bin",
      "file": "raw/iterations16-warmup-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "6c571894676e28ffc21f1c90c767d116273086d3fd57c815a58eaf1307bc65bb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-warmup-velocities.bin",
      "file": "raw/iterations16-warmup-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "021ac2414457f82a56a0526188dfde87e1e4a1419ab2941e21db24a73e838139",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial1-positions.bin",
      "file": "raw/iterations16-trial1-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "6c571894676e28ffc21f1c90c767d116273086d3fd57c815a58eaf1307bc65bb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial1-velocities.bin",
      "file": "raw/iterations16-trial1-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "021ac2414457f82a56a0526188dfde87e1e4a1419ab2941e21db24a73e838139",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial2-positions.bin",
      "file": "raw/iterations16-trial2-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "6c571894676e28ffc21f1c90c767d116273086d3fd57c815a58eaf1307bc65bb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial2-velocities.bin",
      "file": "raw/iterations16-trial2-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "021ac2414457f82a56a0526188dfde87e1e4a1419ab2941e21db24a73e838139",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial3-positions.bin",
      "file": "raw/iterations16-trial3-positions.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "6c571894676e28ffc21f1c90c767d116273086d3fd57c815a58eaf1307bc65bb",
      "verified": true
    },
    {
      "path": "/tmp/physics-soft-budget-826-first/raw/iterations16-trial3-velocities.bin",
      "file": "raw/iterations16-trial3-velocities.bin",
      "type": "Float64Array",
      "elements": 180375,
      "bytes": 1443000,
      "sha256": "021ac2414457f82a56a0526188dfde87e1e4a1419ab2941e21db24a73e838139",
      "verified": true
    }
  ],
  "manifest": {
    "path": "/tmp/physics-soft-budget-826-first/manifest.json",
    "bytes": 2810720,
    "sha256": "80b971fb0caeb1dbefd0d676123375ce2fb92c70cfe399936d2251ab9f2a4675"
  },
  "report": {
    "path": "/tmp/physics-soft-budget-826-first/report.json",
    "bytes": 2804652,
    "sha256": "fbf8c222bc6337b07f9062706480edbecdc0739bab33c4fed4e65c892ba8f425"
  },
  "method": {
    "peakFrameSelection": "exact maximum scalar equality in saved per-frame metrics",
    "edgeSelection": "Euclidean endpoint distances calculated from decoded saved frame and saved rest coordinates; descending extension then ascending donor edge index",
    "volumeMeasurement": "separately expanded determinant from saved rest/accepted node coordinates; ratios against saved restVolumesM3",
    "ties": "exact computed ties recorded; top eight candidates kept; no unique physical peak claim",
    "incidentMeaning": "all tetrahedra containing either endpoint, separately marking those containing both endpoints",
    "roles": "pinned from saved fixedVertexIndices; top/rest-middle from saved Y layers, not inferred from current Y",
    "producerVsObserverArithmetic": "reported and saved-data-computed amounts are kept separate; no new acceptance tolerance"
  },
  "restGridLevelsM": [
    [
      -0.2,
      -0.1,
      0.0,
      0.10000000000000003,
      0.2
    ],
    [
      0.0,
      0.1,
      0.2,
      0.30000000000000004,
      0.4
    ],
    [
      -0.2,
      -0.1,
      0.0,
      0.10000000000000003,
      0.2
    ]
  ],
  "storedRepeatedStreams": {
    "8": {
      "selectedFlow": "iterations8-warmup",
      "positionSHA256": "5ac82b4b3099e29ba19cf8f606e08decdcdc18475d9c94192ed70560e437c598",
      "velocitySHA256": "3a09408f27e61fa4a3b4c586f29ec892210b4b8f34340c1195ace1ef0ea76efb",
      "fourStoredPositionAndVelocityStreamsByteIdentical": true,
      "flowIDs": [
        "iterations8-warmup",
        "iterations8-trial1",
        "iterations8-trial2",
        "iterations8-trial3"
      ]
    },
    "16": {
      "selectedFlow": "iterations16-warmup",
      "positionSHA256": "6c571894676e28ffc21f1c90c767d116273086d3fd57c815a58eaf1307bc65bb",
      "velocitySHA256": "021ac2414457f82a56a0526188dfde87e1e4a1419ab2941e21db24a73e838139",
      "fourStoredPositionAndVelocityStreamsByteIdentical": true,
      "flowIDs": [
        "iterations16-warmup",
        "iterations16-trial1",
        "iterations16-trial2",
        "iterations16-trial3"
      ]
    }
  },
  "summary": [
    {
      "iterations": 8,
      "stepIndex": 122,
      "timeSeconds": 1.0166666666666666,
      "edgeIndex": 263,
      "endpoints": [
        59,
        64
      ],
      "roles": [
        "middle-unpinned",
        "middle-unpinned"
      ],
      "recordedPeakExtensionRatio": 0.30226105224717825,
      "sameFrameRecordedGlobalMaxRelativeVolumeError": 0.13332469232818212,
      "edgeIncidentTetCount": 3,
      "endpointStarTetCount": 21,
      "maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates": 0.038566937563244405,
      "maxEndpointStarRelativeVolumeErrorFromSavedCoordinates": 0.07174878346834578
    },
    {
      "iterations": 16,
      "stepIndex": 121,
      "timeSeconds": 1.0083333333333333,
      "edgeIndex": 263,
      "endpoints": [
        59,
        64
      ],
      "roles": [
        "middle-unpinned",
        "middle-unpinned"
      ],
      "recordedPeakExtensionRatio": 0.32889797158957035,
      "sameFrameRecordedGlobalMaxRelativeVolumeError": 0.11125288742951,
      "edgeIncidentTetCount": 3,
      "endpointStarTetCount": 21,
      "maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates": 0.029707759741121543,
      "maxEndpointStarRelativeVolumeErrorFromSavedCoordinates": 0.0622861086561081
    }
  ],
  "peaks": [
    {
      "iterations": 8,
      "flowID": "iterations8-warmup",
      "stepIndex": 122,
      "timeSecondsRecordedOperation": 1.0166666666666666,
      "frameRawOffsetBytes": 366000,
      "frameBytes": 3000,
      "frameSHA256": "3bf1154616d7d44bd0135d78d9118d8a47f7a476d12943585a5505bb4d1dd5e4",
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.0001444458846119696,
        "totalVolumeM3": 0.06255932147211107,
        "maxRelativeVolumeError": 0.13332469232818212,
        "maxEdgeExtension": 0.30226105224717825,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.1249517360306319,
        "kineticEnergyJ": 7.914283796063625e-05,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.48712373843256424,
        "spreadZM": 0.5210371243618007
      },
      "recordedPeakExtensionRatio": 0.30226105224717825,
      "computedPeakExtensionRatio": 0.30226105224717825,
      "absoluteComputedRecordedPeakDifference": 0.0,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "exactComputedTiedEdgeIndices": [
        263
      ],
      "uniquePeakEdgeClaimed": false,
      "top8EdgesAtThisFrame": [
        {
          "edgeIndex": 263,
          "nodeIndices": [
            59,
            64
          ],
          "lengthM": 0.13022610522471784,
          "restLengthM": 0.1,
          "lengthRatio": 1.3022610522471783,
          "extensionRatio": 0.30226105224717825,
          "deltaM": [
            -0.005573443963436342,
            0.009730950213033968,
            0.12974237477531067
          ]
        },
        {
          "edgeIndex": 431,
          "nodeIndices": [
            89,
            94
          ],
          "lengthM": 0.12886639178047962,
          "restLengthM": 0.10000000000000003,
          "lengthRatio": 1.2886639178047958,
          "extensionRatio": 0.28866391780479583,
          "deltaM": [
            -0.004825595267595517,
            0.003163970605570554,
            0.1287371347002896
          ]
        },
        {
          "edgeIndex": 455,
          "nodeIndices": [
            93,
            98
          ],
          "lengthM": 0.12751371621896831,
          "restLengthM": 0.09999999999999998,
          "lengthRatio": 1.2751371621896834,
          "extensionRatio": 0.2751371621896834,
          "deltaM": [
            -0.015979705179747575,
            0.007493529939390203,
            0.1262863565686626
          ]
        },
        {
          "edgeIndex": 256,
          "nodeIndices": [
            58,
            63
          ],
          "lengthM": 0.12742823169909176,
          "restLengthM": 0.1,
          "lengthRatio": 1.2742823169909174,
          "extensionRatio": 0.27428231699091743,
          "deltaM": [
            -0.008404465245759218,
            0.011483349586424219,
            0.12663116472719585
          ]
        },
        {
          "edgeIndex": 52,
          "nodeIndices": [
            29,
            34
          ],
          "lengthM": 0.1269613894855993,
          "restLengthM": 0.1,
          "lengthRatio": 1.2696138948559927,
          "extensionRatio": 0.26961389485599274,
          "deltaM": [
            -0.005922414534030168,
            0.02390726917302291,
            0.12454943559442483
          ]
        },
        {
          "edgeIndex": 462,
          "nodeIndices": [
            94,
            99
          ],
          "lengthM": 0.12657428168583215,
          "restLengthM": 0.09999999999999998,
          "lengthRatio": 1.2657428168583218,
          "extensionRatio": 0.2657428168583218,
          "deltaM": [
            -0.022059824428039443,
            0.007205981343368362,
            0.12442864125018599
          ]
        },
        {
          "edgeIndex": 424,
          "nodeIndices": [
            88,
            93
          ],
          "lengthM": 0.12610894163234254,
          "restLengthM": 0.10000000000000003,
          "lengthRatio": 1.261089416323425,
          "extensionRatio": 0.26108941632342497,
          "deltaM": [
            -0.008150274754581466,
            0.005910746035840797,
            0.1257064089947454
          ]
        },
        {
          "edgeIndex": 448,
          "nodeIndices": [
            92,
            97
          ],
          "lengthM": 0.12599006442483088,
          "restLengthM": 0.09999999999999998,
          "lengthRatio": 1.2599006442483092,
          "extensionRatio": 0.25990064424830917,
          "deltaM": [
            -0.013710980219789025,
            0.0074527099789489515,
            0.12501984830080087
          ]
        }
      ],
      "selectedEdge": {
        "lengthM": 0.13022610522471784,
        "restLengthM": 0.1,
        "lengthRatio": 1.3022610522471783,
        "extensionRatio": 0.30226105224717825,
        "deltaM": [
          -0.005573443963436342,
          0.009730950213033968,
          0.12974237477531067
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.24467530166425847,
            0.16381099171827562,
            -0.15305849856913303
          ],
          "displacementFromRestM": [
            0.044675301664258454,
            -0.03618900828172439,
            -0.05305849856913303
          ],
          "rawOffsetBytes": 367416,
          "raw24BytesHex": "f1b964318551cf3f8ce11332c2f7c43f5959ddbe6b97c3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.23910185770082212,
            0.1735419419313096,
            -0.023316123793822374
          ],
          "displacementFromRestM": [
            0.03910185770082211,
            -0.02645805806869042,
            -0.023316123793822374
          ],
          "rawOffsetBytes": 367536,
          "raw24BytesHex": "bf729ec1e39ace3fb1268a529f36c63fb3e3a7942ee097bf",
          "negativeZeroComponents": []
        }
      ],
      "incidentTetrahedraAtSameFrame": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016740638675210293,
          "signedVolumeRatio": 1.0044383205126177,
          "relativeVolumeErrorAbs": 0.004438320512617641
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016699962677792378,
          "signedVolumeRatio": 1.0019977606675428,
          "relativeVolumeErrorAbs": 0.001997760667542736
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016945289561506885,
          "signedVolumeRatio": 1.0167173736904134,
          "relativeVolumeErrorAbs": 0.016717373690413276
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001700169785637198,
          "signedVolumeRatio": 1.020101871382319,
          "relativeVolumeErrorAbs": 0.02010187138231897
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017217015335320774,
          "signedVolumeRatio": 1.0330209201192466,
          "relativeVolumeErrorAbs": 0.03302092011924662
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016205626395184985,
          "signedVolumeRatio": 0.9723375837110992,
          "relativeVolumeErrorAbs": 0.02766241628890073
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017309448959387406,
          "signedVolumeRatio": 1.0385669375632445,
          "relativeVolumeErrorAbs": 0.038566937563244405
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015967490207135723,
          "signedVolumeRatio": 0.9580494124281435,
          "relativeVolumeErrorAbs": 0.04195058757185659
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016437677410945445,
          "signedVolumeRatio": 0.9862606446567269,
          "relativeVolumeErrorAbs": 0.013739355343273118
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016677122604560066,
          "signedVolumeRatio": 1.000627356273604,
          "relativeVolumeErrorAbs": 0.0006273562736041576
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000154708536088609,
          "signedVolumeRatio": 0.9282512165316542,
          "relativeVolumeErrorAbs": 0.07174878346834578
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015647364072610194,
          "signedVolumeRatio": 0.9388418443566118,
          "relativeVolumeErrorAbs": 0.061158155643388175
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017255459036806506,
          "signedVolumeRatio": 1.03532754220839,
          "relativeVolumeErrorAbs": 0.035327542208390086
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017396410085645923,
          "signedVolumeRatio": 1.0437846051387552,
          "relativeVolumeErrorAbs": 0.04378460513875507
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016364757193438142,
          "signedVolumeRatio": 0.9818854316062883,
          "relativeVolumeErrorAbs": 0.01811456839371177
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016461881023136936,
          "signedVolumeRatio": 0.9877128613882159,
          "relativeVolumeErrorAbs": 0.012287138611784142
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016429116782114964,
          "signedVolumeRatio": 0.9857470069268975,
          "relativeVolumeErrorAbs": 0.014252993073102451
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016856489709714763,
          "signedVolumeRatio": 1.0113893825828855,
          "relativeVolumeErrorAbs": 0.011389382582885504
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001706642728927743,
          "signedVolumeRatio": 1.0239856373566456,
          "relativeVolumeErrorAbs": 0.023985637356645502
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016949998640119666,
          "signedVolumeRatio": 1.0169999184071794,
          "relativeVolumeErrorAbs": 0.016999918407179473
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015907810590325936,
          "signedVolumeRatio": 0.9544686354195557,
          "relativeVolumeErrorAbs": 0.04553136458044429
        }
      ],
      "recordedFirstEdgeGateFailureStep": 106
    },
    {
      "iterations": 16,
      "flowID": "iterations16-warmup",
      "stepIndex": 121,
      "timeSecondsRecordedOperation": 1.0083333333333333,
      "frameRawOffsetBytes": 363000,
      "frameBytes": 3000,
      "frameSHA256": "ebf01196682e31a643e32e858513cb323118dc491d41d90f8ddad023472f4f80",
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.00014812451876174823,
        "totalVolumeM3": 0.0631531455540534,
        "maxRelativeVolumeError": 0.11125288742951,
        "maxEdgeExtension": 0.32889797158957035,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.12713714680285576,
        "kineticEnergyJ": 9.598615492229781e-05,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.49022538162320295,
        "spreadZM": 0.5272984396559632
      },
      "recordedPeakExtensionRatio": 0.32889797158957035,
      "computedPeakExtensionRatio": 0.32889797158957035,
      "absoluteComputedRecordedPeakDifference": 0.0,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "exactComputedTiedEdgeIndices": [
        263
      ],
      "uniquePeakEdgeClaimed": false,
      "top8EdgesAtThisFrame": [
        {
          "edgeIndex": 263,
          "nodeIndices": [
            59,
            64
          ],
          "lengthM": 0.13288979715895705,
          "restLengthM": 0.1,
          "lengthRatio": 1.3288979715895703,
          "extensionRatio": 0.32889797158957035,
          "deltaM": [
            -0.005484565060511842,
            0.013280398178371788,
            0.1321107442991283
          ]
        },
        {
          "edgeIndex": 431,
          "nodeIndices": [
            89,
            94
          ],
          "lengthM": 0.13284572507890702,
          "restLengthM": 0.10000000000000003,
          "lengthRatio": 1.3284572507890697,
          "extensionRatio": 0.32845725078906973,
          "deltaM": [
            -0.0036648333700556035,
            0.005877823685608574,
            0.1326650174568683
          ]
        },
        {
          "edgeIndex": 256,
          "nodeIndices": [
            58,
            63
          ],
          "lengthM": 0.12946080711616442,
          "restLengthM": 0.1,
          "lengthRatio": 1.2946080711616441,
          "extensionRatio": 0.2946080711616441,
          "deltaM": [
            -0.008844574600071597,
            0.014526808650327239,
            0.12833879347161276
          ]
        },
        {
          "edgeIndex": 52,
          "nodeIndices": [
            29,
            34
          ],
          "lengthM": 0.12900914814765174,
          "restLengthM": 0.1,
          "lengthRatio": 1.2900914814765174,
          "extensionRatio": 0.2900914814765174,
          "deltaM": [
            -0.008086798811634488,
            0.025526196952147653,
            0.12619975142575784
          ]
        },
        {
          "edgeIndex": 424,
          "nodeIndices": [
            88,
            93
          ],
          "lengthM": 0.12884575622676292,
          "restLengthM": 0.10000000000000003,
          "lengthRatio": 1.2884575622676289,
          "extensionRatio": 0.28845756226762886,
          "deltaM": [
            -0.007584575428773888,
            0.007905552806058647,
            0.12837914685821164
          ]
        },
        {
          "edgeIndex": 249,
          "nodeIndices": [
            57,
            62
          ],
          "lengthM": 0.128342000430068,
          "restLengthM": 0.1,
          "lengthRatio": 1.2834200043006798,
          "extensionRatio": 0.2834200043006798,
          "deltaM": [
            -0.010813122174175075,
            0.013631452198518496,
            0.12715710351450069
          ]
        },
        {
          "edgeIndex": 599,
          "nodeIndices": [
            119,
            124
          ],
          "lengthM": 0.1280225544901258,
          "restLengthM": 0.09999999999999998,
          "lengthRatio": 1.2802255449012585,
          "extensionRatio": 0.2802255449012585,
          "deltaM": [
            -0.010396935748996278,
            0.0,
            0.12759967940872138
          ]
        },
        {
          "edgeIndex": 455,
          "nodeIndices": [
            93,
            98
          ],
          "lengthM": 0.12801369617819253,
          "restLengthM": 0.09999999999999998,
          "lengthRatio": 1.2801369617819256,
          "extensionRatio": 0.2801369617819256,
          "deltaM": [
            -0.016348412777367496,
            0.006987422889809525,
            0.126773071786647
          ]
        }
      ],
      "selectedEdge": {
        "lengthM": 0.13288979715895705,
        "restLengthM": 0.1,
        "lengthRatio": 1.3288979715895703,
        "extensionRatio": 0.32889797158957035,
        "deltaM": [
          -0.005484565060511842,
          0.013280398178371788,
          0.1321107442991283
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.2413115203155743,
            0.16537912037533525,
            -0.1543125398105212
          ],
          "displacementFromRestM": [
            0.04131152031557428,
            -0.03462087962466476,
            -0.0543125398105212
          ],
          "rawOffsetBytes": 364416,
          "raw24BytesHex": "a2a3f3bf4be3ce3f2206ba9c242bc53f51a8ec6783c0c3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.23582695525506245,
            0.17865951855370704,
            -0.022201795511392893
          ],
          "displacementFromRestM": [
            0.03582695525506244,
            -0.02134048144629297,
            -0.022201795511392893
          ],
          "rawOffsetBytes": 364536,
          "raw24BytesHex": "cff92ae2932fce3fda54a7aa50dec63f3f20894611bc96bf",
          "negativeZeroComponents": []
        }
      ],
      "incidentTetrahedraAtSameFrame": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016844445349470586,
          "signedVolumeRatio": 1.0106667209682352,
          "relativeVolumeErrorAbs": 0.010666720968235196
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016620396680736742,
          "signedVolumeRatio": 0.9972238008442046,
          "relativeVolumeErrorAbs": 0.0027761991557954404
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001707279061870488,
          "signedVolumeRatio": 1.0243674371222928,
          "relativeVolumeErrorAbs": 0.02436743712229292
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016885763473786496,
          "signedVolumeRatio": 1.01314580842719,
          "relativeVolumeErrorAbs": 0.013145808427189936
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000168827192422812,
          "signedVolumeRatio": 1.0129631545368722,
          "relativeVolumeErrorAbs": 0.012963154536872239
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016197910061926425,
          "signedVolumeRatio": 0.9718746037155856,
          "relativeVolumeErrorAbs": 0.028125396284414298
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017161795995685358,
          "signedVolumeRatio": 1.0297077597411215,
          "relativeVolumeErrorAbs": 0.029707759741121543
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001578504681885296,
          "signedVolumeRatio": 0.9471028091311776,
          "relativeVolumeErrorAbs": 0.05289719086882237
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001663775993501291,
          "signedVolumeRatio": 0.9982655961007748,
          "relativeVolumeErrorAbs": 0.001734403899225244
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016851876133747667,
          "signedVolumeRatio": 1.0111125680248603,
          "relativeVolumeErrorAbs": 0.011112568024860194
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001562856485573153,
          "signedVolumeRatio": 0.9377138913438919,
          "relativeVolumeErrorAbs": 0.0622861086561081
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000158737899995648,
          "signedVolumeRatio": 0.9524273999738881,
          "relativeVolumeErrorAbs": 0.047572600026111876
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017207885390385806,
          "signedVolumeRatio": 1.0324731234231481,
          "relativeVolumeErrorAbs": 0.032473123423148086
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017443001133130267,
          "signedVolumeRatio": 1.0465800679878157,
          "relativeVolumeErrorAbs": 0.04658006798781573
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016635298335415606,
          "signedVolumeRatio": 0.9981179001249361,
          "relativeVolumeErrorAbs": 0.0018820998750639273
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001647656666091872,
          "signedVolumeRatio": 0.9885939996551228,
          "relativeVolumeErrorAbs": 0.011406000344877164
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016536808839591704,
          "signedVolumeRatio": 0.9922085303755019,
          "relativeVolumeErrorAbs": 0.007791469624498027
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016695767682630322,
          "signedVolumeRatio": 1.001746060957819,
          "relativeVolumeErrorAbs": 0.0017460609578190396
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001688767795191055,
          "signedVolumeRatio": 1.0132606771146326,
          "relativeVolumeErrorAbs": 0.013260677114632717
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016943276511688775,
          "signedVolumeRatio": 1.0165965907013261,
          "relativeVolumeErrorAbs": 0.016596590701326023
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015788254014828212,
          "signedVolumeRatio": 0.9472952408896923,
          "relativeVolumeErrorAbs": 0.052704759110307725
        }
      ],
      "recordedFirstEdgeGateFailureStep": 100
    }
  ],
  "sameTimeCrossProfileComparisons": [
    {
      "originPeakProfileIterations": 8,
      "originPeakStep": 122,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "observedProfileIterations": 8,
      "sameStepIndex": 122,
      "sameTimeSeconds": 1.0166666666666666,
      "edge": {
        "lengthM": 0.13022610522471784,
        "restLengthM": 0.1,
        "lengthRatio": 1.3022610522471783,
        "extensionRatio": 0.30226105224717825,
        "deltaM": [
          -0.005573443963436342,
          0.009730950213033968,
          0.12974237477531067
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.24467530166425847,
            0.16381099171827562,
            -0.15305849856913303
          ],
          "displacementFromRestM": [
            0.044675301664258454,
            -0.03618900828172439,
            -0.05305849856913303
          ],
          "rawOffsetBytes": 367416,
          "raw24BytesHex": "f1b964318551cf3f8ce11332c2f7c43f5959ddbe6b97c3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.23910185770082212,
            0.1735419419313096,
            -0.023316123793822374
          ],
          "displacementFromRestM": [
            0.03910185770082211,
            -0.02645805806869042,
            -0.023316123793822374
          ],
          "rawOffsetBytes": 367536,
          "raw24BytesHex": "bf729ec1e39ace3fb1268a529f36c63fb3e3a7942ee097bf",
          "negativeZeroComponents": []
        }
      ],
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.0001444458846119696,
        "totalVolumeM3": 0.06255932147211107,
        "maxRelativeVolumeError": 0.13332469232818212,
        "maxEdgeExtension": 0.30226105224717825,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.1249517360306319,
        "kineticEnergyJ": 7.914283796063625e-05,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.48712373843256424,
        "spreadZM": 0.5210371243618007
      },
      "incidentTetrahedra": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016740638675210293,
          "signedVolumeRatio": 1.0044383205126177,
          "relativeVolumeErrorAbs": 0.004438320512617641
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016699962677792378,
          "signedVolumeRatio": 1.0019977606675428,
          "relativeVolumeErrorAbs": 0.001997760667542736
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016945289561506885,
          "signedVolumeRatio": 1.0167173736904134,
          "relativeVolumeErrorAbs": 0.016717373690413276
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001700169785637198,
          "signedVolumeRatio": 1.020101871382319,
          "relativeVolumeErrorAbs": 0.02010187138231897
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017217015335320774,
          "signedVolumeRatio": 1.0330209201192466,
          "relativeVolumeErrorAbs": 0.03302092011924662
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016205626395184985,
          "signedVolumeRatio": 0.9723375837110992,
          "relativeVolumeErrorAbs": 0.02766241628890073
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017309448959387406,
          "signedVolumeRatio": 1.0385669375632445,
          "relativeVolumeErrorAbs": 0.038566937563244405
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015967490207135723,
          "signedVolumeRatio": 0.9580494124281435,
          "relativeVolumeErrorAbs": 0.04195058757185659
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016437677410945445,
          "signedVolumeRatio": 0.9862606446567269,
          "relativeVolumeErrorAbs": 0.013739355343273118
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016677122604560066,
          "signedVolumeRatio": 1.000627356273604,
          "relativeVolumeErrorAbs": 0.0006273562736041576
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000154708536088609,
          "signedVolumeRatio": 0.9282512165316542,
          "relativeVolumeErrorAbs": 0.07174878346834578
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015647364072610194,
          "signedVolumeRatio": 0.9388418443566118,
          "relativeVolumeErrorAbs": 0.061158155643388175
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017255459036806506,
          "signedVolumeRatio": 1.03532754220839,
          "relativeVolumeErrorAbs": 0.035327542208390086
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017396410085645923,
          "signedVolumeRatio": 1.0437846051387552,
          "relativeVolumeErrorAbs": 0.04378460513875507
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016364757193438142,
          "signedVolumeRatio": 0.9818854316062883,
          "relativeVolumeErrorAbs": 0.01811456839371177
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016461881023136936,
          "signedVolumeRatio": 0.9877128613882159,
          "relativeVolumeErrorAbs": 0.012287138611784142
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016429116782114964,
          "signedVolumeRatio": 0.9857470069268975,
          "relativeVolumeErrorAbs": 0.014252993073102451
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016856489709714763,
          "signedVolumeRatio": 1.0113893825828855,
          "relativeVolumeErrorAbs": 0.011389382582885504
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001706642728927743,
          "signedVolumeRatio": 1.0239856373566456,
          "relativeVolumeErrorAbs": 0.023985637356645502
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016949998640119666,
          "signedVolumeRatio": 1.0169999184071794,
          "relativeVolumeErrorAbs": 0.016999918407179473
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015907810590325936,
          "signedVolumeRatio": 0.9544686354195557,
          "relativeVolumeErrorAbs": 0.04553136458044429
        }
      ]
    },
    {
      "originPeakProfileIterations": 8,
      "originPeakStep": 122,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "observedProfileIterations": 16,
      "sameStepIndex": 122,
      "sameTimeSeconds": 1.0166666666666666,
      "edge": {
        "lengthM": 0.132889475939349,
        "restLengthM": 0.1,
        "lengthRatio": 1.3288947593934899,
        "extensionRatio": 0.3288947593934899,
        "deltaM": [
          -0.005500391685579115,
          0.01327465387541038,
          0.1321103405159039
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.2414246078546715,
            0.16537699274311343,
            -0.15424877215209457
          ],
          "displacementFromRestM": [
            0.0414246078546715,
            -0.03462300725688658,
            -0.05424877215209456
          ],
          "rawOffsetBytes": 367416,
          "raw24BytesHex": "76bc976500e7ce3f17d7abc3122bc53f0db3eb7b6cbec3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.2359242161690924,
            0.1786516466185238,
            -0.02213843163619067
          ],
          "displacementFromRestM": [
            0.03592421616909239,
            -0.0213483533814762,
            -0.02213843163619067
          ],
          "rawOffsetBytes": 367536,
          "raw24BytesHex": "87ed63c4c332ce3fab32cda10edec63fe0dc72ff74ab96bf",
          "negativeZeroComponents": []
        }
      ],
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.00014813666307191733,
        "totalVolumeM3": 0.06315251253534644,
        "maxRelativeVolumeError": 0.11118002156849549,
        "maxEdgeExtension": 0.3288947593934899,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.12713295449948683,
        "kineticEnergyJ": 0.00010012727632072486,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.4903192533438534,
        "spreadZM": 0.5273309011829564
      },
      "incidentTetrahedra": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016844852756496879,
          "signedVolumeRatio": 1.0106911653898127,
          "relativeVolumeErrorAbs": 0.010691165389812749
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016620879001924047,
          "signedVolumeRatio": 0.9972527401154428,
          "relativeVolumeErrorAbs": 0.002747259884557118
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017073191292515735,
          "signedVolumeRatio": 1.0243914775509444,
          "relativeVolumeErrorAbs": 0.02439147755094429
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016886179887778114,
          "signedVolumeRatio": 1.0131707932666871,
          "relativeVolumeErrorAbs": 0.013170793266687053
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016882599847860822,
          "signedVolumeRatio": 1.0129559908716494,
          "relativeVolumeErrorAbs": 0.012955990871649531
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016197729480180363,
          "signedVolumeRatio": 0.9718637688108219,
          "relativeVolumeErrorAbs": 0.028136231189178053
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001716178192201911,
          "signedVolumeRatio": 1.0297069153211467,
          "relativeVolumeErrorAbs": 0.029706915321146683
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015785150046376017,
          "signedVolumeRatio": 0.947109002782561,
          "relativeVolumeErrorAbs": 0.05289099721743894
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016637996052526854,
          "signedVolumeRatio": 0.9982797631516114,
          "relativeVolumeErrorAbs": 0.0017202368483885894
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016851812398285639,
          "signedVolumeRatio": 1.0111087438971385,
          "relativeVolumeErrorAbs": 0.011108743897138515
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015628514978519262,
          "signedVolumeRatio": 0.9377108987111559,
          "relativeVolumeErrorAbs": 0.062289101288844115
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001587354450817404,
          "signedVolumeRatio": 0.9524126704904425,
          "relativeVolumeErrorAbs": 0.047587329509557484
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017207715447762446,
          "signedVolumeRatio": 1.0324629268657464,
          "relativeVolumeErrorAbs": 0.03246292686574644
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017442560184981963,
          "signedVolumeRatio": 1.0465536110989175,
          "relativeVolumeErrorAbs": 0.04655361109891745
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016635008794572826,
          "signedVolumeRatio": 0.9981005276743693,
          "relativeVolumeErrorAbs": 0.001899472325630731
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016476364084807963,
          "signedVolumeRatio": 0.9885818450884776,
          "relativeVolumeErrorAbs": 0.01141815491152248
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016537015028874453,
          "signedVolumeRatio": 0.9922209017324669,
          "relativeVolumeErrorAbs": 0.0077790982675331275
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016695704258533895,
          "signedVolumeRatio": 1.0017422555120334,
          "relativeVolumeErrorAbs": 0.0017422555120334038
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001688733956954653,
          "signedVolumeRatio": 1.0132403741727916,
          "relativeVolumeErrorAbs": 0.013240374172791463
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016943056146553765,
          "signedVolumeRatio": 1.0165833687932253,
          "relativeVolumeErrorAbs": 0.016583368793225417
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015788459927391232,
          "signedVolumeRatio": 0.9473075956434736,
          "relativeVolumeErrorAbs": 0.0526924043565265
        }
      ]
    },
    {
      "originPeakProfileIterations": 16,
      "originPeakStep": 121,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "observedProfileIterations": 8,
      "sameStepIndex": 121,
      "sameTimeSeconds": 1.0083333333333333,
      "edge": {
        "lengthM": 0.13022145272499228,
        "restLengthM": 0.1,
        "lengthRatio": 1.3022145272499226,
        "extensionRatio": 0.3022145272499226,
        "deltaM": [
          -0.005560832034144536,
          0.009727487658880068,
          0.12973850577504648
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.24459401441118922,
            0.16382119604496395,
            -0.1530701329795056
          ],
          "displacementFromRestM": [
            0.04459401441118921,
            -0.03617880395503606,
            -0.05307013297950561
          ],
          "rawOffsetBytes": 364416,
          "raw24BytesHex": "acc1584edb4ecf3f05ceb3cb17f8c43fae179257cd97c3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.23903318237704468,
            0.17354868370384402,
            -0.023331627204459127
          ],
          "displacementFromRestM": [
            0.03903318237704467,
            -0.02645131629615599,
            -0.023331627204459127
          ],
          "rawOffsetBytes": 364536,
          "raw24BytesHex": "52ee7baaa398ce3f40cc62e0d736c63f5df338ff3ee497bf",
          "negativeZeroComponents": []
        }
      ],
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.00014446199076831705,
        "totalVolumeM3": 0.06255991829766983,
        "maxRelativeVolumeError": 0.1332280553900974,
        "maxEdgeExtension": 0.3022145272499226,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.1249104486878914,
        "kineticEnergyJ": 0.00017438577718670355,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.48706088077665355,
        "spreadZM": 0.5210048555949611
      },
      "incidentTetrahedra": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001674085196571978,
          "signedVolumeRatio": 1.0044511179431868,
          "relativeVolumeErrorAbs": 0.004451117943186835
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016699548692399954,
          "signedVolumeRatio": 1.0019729215439972,
          "relativeVolumeErrorAbs": 0.001972921543997295
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001694558455628732,
          "signedVolumeRatio": 1.0167350733772393,
          "relativeVolumeErrorAbs": 0.016735073377239326
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001700163861291843,
          "signedVolumeRatio": 1.020098316775106,
          "relativeVolumeErrorAbs": 0.020098316775106064
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017216273882998643,
          "signedVolumeRatio": 1.0329764329799187,
          "relativeVolumeErrorAbs": 0.032976432979918785
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016205739128010167,
          "signedVolumeRatio": 0.9723443476806102,
          "relativeVolumeErrorAbs": 0.02765565231938977
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001730884620759647,
          "signedVolumeRatio": 1.0385307724557884,
          "relativeVolumeErrorAbs": 0.0385307724557883
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001596681065061102,
          "signedVolumeRatio": 0.9580086390366613,
          "relativeVolumeErrorAbs": 0.04199136096333871
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016437824425641023,
          "signedVolumeRatio": 0.9862694655384615,
          "relativeVolumeErrorAbs": 0.013730534461538444
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016677216511564225,
          "signedVolumeRatio": 1.0006329906938538,
          "relativeVolumeErrorAbs": 0.0006329906938536981
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015470258149301972,
          "signedVolumeRatio": 0.9282154889581186,
          "relativeVolumeErrorAbs": 0.0717845110418815
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015647515417524627,
          "signedVolumeRatio": 0.9388509250514778,
          "relativeVolumeErrorAbs": 0.06114907494852221
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017254970940393382,
          "signedVolumeRatio": 1.0352982564236026,
          "relativeVolumeErrorAbs": 0.035298256423602625
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017396755666324916,
          "signedVolumeRatio": 1.0438053399794947,
          "relativeVolumeErrorAbs": 0.04380533997949464
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001636498244282086,
          "signedVolumeRatio": 0.9818989465692513,
          "relativeVolumeErrorAbs": 0.01810105343074872
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016461647917373742,
          "signedVolumeRatio": 0.9876988750424242,
          "relativeVolumeErrorAbs": 0.012301124957575793
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016428898332037216,
          "signedVolumeRatio": 0.9857338999222327,
          "relativeVolumeErrorAbs": 0.014266100077767333
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016856135515413788,
          "signedVolumeRatio": 1.011368130924827,
          "relativeVolumeErrorAbs": 0.01136813092482701
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017066012764034195,
          "signedVolumeRatio": 1.0239607658420513,
          "relativeVolumeErrorAbs": 0.023960765842051396
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016949765763071955,
          "signedVolumeRatio": 1.016985945784317,
          "relativeVolumeErrorAbs": 0.016985945784316864
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015907322186991643,
          "signedVolumeRatio": 0.9544393312194981,
          "relativeVolumeErrorAbs": 0.04556066878050187
        }
      ]
    },
    {
      "originPeakProfileIterations": 16,
      "originPeakStep": 121,
      "selectedEdgeIndex": 263,
      "edgeNodeIndices": [
        59,
        64
      ],
      "observedProfileIterations": 16,
      "sameStepIndex": 121,
      "sameTimeSeconds": 1.0083333333333333,
      "edge": {
        "lengthM": 0.13288979715895705,
        "restLengthM": 0.1,
        "lengthRatio": 1.3288979715895703,
        "extensionRatio": 0.32889797158957035,
        "deltaM": [
          -0.005484565060511842,
          0.013280398178371788,
          0.1321107442991283
        ]
      },
      "endpoints": [
        {
          "nodeIndex": 59,
          "restPositionM": [
            0.2,
            0.2,
            -0.1
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            1
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.2413115203155743,
            0.16537912037533525,
            -0.1543125398105212
          ],
          "displacementFromRestM": [
            0.04131152031557428,
            -0.03462087962466476,
            -0.0543125398105212
          ],
          "rawOffsetBytes": 364416,
          "raw24BytesHex": "a2a3f3bf4be3ce3f2206ba9c242bc53f51a8ec6783c0c3bf",
          "negativeZeroComponents": []
        },
        {
          "nodeIndex": 64,
          "restPositionM": [
            0.2,
            0.2,
            0.0
          ],
          "restYLayerIndex": 2,
          "restGridXYZIndices": [
            4,
            2,
            2
          ],
          "pinned": false,
          "role": "middle-unpinned",
          "restXZBoundaryFaces": [
            "X"
          ],
          "positionM": [
            0.23582695525506245,
            0.17865951855370704,
            -0.022201795511392893
          ],
          "displacementFromRestM": [
            0.03582695525506244,
            -0.02134048144629297,
            -0.022201795511392893
          ],
          "rawOffsetBytes": 364536,
          "raw24BytesHex": "cff92ae2932fce3fda54a7aa50dec63f3f20894611bc96bf",
          "negativeZeroComponents": []
        }
      ],
      "recordedFrameMetrics": {
        "finite": true,
        "minVolumeM3": 0.00014812451876174823,
        "totalVolumeM3": 0.0631531455540534,
        "maxRelativeVolumeError": 0.11125288742951,
        "maxEdgeExtension": 0.32889797158957035,
        "maxPinDriftM": 0,
        "maxPinVelocityMps": 0,
        "planePenetrationM": 0,
        "maxRestDisplacementM": 0.12713714680285576,
        "kineticEnergyJ": 9.598615492229781e-05,
        "minY": 0,
        "maxY": 0.32,
        "spreadXM": 0.49022538162320295,
        "spreadZM": 0.5272984396559632
      },
      "incidentTetrahedra": [
        {
          "tetIndex": 114,
          "nodeIndices": [
            28,
            29,
            54,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016844445349470586,
          "signedVolumeRatio": 1.0106667209682352,
          "relativeVolumeErrorAbs": 0.010666720968235196
        },
        {
          "tetIndex": 115,
          "nodeIndices": [
            28,
            34,
            29,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016620396680736742,
          "signedVolumeRatio": 0.9972238008442046,
          "relativeVolumeErrorAbs": 0.0027761991557954404
        },
        {
          "tetIndex": 116,
          "nodeIndices": [
            28,
            54,
            53,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001707279061870488,
          "signedVolumeRatio": 1.0243674371222928,
          "relativeVolumeErrorAbs": 0.02436743712229292
        },
        {
          "tetIndex": 117,
          "nodeIndices": [
            28,
            53,
            58,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016885763473786496,
          "signedVolumeRatio": 1.01314580842719,
          "relativeVolumeErrorAbs": 0.013145808427189936
        },
        {
          "tetIndex": 118,
          "nodeIndices": [
            28,
            33,
            34,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000168827192422812,
          "signedVolumeRatio": 1.0129631545368722,
          "relativeVolumeErrorAbs": 0.012963154536872239
        },
        {
          "tetIndex": 119,
          "nodeIndices": [
            28,
            58,
            33,
            59
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016197910061926425,
          "signedVolumeRatio": 0.9718746037155856,
          "relativeVolumeErrorAbs": 0.028125396284414298
        },
        {
          "tetIndex": 138,
          "nodeIndices": [
            33,
            34,
            59,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017161795995685358,
          "signedVolumeRatio": 1.0297077597411215,
          "relativeVolumeErrorAbs": 0.029707759741121543
        },
        {
          "tetIndex": 139,
          "nodeIndices": [
            33,
            39,
            34,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666666,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001578504681885296,
          "signedVolumeRatio": 0.9471028091311776,
          "relativeVolumeErrorAbs": 0.05289719086882237
        },
        {
          "tetIndex": 140,
          "nodeIndices": [
            33,
            59,
            58,
            64
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001663775993501291,
          "signedVolumeRatio": 0.9982655961007748,
          "relativeVolumeErrorAbs": 0.001734403899225244
        },
        {
          "tetIndex": 141,
          "nodeIndices": [
            33,
            58,
            63,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016851876133747667,
          "signedVolumeRatio": 1.0111125680248603,
          "relativeVolumeErrorAbs": 0.011112568024860194
        },
        {
          "tetIndex": 142,
          "nodeIndices": [
            33,
            38,
            39,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666663,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001562856485573153,
          "signedVolumeRatio": 0.9377138913438919,
          "relativeVolumeErrorAbs": 0.0622861086561081
        },
        {
          "tetIndex": 143,
          "nodeIndices": [
            33,
            63,
            38,
            64
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666663,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666666,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.000158737899995648,
          "signedVolumeRatio": 0.9524273999738881,
          "relativeVolumeErrorAbs": 0.047572600026111876
        },
        {
          "tetIndex": 162,
          "nodeIndices": [
            38,
            39,
            64,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017207885390385806,
          "signedVolumeRatio": 1.0324731234231481,
          "relativeVolumeErrorAbs": 0.032473123423148086
        },
        {
          "tetIndex": 164,
          "nodeIndices": [
            38,
            64,
            63,
            69
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00017443001133130267,
          "signedVolumeRatio": 1.0465800679878157,
          "relativeVolumeErrorAbs": 0.04658006798781573
        },
        {
          "tetIndex": 211,
          "nodeIndices": [
            53,
            59,
            54,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016635298335415606,
          "signedVolumeRatio": 0.9981179001249361,
          "relativeVolumeErrorAbs": 0.0018820998750639273
        },
        {
          "tetIndex": 214,
          "nodeIndices": [
            53,
            58,
            59,
            84
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001647656666091872,
          "signedVolumeRatio": 0.9885939996551228,
          "relativeVolumeErrorAbs": 0.011406000344877164
        },
        {
          "tetIndex": 234,
          "nodeIndices": [
            58,
            59,
            84,
            89
          ],
          "peakEdgeEndpointsContained": [
            59
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016536808839591704,
          "signedVolumeRatio": 0.9922085303755019,
          "relativeVolumeErrorAbs": 0.007791469624498027
        },
        {
          "tetIndex": 235,
          "nodeIndices": [
            58,
            64,
            59,
            89
          ],
          "peakEdgeEndpointsContained": [
            59,
            64
          ],
          "containsBothPeakEndpoints": true,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016695767682630322,
          "signedVolumeRatio": 1.001746060957819,
          "relativeVolumeErrorAbs": 0.0017460609578190396
        },
        {
          "tetIndex": 238,
          "nodeIndices": [
            58,
            63,
            64,
            89
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666672,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666672,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.0001688767795191055,
          "signedVolumeRatio": 1.0132606771146326,
          "relativeVolumeErrorAbs": 0.013260677114632717
        },
        {
          "tetIndex": 258,
          "nodeIndices": [
            63,
            64,
            89,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00016943276511688775,
          "signedVolumeRatio": 1.0165965907013261,
          "relativeVolumeErrorAbs": 0.016596590701326023
        },
        {
          "tetIndex": 259,
          "nodeIndices": [
            63,
            69,
            64,
            94
          ],
          "peakEdgeEndpointsContained": [
            64
          ],
          "containsBothPeakEndpoints": false,
          "restVolumeM3Recorded": 0.00016666666666666674,
          "restVolumeM3FromSavedCoordinates": 0.00016666666666666674,
          "sameTimeSignedVolumeM3FromSavedCoordinates": 0.00015788254014828212,
          "signedVolumeRatio": 0.9472952408896923,
          "relativeVolumeErrorAbs": 0.052704759110307725
        }
      ]
    }
  ],
  "timingRecordedOnly": [
    {
      "flowID": "iterations8-trial1",
      "p95StepMs": 3.252792000000227,
      "cpuPassed": true
    },
    {
      "flowID": "iterations8-trial2",
      "p95StepMs": 3.802958000000217,
      "cpuPassed": true
    },
    {
      "flowID": "iterations8-trial3",
      "p95StepMs": 5.413375000000087,
      "cpuPassed": true
    },
    {
      "flowID": "iterations16-trial1",
      "p95StepMs": 8.101125000001048,
      "cpuPassed": true
    },
    {
      "flowID": "iterations16-trial2",
      "p95StepMs": 6.035374999999476,
      "cpuPassed": true
    },
    {
      "flowID": "iterations16-trial3",
      "p95StepMs": 5.9117499999993015,
      "cpuPassed": true
    }
  ],
  "limits": [
    "Saved geometry localises the failure; it does not establish cause, calibrated material response, or a new solver GO.",
    "Incident local volume error and edge extension are different quantities.",
    "No finer timestep or browser result follows from this analysis."
  ]
}

```

## 실제 관찰 명령의 보존

원래 실행은inlinePython heredoc이었다. 아래파일본문은 그 실제명령에서 복원했으며 별도로 다시 실행하지 않았다. 원래exit0/도구통합출력만 확보했다. 별도의stdout/stderr원본파일 또는 전체실행CPU시간을 주장하지 않는다. product4dcd457c와측정afd0b8d8는변경하지않았다.

### 실제 inline 본문

```python
import json, hashlib, struct, math
from pathlib import Path
root=Path('/tmp/physics-soft-budget-826-first')
manifest_bytes=(root/'manifest.json').read_bytes();report_bytes=(root/'report.json').read_bytes()
m=json.loads(manifest_bytes);r=json.loads(report_bytes)
assert m['format']=='soft-budget-raw-v1' and m['endianness']=='little'
assert r['flows']==m['flows'] and r['verdict']=='NO_GO'
sha=lambda b:hashlib.sha256(b).hexdigest()
raw={};inputs=[]
for d in m['files']:
 b=(root/d['file']).read_bytes()
 assert len(b)==d['bytes'] and sha(b)==d['sha256'],d['file']
 raw[d['file']]=b;inputs.append({'path':str(root/d['file']),**d,'verified':True})
assert len(inputs)==22 and sum(x['bytes'] for x in inputs)==m['totalRawBytes']
def decode(d):
 return struct.unpack('<'+('d' if d['type']=='Float64Array' else 'H')*d['elements'],raw[d['file']])
mesh={k:decode(d) for k,d in m['meshFiles'].items()}
rest=mesh['positionsM'];edges=list(zip(mesh['edges'][::2],mesh['edges'][1::2]));tets=list(zip(*[mesh['tetrahedra'][i::4] for i in range(4)]));pins=set(mesh['fixedVertexIndices'])
assert len(edges)==604 and len(tets)==384 and len(pins)==25
levels=[sorted(set(rest[a::3])) for a in range(3)]
pos={};flows={};repeats={}
for iterations in [8,16]:
 group=[f for f in m['flows'] if f['iterations']==iterations]
 assert len(group)==4 and all(f['completedSteps']==480 for f in group)
 chosen=next(f for f in group if f['role']=='warmup');flows[iterations]=chosen;pos[iterations]=decode(chosen['positions'])
 assert all(raw[f['positions']['file']]==raw[chosen['positions']['file']] and raw[f['velocities']['file']]==raw[chosen['velocities']['file']] for f in group)
 repeats[iterations]={'selectedFlow':chosen['id'],'positionSHA256':chosen['positions']['sha256'],'velocitySHA256':chosen['velocities']['sha256'],'fourStoredPositionAndVelocityStreamsByteIdentical':True,'flowIDs':[f['id'] for f in group]}
def xyz(p,node):return list(p[node*3:node*3+3])
def frame(iterations,step):return pos[iterations][step*375:(step+1)*375]
def volume(p,ids):
 a,b,c,d=[xyz(p,n) for n in ids]
 u=[b[j]-a[j] for j in range(3)];v=[c[j]-a[j] for j in range(3)];w=[d[j]-a[j] for j in range(3)]
 return (u[0]*v[1]*w[2]+u[1]*v[2]*w[0]+u[2]*v[0]*w[1]-u[2]*v[1]*w[0]-u[1]*v[0]*w[2]-u[0]*v[2]*w[1])/6
rest_lengths=[math.hypot(*[rest[b*3+j]-rest[a*3+j] for j in range(3)]) for a,b in edges]
def edge_values(p,index):
 a,b=edges[index];delta=[p[b*3+j]-p[a*3+j] for j in range(3)];length=math.hypot(*delta);rl=rest_lengths[index]
 return {'lengthM':length,'restLengthM':rl,'lengthRatio':length/rl,'extensionRatio':length/rl-1,'deltaM':delta}
def ranked_edges(p):return sorted([(edge_values(p,i)['extensionRatio'],i) for i in range(len(edges))],key=lambda x:(-x[0],x[1]))
def node_receipt(iterations,step,node):
 p=frame(iterations,step);restxyz=xyz(rest,node);coordinates=xyz(p,node)
 yindex=levels[1].index(restxyz[1]);boundaries=[name for j,name in [(0,'X'),(2,'Z')] if restxyz[j] in (levels[j][0],levels[j][-1])]
 role='pinned-lower' if node in pins else ('top-unpinned' if yindex==len(levels[1])-1 else 'middle-unpinned')
 offset=step*3000+node*24;b=raw[flows[iterations]['positions']['file']][offset:offset+24]
 return {'nodeIndex':node,'restPositionM':restxyz,'restYLayerIndex':yindex,'restGridXYZIndices':[levels[j].index(restxyz[j]) for j in range(3)],'pinned':node in pins,'role':role,'restXZBoundaryFaces':boundaries,'positionM':coordinates,'displacementFromRestM':[coordinates[j]-restxyz[j] for j in range(3)],'rawOffsetBytes':offset,'raw24BytesHex':b.hex(),'negativeZeroComponents':[j for j in range(3) if coordinates[j]==0 and math.copysign(1,coordinates[j])<0]}
def incidents(iterations,step,edge_index):
 a,b=edges[edge_index];p=frame(iterations,step);out=[]
 for i,ids in enumerate(tets):
  incident=[n for n in (a,b) if n in ids]
  if not incident:continue
  rv=mesh['restVolumesM3'][i];measured=volume(p,ids)
  out.append({'tetIndex':i,'nodeIndices':list(ids),'peakEdgeEndpointsContained':incident,'containsBothPeakEndpoints':len(incident)==2,'restVolumeM3Recorded':rv,'restVolumeM3FromSavedCoordinates':volume(rest,ids),'sameTimeSignedVolumeM3FromSavedCoordinates':measured,'signedVolumeRatio':measured/rv,'relativeVolumeErrorAbs':abs(measured-rv)/rv})
 return out
peaks=[];cross=[]
for iterations in [8,16]:
 f=flows[iterations];recorded=f['summary']['peaks']['maxEdgeExtension'];peak_steps=[i for i,x in enumerate(f['metrics']) if x['maxEdgeExtension']==recorded]
 assert peak_steps
 for step in peak_steps:
  p=frame(iterations,step);ranked=ranked_edges(p);value,index=ranked[0];ties=[i for v,i in ranked if v==value]
  fb=raw[f['positions']['file']][step*3000:(step+1)*3000]
  case={'iterations':iterations,'flowID':f['id'],'stepIndex':step,'timeSecondsRecordedOperation':step*f['dt'],'frameRawOffsetBytes':step*3000,'frameBytes':3000,'frameSHA256':sha(fb),'recordedFrameMetrics':f['metrics'][step],'recordedPeakExtensionRatio':recorded,'computedPeakExtensionRatio':value,'absoluteComputedRecordedPeakDifference':abs(value-recorded),'selectedEdgeIndex':index,'edgeNodeIndices':list(edges[index]),'exactComputedTiedEdgeIndices':ties,'uniquePeakEdgeClaimed':False,'top8EdgesAtThisFrame':[{'edgeIndex':i,'nodeIndices':list(edges[i]),**edge_values(p,i)} for v,i in ranked[:8]],'selectedEdge':edge_values(p,index),'endpoints':[node_receipt(iterations,step,n) for n in edges[index]],'incidentTetrahedraAtSameFrame':incidents(iterations,step,index),'recordedFirstEdgeGateFailureStep':f['summary']['firstFailedNorm']['edgeExtension']}
  peaks.append(case)
  for other in [8,16]:
   op=frame(other,step);incident=incidents(other,step,index)
   cross.append({'originPeakProfileIterations':iterations,'originPeakStep':step,'selectedEdgeIndex':index,'edgeNodeIndices':list(edges[index]),'observedProfileIterations':other,'sameStepIndex':step,'sameTimeSeconds':step*flows[other]['dt'],'edge':edge_values(op,index),'endpoints':[node_receipt(other,step,n) for n in edges[index]],'recordedFrameMetrics':flows[other]['metrics'][step],'incidentTetrahedra':incident})
summary=[]
for case in peaks:
 both=[t for t in case['incidentTetrahedraAtSameFrame'] if t['containsBothPeakEndpoints']]
 all_inc=case['incidentTetrahedraAtSameFrame']
 summary.append({'iterations':case['iterations'],'stepIndex':case['stepIndex'],'timeSeconds':case['timeSecondsRecordedOperation'],'edgeIndex':case['selectedEdgeIndex'],'endpoints':case['edgeNodeIndices'],'roles':[n['role'] for n in case['endpoints']],'recordedPeakExtensionRatio':case['recordedPeakExtensionRatio'],'sameFrameRecordedGlobalMaxRelativeVolumeError':case['recordedFrameMetrics']['maxRelativeVolumeError'],'edgeIncidentTetCount':len(both),'endpointStarTetCount':len(all_inc),'maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates':max(t['relativeVolumeErrorAbs'] for t in both),'maxEndpointStarRelativeVolumeErrorFromSavedCoordinates':max(t['relativeVolumeErrorAbs'] for t in all_inc)})
out={'format':'soft-budget-saved-strain-localisation-v1','savedDataOnly':True,'modelCalls':0,'worldCalls':0,'projectorCalls':0,'providerImports':0,'referenceReruns':0,'causalClaim':False,'newLawProposed':False,'nativeMeasuredHead':m['head'],'nativeVerdictRecorded':r['verdict'],'rawInputsAuthenticated':inputs,'manifest':{'path':str(root/'manifest.json'),'bytes':len(manifest_bytes),'sha256':sha(manifest_bytes)},'report':{'path':str(root/'report.json'),'bytes':len(report_bytes),'sha256':sha(report_bytes)},'method':{'peakFrameSelection':'exact maximum scalar equality in saved per-frame metrics','edgeSelection':'Euclidean endpoint distances calculated from decoded saved frame and saved rest coordinates; descending extension then ascending donor edge index','volumeMeasurement':'separately expanded determinant from saved rest/accepted node coordinates; ratios against saved restVolumesM3','ties':'exact computed ties recorded; top eight candidates kept; no unique physical peak claim','incidentMeaning':'all tetrahedra containing either endpoint, separately marking those containing both endpoints','roles':'pinned from saved fixedVertexIndices; top/rest-middle from saved Y layers, not inferred from current Y','producerVsObserverArithmetic':'reported and saved-data-computed amounts are kept separate; no new acceptance tolerance'},'restGridLevelsM':levels,'storedRepeatedStreams':repeats,'summary':summary,'peaks':peaks,'sameTimeCrossProfileComparisons':cross,'timingRecordedOnly':[{'flowID':f['id'],'p95StepMs':f['summary']['p95StepMs'],'cpuPassed':f['summary']['cpuPassed']} for f in m['flows'] if f['timed']],'limits':['Saved geometry localises the failure; it does not establish cause, calibrated material response, or a new solver GO.','Incident local volume error and edge extension are different quantities.','No finer timestep or browser result follows from this analysis.']}
jsonpath=Path('/tmp/physics-826-soft-strain-localisation.json');mdpath=Path('/tmp/physics-826-soft-strain-localisation.md')
assert not jsonpath.exists() and not mdpath.exists(),'Preserve any existing localisation artifact'
jsonbytes=(json.dumps(out,indent=2,ensure_ascii=False,allow_nan=False)+'\n').encode();jsonpath.write_bytes(jsonbytes)
lines=['# #826: 저장 자료의 최대 stretch 위치','',f"기준 측정 소스: `{m['head']}`. 저장된 22 raw 파일의 byte 길이와 SHA256을 확인했다. 모델·World·projector·독립 참조 재실행은 0회다.",'','## 위치','', '| iterations | peak step / time | edge / endpoints | endpoint roles | edge extension | 같은 frame 전역 volume error | 해당 edge tet 최대 volume error |','|---|---|---|---|---|---|---|']
for s in summary:
 lines.append(f"| {s['iterations']} | {s['stepIndex']} / {s['timeSeconds']:.17g}s | {s['edgeIndex']} / {s['endpoints']} | {', '.join(s['roles'])} | {s['recordedPeakExtensionRatio']:.17g} | {s['sameFrameRecordedGlobalMaxRelativeVolumeError']:.17g} | {s['maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates']:.17g} |")
lines+=['','endpoint의 rest/current 좌표·raw offset/24-byte hex·pin/top/middle 역할, exact 계산 tie와 상위 8 edge, 연결된 모든 tet의 같은 시각 signed volume은 JSON에 있다. 두 profile 모두 각 peak 시각에서 같은 edge/tet를 비교했다.','']
for c in peaks:
 lines.append(f"- iterations{c['iterations']}: step{c['stepIndex']}, donor edge{c['selectedEdgeIndex']}, exact 계산 tie {c['exactComputedTiedEdgeIndices']}. 저장 peak와 계산 peak 차이 {c['absoluteComputedRecordedPeakDifference']:.17g}. 첫 edge gate 실패는 저장된 step{c['recordedFirstEdgeGateFailureStep']}다.")
lines+=['','## 판정과 한계','','기존 후보16의 **NO_GO**를 유지한다. 저장된 CPU 판정은 별도로 기록했다. volume error가 줄었다는 사실이 stretch 기준 통과를 뜻하지 않는다. 이 위치 분석은 원인, 새로운 법칙, material calibration 또는 다음 모델의 GO를 입증하지 않는다.','',f"JSON: `{jsonpath}` ({len(jsonbytes)} bytes, SHA256 `{sha(jsonbytes)}`).",f"입력 manifest SHA256: `{sha(manifest_bytes)}`.",f"입력 report SHA256: `{sha(report_bytes)}`."]
mdpath.write_text('\n'.join(lines)+'\n')
print(json.dumps({'saved':str(jsonpath),'bytes':len(jsonbytes),'sha256':sha(jsonbytes),'markdown':str(mdpath),'authenticatedRawFiles':len(inputs),'authenticatedRawBytes':sum(x['bytes'] for x in inputs),'summary':summary,'modelCalls':0},indent=2))

```

### 원래 명령·출력 경계 영수증

```json
{
  "format": "soft-strain-localisation-audit-command-v1",
  "originalExecution": {
    "sourceForm": "inline shell heredoc; no audit .py file existed at execution",
    "tool": "functions.exec -> tools.exec_command",
    "chunkId": "d008e7",
    "command": "python3 - <<'PY'\nimport json, hashlib, struct, math\nfrom pathlib import Path\nroot=Path('/tmp/physics-soft-budget-826-first')\nmanifest_bytes=(root/'manifest.json').read_bytes();report_bytes=(root/'report.json').read_bytes()\nm=json.loads(manifest_bytes);r=json.loads(report_bytes)\nassert m['format']=='soft-budget-raw-v1' and m['endianness']=='little'\nassert r['flows']==m['flows'] and r['verdict']=='NO_GO'\nsha=lambda b:hashlib.sha256(b).hexdigest()\nraw={};inputs=[]\nfor d in m['files']:\n b=(root/d['file']).read_bytes()\n assert len(b)==d['bytes'] and sha(b)==d['sha256'],d['file']\n raw[d['file']]=b;inputs.append({'path':str(root/d['file']),**d,'verified':True})\nassert len(inputs)==22 and sum(x['bytes'] for x in inputs)==m['totalRawBytes']\ndef decode(d):\n return struct.unpack('<'+('d' if d['type']=='Float64Array' else 'H')*d['elements'],raw[d['file']])\nmesh={k:decode(d) for k,d in m['meshFiles'].items()}\nrest=mesh['positionsM'];edges=list(zip(mesh['edges'][::2],mesh['edges'][1::2]));tets=list(zip(*[mesh['tetrahedra'][i::4] for i in range(4)]));pins=set(mesh['fixedVertexIndices'])\nassert len(edges)==604 and len(tets)==384 and len(pins)==25\nlevels=[sorted(set(rest[a::3])) for a in range(3)]\npos={};flows={};repeats={}\nfor iterations in [8,16]:\n group=[f for f in m['flows'] if f['iterations']==iterations]\n assert len(group)==4 and all(f['completedSteps']==480 for f in group)\n chosen=next(f for f in group if f['role']=='warmup');flows[iterations]=chosen;pos[iterations]=decode(chosen['positions'])\n assert all(raw[f['positions']['file']]==raw[chosen['positions']['file']] and raw[f['velocities']['file']]==raw[chosen['velocities']['file']] for f in group)\n repeats[iterations]={'selectedFlow':chosen['id'],'positionSHA256':chosen['positions']['sha256'],'velocitySHA256':chosen['velocities']['sha256'],'fourStoredPositionAndVelocityStreamsByteIdentical':True,'flowIDs':[f['id'] for f in group]}\ndef xyz(p,node):return list(p[node*3:node*3+3])\ndef frame(iterations,step):return pos[iterations][step*375:(step+1)*375]\ndef volume(p,ids):\n a,b,c,d=[xyz(p,n) for n in ids]\n u=[b[j]-a[j] for j in range(3)];v=[c[j]-a[j] for j in range(3)];w=[d[j]-a[j] for j in range(3)]\n return (u[0]*v[1]*w[2]+u[1]*v[2]*w[0]+u[2]*v[0]*w[1]-u[2]*v[1]*w[0]-u[1]*v[0]*w[2]-u[0]*v[2]*w[1])/6\nrest_lengths=[math.hypot(*[rest[b*3+j]-rest[a*3+j] for j in range(3)]) for a,b in edges]\ndef edge_values(p,index):\n a,b=edges[index];delta=[p[b*3+j]-p[a*3+j] for j in range(3)];length=math.hypot(*delta);rl=rest_lengths[index]\n return {'lengthM':length,'restLengthM':rl,'lengthRatio':length/rl,'extensionRatio':length/rl-1,'deltaM':delta}\ndef ranked_edges(p):return sorted([(edge_values(p,i)['extensionRatio'],i) for i in range(len(edges))],key=lambda x:(-x[0],x[1]))\ndef node_receipt(iterations,step,node):\n p=frame(iterations,step);restxyz=xyz(rest,node);coordinates=xyz(p,node)\n yindex=levels[1].index(restxyz[1]);boundaries=[name for j,name in [(0,'X'),(2,'Z')] if restxyz[j] in (levels[j][0],levels[j][-1])]\n role='pinned-lower' if node in pins else ('top-unpinned' if yindex==len(levels[1])-1 else 'middle-unpinned')\n offset=step*3000+node*24;b=raw[flows[iterations]['positions']['file']][offset:offset+24]\n return {'nodeIndex':node,'restPositionM':restxyz,'restYLayerIndex':yindex,'restGridXYZIndices':[levels[j].index(restxyz[j]) for j in range(3)],'pinned':node in pins,'role':role,'restXZBoundaryFaces':boundaries,'positionM':coordinates,'displacementFromRestM':[coordinates[j]-restxyz[j] for j in range(3)],'rawOffsetBytes':offset,'raw24BytesHex':b.hex(),'negativeZeroComponents':[j for j in range(3) if coordinates[j]==0 and math.copysign(1,coordinates[j])<0]}\ndef incidents(iterations,step,edge_index):\n a,b=edges[edge_index];p=frame(iterations,step);out=[]\n for i,ids in enumerate(tets):\n  incident=[n for n in (a,b) if n in ids]\n  if not incident:continue\n  rv=mesh['restVolumesM3'][i];measured=volume(p,ids)\n  out.append({'tetIndex':i,'nodeIndices':list(ids),'peakEdgeEndpointsContained':incident,'containsBothPeakEndpoints':len(incident)==2,'restVolumeM3Recorded':rv,'restVolumeM3FromSavedCoordinates':volume(rest,ids),'sameTimeSignedVolumeM3FromSavedCoordinates':measured,'signedVolumeRatio':measured/rv,'relativeVolumeErrorAbs':abs(measured-rv)/rv})\n return out\npeaks=[];cross=[]\nfor iterations in [8,16]:\n f=flows[iterations];recorded=f['summary']['peaks']['maxEdgeExtension'];peak_steps=[i for i,x in enumerate(f['metrics']) if x['maxEdgeExtension']==recorded]\n assert peak_steps\n for step in peak_steps:\n  p=frame(iterations,step);ranked=ranked_edges(p);value,index=ranked[0];ties=[i for v,i in ranked if v==value]\n  fb=raw[f['positions']['file']][step*3000:(step+1)*3000]\n  case={'iterations':iterations,'flowID':f['id'],'stepIndex':step,'timeSecondsRecordedOperation':step*f['dt'],'frameRawOffsetBytes':step*3000,'frameBytes':3000,'frameSHA256':sha(fb),'recordedFrameMetrics':f['metrics'][step],'recordedPeakExtensionRatio':recorded,'computedPeakExtensionRatio':value,'absoluteComputedRecordedPeakDifference':abs(value-recorded),'selectedEdgeIndex':index,'edgeNodeIndices':list(edges[index]),'exactComputedTiedEdgeIndices':ties,'uniquePeakEdgeClaimed':False,'top8EdgesAtThisFrame':[{'edgeIndex':i,'nodeIndices':list(edges[i]),**edge_values(p,i)} for v,i in ranked[:8]],'selectedEdge':edge_values(p,index),'endpoints':[node_receipt(iterations,step,n) for n in edges[index]],'incidentTetrahedraAtSameFrame':incidents(iterations,step,index),'recordedFirstEdgeGateFailureStep':f['summary']['firstFailedNorm']['edgeExtension']}\n  peaks.append(case)\n  for other in [8,16]:\n   op=frame(other,step);incident=incidents(other,step,index)\n   cross.append({'originPeakProfileIterations':iterations,'originPeakStep':step,'selectedEdgeIndex':index,'edgeNodeIndices':list(edges[index]),'observedProfileIterations':other,'sameStepIndex':step,'sameTimeSeconds':step*flows[other]['dt'],'edge':edge_values(op,index),'endpoints':[node_receipt(other,step,n) for n in edges[index]],'recordedFrameMetrics':flows[other]['metrics'][step],'incidentTetrahedra':incident})\nsummary=[]\nfor case in peaks:\n both=[t for t in case['incidentTetrahedraAtSameFrame'] if t['containsBothPeakEndpoints']]\n all_inc=case['incidentTetrahedraAtSameFrame']\n summary.append({'iterations':case['iterations'],'stepIndex':case['stepIndex'],'timeSeconds':case['timeSecondsRecordedOperation'],'edgeIndex':case['selectedEdgeIndex'],'endpoints':case['edgeNodeIndices'],'roles':[n['role'] for n in case['endpoints']],'recordedPeakExtensionRatio':case['recordedPeakExtensionRatio'],'sameFrameRecordedGlobalMaxRelativeVolumeError':case['recordedFrameMetrics']['maxRelativeVolumeError'],'edgeIncidentTetCount':len(both),'endpointStarTetCount':len(all_inc),'maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates':max(t['relativeVolumeErrorAbs'] for t in both),'maxEndpointStarRelativeVolumeErrorFromSavedCoordinates':max(t['relativeVolumeErrorAbs'] for t in all_inc)})\nout={'format':'soft-budget-saved-strain-localisation-v1','savedDataOnly':True,'modelCalls':0,'worldCalls':0,'projectorCalls':0,'providerImports':0,'referenceReruns':0,'causalClaim':False,'newLawProposed':False,'nativeMeasuredHead':m['head'],'nativeVerdictRecorded':r['verdict'],'rawInputsAuthenticated':inputs,'manifest':{'path':str(root/'manifest.json'),'bytes':len(manifest_bytes),'sha256':sha(manifest_bytes)},'report':{'path':str(root/'report.json'),'bytes':len(report_bytes),'sha256':sha(report_bytes)},'method':{'peakFrameSelection':'exact maximum scalar equality in saved per-frame metrics','edgeSelection':'Euclidean endpoint distances calculated from decoded saved frame and saved rest coordinates; descending extension then ascending donor edge index','volumeMeasurement':'separately expanded determinant from saved rest/accepted node coordinates; ratios against saved restVolumesM3','ties':'exact computed ties recorded; top eight candidates kept; no unique physical peak claim','incidentMeaning':'all tetrahedra containing either endpoint, separately marking those containing both endpoints','roles':'pinned from saved fixedVertexIndices; top/rest-middle from saved Y layers, not inferred from current Y','producerVsObserverArithmetic':'reported and saved-data-computed amounts are kept separate; no new acceptance tolerance'},'restGridLevelsM':levels,'storedRepeatedStreams':repeats,'summary':summary,'peaks':peaks,'sameTimeCrossProfileComparisons':cross,'timingRecordedOnly':[{'flowID':f['id'],'p95StepMs':f['summary']['p95StepMs'],'cpuPassed':f['summary']['cpuPassed']} for f in m['flows'] if f['timed']],'limits':['Saved geometry localises the failure; it does not establish cause, calibrated material response, or a new solver GO.','Incident local volume error and edge extension are different quantities.','No finer timestep or browser result follows from this analysis.']}\njsonpath=Path('/tmp/physics-826-soft-strain-localisation.json');mdpath=Path('/tmp/physics-826-soft-strain-localisation.md')\nassert not jsonpath.exists() and not mdpath.exists(),'Preserve any existing localisation artifact'\njsonbytes=(json.dumps(out,indent=2,ensure_ascii=False,allow_nan=False)+'\\n').encode();jsonpath.write_bytes(jsonbytes)\nlines=['# #826: 저장 자료의 최대 stretch 위치','',f\"기준 측정 소스: `{m['head']}`. 저장된 22 raw 파일의 byte 길이와 SHA256을 확인했다. 모델·World·projector·독립 참조 재실행은 0회다.\",'','## 위치','', '| iterations | peak step / time | edge / endpoints | endpoint roles | edge extension | 같은 frame 전역 volume error | 해당 edge tet 최대 volume error |','|---|---|---|---|---|---|---|']\nfor s in summary:\n lines.append(f\"| {s['iterations']} | {s['stepIndex']} / {s['timeSeconds']:.17g}s | {s['edgeIndex']} / {s['endpoints']} | {', '.join(s['roles'])} | {s['recordedPeakExtensionRatio']:.17g} | {s['sameFrameRecordedGlobalMaxRelativeVolumeError']:.17g} | {s['maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates']:.17g} |\")\nlines+=['','endpoint의 rest/current 좌표·raw offset/24-byte hex·pin/top/middle 역할, exact 계산 tie와 상위 8 edge, 연결된 모든 tet의 같은 시각 signed volume은 JSON에 있다. 두 profile 모두 각 peak 시각에서 같은 edge/tet를 비교했다.','']\nfor c in peaks:\n lines.append(f\"- iterations{c['iterations']}: step{c['stepIndex']}, donor edge{c['selectedEdgeIndex']}, exact 계산 tie {c['exactComputedTiedEdgeIndices']}. 저장 peak와 계산 peak 차이 {c['absoluteComputedRecordedPeakDifference']:.17g}. 첫 edge gate 실패는 저장된 step{c['recordedFirstEdgeGateFailureStep']}다.\")\nlines+=['','## 판정과 한계','','기존 후보16의 **NO_GO**를 유지한다. 저장된 CPU 판정은 별도로 기록했다. volume error가 줄었다는 사실이 stretch 기준 통과를 뜻하지 않는다. 이 위치 분석은 원인, 새로운 법칙, material calibration 또는 다음 모델의 GO를 입증하지 않는다.','',f\"JSON: `{jsonpath}` ({len(jsonbytes)} bytes, SHA256 `{sha(jsonbytes)}`).\",f\"입력 manifest SHA256: `{sha(manifest_bytes)}`.\",f\"입력 report SHA256: `{sha(report_bytes)}`.\"]\nmdpath.write_text('\\n'.join(lines)+'\\n')\nprint(json.dumps({'saved':str(jsonpath),'bytes':len(jsonbytes),'sha256':sha(jsonbytes),'markdown':str(mdpath),'authenticatedRawFiles':len(inputs),'authenticatedRawBytes':sum(x['bytes'] for x in inputs),'summary':summary,'modelCalls':0},indent=2))\nPY",
    "commandReconstructedFromRecordedToolArgument": true,
    "workingDirectoryArgumentProvided": false,
    "declaredSessionCwd": "/Users/user/github/barocss/barocss",
    "cwdMeasuredDuringAudit": false,
    "exitCode": 0,
    "wallTimeSeconds": 0.033742042,
    "toolOutputTruncated": false,
    "separateOriginalStdoutPath": null,
    "separateOriginalStderrPath": null,
    "stdoutStderrBoundaryCapturedSeparately": false,
    "preservedToolCombinedOutput": {
      "path": "/tmp/physics-826-soft-strain-localisation-audit.stdout.txt",
      "bytes": 1582,
      "sha256": "5455e3fb11e27e3b484b2027f2fd4b3c598820a505db6450b66ebdeccf7ace5c",
      "origin": "verbatim original exec_command output payload copied from the recorded tool result; .stdout.txt filename does not establish separate stream capture"
    },
    "stderr": "No separate stderr file or byte stream was captured. No stderr file has been invented."
  },
  "preservedSource": {
    "path": "/tmp/physics-826-soft-strain-localisation-audit.py",
    "bytes": 11336,
    "sha256": "15c6c44074b47910fd132471674ddc5e9b515388ea0b548cb2a9fa7f5a37ef76",
    "origin": "verbatim heredoc body reconstructed from the actual recorded command; not a newly executed script",
    "originalExecutionUsedThisFile": false,
    "sourceChangedAlgorithm": false,
    "executedAfterPreservation": false
  },
  "outputArtifacts": [
    {
      "path": "/tmp/physics-826-soft-strain-localisation.json",
      "bytes": 111427,
      "sha256": "296126c12b1ff0884aceea38a7876f86111d009dcdc33af255d12375fa84440f"
    },
    {
      "path": "/tmp/physics-826-soft-strain-localisation.md",
      "bytes": 1958,
      "sha256": "93c98920fb047f5d8c47d6b5021ee501eb67d0c4a45b7c0d7ff7db3e4ff58531"
    }
  ],
  "preservationOnly": true,
  "savedDataAuditReruns": 0,
  "modelCalls": 0,
  "worldCalls": 0,
  "projectorCalls": 0,
  "referenceReruns": 0,
  "metadataCaution": "Command/source and old tool output are reconstructed preservation artifacts. Exit/chunk/wall time are original recorded facts. Current preservation hashes are newly recorded metadata, not a second numerical audit."
}

```

### 원래 도구 통합 출력

```text
{
  "saved": "/tmp/physics-826-soft-strain-localisation.json",
  "bytes": 111427,
  "sha256": "296126c12b1ff0884aceea38a7876f86111d009dcdc33af255d12375fa84440f",
  "markdown": "/tmp/physics-826-soft-strain-localisation.md",
  "authenticatedRawFiles": 22,
  "authenticatedRawBytes": 23100610,
  "summary": [
    {
      "iterations": 8,
      "stepIndex": 122,
      "timeSeconds": 1.0166666666666666,
      "edgeIndex": 263,
      "endpoints": [
        59,
        64
      ],
      "roles": [
        "middle-unpinned",
        "middle-unpinned"
      ],
      "recordedPeakExtensionRatio": 0.30226105224717825,
      "sameFrameRecordedGlobalMaxRelativeVolumeError": 0.13332469232818212,
      "edgeIncidentTetCount": 3,
      "endpointStarTetCount": 21,
      "maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates": 0.038566937563244405,
      "maxEndpointStarRelativeVolumeErrorFromSavedCoordinates": 0.07174878346834578
    },
    {
      "iterations": 16,
      "stepIndex": 121,
      "timeSeconds": 1.0083333333333333,
      "edgeIndex": 263,
      "endpoints": [
        59,
        64
      ],
      "roles": [
        "middle-unpinned",
        "middle-unpinned"
      ],
      "recordedPeakExtensionRatio": 0.32889797158957035,
      "sameFrameRecordedGlobalMaxRelativeVolumeError": 0.11125288742951,
      "edgeIncidentTetCount": 3,
      "endpointStarTetCount": 21,
      "maxEdgeIncidentRelativeVolumeErrorFromSavedCoordinates": 0.029707759741121543,
      "maxEndpointStarRelativeVolumeErrorFromSavedCoordinates": 0.0622861086561081
    }
  ],
  "modelCalls": 0
}

```
