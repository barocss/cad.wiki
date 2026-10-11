# #1035 — 저장 입력 인증 manifest

[설명과 한계](Physics-Box-Impact-Saved-Input-Authentication). 원본 JSON58,995B, SHA256 `c749cc77540d3966f6218a6516cfd5b1ee01f385d42042fabc11edbf9a7b92ee`. 저장 자료만 읽고 인증했으며 물리 계산은 실행하지 않았다. 아래는 그 원본 JSON이다.

```json
{
  "schema": "physics1035.savedInputAuthentication.v1",
  "disposition": "SAVED_INPUT_AUTHENTICATED_NOT_NUMERICAL_READY",
  "native": "a099dbe13418e370962211ef35442be371c77ccd",
  "parent": "397ac1e591375d8b5ce67ffc859bebcbd98db409",
  "measuredSource": "aa4e45ac48f5d125284b8a8783a77e76524b3767",
  "readOnlyRepository": "/Users/user/.barocss-ai/v3/integration",
  "artifacts": [
    {
      "path": "examples/physics-fracture-spike/evidence/clean.json",
      "gitBlobOid": "c956e650d9fdbe55267e33b435a358ebd0eeb1e7",
      "bytes": 477951,
      "sha256": "9e6c8ffb12c4da48bd43a33ec31abd04ec3152f9be12ac2591a11e751150feff",
      "gitBlobRecomputedMatches": true,
      "topLevelKeys": [
        "work_id",
        "nodeVersion",
        "timestamp",
        "gitHead",
        "sourceTreeDirty",
        "ok",
        "resolution",
        "flow"
      ]
    },
    {
      "path": "examples/physics-fracture-spike/evidence/fixture.json",
      "gitBlobOid": "0224353b779dae75416cecc0c848ccca78a9c7d4",
      "bytes": 61913,
      "sha256": "31b61a288ed17aae2460c5260ce0e8130bcc942f178f4bb370dc20576885e3d2",
      "gitBlobRecomputedMatches": true,
      "topLevelKeys": [
        "parameters",
        "parameterJson",
        "parameterSha256",
        "sourceRevisionInput",
        "sourceRevision",
        "whole",
        "fragments",
        "lineage",
        "intactConfig"
      ]
    },
    {
      "path": "examples/physics-fracture-spike/evidence/receipt.json",
      "gitBlobOid": "9d1963dddb1ecf78b5c8400839cb26064c67ff36",
      "bytes": 421,
      "sha256": "b9b4df1657c2720adda40b5dccb74e288bb4b7c1c739dee4b804fa3ceb289918",
      "gitBlobRecomputedMatches": true,
      "topLevelKeys": [
        "issue",
        "parent",
        "cleanSource",
        "sourceTreeDirty",
        "mode",
        "numericalGO",
        "viewerTested",
        "firstWorking",
        "canonicalReport",
        "verdict"
      ]
    }
  ],
  "historicalReceipt": {
    "issue": 828,
    "parent": "397ac1e591375d8b5ce67ffc859bebcbd98db409",
    "cleanSource": "aa4e45ac48f5d125284b8a8783a77e76524b3767",
    "sourceTreeDirty": false,
    "mode": "ordinary public source imports",
    "numericalGO": false,
    "viewerTested": false,
    "firstWorking": "first-working.json",
    "canonicalReport": "clean.json",
    "verdict": "Bounded precut floor/containment/settling NO-GO; release references pass"
  },
  "historicalCleanMetadata": {
    "work_id": 828,
    "nodeVersion": "v22.22.0",
    "timestamp": "2026-10-09T14:23:17.843Z",
    "gitHead": "aa4e45ac48f5d125284b8a8783a77e76524b3767",
    "sourceTreeDirty": false,
    "ok": true,
    "resolution": {
      "sourceFiles": 163,
      "compiledFiles": 0,
      "ownInputs": [
        "packages/barocss-physics/src/types.ts",
        "packages/barocss-physics/src/limits.ts",
        "packages/barocss-physics/src/validation.ts",
        "packages/barocss-physics/src/math.ts",
        "packages/barocss-physics/src/dynamic-anchor-pair.ts",
        "packages/barocss-physics/src/dynamic-fixed-joint.ts",
        "packages/barocss-physics/src/dynamic-hinge-joint.ts",
        "packages/barocss-physics/src/joints.ts",
        "packages/barocss-physics/src/joint-motor.ts",
        "packages/barocss-physics/src/capsule-contact.ts",
        "packages/barocss-physics/src/collision.ts",
        "packages/barocss-physics/src/contact-manifold.ts",
        "packages/barocss-physics/src/persistent-box-contact.ts",
        "packages/barocss-physics/src/ccd-slab.ts",
        "packages/barocss-physics/src/ccd-box.ts",
        "packages/barocss-physics/src/ccd.ts",
        "packages/barocss-physics/src/ccd-pair.ts",
        "packages/barocss-physics/src/broadphase.ts",
        "packages/barocss-physics/src/scene-profile.ts",
        "packages/barocss-physics/src/sleep.ts",
        "packages/barocss-physics/src/world.ts",
        "packages/barocss-physics/src/index.ts",
        "packages/barocss-cad/src/types.ts",
        "packages/barocss-cad/src/math.ts",
        "packages/barocss-cad/src/iges.ts",
        "packages/barocss-cad/src/packet.ts",
        "packages/barocss-cad/src/preview.ts",
        "packages/barocss-cad/src/extrusion-validation.ts",
        "packages/barocss-cad/src/extrusion.ts",
        "packages/barocss-cad/src/derivatives.ts",
        "packages/barocss-cad/src/boundary.ts",
        "packages/barocss-cad/src/face.ts",
        "packages/barocss-cad/src/adjacency.ts",
        "packages/barocss-cad/src/orthogonal-adjacency.ts",
        "packages/barocss-cad/src/box-shell.ts",
        "packages/barocss-cad/src/box-solid.ts",
        "packages/barocss-cad/src/expression-parser.ts",
        "packages/barocss-cad/src/source-ast.ts",
        "packages/barocss-cad/src/data-copy.ts",
        "packages/barocss-cad/src/parameter-semantics.ts",
        "packages/barocss-cad/src/semantic-model.ts",
        "packages/barocss-cad/src/lower-model.ts",
        "packages/barocss-cad/src/model-compiler.ts",
        "packages/barocss-cad/src/curve-source.ts",
        "packages/barocss-cad/src/xy-profile.ts",
        "packages/barocss-cad/src/xy-arc.ts",
        "packages/barocss-cad/src/axis-rectangle-extrusion.ts",
        "packages/barocss-cad/src/axis-rectangle-feature-document.ts",
        "packages/barocss-cad/src/xy-linear-sketch.ts",
        "packages/barocss-cad/src/xy-polygon-region.ts",
        "packages/barocss-cad/src/xy-polygon-preview.ts",
        "packages/barocss-cad/src/xy-polygon-prism-preview.ts",
        "packages/barocss-cad/src/xy-polygon-prism-document.ts",
        "packages/barocss-cad/src/xy-polygon-planar-face.ts",
        "packages/barocss-cad/src/xy-polygon-prism-shell.ts",
        "packages/barocss-cad/src/xy-polygon-prism-shell-preview.ts",
        "packages/barocss-cad/src/xy-polygon-prism-ray-query.ts",
        "packages/barocss-cad/src/xy-polygon-planar-face-hole.ts",
        "packages/barocss-cad/src/xy-polygon-planar-face-hole-preview.ts",
        "packages/barocss-cad/src/xy-polygon-prism-shell-hole.ts",
        "packages/barocss-cad/src/xy-polygon-prism-shell-hole-preview.ts",
        "packages/barocss-cad/src/xy-polygon-prism-hole-document.ts",
        "packages/barocss-cad/src/xy-polygon-prism-shell-hole-ray-query.ts",
        "packages/barocss-cad/src/xy-sketch-document.ts",
        "packages/barocss-cad/src/xy-arc-sketch-document.ts",
        "packages/barocss-cad/src/xy-circle-planar-face.ts",
        "packages/barocss-cad/src/xy-circle-planar-face-preview.ts",
        "packages/barocss-cad/src/xy-circle-prism-shell.ts",
        "packages/barocss-cad/src/xy-circle-prism-shell-preview.ts",
        "packages/barocss-cad/src/xy-circle-prism-document.ts",
        "packages/barocss-cad/src/circle-graph-internal.ts",
        "packages/barocss-cad/src/sketch-circle-feature-graph.ts",
        "packages/barocss-cad/src/sketch-rectangle-feature-graph.ts",
        "packages/barocss-cad/src/driven-sketch-circle-feature-graph.ts",
        "packages/barocss-cad/src/z-axis-revolved-surface.ts",
        "packages/barocss-cad/src/z-axis-revolve-document.ts",
        "packages/barocss-cad/src/z-axis-revolve-preview.ts",
        "packages/barocss-cad/src/compatible-ruled-surface.ts",
        "packages/barocss-cad/src/curve-knot-insertion.ts",
        "packages/barocss-cad/src/surface-control-net.ts",
        "packages/barocss-cad/src/surface-knot-insertion.ts",
        "packages/barocss-cad/src/surface-isocurve.ts",
        "packages/barocss-cad/src/surface-parameter-split.ts",
        "packages/barocss-cad/src/curve-parameter-split.ts",
        "packages/barocss-cad/src/curve-control-polygon.ts",
        "packages/barocss-cad/src/bezier-curve-degree-elevation.ts",
        "packages/barocss-cad/src/surface-bezier-axis-degree-elevation.ts",
        "packages/barocss-cad/src/rational-ruled-surface.ts",
        "packages/barocss-cad/src/degree-matched-bezier-ruled.ts",
        "packages/barocss-cad/src/own-plate-circular-hole.ts",
        "packages/barocss-cad/src/own-plate-circular-hole-preview.ts",
        "packages/barocss-cad/src/own-plane-cylinder-intersection-internal.ts",
        "packages/barocss-cad/src/own-plane-cylinder-intersection.ts",
        "packages/barocss-cad/src/own-homogeneous-bernstein-roots.ts",
        "packages/barocss-cad/src/own-plane-cylinder-clipped.ts",
        "packages/barocss-cad/src/own-curve-plane-intersection.ts",
        "packages/barocss-cad/src/own-multispan-curve-plane.ts",
        "packages/barocss-cad/src/curve-adaptive-sampling.ts",
        "packages/barocss-cad/src/curve-wide-adaptive-sampling.ts",
        "packages/barocss-cad/src/curve-bezier-spans.ts",
        "packages/barocss-cad/src/curve-wide-plane-intersection.ts",
        "packages/barocss-cad/src/own-coincident-plane-clip.ts",
        "packages/barocss-cad/src/own-curve-line-intersection.ts",
        "packages/barocss-cad/src/own-affine-plane-loop-internal.ts",
        "packages/barocss-cad/src/own-convex-loop-clip.ts",
        "packages/barocss-cad/src/own-convex-planar-face.ts",
        "packages/barocss-cad/src/own-convex-planar-face-intersection.ts",
        "packages/barocss-cad/src/own-convex-planar-face-holes.ts",
        "packages/barocss-cad/src/own-convex-planar-face-holes-intersection.ts",
        "packages/barocss-cad/src/own-convex-planar-face-holes-preview.ts",
        "packages/barocss-cad/src/own-convex-planar-face-holes-ray.ts",
        "packages/barocss-cad/src/curve-join.ts",
        "packages/barocss-cad/src/curve-reversal.ts",
        "packages/barocss-cad/src/curve-interval-extraction.ts",
        "packages/barocss-cad/src/surface-region.ts",
        "packages/barocss-cad/src/curve-wide-refinement.ts",
        "packages/barocss-cad/src/surface-axis-reversal.ts",
        "packages/barocss-cad/src/cad-document.ts",
        "packages/barocss-cad/src/cad-document-reference.ts",
        "packages/barocss-cad/src/cad-document-compatibility.ts",
        "packages/barocss-cad/src/cad-document-export.ts",
        "packages/barocss-cad/src/own-cubic-bernstein-roots.ts",
        "packages/barocss-cad/src/own-cubic-curve-plane-intersection.ts",
        "packages/barocss-cad/src/curve-wide-cubic-plane-intersection.ts",
        "packages/barocss-cad/src/curve-wide-control-polygon.ts",
        "packages/barocss-cad/src/curve-wide-reversal.ts",
        "packages/barocss-cad/src/three-section-loft.ts",
        "packages/barocss-cad/src/cad-document-bounds.ts",
        "packages/barocss-cad/src/cad-curve-arc-length.ts",
        "packages/barocss-cad/src/cad-surface-area.ts",
        "packages/barocss-cad/src/cad-assembly.ts",
        "packages/barocss-cad/src/cad-assembly-instance-point.ts",
        "packages/barocss-cad/src/cad-assembly-members.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-arrangement.ts",
        "packages/barocss-cad/src/coplanar-face-boolean.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-mesh-triangulation.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-mesh.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-extrusion-geometry.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-extrusion.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-extrusion-mesh.ts",
        "packages/barocss-cad/src/boolean-extrusion-feature-graph.ts",
        "packages/barocss-cad/src/boolean-extrusion-feature-graph-serde.ts",
        "packages/barocss-cad/src/boolean-extrusion-parameter-lifecycle.ts",
        "packages/barocss-cad/src/boolean-extrusion-feature-lifecycle.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-extrusion-properties.ts",
        "packages/barocss-cad/src/translational-sweep-surface.ts",
        "packages/barocss-cad/src/curve-interpolation-kernel-internal.ts",
        "packages/barocss-cad/src/curve-interpolation.ts",
        "packages/barocss-cad/src/surface-interpolation.ts",
        "packages/barocss-cad/src/curve-parameterization.ts",
        "packages/barocss-cad/src/weighted-curve-interpolation.ts",
        "packages/barocss-cad/src/multi-section-loft.ts",
        "packages/barocss-cad/src/affine-geometry-transform.ts",
        "packages/barocss-cad/src/linear-geometry-pattern.ts",
        "packages/barocss-cad/src/circular-geometry-pattern.ts",
        "packages/barocss-cad/src/second-derivatives.ts",
        "packages/barocss-cad/src/local-curvature.ts",
        "packages/barocss-cad/src/curve-planar-face-material.ts",
        "packages/barocss-cad/src/coplanar-face-boolean-extrusion-mass.ts",
        "packages/barocss-cad/src/extrusion-principal-inertia.ts",
        "packages/barocss-cad/src/section-knot-alignment.ts",
        "packages/barocss-cad/src/exact-boundary-face-adjacency.ts",
        "packages/barocss-cad/src/index.ts"
      ],
      "aliases": false,
      "plugins": false,
      "customConditions": false
    }
  },
  "fixtureEmbeddedEqualsStandalone": true,
  "parameterJsonHashVerified": true,
  "sourceRevisionInputHashAndMembersVerified": true,
  "parameterSha256": "ed0f224c60c41000fb7a4e149a00a6f8640680e0b082eccda94f5a74eda975e2",
  "sourceRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
  "parameters": {
    "dt": 0.008333333333333333,
    "gravityMps2": [
      0,
      -9.81,
      0
    ],
    "maxAbsoluteStep": 480,
    "releaseAtStep": 60,
    "restitution": 0.1,
    "friction": {
      "static": 0.6,
      "dynamic": 0.4
    },
    "whole": {
      "id": "intact",
      "centreM": [
        0,
        1.5,
        0
      ],
      "halfExtentsM": [
        0.1,
        0.1,
        0.1
      ],
      "massKg": 1,
      "velocityMps": [
        0,
        0,
        0
      ],
      "angularVelocityRadps": [
        0,
        0,
        0
      ],
      "orientation": [
        0,
        0,
        0,
        1
      ]
    },
    "fragment": {
      "count": 8,
      "massKg": 0.125,
      "halfExtentsM": [
        0.05,
        0.05,
        0.05
      ],
      "offsetMagnitudeM": 0.05,
      "addedSpeedPerAxisMps": 0.2,
      "addedImpulsePerAxisNs": 0.025
    },
    "floor": {
      "id": "floor",
      "centreM": [
        0,
        -0.05,
        0
      ],
      "halfExtentsM": [
        1,
        0.05,
        1
      ]
    },
    "cad": {
      "sourceVersion": 2,
      "wholeSideMm": 200,
      "fragmentSideMm": 100
    },
    "order": "XYZ bits; x bit0, y bit1, z bit2; fragment_0 through fragment_7",
    "scope": "Separately authored precut geometry; zero-spin explicit release; no automatic cutting or parent-face correspondence"
  },
  "cadSourceRecords": [
    {
      "fixturePointer": "/whole",
      "physicsId": "intact",
      "sourceBytes": 2424,
      "sourceSha256": "4707c3b147bf79cec8c95fd953a0e9ecedd6e26289522957abfe4355449f6f07",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_whole_x_min_surface",
        "fracture_whole_x_max_surface",
        "fracture_whole_y_min_surface",
        "fracture_whole_y_max_surface",
        "fracture_whole_z_min_surface",
        "fracture_whole_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_whole",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_whole_profile",
          "origin": [
            0,
            0
          ],
          "width": 200,
          "height": 200
        },
        "distance": 200
      },
      "centreMm": [
        100,
        100,
        100
      ]
    },
    {
      "fixturePointer": "/fragments/0",
      "physicsId": "fragment_0",
      "sourceBytes": 2459,
      "sourceSha256": "8808ab612c0b4537b8bbd0b10786f12523553eaa77087bdb12288b8f163210b0",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_0_x_min_surface",
        "fracture_fragment_0_x_max_surface",
        "fracture_fragment_0_y_min_surface",
        "fracture_fragment_0_y_max_surface",
        "fracture_fragment_0_z_min_surface",
        "fracture_fragment_0_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_0",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_0_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/1",
      "physicsId": "fragment_1",
      "sourceBytes": 2459,
      "sourceSha256": "8f69a0d0df49ca6fd73cc35f33954222fba61e6a99ee3f5c1befae354072bdb8",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_1_x_min_surface",
        "fracture_fragment_1_x_max_surface",
        "fracture_fragment_1_y_min_surface",
        "fracture_fragment_1_y_max_surface",
        "fracture_fragment_1_z_min_surface",
        "fracture_fragment_1_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_1",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_1_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/2",
      "physicsId": "fragment_2",
      "sourceBytes": 2459,
      "sourceSha256": "7c4f5fcec04aa72b7d72071f07cb1bf6bce97ee9876aeeabe93711ea5625f1e1",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_2_x_min_surface",
        "fracture_fragment_2_x_max_surface",
        "fracture_fragment_2_y_min_surface",
        "fracture_fragment_2_y_max_surface",
        "fracture_fragment_2_z_min_surface",
        "fracture_fragment_2_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_2",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_2_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/3",
      "physicsId": "fragment_3",
      "sourceBytes": 2459,
      "sourceSha256": "a34d5167dd657a5bae590306a7aa8d3bae35c694a701c664203c058f36d986ce",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_3_x_min_surface",
        "fracture_fragment_3_x_max_surface",
        "fracture_fragment_3_y_min_surface",
        "fracture_fragment_3_y_max_surface",
        "fracture_fragment_3_z_min_surface",
        "fracture_fragment_3_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_3",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_3_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/4",
      "physicsId": "fragment_4",
      "sourceBytes": 2459,
      "sourceSha256": "a2a6a6dd18d34948f18dc7ee1c39db9e0da5de9eb52a42f978be32db74c87f97",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_4_x_min_surface",
        "fracture_fragment_4_x_max_surface",
        "fracture_fragment_4_y_min_surface",
        "fracture_fragment_4_y_max_surface",
        "fracture_fragment_4_z_min_surface",
        "fracture_fragment_4_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_4",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_4_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/5",
      "physicsId": "fragment_5",
      "sourceBytes": 2459,
      "sourceSha256": "98627bb0f138227f66ce5604210554b3d11fd7e0523b17ff495427289a725d94",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_5_x_min_surface",
        "fracture_fragment_5_x_max_surface",
        "fracture_fragment_5_y_min_surface",
        "fracture_fragment_5_y_max_surface",
        "fracture_fragment_5_z_min_surface",
        "fracture_fragment_5_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_5",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_5_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/6",
      "physicsId": "fragment_6",
      "sourceBytes": 2459,
      "sourceSha256": "8ec3867ea8cbe49ae99040dfc4b01df93d4239e6c5dc3ba8b76e48c98acf63d8",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_6_x_min_surface",
        "fracture_fragment_6_x_max_surface",
        "fracture_fragment_6_y_min_surface",
        "fracture_fragment_6_y_max_surface",
        "fracture_fragment_6_z_min_surface",
        "fracture_fragment_6_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_6",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_6_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    },
    {
      "fixturePointer": "/fragments/7",
      "physicsId": "fragment_7",
      "sourceBytes": 2459,
      "sourceSha256": "6556e71958796422e1630ad3011008ab747576bd6506bf6fc34b98d03e6d4ec6",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_7_x_min_surface",
        "fracture_fragment_7_x_max_surface",
        "fracture_fragment_7_y_min_surface",
        "fracture_fragment_7_y_max_surface",
        "fracture_fragment_7_z_min_surface",
        "fracture_fragment_7_z_max_surface"
      ],
      "request": {
        "bodyId": "fracture_fragment_7",
        "profile": {
          "kind": "rectangle",
          "id": "fracture_fragment_7_profile",
          "origin": [
            0,
            0
          ],
          "width": 100,
          "height": 100
        },
        "distance": 100
      },
      "centreMm": [
        50,
        50,
        50
      ]
    }
  ],
  "lineage": [
    {
      "fragmentId": "fragment_0",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "8808ab612c0b4537b8bbd0b10786f12523553eaa77087bdb12288b8f163210b0",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_0_x_min_surface",
        "fracture_fragment_0_x_max_surface",
        "fracture_fragment_0_y_min_surface",
        "fracture_fragment_0_y_max_surface",
        "fracture_fragment_0_z_min_surface",
        "fracture_fragment_0_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_1",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "8f69a0d0df49ca6fd73cc35f33954222fba61e6a99ee3f5c1befae354072bdb8",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_1_x_min_surface",
        "fracture_fragment_1_x_max_surface",
        "fracture_fragment_1_y_min_surface",
        "fracture_fragment_1_y_max_surface",
        "fracture_fragment_1_z_min_surface",
        "fracture_fragment_1_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_2",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "7c4f5fcec04aa72b7d72071f07cb1bf6bce97ee9876aeeabe93711ea5625f1e1",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_2_x_min_surface",
        "fracture_fragment_2_x_max_surface",
        "fracture_fragment_2_y_min_surface",
        "fracture_fragment_2_y_max_surface",
        "fracture_fragment_2_z_min_surface",
        "fracture_fragment_2_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_3",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "a34d5167dd657a5bae590306a7aa8d3bae35c694a701c664203c058f36d986ce",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_3_x_min_surface",
        "fracture_fragment_3_x_max_surface",
        "fracture_fragment_3_y_min_surface",
        "fracture_fragment_3_y_max_surface",
        "fracture_fragment_3_z_min_surface",
        "fracture_fragment_3_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_4",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "a2a6a6dd18d34948f18dc7ee1c39db9e0da5de9eb52a42f978be32db74c87f97",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_4_x_min_surface",
        "fracture_fragment_4_x_max_surface",
        "fracture_fragment_4_y_min_surface",
        "fracture_fragment_4_y_max_surface",
        "fracture_fragment_4_z_min_surface",
        "fracture_fragment_4_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_5",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "98627bb0f138227f66ce5604210554b3d11fd7e0523b17ff495427289a725d94",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_5_x_min_surface",
        "fracture_fragment_5_x_max_surface",
        "fracture_fragment_5_y_min_surface",
        "fracture_fragment_5_y_max_surface",
        "fracture_fragment_5_z_min_surface",
        "fracture_fragment_5_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_6",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "8ec3867ea8cbe49ae99040dfc4b01df93d4239e6c5dc3ba8b76e48c98acf63d8",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_6_x_min_surface",
        "fracture_fragment_6_x_max_surface",
        "fracture_fragment_6_y_min_surface",
        "fracture_fragment_6_y_max_surface",
        "fracture_fragment_6_z_min_surface",
        "fracture_fragment_6_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    },
    {
      "fragmentId": "fragment_7",
      "parentRevision": "f01a5d36c8c26da3915afeda81ed65a12d79e5b50c42957838ddfb4619e81e34",
      "authoredSourceSha256": "6556e71958796422e1630ad3011008ab747576bd6506bf6fc34b98d03e6d4ec6",
      "sourceVersion": 2,
      "surfaceIds": [
        "fracture_fragment_7_x_min_surface",
        "fracture_fragment_7_x_max_surface",
        "fracture_fragment_7_y_min_surface",
        "fracture_fragment_7_y_max_surface",
        "fracture_fragment_7_z_min_surface",
        "fracture_fragment_7_z_max_surface"
      ],
      "kind": "authored-precut-fragment",
      "nativeParentFaceCorrespondence": false
    }
  ],
  "savedSnapshotLabels": [
    "0",
    "60-before",
    "60-after",
    "61",
    "120",
    "240",
    "480"
  ],
  "savedSeeds": [
    {
      "pointer": "/flow/first/snapshots/1",
      "label": "60-before",
      "snapshotKeys": [
        "label",
        "absoluteStep",
        "timeSeconds",
        "localStep",
        "localTimeSeconds",
        "worldOffset",
        "phase",
        "sourceRevision",
        "source",
        "lineage",
        "event",
        "world",
        "arraySha256",
        "fullSha256"
      ],
      "clock": {
        "absoluteStep": 60,
        "timeSeconds": 0.5,
        "localStep": 60,
        "localTimeSeconds": 0.5,
        "worldOffset": 0,
        "phase": "intact"
      },
      "worldKeys": [
        "stepIndex",
        "timeSeconds",
        "bodies",
        "contacts",
        "events",
        "joints",
        "ccdHits",
        "pairStats"
      ],
      "bodyCount": 2,
      "bodyIds": [
        "intact",
        "floor"
      ],
      "bodyFieldKeysById": {
        "intact": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "floor": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps"
        ]
      },
      "bodies": [
        {
          "id": "intact",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.1,
              0.1,
              0.1
            ]
          },
          "positionM": [
            0,
            0.2533124999999998,
            0
          ],
          "velocityMps": [
            0,
            -4.905000000000005,
            0
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.006666666666666668,
            0.006666666666666668,
            0.006666666666666668
          ]
        },
        {
          "id": "floor",
          "kind": "static",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              1,
              0.05,
              1
            ]
          },
          "positionM": [
            0,
            -0.05,
            0
          ],
          "velocityMps": [
            0,
            0,
            0
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ]
        }
      ],
      "pairStats": {
        "eligiblePairs": 8,
        "candidatePairs": 0,
        "aabbTests": 8
      },
      "emptyArrays": {
        "contacts": 0,
        "events": 0,
        "joints": 0,
        "ccdHits": 0
      },
      "lineageCount": 8,
      "sourceRecordCount": 9,
      "arrayEncoding": "body submitted order; position3,velocity3,orientation4,angularVelocity3; Float64LE",
      "arrayBytes": 208,
      "arraySha256": "0c97178a5a37593f961762f56dd4182bf26fd3c88e234e453122403758cdd239",
      "arrayHashMatchesSaved": true,
      "fullSha256": "5b9f16f1d21217804b86a852480c28db34a10e5101d35cbf4699c2ac7bbb56dc",
      "fullHashMatchesSaved": true,
      "fullHashMethod": "Original JSON number tokens and insertion order retained; remove label,arraySha256,fullSha256; compact JSON UTF-8, no LF. No JS module executed.",
      "actualRawHexOrBinaryFileInEvidence": false
    },
    {
      "pointer": "/flow/first/snapshots/2",
      "label": "60-after",
      "snapshotKeys": [
        "label",
        "absoluteStep",
        "timeSeconds",
        "localStep",
        "localTimeSeconds",
        "worldOffset",
        "phase",
        "sourceRevision",
        "source",
        "lineage",
        "event",
        "world",
        "arraySha256",
        "fullSha256"
      ],
      "clock": {
        "absoluteStep": 60,
        "timeSeconds": 0.5,
        "localStep": 0,
        "localTimeSeconds": 0,
        "worldOffset": 60,
        "phase": "fragments"
      },
      "worldKeys": [
        "stepIndex",
        "timeSeconds",
        "bodies",
        "contacts",
        "events",
        "joints",
        "ccdHits",
        "pairStats"
      ],
      "bodyCount": 9,
      "bodyIds": [
        "fragment_0",
        "fragment_1",
        "fragment_2",
        "fragment_3",
        "fragment_4",
        "fragment_5",
        "fragment_6",
        "fragment_7",
        "floor"
      ],
      "bodyFieldKeysById": {
        "fragment_0": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_1": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_2": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_3": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_4": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_5": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_6": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "fragment_7": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps",
          "inertiaDiagonalKgM2"
        ],
        "floor": [
          "id",
          "kind",
          "shape",
          "positionM",
          "velocityMps",
          "orientation",
          "angularVelocityRadps"
        ]
      },
      "bodies": [
        {
          "id": "fragment_0",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            -0.05,
            0.20331249999999979,
            -0.05
          ],
          "velocityMps": [
            -0.2,
            -5.105000000000005,
            -0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_1",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            0.05,
            0.20331249999999979,
            -0.05
          ],
          "velocityMps": [
            0.2,
            -5.105000000000005,
            -0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_2",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            -0.05,
            0.30331249999999976,
            -0.05
          ],
          "velocityMps": [
            -0.2,
            -4.7050000000000045,
            -0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_3",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            0.05,
            0.30331249999999976,
            -0.05
          ],
          "velocityMps": [
            0.2,
            -4.7050000000000045,
            -0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_4",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            -0.05,
            0.20331249999999979,
            0.05
          ],
          "velocityMps": [
            -0.2,
            -5.105000000000005,
            0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_5",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            0.05,
            0.20331249999999979,
            0.05
          ],
          "velocityMps": [
            0.2,
            -5.105000000000005,
            0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_6",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            -0.05,
            0.30331249999999976,
            0.05
          ],
          "velocityMps": [
            -0.2,
            -4.7050000000000045,
            0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "fragment_7",
          "kind": "dynamic",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              0.05,
              0.05,
              0.05
            ]
          },
          "positionM": [
            0.05,
            0.30331249999999976,
            0.05
          ],
          "velocityMps": [
            0.2,
            -4.7050000000000045,
            0.2
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ],
          "inertiaDiagonalKgM2": [
            0.00020833333333333337,
            0.00020833333333333337,
            0.00020833333333333337
          ]
        },
        {
          "id": "floor",
          "kind": "static",
          "shape": {
            "kind": "box",
            "halfExtentsM": [
              1,
              0.05,
              1
            ]
          },
          "positionM": [
            0,
            -0.05,
            0
          ],
          "velocityMps": [
            0,
            0,
            0
          ],
          "orientation": [
            0,
            0,
            0,
            1
          ],
          "angularVelocityRadps": [
            0,
            0,
            0
          ]
        }
      ],
      "pairStats": {
        "eligiblePairs": 0,
        "candidatePairs": 0,
        "aabbTests": 0
      },
      "emptyArrays": {
        "contacts": 0,
        "events": 0,
        "joints": 0,
        "ccdHits": 0
      },
      "lineageCount": 8,
      "sourceRecordCount": 9,
      "arrayEncoding": "body submitted order; position3,velocity3,orientation4,angularVelocity3; Float64LE",
      "arrayBytes": 936,
      "arraySha256": "f9f380b95298e29abe72718469221d6b205ce322a86bcf54fd7dab86afd601d6",
      "arrayHashMatchesSaved": true,
      "fullSha256": "0a0fdd4da268ee1c190c07bbeabfd95afb5beef3612e5070983aeadaf6b5b96c",
      "fullHashMatchesSaved": true,
      "fullHashMethod": "Original JSON number tokens and insertion order retained; remove label,arraySha256,fullSha256; compact JSON UTF-8, no LF. No JS module executed.",
      "actualRawHexOrBinaryFileInEvidence": false
    }
  ],
  "originalAdmittedConfigs": [
    {
      "pointer": "/flow/first/admittedConfigs/0",
      "exactKeys": [
        "fixedStepSeconds",
        "gravityMps2",
        "broadPhase",
        "bodies"
      ],
      "bodyCount": 2,
      "bodyIds": [
        "intact",
        "floor"
      ],
      "config": {
        "fixedStepSeconds": 0.008333333333333333,
        "gravityMps2": [
          0,
          -9.81,
          0
        ],
        "broadPhase": "aabb",
        "bodies": [
          {
            "id": "intact",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.1,
                0.1,
                0.1
              ]
            },
            "positionM": [
              0,
              1.5,
              0
            ],
            "velocityMps": [
              0,
              0,
              0
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 1,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "floor",
            "kind": "static",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                1,
                0.05,
                1
              ]
            },
            "positionM": [
              0,
              -0.05,
              0
            ],
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          }
        ]
      },
      "role": "actual original constructor at absolute0; NOT a saved constructor seeded at60"
    },
    {
      "pointer": "/flow/first/admittedConfigs/1",
      "exactKeys": [
        "fixedStepSeconds",
        "gravityMps2",
        "broadPhase",
        "bodies"
      ],
      "bodyCount": 9,
      "bodyIds": [
        "fragment_0",
        "fragment_1",
        "fragment_2",
        "fragment_3",
        "fragment_4",
        "fragment_5",
        "fragment_6",
        "fragment_7",
        "floor"
      ],
      "config": {
        "fixedStepSeconds": 0.008333333333333333,
        "gravityMps2": [
          0,
          -9.81,
          0
        ],
        "broadPhase": "aabb",
        "bodies": [
          {
            "id": "fragment_0",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              -0.05,
              0.20331249999999979,
              -0.05
            ],
            "velocityMps": [
              -0.2,
              -5.105000000000005,
              -0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_1",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              0.05,
              0.20331249999999979,
              -0.05
            ],
            "velocityMps": [
              0.2,
              -5.105000000000005,
              -0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_2",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              -0.05,
              0.30331249999999976,
              -0.05
            ],
            "velocityMps": [
              -0.2,
              -4.7050000000000045,
              -0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_3",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              0.05,
              0.30331249999999976,
              -0.05
            ],
            "velocityMps": [
              0.2,
              -4.7050000000000045,
              -0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_4",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              -0.05,
              0.20331249999999979,
              0.05
            ],
            "velocityMps": [
              -0.2,
              -5.105000000000005,
              0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_5",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              0.05,
              0.20331249999999979,
              0.05
            ],
            "velocityMps": [
              0.2,
              -5.105000000000005,
              0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_6",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              -0.05,
              0.30331249999999976,
              0.05
            ],
            "velocityMps": [
              -0.2,
              -4.7050000000000045,
              0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "fragment_7",
            "kind": "dynamic",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                0.05,
                0.05,
                0.05
              ]
            },
            "positionM": [
              0.05,
              0.30331249999999976,
              0.05
            ],
            "velocityMps": [
              0.2,
              -4.7050000000000045,
              0.2
            ],
            "angularVelocityRadps": [
              0,
              0,
              0
            ],
            "orientation": [
              0,
              0,
              0,
              1
            ],
            "massKg": 0.125,
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          },
          {
            "id": "floor",
            "kind": "static",
            "shape": {
              "kind": "box",
              "halfExtentsM": [
                1,
                0.05,
                1
              ]
            },
            "positionM": [
              0,
              -0.05,
              0
            ],
            "restitution": 0.1,
            "friction": {
              "static": 0.6,
              "dynamic": 0.4
            }
          }
        ]
      },
      "role": "actual release constructor at absolute60/local0; full9body case, NOT an executed single-fragment case"
    }
  ],
  "releaseEventPointer": "/flow/first/event",
  "releaseEventClock": {
    "priorLocalStep": 60,
    "priorLocalTimeSeconds": 0.5,
    "newLocalStep": 0,
    "newLocalTimeSeconds": 0,
    "worldOffset": 60
  },
  "releaseEventMatchesAfterSnapshot": true,
  "sourcePointers": [
    {
      "path": "examples/physics-fracture-spike/fixture.mjs",
      "gitBlobOid": "4daf73e9c58706a10307db5307084ed473c603eb",
      "bytes": 6021,
      "sha256": "39f6bcd38ddb307919449750df056db5e81e12c42ce0d17686bc63e55b410608",
      "readOnlyPointer": true
    },
    {
      "path": "examples/physics-fracture-spike/release-host.mjs",
      "gitBlobOid": "9f00a0034b0c49eca63a1340b58eaa4db584ceb4",
      "bytes": 11093,
      "sha256": "d63acdd89de9ac526de85c654ee4327cff11f97b0ef9507f6248bc9c5c1439ff",
      "readOnlyPointer": true
    },
    {
      "path": "examples/physics-fracture-spike/entry.mjs",
      "gitBlobOid": "ebdf6319de3e801c1342c629a73adfdee6571b1b",
      "bytes": 11590,
      "sha256": "4c97bce4ca7f3fa017d858e96fac4bc798087663ba67d95d611222e62cad22d2",
      "readOnlyPointer": true
    },
    {
      "path": "examples/physics-fracture-spike/metrics.mjs",
      "gitBlobOid": "82f66bdecfad0574337809de405feacb74e2b264",
      "bytes": 4263,
      "sha256": "457a653add5110edfb16b573349735a3b87d9015352e42babf029eb616423fb1",
      "readOnlyPointer": true
    },
    {
      "path": "examples/physics-fracture-spike/CONTRACT.md",
      "gitBlobOid": "b660c60aa0d81d8b1cdeac84cfcf8a766fde147b",
      "bytes": 6835,
      "sha256": "38ba1237928b9a94aa717cab5fde2861b8faa3fe06f850f2da70ecd3a7d847fa",
      "readOnlyPointer": true
    }
  ],
  "proposed1035Cases": [
    {
      "proposalOrdinal": 1,
      "proposedIdentity": "One admitted0.2m whole box, default contacts",
      "proposalAuthority": "https://github.com/barocss/barocss/issues/1035",
      "savedStateBodyPointer": "/flow/first/snapshots/1/world/bodies/0",
      "savedOriginalMetadataBodyPointer": "/flow/first/admittedConfigs/0/bodies/0",
      "savedOriginalFloorConfigPointer": "/flow/first/admittedConfigs/0/bodies/1",
      "allPointersRelativeTo": "evidence/clean.json at a099dbe13418e370962211ef35442be371c77ccd",
      "actualExecuted1035Case": false,
      "completeSelected1035ConfigSaved": false,
      "alternateFixture": false
    },
    {
      "proposalOrdinal": 2,
      "proposedIdentity": "Same whole seed, existing persistent-box-v1",
      "proposalAuthority": "https://github.com/barocss/barocss/issues/1035",
      "savedStateBodyPointer": "/flow/first/snapshots/1/world/bodies/0",
      "savedOriginalMetadataBodyPointer": "/flow/first/admittedConfigs/0/bodies/0",
      "savedOriginalFloorConfigPointer": "/flow/first/admittedConfigs/0/bodies/1",
      "allPointersRelativeTo": "evidence/clean.json at a099dbe13418e370962211ef35442be371c77ccd",
      "actualExecuted1035Case": false,
      "completeSelected1035ConfigSaved": false,
      "alternateFixture": false
    },
    {
      "proposalOrdinal": 3,
      "proposedIdentity": "One0.1m fragment_0, default contacts",
      "proposalAuthority": "https://github.com/barocss/barocss/issues/1035",
      "savedStateBodyPointer": "/flow/first/snapshots/2/world/bodies/0",
      "savedOriginalMetadataBodyPointer": "/flow/first/admittedConfigs/1/bodies/0",
      "savedOriginalFloorConfigPointer": "/flow/first/admittedConfigs/1/bodies/8",
      "allPointersRelativeTo": "evidence/clean.json at a099dbe13418e370962211ef35442be371c77ccd",
      "actualExecuted1035Case": false,
      "completeSelected1035ConfigSaved": false,
      "alternateFixture": false
    },
    {
      "proposalOrdinal": 4,
      "proposedIdentity": "Same single-fragment seed, existing persistent-box-v1",
      "proposalAuthority": "https://github.com/barocss/barocss/issues/1035",
      "savedStateBodyPointer": "/flow/first/snapshots/2/world/bodies/0",
      "savedOriginalMetadataBodyPointer": "/flow/first/admittedConfigs/1/bodies/0",
      "savedOriginalFloorConfigPointer": "/flow/first/admittedConfigs/1/bodies/8",
      "allPointersRelativeTo": "evidence/clean.json at a099dbe13418e370962211ef35442be371c77ccd",
      "actualExecuted1035Case": false,
      "completeSelected1035ConfigSaved": false,
      "alternateFixture": false
    },
    {
      "proposalOrdinal": 5,
      "proposedIdentity": "Same single-fragment default with explicitly enlarged10m floor halfwidth",
      "proposalAuthority": "https://github.com/barocss/barocss/issues/1035",
      "savedStateBodyPointer": "/flow/first/snapshots/2/world/bodies/0",
      "savedOriginalMetadataBodyPointer": "/flow/first/admittedConfigs/1/bodies/0",
      "savedOriginalFloorConfigPointer": "/flow/first/admittedConfigs/1/bodies/8",
      "allPointersRelativeTo": "evidence/clean.json at a099dbe13418e370962211ef35442be371c77ccd",
      "actualExecuted1035Case": false,
      "completeSelected1035ConfigSaved": false,
      "alternateFixture": true
    }
  ],
  "missingOrUnqualified": [
    "No complete saved 60-seeded whole-box constructor: admittedConfigs[0] is initial absolute0; saved60-before raw state and original metadata must be mapped by a future frozen contract.",
    "No executed single-fragment two-body config/trajectory, persistent case config/trajectory, or alternate10m-floor case config/trajectory exists in these selected saved828 artifacts.",
    "No standalone original F64 stream/hex or negative-zero witness is saved for these snapshots; reconstructed saved numeric raw13 bytes match the historical array hash.",
    "CAD Surface-ID byte/lineage claims authenticated as saved records only; no CAD recompilation or independent geometric model run.",
    "Exact Integration adoption and full1035 diagnostic contract remain unchanged start conditions."
  ],
  "executionBoundary": {
    "savedJsonDecoded": true,
    "gitBlobBytesHashed": true,
    "savedBodyBytesEncodedForHashOnly": true,
    "physicalMetricsRecomputed": false,
    "worldCreated": false,
    "worldStepped": false,
    "modelOrReferenceCalled": false,
    "buildOrImportsExecuted": false,
    "repoOrRemoteModified": false
  }
}
```
