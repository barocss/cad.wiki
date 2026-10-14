# GPU complete mount physical QA — 2026-10-14

Issue: [#1375](https://github.com/barocss/barocss/issues/1375). Native source `28618c1d2f0af8a703287ef593133d9bf0b3a297` was integrated locally as `2ccc55256e28decb9438f489440d2a619f40911e`. This source-pinned physical run used the prepared five-path content before its normal PR merge. [PR #2007](https://github.com/barocss/barocss/pull/2007) carries the same five file contents on a newer develop base.

Actual Chromium 155/WebGL2 with ANGLE Metal showed the first accepted multi-asset frame in `ready` state. The retained proof returned `ok: true`, four cases, 13 refusals and zero failures. It included a late texture allocation failure after native uploads. A separate context-loss case reported `context-lost`; cleanup then left zero live Buffer, Program, VertexArray, Framebuffer, Texture, Renderbuffer and Shader objects. Normal and post-loss Dispose reported GL error zero. The context-loss event itself reported the expected lost-context error; this is not a claim that loss never occurred.

- [Full physical summary](evidence/gpu-complete-mount-1375-2026-10-14/physical-summary-with-hashes.json) — SHA-256 `5b3b244d673812ffc88d85e406f329317b42769e3372fe159d115b1d1c11c22a`.
- [Initial display](evidence/gpu-complete-mount-1375-2026-10-14/source-initial.png) — SHA-256 `584fbddafc1342c0cc880be920200cfaefee54ba78df1d25a0c6c37929467554`.
- [After proof](evidence/gpu-complete-mount-1375-2026-10-14/source-after-proof.png) — SHA-256 `9167079ae0412fa8f37afe80b6c2c68c4c3d2a36c6271745921ff694bd8033b9`.
- [Context lost](evidence/gpu-complete-mount-1375-2026-10-14/source-context-lost.png) — SHA-256 `9f099a30c9111b9c92998e9a982a545b60ba787d21318dd6d2a159de4909c953`.

The original native flow's fixed public-export-count check fails on current develop because the namespace grew from 116 to 192 entries. That first failure is preserved. Separate current source/emitted API and file checks passed at 192 entries without product changes. This physical receipt is source-mode evidence; integrated-head and compiled-mode browser acceptance remain separate until checked. Cross-family same-canvas transfer remains [#1922](https://github.com/barocss/barocss/issues/1922) and [#1913](https://github.com/barocss/barocss/issues/1913).

## Compiled develop rerun and saved-file blocker

PR #2007 normally merged at `a82d8a994d7c40fcd474b7f0a365a7c9aaa8f9dd` after mandatory full CI38564843633 passed. A later compiled Chromium/WebGL2 rerun used that exact commit. The first proof driver mistakenly passed each saved `{source, material}` provenance row to a validator that accepts only `material`. The corrected driver preserved the first failed result and then passed the exact saved material objects. Both still failed: Node-saved `linear` channels such as `0.002932318323938363` recompiled in Chrome as `0.0029323183239383624`. Exact reconstructed JSON equality rejected both materials with `MeshMaterialError: Material IR does not match its reconstructed source`, before a target read. The exact saved original frame therefore cannot mount in this compiled browser.

In the same compiled browser, a source-recompiled complete frame presented two entries and two materials. Malformed candidate refusal happened before a target read. Late allocation and first-presentation failure released all seven tracked resource classes; normal Dispose also returned seven live-zero classes, GL0 and console0. Unavailable context was refused. On context loss, Dispose did not throw, but the driver cannot count GL deletions after loss, so this compiled receipt does not claim seven live-zero classes for that case. The earlier source-mode loss receipt remains separate.

- [Corrected compiled receipt](evidence/gpu-complete-mount-1375-compiled-2026-10-14/compiled-result-fixed.json) — SHA-256 `83bc45b3bdf20180d36e07bf2adf830a3147db46a8cc18e58711067c76d4a5de`.
- [Compiled proof driver](evidence/gpu-complete-mount-1375-compiled-2026-10-14/compiled-webgl2-proof.mjs) and [first-frame screenshot](evidence/gpu-complete-mount-1375-compiled-2026-10-14/compiled-first-frame-fixed.png).

#1375 stays OPEN for a bounded cross-runtime material IR repair and a repeat of the exact saved original frame. This does not undo the merged first-frame API or assert a cross-family transfer.
