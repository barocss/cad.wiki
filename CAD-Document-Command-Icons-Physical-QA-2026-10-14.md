# CAD document command icons: physical QA — 2026-10-14

[#1564](https://github.com/barocss/barocss/issues/1564) covers the four Open, Download, Fit and Fit selected buttons. Its exact four-path product change was adopted on `develop` at `69b70d24793a6ccc0b73f7543a7385e81c99ca64`. The independent inverse review confirmed that the existing four buttons changed presentation only; their handlers, refs and disabled conditions stayed the same. It also found no header, toolbar, grid or Canvas size change.

On clean `ee3ea922c6553cd6e1b2d8263c4f0dadcb982dd4`, Node 22 headed Chromium ran the source and public compiled flows at 1440×960. Each completed five stages. The four buttons kept 32 px targets, 16 px SVGs, accessible names/titles and keyboard access. Space opened the real file chooser. A 72,000-byte, 16-object Native document opened, and whole-document and selected-body Fit used real bounds and camera changes without changing the accepted source or frame. A Canvas control-point drag was canceled with Escape; a later drag used Native Apply. Download, a fresh browser file chooser, re-edit and a second download passed. All 15 sibling geometries remained in the saved document. Page errors were zero.

The GPU, CAD Editor library and CAD app builds passed. The compiled flow used 12 public runtime entries and 11 declaration entries with no source fallback or declaration diagnostics. A second read of 566 compiled outputs found no SHA mismatch. The clean source-head [CI 38573058882](https://github.com/barocss/barocss/actions/runs/38573058882) passed. The source and compiled receipts are kept locally under `/Users/user/.codex/evidence/cad-icons-1564-current-ee3ea922/`:

- `verification-summary.json` SHA-256 `cc9efdacf0d3911289b76057c4695de4c622189c9b025359cbfedabe55bf9638`.
- `source-attempt-003.json` SHA-256 `dbb4dbbbb488d37379ecac0e6628067c0315fc16f0ad71f9e7ab55d25953bd33`.
- `compiled-attempt-002.json` SHA-256 `e0ab73e3d0535843a981b0c645e09f65fef0a9ad6c77b5bb9af867b2dc819dc6`.

First source attempts 001 and 002 stopped before browser stages because the isolated probe could not resolve `@barocss/gpu`. Compiled attempt 001 timed out during the pointer draft. Those failures remain in the summary. A probe-only fix led to the completed attempts; no product source changed.

![Four document commands in the source browser flow](images/cad-editor-icons-1564/source-four-icons.png)

![Cold file re-edit in the public compiled flow](images/cad-editor-icons-1564/compiled-cold-reedit.png)

This receipt covers the bounded four-command presentation flow. Small screens, OS IME, device loss, broad resource recovery, #1254/#674 integrated acceptance and release remain outside its scope.

The descendant `develop` commit `c86e465702a3f57cea702943575e04f27abe53e2` passed [CI 38574774611](https://github.com/barocss/barocss/actions/runs/38574774611). Its changes after the browser source pin were Native linear-pattern and API/doc/test paths, with no CAD Editor presentation path changed. #1564 is closed for this bounded flow.
