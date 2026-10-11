# 원래 강체 스택의 안정성 간격

기존 발견 이슈 [#1179](https://github.com/barocss/barocss/issues/1179), 실제 원본 월드 실험 [#1399](https://github.com/barocss/barocss/issues/1399)와 연결한다. 저장된 SOURCE 데이터의 관찰이며 원인 확정이나 새 계산법 통과 결과가 아니다. 반복·컴파일 경로와 정확한 통합은 별도 확인한다. 초기 순간의 기울기·이동과 원래 마지막 정착 기준을 구분한다. 최초 transient 초과를 새 즉시 중단 기준으로 바꾸지 않는다.

# #1399 이후 contact World 질문 — 저장된 SOURCE 데이터만 검토

## 범위
완료된 SOURCE JSONL만 읽었다. solver, 기하, 참조를 다시 실행하지 않았다. repeat/compiled와 native adoption은 root가 따로 확인해야 한다. 현재 결과는 contact World NO-GO이다. cold full-pair kernel 자체의 실패를 뜻하지 않는다.

## 직접 확인한 시점

| 장면 | 첫 tilt > 1° | 첫 drift > 0.01 m | 첫 footprint 밖 | angular speed 최대 | 마지막 수락/quality 실패 |
|---|---:|---:|---:|---:|---:|
| ALIGNED | 32 (0.02024317944406142) | 28 (0.01000173427102189) | 없음 | 9.605052477881367 rad/s @ 230 | 960 |
| OFFSET | 32 (0.02060814860554211) | 25 (0.010515294876103238) | 315 (False) | 8.510277786853036 rad/s @ 191 | 315 |
| YAW | 35 (0.019846933593301495) | 26 (0.011637493185014709) | 243 (False) | 13.550209346974437 rad/s @ 206 | 243 |

속도 1/5 rad/s 시점은 기록을 찾기 위한 설명용 값이다. 새 수락 게이트가 아니다. 초기 transient와 마지막 settling 게이트를 구분한다.

## 단계가 직접 증명하는 것
전체 SOURCE prefix에서 attempt.result.status=SOLVED, reference.ok=true, ledgerReference.ok=true, after.global.globalSweeps=64, after.position.postPairTests=36였다. 위치 단계 velocityBodies → finalBodies는 q/v/omega를 그대로 유지했다. 따라서 이 단계가 omega 또는 orientation을 직접 썼다는 주장은 저장 데이터와 맞지 않는다.

quality metric의 첫 초과가 그 단계의 즉시 중단 조건이었다는 뜻은 아니다. 마지막 quality 실패는 producer refusal이 아니다. 그 단계의 실제 state는 수락되어 있다.

## 다음의 제한된 질문 — 기존 #1179
정확한 #1399 native qualification과 adoption 뒤, 기존 ALIGNED/OFFSET/YAW 초기 fixture를 쓰는 한 번의 actual World consumer에서 다음을 묻는다: 원래 64 point-velocity sweeps와 새 one-shot full-pair translation 단계의 조합은 resting-stack 자세와 바닥 footprint를 유지하는가? 독립 impulse/P/L budget이 맞아도 upright/footprint가 실패할 수 있는 경계를 명시한다.

아래 onset 단계의 beforeBodies/freeBodies/velocityBodies/finalBodies, contact family/point geometry/FINAL impulse, full row bound/lambda/translation과 positionAngularArtifactKgM2ps를 같은 시간 축에 놓는다. contact-induced omega, 이후 free integration의 자세 변화, 위치 이동의 orbital artifact를 분리한다. 어떤 항을 바꿀지는 새 before-code 물리 법칙이 정해질 때까지 미측정이다. 다음 모델의 구체 질문은 세 가지다: (1) resting support의 point manifold/normal·friction impulse가 angular restoring 응답을 주는가, (2) discrete contact가 없는 작은 gap에서 position-only active floor 행이 생길 때 velocity/pose 단계의 물리 의미가 무엇인가, (3) 원래 FREE lever arm으로 계산한 impulse 뒤에 위치가 바뀔 때 다음 단계와의 일관성이 유지되는가. 새 법칙을 선택한 뒤 기존 #1179의 original 세 World fixture에 한 번 적용한다. 64 sweeps와 full-pair kernel을 보존할지 변경할지는 정확한 source-difference로 먼저 고정한다. 성공은 원래 1200-step gate로 판단하며 첫 실패는 그대로 보존한다. 단지 동일 모델의 prefix를 다시 실행하는 것을 새로운 qualification으로 주장하지 않는다.

행 cap 증가, 실패한 미래 자세를 초기조건으로 주입, tolerance 완화, detached 반복은 이 질문의 답이 아니다. position lambda 단위 kg·m는 contact impulse Ns와 다르다. FINAL impulse는 warm+increment가 아니라 기록된 최종 누적 impulse이다. 바닥은 외부 반작용을 주므로 전체 에너지/P/L 무변화를 약속하지 않는다.


## SOURCE 기록 위치
/tmp/physics-1399-world-continuation/source-{ALIGNED,OFFSET,YAW}.jsonl.gz. kind=step, step=N인 레코드를 사용했다. JSONL의 첫 레코드는 initial이다. root가 저장한 summary의 실패 종류는 independent-quality이다.

## 첫 단계의 직접 변경
세 장면 모두 step1에서 free integration이 p/v를 바꾸고, velocity solver가 v/omega를 바꿨다. q는 step2의 free integration에서 처음 바뀌었다. position 단계는 step1부터 p만 바꿨다. step1의 b0 저장값:

### ALIGNED

~~~json
{"beforeBodies":{"positionM":[0,0.25,0],"velocityMps":[0,0,0],"orientation":[0,0,0,1],"angularVelocityRadps":[0,0,0]},"freeBodies":{"positionM":[0,0.24931875,0],"velocityMps":[0,-0.08175,0],"orientation":[0,0,0,1],"angularVelocityRadps":[0,0,0]},"velocityBodies":{"positionM":[0,0.24931875,0],"velocityMps":[-8.349619433260791e-05,-0.0006020626012276098,-0.00015936659147008816],"orientation":[0,0,0,1],"angularVelocityRadps":[8.344669988716194e-05,-0.0001432761056209663,0.0007194672893281349]},"finalBodies":{"positionM":[0,0.24999999999999997,0],"velocityMps":[-8.349619433260791e-05,-0.0006020626012276098,-0.00015936659147008816],"orientation":[0,0,0,1],"angularVelocityRadps":[8.344669988716194e-05,-0.0001432761056209663,0.0007194672893281349]}}
~~~

### OFFSET

~~~json
{"beforeBodies":{"positionM":[0,0.25,0],"velocityMps":[0,0,0],"orientation":[0,0,0,1],"angularVelocityRadps":[0,0,0]},"freeBodies":{"positionM":[0,0.24931875,0],"velocityMps":[0,-0.08175,0],"orientation":[0,0,0,1],"angularVelocityRadps":[0,0,0]},"velocityBodies":{"positionM":[0,0.24931875,0],"velocityMps":[-0.00013241504488037707,-0.0005267721371360091,2.3951274024633634e-05],"orientation":[0,0,0,1],"angularVelocityRadps":[-0.0007153064549400619,-0.0004066436171607222,-0.0005548494881727118]},"finalBodies":{"positionM":[0,0.24999999999999997,0],"velocityMps":[-0.00013241504488037707,-0.0005267721371360091,2.3951274024633634e-05],"orientation":[0,0,0,1],"angularVelocityRadps":[-0.0007153064549400619,-0.0004066436171607222,-0.0005548494881727118]}}
~~~

### YAW

~~~json
{"beforeBodies":{"positionM":[0,0.25,0],"velocityMps":[0,0,0],"orientation":[0,0.024997395914712332,0,0.9996875162757026],"angularVelocityRadps":[0,0,0]},"freeBodies":{"positionM":[0,0.24931875,0],"velocityMps":[0,-0.08175,0],"orientation":[0,0.024997395914712332,0,0.9996875162757026],"angularVelocityRadps":[0,0,0]},"velocityBodies":{"positionM":[0,0.24931875,0],"velocityMps":[3.057175354687167e-05,-0.0005356025186396482,-5.1381953064402e-06],"orientation":[0,0.024997395914712332,0,0.9996875162757026],"angularVelocityRadps":[-1.7387163678890972e-06,-3.486210892333192e-06,-0.0001438683000592495]},"finalBodies":{"positionM":[0,0.24999999999999997,0],"velocityMps":[3.057175354687167e-05,-0.0005356025186396482,-5.1381953064402e-06],"orientation":[0,0.024997395914712332,0,0.9996875162757026],"angularVelocityRadps":[-1.7387163678890972e-06,-3.486210892333192e-06,-0.0001438683000592495]}}
~~~

## Onset contact와 position 기록

| 장면/단계 | 이전 → 현재 tilt(rad), drift(m) | face/edge/points | 최대 위치이동(m) | 위치 L artifact(kg·m²/s) |
|---|---|---|---:|---:|
| ALIGNED/28 | 0.007985695493572038 → 0.008342025585134015; 0.009580602991158729 → 0.01000173427102189 | 3/3/9 | 0.01598699603960432 | 0.003003305458844855 |
| ALIGNED/32 | 0.01621199388228035 → 0.02024317944406142; 0.011655140025792184 → 0.011118155002683521 | 2/5/8 | 0.015507244043576018 | 0.0015464229665863838 |
| OFFSET/25 | 0.005702318937500027 → 0.00681113178892531; 0.009755820534098032 → 0.010515294876103238 | 2/3/7 | 0.009155085156062791 | 0.001997656399311623 |
| OFFSET/32 | 0.0173388673815585 → 0.02060814860554211; 0.022278937755056412 → 0.024284281686705118 | 3/2/7 | 0.018598549488763192 | 0.0024658927052519783 |
| YAW/26 | 0.016215711036948275 → 0.016824062450229348; 0.008970059531547664 → 0.011637493185014709 | 3/4/9 | 0.013090315667525549 | 0.006316829904110003 |
| YAW/35 | 0.01690398812875543 → 0.019846933593301495; 0.02033335536600651 → 0.021528325126485382 | 4/1/14 | 0.012977711512070573 | 0.003999694609187512 |

active contact pair는 FINAL normal/tangent impulse가 하나라도 0이 아닌 point로 정리했다. 기록된 position 행과 contact patch의 수/쌍은 같을 필요가 없다. 음수 signed bound를 가진 separated pair도 전체 position 최적해의 active 행이 될 수 있다. 이 사실은 기록된 lambda가 0이 아닌 행으로 확인된다.

### ALIGNED tilt onset 상세

~~~json
{
  "step": 32,
  "activeContactPairs": [
    "b0\u0000floor",
    "b1\u0000b2",
    "b2\u0000b3",
    "b3\u0000b4",
    "b4\u0000b5",
    "b5\u0000b6"
  ],
  "floorPoints": [
    {
      "pairKey": "b0\u0000floor",
      "pointId": "face:floor:1:1:b0:1:-1:0",
      "family": "face",
      "pointM": [
        0.2523915312651077,
        -0.0003374335924559846,
        0.25039295521767885
      ],
      "normal": [
        0,
        -1,
        0
      ],
      "warm": {
        "normalNs": 0,
        "tangentNs": [
          0,
          0,
          0
        ]
      },
      "final": {
        "normalNs": 0.03690685691494377,
        "tangentNs": [
          0.02221622226853414,
          0,
          0.021982740295633033
        ]
      }
    }
  ],
  "largestSavedNormalImpulsePoint": [
    {
      "pairKey": "b2\u0000b3",
      "pointId": "edge:b2:0:0,1,-1:b3:2:-1,-1,0",
      "family": "edge",
      "pointM": [
        -0.25110235959145066,
        1.5020840859954134,
        -0.23499991805080395
      ],
      "normal": [
        0.007814306306310873,
        0.9998671560433224,
        0.014304086226996002
      ],
      "warm": {
        "normalNs": 0,
        "tangentNs": [
          0,
          0,
          0
        ]
      },
      "final": {
        "normalNs": 0.23584194138371006,
        "tangentNs": [
          -0.024418684117721377,
          0.0010880352887298727,
          -0.06271464379396319
        ]
      }
    }
  ],
  "activeSeparatedOrFloorRows": [
    {
      "rowIndex": 0,
      "pairKey": "b0\u0000b1",
      "selection": {
        "normal": [
          0.001430890050238155,
          0.9999972594092014,
          0.0018530320423989022
        ],
        "boundM": -1.3297231769016093e-05,
        "candidateIndex": 1,
        "pointM": [
          0.12583730472223909,
          0.49975642304034035,
          0.11969637638829367
        ],
        "rawAxisLength": 1.0000000000000002,
        "label": "A.face.1",
        "feature": {
          "kind": "face-a",
          "axisA": 1
        }
      },
      "lambdaKgM": 0.08255649957636477
    },
    {
      "rowIndex": 7,
      "pairKey": "b0\u0000floor",
      "selection": {
        "normal": [
          0,
          -1,
          0
        ],
        "boundM": 0.0006748671849119425,
        "candidateIndex": 4,
        "pointM": [
          0.12619576563255386,
          -0.00033743359245597127,
          0.12519647760883942
        ],
        "rawAxisLength": 1,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.0832311405076936
    }
  ]
}
~~~

### OFFSET tilt onset 상세

~~~json
{
  "step": 32,
  "activeContactPairs": [
    "b0\u0000floor",
    "b1\u0000b2",
    "b2\u0000b3",
    "b4\u0000b5",
    "b5\u0000b6"
  ],
  "floorPoints": [
    {
      "pairKey": "b0\u0000floor",
      "pointId": "face:floor:1:1:b0:1:-1:0",
      "family": "face",
      "pointM": [
        -0.2507011379715028,
        -0.00015114475276168515,
        -0.23559957014356175
      ],
      "normal": [
        0,
        -1,
        0
      ],
      "warm": {
        "normalNs": 0,
        "tangentNs": [
          0,
          0,
          0
        ]
      },
      "final": {
        "normalNs": 0.03712317314340022,
        "tangentNs": [
          -0.022477405464962498,
          0,
          -0.02170622435677082
        ]
      }
    }
  ],
  "largestSavedNormalImpulsePoint": [
    {
      "pairKey": "b2\u0000b3",
      "pointId": "edge:b2:2:1,1,0:b3:0:0,-1,1",
      "family": "edge",
      "pointM": [
        0.21848157163356494,
        1.5051635159941081,
        0.2397879643165507
      ],
      "normal": [
        0.011567339421825125,
        0.9998852673755416,
        -0.009780017589043111
      ],
      "warm": {
        "normalNs": 0,
        "tangentNs": [
          0,
          0,
          0
        ]
      },
      "final": {
        "normalNs": 0.2277669065468548,
        "tangentNs": [
          -0.018876025855660693,
          -0.00015889318731753202,
          -0.03857051908734089
        ]
      }
    }
  ],
  "activeSeparatedOrFloorRows": [
    {
      "rowIndex": 0,
      "pairKey": "b0\u0000b1",
      "selection": {
        "normal": [
          -0.003761402465413737,
          0.9999876424556493,
          -0.00325065954619166
        ],
        "boundM": -1.090457277808099e-06,
        "candidateIndex": 8,
        "pointM": [
          -0.09727009161249828,
          0.5006691368453234,
          -0.11557371190128288
        ],
        "rawAxisLength": 0.9998689536944041,
        "label": "A.edge.0xB.edge.2",
        "feature": {
          "kind": "edge-cross",
          "axisA": 0,
          "axisB": 2
        }
      },
      "lambdaKgM": 0.08523645112970885
    },
    {
      "rowIndex": 7,
      "pairKey": "b0\u0000floor",
      "selection": {
        "normal": [
          0,
          -1,
          0
        ],
        "boundM": 0.00030228950552335654,
        "candidateIndex": 4,
        "pointM": [
          -0.1253505689857514,
          -0.00015114475276167827,
          -0.11779978507178088
        ],
        "rawAxisLength": 1,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.08553768732200707
    },
    {
      "rowIndex": 21,
      "pairKey": "b3\u0000b4",
      "selection": {
        "normal": [
          0.006586987650001867,
          0.9999783054733413,
          1.3280208568711936e-05
        ],
        "boundM": -9.35296175175182e-07,
        "candidateIndex": 4,
        "pointM": [
          -0.10654765402735171,
          2.002669388257405,
          0.11663653292258375
        ],
        "rawAxisLength": 0.9999999999999999,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.06995074619701411
    },
    {
      "rowIndex": 33,
      "pairKey": "b6\u0000b7",
      "selection": {
        "normal": [
          0.0011141413791194426,
          0.9999935728208698,
          -0.0034077860759300677
        ],
        "boundM": -1.4343876050260107e-06,
        "candidateIndex": 8,
        "pointM": [
          -0.09659899791278354,
          3.501102754028611,
          -0.12645052982304322
        ],
        "rawAxisLength": 0.9999678829659269,
        "label": "A.edge.0xB.edge.2",
        "feature": {
          "kind": "edge-cross",
          "axisA": 0,
          "axisB": 2
        }
      },
      "lambdaKgM": 0.01859527273117629
    }
  ]
}
~~~

### YAW tilt onset 상세

~~~json
{
  "step": 35,
  "activeContactPairs": [
    "b0\u0000b1",
    "b1\u0000b2",
    "b2\u0000b3",
    "b3\u0000b4",
    "b5\u0000b6"
  ],
  "floorPoints": [],
  "largestSavedNormalImpulsePoint": [
    {
      "pairKey": "b1\u0000b2",
      "pointId": "face:b2:1:-1:b1:1:1:0",
      "family": "face",
      "pointM": [
        -0.19896243227212387,
        1.0016522654334175,
        0.23454518826823542
      ],
      "normal": [
        -0.0029841781452086195,
        0.999986224138801,
        0.0043181261469918105
      ],
      "warm": {
        "normalNs": 0,
        "tangentNs": [
          0,
          0,
          0
        ]
      },
      "final": {
        "normalNs": 0.305151728275391,
        "tangentNs": [
          0.05731958732071635,
          2.8472259173142675e-05,
          0.03301895034514771
        ]
      }
    }
  ],
  "activeSeparatedOrFloorRows": [
    {
      "rowIndex": 7,
      "pairKey": "b0\u0000floor",
      "selection": {
        "normal": [
          0,
          -1,
          0
        ],
        "boundM": -0.0005704331022600151,
        "candidateIndex": 4,
        "pointM": [
          0.11583743224796839,
          0.0002852165511300353,
          -0.1305057708101146
        ],
        "rawAxisLength": 1,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.05487652849162078
    },
    {
      "rowIndex": 26,
      "pairKey": "b4\u0000b5",
      "selection": {
        "normal": [
          0.0011202682527024508,
          0.9999357416917489,
          0.01128084599726309
        ],
        "boundM": -5.008257741856426e-07,
        "candidateIndex": 4,
        "pointM": [
          0.148797073216937,
          2.4990731546898712,
          0.12942288063918794
        ],
        "rawAxisLength": 1,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.036360040960874494
    },
    {
      "rowIndex": 33,
      "pairKey": "b6\u0000b7",
      "selection": {
        "normal": [
          0.013146821101433554,
          0.9998030560782958,
          0.014866410172837371
        ],
        "boundM": -2.4344444027324386e-06,
        "candidateIndex": 4,
        "pointM": [
          0.15699141824148144,
          3.4983043298021164,
          0.12760194352613544
        ],
        "rawAxisLength": 1,
        "label": "B.face.1",
        "feature": {
          "kind": "face-b",
          "axisB": 1
        }
      },
      "lambdaKgM": 0.012971190995753215
    }
  ]
}
~~~

## 최대 운동과 바닥 범위

| 장면 | 첫 omega metric > 1 / > 5 rad/s | tilt 최대 | drift 최대 | 위치 L artifact 최대 |
|---|---|---|---|---|
| ALIGNED | 16 / 149 | 1.6992107685530264 @ 238 | 1.2146121418177682 @ 332 | 0.06610931049399697 @ 205 |
| OFFSET | 16 / 160 | 2.3050100412031718 @ 283 | 1.7016973861968008 @ 315 | 0.2171287316197986 @ 192 |
| YAW | 24 / 131 | 2.2856195246385838 @ 243 | 2.079861964184823 @ 243 | 0.17606679006988651 @ 224 |

바닥은 세 장면에서 id=floor, centre=[0,-0.1,0], halfExtentsM=[2,0.1,2]이다. footprintContained는 원래 독립 quality observer의 저장 결과를 사용했다. 이번 검토에서 box vertex를 다시 만들지 않았다. 따라서 aggregate false만으로 어느 vertex/body가 최초로 넘어갔는지는 확정하지 않는다. 아래 값은 실패 직전과 실패 순간의 실제 저장 centre/q 및 quality이다.

### ALIGNED 최종 SOURCE

~~~json
{
  "step": 960,
  "quality": {
    "ok": true,
    "metrics": {
      "maxPairPenetrationM": 0,
      "maxFloorPenetrationM": 5.804605811896959e-17,
      "maxHalfspaceIntrusionM": 5.804605811896959e-17,
      "maxQuaternionNormError": 1.3498226133730194e-16,
      "maxHorizontalDriftM": 1.2024224930149647,
      "maxVerticalDriftM": 0,
      "maxLinearSpeedMps": 8.300322618284009e-13,
      "maxAngularSpeedRadps": 1.3585313431519858e-12,
      "footprintContained": true,
      "escapedBelowFloor": false,
      "nearParallelAxisCount": 0,
      "overlapWithoutContactCount": 0,
      "maxTiltRad": 1.5714045640760788,
      "referencePrecisionResolved": true
    },
    "violations": [
      "maxHorizontalDriftM exceeds 0.01 m",
      "upright tilt exceeds one degree"
    ]
  },
  "stateAccepted": true,
  "producerRefusal": false,
  "bodyCentresAndOrientations": [
    {
      "id": "b0",
      "positionM": [
        0.04677092105715182,
        0.2502978044028962,
        0.21123830037325203
      ],
      "orientation": [
        0.0005215889736647435,
        -0.02083195962226968,
        8.355537307221347e-05,
        0.9997828516341627
      ]
    },
    {
      "id": "b1",
      "positionM": [
        -0.42128792207471555,
        0.25015086161168365,
        -0.38315993356526684
      ],
      "orientation": [
        0.030815265047165995,
        0.03087697548316568,
        0.7062439483017661,
        0.7066233206682448
      ]
    },
    {
      "id": "b2",
      "positionM": [
        -0.6251681441016483,
        0.25042642154743655,
        0.40268786804860734
      ],
      "orientation": [
        -0.06554805707578625,
        -0.06473516688042924,
        0.7042780493778213,
        0.70392133051011
      ]
    },
    {
      "id": "b3",
      "positionM": [
        1.0279713090683338,
        0.25015626473835095,
        -0.4213204077460612
      ],
      "orientation": [
        -0.16037988790829938,
        0.16003306669038458,
        -0.6886428349486996,
        0.688795147336282
      ]
    },
    {
      "id": "b4",
      "positionM": [
        0.6006780283580915,
        0.2502009598483659,
        -0.8213352886763496
      ],
      "orientation": [
        0.1373443391640125,
        0.13732699138768148,
        0.6934056410765961,
        0.6938778328057205
      ]
    },
    {
      "id": "b5",
      "positionM": [
        0.12772931292480305,
        0.2502411621607542,
        -0.5814222351289939
      ],
      "orientation": [
        -0.42430378919256206,
        0.5656820476740378,
        0.5653037738523551,
        0.4247372819572434
      ]
    },
    {
      "id": "b6",
      "positionM": [
        -1.2008088629718205,
        0.25029064132147805,
        0.06227299829497959
      ],
      "orientation": [
        0.2663492959418505,
        0.2667588874420022,
        0.6546791222269756,
        0.6552045447355372
      ]
    },
    {
      "id": "b7",
      "positionM": [
        -0.02331256732706502,
        0.25017550850490733,
        0.8635792338568741
      ],
      "orientation": [
        0.3049500187627185,
        0.6380284570106715,
        -0.6377757463207219,
        0.30523314286991493
      ]
    },
    {
      "id": "floor",
      "positionM": [
        0,
        -0.1,
        0
      ],
      "orientation": [
        0,
        0,
        0,
        1
      ]
    }
  ]
}
~~~

### OFFSET 최종 SOURCE

~~~json
{
  "step": 315,
  "quality": {
    "ok": true,
    "metrics": {
      "maxPairPenetrationM": 0,
      "maxFloorPenetrationM": 5.298729092749634e-17,
      "maxHalfspaceIntrusionM": 5.298729092749634e-17,
      "maxQuaternionNormError": 1.0191920782371656e-16,
      "maxHorizontalDriftM": 1.7016973861968008,
      "maxVerticalDriftM": null,
      "maxLinearSpeedMps": 1.1728172087143902,
      "maxAngularSpeedRadps": 3.282596940116389,
      "footprintContained": false,
      "escapedBelowFloor": false,
      "nearParallelAxisCount": 0,
      "overlapWithoutContactCount": 0,
      "maxTiltRad": 1.747336413455328,
      "referencePrecisionResolved": true
    },
    "violations": [
      "cube footprint is outside the finite floor"
    ]
  },
  "stateAccepted": true,
  "producerRefusal": false,
  "bodyCentresAndOrientations": [
    {
      "id": "b0",
      "positionM": [
        0.03576434801496107,
        0.250273859838696,
        0.10727908305457078
      ],
      "orientation": [
        -0.00047038259953720415,
        0.06771312614165668,
        0.00010371501956565803,
        0.9977047161016774
      ]
    },
    {
      "id": "b1",
      "positionM": [
        0.5900790233883166,
        0.2561778341818333,
        0.6934231860675454
      ],
      "orientation": [
        0.610120359825419,
        0.3424473270486381,
        -0.3564055994683323,
        0.6192398754855527
      ]
    },
    {
      "id": "b2",
      "positionM": [
        -0.800019226141963,
        0.2503118383175811,
        0.08857990931301934
      ],
      "orientation": [
        0.07737135285269561,
        0.07802508897749817,
        0.7029628096013865,
        0.7026870196361409
      ]
    },
    {
      "id": "b3",
      "positionM": [
        0.47734012628455136,
        0.2502791256355591,
        -0.5161913324350454
      ],
      "orientation": [
        0.00047087091580764155,
        -0.24049640023886126,
        0.00017726707914108596,
        0.970649899978933
      ]
    },
    {
      "id": "b4",
      "positionM": [
        -1.4605445078322608,
        0.391935363922843,
        0.31258466426688836
      ],
      "orientation": [
        -0.15811763876101576,
        0.3574987524781871,
        0.7502073444540109,
        0.5332751584467833
      ]
    },
    {
      "id": "b5",
      "positionM": [
        -0.05256680691846648,
        0.2586726460259808,
        -0.7024437976426243
      ],
      "orientation": [
        -0.6970107662237527,
        -0.17213130611698998,
        -0.1781708871124394,
        0.6729055953164623
      ]
    },
    {
      "id": "b6",
      "positionM": [
        0.4904139200634114,
        0.2800741315344333,
        -1.6294993652030252
      ],
      "orientation": [
        -0.610261979044434,
        -0.6641354849772565,
        -0.2806533113580435,
        -0.3282348143487528
      ]
    },
    {
      "id": "b7",
      "positionM": [
        1.1630800744454044,
        0.250151708903149,
        -0.8410555974947381
      ],
      "orientation": [
        -0.5984283577109873,
        -0.3769364827041048,
        -0.3768890488215789,
        0.5981279408056057
      ]
    },
    {
      "id": "floor",
      "positionM": [
        0,
        -0.1,
        0
      ],
      "orientation": [
        0,
        0,
        0,
        1
      ]
    }
  ],
  "previousQuality": {
    "ok": true,
    "metrics": {
      "maxPairPenetrationM": 0,
      "maxFloorPenetrationM": 4.917168790168672e-17,
      "maxHalfspaceIntrusionM": 4.917168790168672e-17,
      "maxQuaternionNormError": 1.5543214532889586e-16,
      "maxHorizontalDriftM": 1.7004178609146379,
      "maxVerticalDriftM": null,
      "maxLinearSpeedMps": 1.194396738313509,
      "maxAngularSpeedRadps": 3.323833767964374,
      "footprintContained": true,
      "escapedBelowFloor": false,
      "nearParallelAxisCount": 0,
      "overlapWithoutContactCount": 0,
      "maxTiltRad": 1.7339932982130175,
      "referencePrecisionResolved": true
    },
    "violations": []
  }
}
~~~

### YAW 최종 SOURCE

~~~json
{
  "step": 243,
  "quality": {
    "ok": true,
    "metrics": {
      "maxPairPenetrationM": 4.775740155155885e-17,
      "maxFloorPenetrationM": 1.1707121534492693e-17,
      "maxHalfspaceIntrusionM": 1.1707121534492693e-17,
      "maxQuaternionNormError": 1.5150245765409222e-16,
      "maxHorizontalDriftM": 2.079861964184823,
      "maxVerticalDriftM": null,
      "maxLinearSpeedMps": 2.821070575347647,
      "maxAngularSpeedRadps": 7.223377628411315,
      "footprintContained": false,
      "escapedBelowFloor": false,
      "nearParallelAxisCount": 0,
      "overlapWithoutContactCount": 0,
      "maxTiltRad": 2.2856195246385838,
      "referencePrecisionResolved": true
    },
    "violations": [
      "cube footprint is outside the finite floor"
    ]
  },
  "stateAccepted": true,
  "producerRefusal": false,
  "bodyCentresAndOrientations": [
    {
      "id": "b0",
      "positionM": [
        -0.13808878133050786,
        0.2579372380185474,
        -0.003521380990702976
      ],
      "orientation": [
        0.00030436047941400816,
        -0.00840594038398354,
        0.015689578401871167,
        0.9998415297738592
      ]
    },
    {
      "id": "b1",
      "positionM": [
        0.8084712040448131,
        0.25056812560829667,
        -0.5494957764415578
      ],
      "orientation": [
        -0.15992642819863465,
        0.1594352348391176,
        -0.688324068382999,
        0.689357614261349
      ]
    },
    {
      "id": "b2",
      "positionM": [
        -0.7131674389076504,
        0.25031229556720125,
        -0.006819450072102565
      ],
      "orientation": [
        -0.03689516887043153,
        -0.03668542757955771,
        0.705822937080607,
        0.7064749871072811
      ]
    },
    {
      "id": "b3",
      "positionM": [
        0.9818302469358837,
        0.2519300156909068,
        0.04512060944879021
      ],
      "orientation": [
        -0.07567895787094464,
        0.0704596516722886,
        -0.7029399632643138,
        0.7036927886995524
      ]
    },
    {
      "id": "b4",
      "positionM": [
        0.21468526088541942,
        0.47266156156530514,
        -0.5560851505474822
      ],
      "orientation": [
        -0.24008088725272228,
        0.4841141180315955,
        0.52313294056961,
        0.659034608187938
      ]
    },
    {
      "id": "b5",
      "positionM": [
        -0.18230082067516212,
        0.762622588893363,
        0.15341349549628872
      ],
      "orientation": [
        0.2711974934686781,
        0.254449871469377,
        0.6734634886815786,
        0.6388694012537784
      ]
    },
    {
      "id": "b6",
      "positionM": [
        -0.6200805904445635,
        0.2667998745993848,
        0.5599459280863012
      ],
      "orientation": [
        0.5375731757793019,
        -0.4867276443972333,
        0.4691829649147904,
        0.5039629215486422
      ]
    },
    {
      "id": "b7",
      "positionM": [
        -1.6688196589545514,
        0.4442060858780272,
        1.1711040816486415
      ],
      "orientation": [
        0.42871095792432273,
        0.37667197279340303,
        0.8024642463838555,
        0.17428790188399867
      ]
    },
    {
      "id": "floor",
      "positionM": [
        0,
        -0.1,
        0
      ],
      "orientation": [
        0,
        0,
        0,
        1
      ]
    }
  ],
  "previousQuality": {
    "ok": true,
    "metrics": {
      "maxPairPenetrationM": 4.2774459425515745e-17,
      "maxFloorPenetrationM": 9.059228844262717e-17,
      "maxHalfspaceIntrusionM": 9.059228844262717e-17,
      "maxQuaternionNormError": 9.63107497764291e-17,
      "maxHorizontalDriftM": 2.058559256333524,
      "maxVerticalDriftM": null,
      "maxLinearSpeedMps": 2.848391160947658,
      "maxAngularSpeedRadps": 7.223377628411315,
      "footprintContained": true,
      "escapedBelowFloor": false,
      "nearParallelAxisCount": 0,
      "overlapWithoutContactCount": 0,
      "maxTiltRad": 2.26700122481398,
      "referencePrecisionResolved": true
    },
    "violations": []
  }
}
~~~

## 직접 증거와 추론의 경계
- 직접 증거: 모든 저장된 위치 solve와 독립 position/impulse 검증이 통과했지만, stack quality는 실패했다. ALIGNED는 마지막 속도가 매우 작아도 옆으로 넘어진 자세를 유지했다.
- 직접 증거: omega 변경은 velocity-ready에서 나타났고, q 변경은 다음 free-ready에서 나타났다. position은 q/omega를 직접 바꾸지 않았다.
- 직접 증거: 위치 이동의 orbital L artifact는 0이 아니며 저장된 budget에서 별도 항으로 처리됐다. 위 최대값은 source observer의 저장 scalar이다.
- 추론: sparse/edge contact 전환, point friction/angular coupling, 위치 이동 이후 바뀌는 lever arm이 자세 불안정에 기여할 수 있다. 시간 순서만으로 어느 항이 원인인지 확정할 수 없다.
- 미측정: 새 contact 모델이나 pose/velocity coupling이 이 세 fixture를 통과하는가. solver cap/수치 게이트를 늘리는 것으로 이 geometric quality 실패가 해결된다는 근거는 없다.

