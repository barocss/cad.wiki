# CAD four-rail circular pattern physical QA — 2026-10-14

Issue: [#2011](https://github.com/barocss/barocss/issues/2011). Product commit `78fca5d35e3deacc2e9dab6ad82b9a2c44f8aad1` and docs/API qualification were adopted on develop `d4040baebdf23ba58e75fa08595ed471b758294d`. The exact configured [CI run 38570998421](https://github.com/barocss/barocss/actions/runs/38570998421) succeeded, including the required `Test and Build` aggregate. The physical run used that exact develop commit.

Actual Chromium/WebGL2 previewed and applied the fixed world-X four-rail circular pattern from the finished two-bevel rail. The Native result had four independently identified bodies: `part` → `m3_kept`, `radialCopy1` → `m4_i1_solid`, `radialCopy2` → `m4_i2_solid`, and `radialCopy3` → `m4_i3_solid`. Each initially measured 6,064 mm³. All four appeared in the same WebGL2 scene and each was selected through an actual canvas pick, including targeted views for the third copy.

A shared `bevelDistance` change from 1 to 1.5 previewed and applied; all four volumes changed to 6,044 mm³. Undo and Redo ran and retained four named Native outputs. Browser Download produced the 922-byte `part.cad.json` (SHA-256 `666958fab01e74fa98fed1d109de4eedc3756cd74ecd6b38738556c1d32ba9dc`). A fresh page selected and opened the saved file, then displayed the four outputs.

Two first automation failures are preserved: a file replacement checkbox locator matched two labels, then a test assumed a visible-output chooser that this model does not have. The proof scoped the file control and verified the whole scene and four real picks. One 404 console resource message occurred. These are recorded, not treated as zero-error browser proof. The tester made no product edits and removed the temporary worktree after preserving evidence.

- [Physical report](evidence/cad-circular-pattern-2011-physical-2026-10-14/issue-2011-physical-report.json) — SHA-256 `8826e56e5ca00c7b86a22bf420004566716dcb9564a86b48008c695fc7334003`.
- [Four-output scene](evidence/cad-circular-pattern-2011-physical-2026-10-14/07-all-outputs-scene.png) — SHA-256 `89daa3f5371666db027fa80dbc6cbcd241f6d469767201cc83020f33946c3641`.
- [Fresh file Open](evidence/cad-circular-pattern-2011-physical-2026-10-14/14-fresh-open.png) — SHA-256 `dbc3585256d735287d285a11f24f2505c76c187d72bb16fb3a42f70ac4d5746d`.
- [Saved authored file](evidence/cad-circular-pattern-2011-physical-2026-10-14/part.cad.json), stage screenshots, Worker logs, pixel statistics and first-failure captures are in the same evidence folder.

This completes the bounded Editor command. Arbitrary axes, counts, source models, downstream features, commercial CAD acceptance and release remain separate.
