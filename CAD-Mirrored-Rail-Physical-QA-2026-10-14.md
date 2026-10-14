# CAD mirrored rail physical QA — 2026-10-14

Issue: [#2008](https://github.com/barocss/barocss/issues/2008). Adopted develop `ec7b5cd8517ee4510730192e0e6086a86e1d82af`; its exact configured CI run [38568576700](https://github.com/barocss/barocss/actions/runs/38568576700) completed successfully. The Manual documentation job was skipped, so this receipt makes no deployment claim.

Actual Chromium/WebGL2 ran one CREATE → Mirror preview/apply on the owned four-node, two-bevel rail. Native replies returned two accepted bodies, `part` (`m3_kept`) and `mirroredRail` (`m4_solid`), each initially 6,064 mm³ and 60 display triangles. Both were visible and independently selected by canvas picks. The model contains the terminal `{kind:"mirror", parent:{node:3,side:"solid"}, plane:"xz"}`. A shared `bevelDistance` edit from 1 to 1.5 changed both native volumes to 6,044 mm³. Undo restored 1/6,064; Redo restored 1.5/6,044. A real browser Download produced the 795-byte `part.cad.json`, SHA-256 `c59d3c4d7c282a0b5b4b0ea171825941a405179a27bbb74d1e4f2b207e999fdb`. A fresh browser context selected that file and Open restored the five-node model, both distinct IDs and the edited parameter.

The proof runner's final assertion assumed the outputs would be ordered `part, mirroredRail`. Native returned `mirroredRail, part`. The runner marked its overall outcome `failed` **after** the physical stages completed. The two named outputs and their IDs satisfy the issue contract; their array order is not a product requirement. This first driver failure and its two failure screenshots remain in the evidence. The browser reported one 404 console resource message; page errors were empty. No claim of a zero-console run is made.

- [Full physical result](evidence/cad-mirror-2008-physical-2026-10-14/physical-result.json) — SHA-256 `b6f51d550bc6d63580fe2bc81987d6d5c9d1be83afcb27f3d8f968813fb766d6`.
- [Mirror applied](evidence/cad-mirror-2008-physical-2026-10-14/04-mirror-applied.png) — SHA-256 `138f1d409476090dfffad13dbbb5ce9afe7f5ededb8d60464c3345cab97a8354`.
- [Both picked](evidence/cad-mirror-2008-physical-2026-10-14/05-picked-both.png), [Undo](evidence/cad-mirror-2008-physical-2026-10-14/08-undo-bevel.png), [Redo](evidence/cad-mirror-2008-physical-2026-10-14/09-redo-bevel.png).
- [Fresh file Open](evidence/cad-mirror-2008-physical-2026-10-14/10-fresh-open-mirror.png) — SHA-256 `7e3790fb4bd1fbfa18d943eae442bb40ea40521c86c59defcd31baf76dcc7019`.
- [Saved authored file](evidence/cad-mirror-2008-physical-2026-10-14/part.cad.json), both worker logs, all stage screenshots and original failure screenshots are retained in the same evidence folder.

This completes the bounded #2008 Editor mirror command. General mirror planes, arbitrary models, independent reshaping of the copy and commercial CAD acceptance remain outside its scope.
