# Underside pocket browser progress for #1653

The issue remains **OPEN**. An actual browser verified the through-window, editing and file workflow. The current app cannot show the depth-4 underside recess from below.

## Observed run

Clean develop `c997a35b7daaeacdee958920b47f50a529dcfd60`; Node 22, Chrome 155, WebGL2; CAD, Editor and app builds passed. In the `#/model` editor, depth 4→8 changed the accepted `part` volume from 5,632 to 5,120 mm³. A real Top Canvas frame changed 28,137 pixels. Its center changed from RGB `[149,200,231]` to `[44,53,63]`. The center pick selected the original top Face at depth 4 and missed the part at depth 8. Undo/Redo restored the authored source. A two-body request was refused without replacing accepted state. WebGL error and page exception counts were zero.

The browser downloaded a real 762-byte model file (SHA-256 `e0acf8108f7ac0306ae1ced45b87ab840c9608c47e43f4c4cb9c8d68272a1aae`). A fresh browser context staged that file, explicitly opened it, selected `part`, and accepted depth 5 (5,504 mm³). Malformed UTF-8 and oversized files were refused while preserving accepted content. [Full receipt](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/run/receipt.json), [manifest](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/manifest.json), [pixel comparison](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/run/pixel-comparison.json), [downloaded file](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/run/part.cad.json) and [first driver failure](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/first-failure/receipt.json) retain the original values and limits.

![Depth 4 Top Canvas](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/run/depth-4-top.png)

![Depth 8 through-window Canvas](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/cad-1653-browser-2026-10-14/run/depth-8-window.png)

## Remaining gate

The product currently exposes only Top and Isometric views. Both look down onto the part. The depth-4 recess floor and inward walls cannot be observed directly from below in the current UI. A bottom/orbit camera view and a real browser pixel/pick capture of those surfaces are needed before the issue's full external visual gate can close. This run did not automate pointer use in the macOS system file dialog. The existing Native/CPU geometry proof remains separate from actual pixels.
