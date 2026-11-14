# #2018 independent physical browser check — 2026-10-14 UTC

## Source and environment

- Detached, clean `origin/develop` at `86624b25bb068b4903f7a5893e948a4717130830`.
- Source Git blob IDs: `modeling-structure.ts` `bc91e0c50a5460d69a91118c0211070e1f9475ea`; `modeling-workspace.tsx` `087d76260e1f8159a5ddc1fbcbdf00fa0cffed14`; `modeling-editor.tsx` `7b3193cc8116256940b639c22b6b229cb2617b0b`.
- Node 22.22.0, app Vite 8.3.1 at local port 53188, Chrome 155.0.0.0. The rendered canvas had an active WebGL2 context. Two independent Playwright browser sessions were used. The only console error was a missing `/favicon.ico` (404); no app or GL errors were observed.
- Exact develop CI run [38583596137](https://github.com/barocss/barocss/actions/runs/38583596137): success, including full lint/types/builds and Test and Build.

## Actual UI flow

1. From the default model, created a 32 × 24 × 8 mm rectangular part. Applied front top chamfer 1 mm (native preview volume 6128 mm³) and opposite top chamfer 2 mm (6064 mm³).
2. Selected `Chamfer 02` → `MODIFY` → `Split part`. The default model-X coordinate was 16 mm. Native preview reported `negative=3032`, `positive=3032` mm³. Apply produced five features and exactly two named outputs. [X16 screenshot](x16-two-halves.png) shows the visible seam and both sides.
3. Clicked the left and right solid regions of the actual canvas, separately. The viewport reported `Selected negative face · approximate` and `Selected positive face · approximate`; see [negative pick](x16-negative-pick.yml) and [positive pick](x16-positive-pick.yml). These are approximate triangle picks with native output names, not a certified exact face selection.
4. Edited `splitAt` from 16 to 8 mm. Native preview reported `negative=1516`, `positive=4548` mm³; Apply added one history step (5/5). [X8 screenshot](x8-two-halves.png). Undo restored the input to 16 with history 4/5; Redo restored 8 with history 5/5. See [Undo](undo-x16-dimension.yml) and [Redo](redo-x8-dimension.yml).
5. Entered `splitAt=40` and requested preview. The native engine refused `SELECTION / split`: `Selected positive split side is empty (outside; section dimension -1)`. The two accepted outputs and history 5/5 stayed intact. See [refusal DOM](outside-refusal.yml).
6. Used the browser Download action. It produced a real 836-byte `part.cad.json`, saved as [x8-downloaded.authored.json](x8-downloaded.authored.json), SHA256 `6c550d26a2f81e5649ee81820d2471f2b102ce9df7fd87e68b0e49a33d4f7285`. Its authored graph has five nodes, `splitAt:8`, and exact `negative`/`positive` output references.
7. In a separate fresh browser session that initially showed the default six-feature model, used Choose model file with the downloaded file, explicitly confirmed replacement, and opened it. Native/GPU reconstruction produced five features, two outputs, and reset history 1/1. See [fresh Open](fresh-open-x8.yml) and [screenshot](fresh-open-x8.png). Then changed `backBevelDistance` from 2 to 3 mm: native preview `negative=1496`, `positive=4488` mm³, Apply succeeded with history 2/2. See [reedit](fresh-reedit-back3.yml) and [screenshot](fresh-reedit-back3.png).

## Closure blocker in this pinned build

After the `splitAt=40` refusal, the fixed bottom error alert overlapped the options panel footer at a 1200 × 1089 viewport. A normal pointer click on `Cancel` timed out because the alert intercepted it. A page-level Escape key did not close the panel at that point. The top-right `Close options` button did close it and kept the accepted model. Preserve this first failure: [alert screenshot](refusal-alert-over-cancel.png) and [DOM](outside-refusal.yml). The command's geometry, editing, history, Download, fresh Open and reedit passed, but the physical Cancel path needs a fix and a fresh browser retest before #2018 closes.

The file picker used Playwright's browser file chooser and a real disk file. This did not automate a macOS Finder dialog by pointer. No STL, non-X axis, or full device campaign is claimed.
