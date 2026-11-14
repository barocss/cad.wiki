## Native Surface portable material workflow — actual browser/GPU evidence

2026-10-14. PASS for this finite case on develop `78e84bf55391cc82b9552b3bec84559a2be388bf`. Remote develop was still this SHA at completion. No product code changed. Independent clean GitHub clone; existing dependencies, Node 22.22.0/Vite source mode. Chrome 155.0.8059.40, headless macOS 15.6.1, WebGL2 / ANGLE Metal Apple M3 Max, final GL error 0. This Native route is distinct from the WebGPU Light workbench.

### Actual workflow and result

1. Create Scene → show Source → actual native scene Save. Accepted scene revision 1; Surface A `blend-study` amount 0.25, B `native-blend-b` amount 0.75.
2. Select B → File / Export selected material. Actual browser download saved to disk: 393 bytes. Select A → File / Import material to selected Surface → choose that exact saved file through the browser file-chooser event. Source text and amount stage together. A retains its ID/title/material revision 0; scene revision 1, savedRevision 1, complete accepted state, camera and GPU pixels stay unchanged. Browser focus returned to File. Both transfer menu commands are disabled while this draft is pending.
3. Preview draft changes **17,262 actual GPU pixels**, confined to A at `(170,235)..(359,337)` in 763×562. B remains unchanged. Cancel restores exact original GPU PNG and retains imported source/uniforms. A second Preview → Apply preview advances outer scene 1→2 and only A material 0→1. Complete CAD source/context/targets, both bodies/assets, B material, poses, lighting, camera and destination metadata match the baseline except the intended A values/revisions.
4. Export accepted A before scene Save: 386 actual saved bytes, destination ID `blend-study` and title `Blend study`, imported exact B shader source and amount 0.75. **savedRevision remains 1**, proving material Export did not mark outer scene saved.
5. Undo once → outer revision 3 / A material 0 / original A source and 0.25, exact original GPU PNG. Redo once → outer revision 4 / A material 1 / imported source and 0.75, exact applied GPU PNG. Same Canvas mount throughout this process.
6. Choose the same B file again: identical assignment stays clean at revision 4; saved/history availability and exact GPU pixels remain unchanged. Choose a separate test file with unknown uniform `unknown`: visible `SOURCE_REFUSED`, accepted/draft fields and pixels unchanged. This is an expected validation refusal.
7. Actual scene Save downloaded **5,234 bytes**. Close process; fresh Chrome process → Create Scene → Source → ordinary Open → choose the actual downloaded scene. Accepted scene and raw GPU PNG exactly match Redo. Fresh scene re-save is byte exact; fresh A material export is byte exact (386 bytes). Both consoles: zero errors/warnings.

### Evidence

[Receipt with artifact hashes](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/receipt.json) · [Verified comparisons and file hashes](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/verification.json) · [Pixel comparisons](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/pixel-comparison.json) · [Source provenance](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/source-provenance.json)

[Actual exported B material](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/surface-b.material.json) · [Actual exported A material](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/surface-a.material.json) · [Actual saved scene](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/redo.native-scene.json) · [Fresh re-save](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/fresh-resaved.native-scene.json) · [Fresh material export](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/fresh-surface-a.material.json)

Before import:
![Original Surface A and B](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/a-before-import-page.png)

Imported material Preview:
![Only A changes in Preview](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/a-import-preview-page.png)

Fresh Open:
![Fresh Open reconstructs applied materials](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/fresh-open-page.png)

### Scope and first failure

Full-page/composite Canvas screenshots are retained. Pixel assertions use the original WebGL Canvas `toDataURL()` so toolbar/gizmo overlays cannot create false shader differences; PNG bytes were not edited. The first offline helper wrongly expected draft revisions to advance before Apply. The contract requires retained revisions 1/0; only the comparison expectation was corrected, using already captured evidence. [Original helper failure](https://raw.githubusercontent.com/wiki/barocss/barocss/evidence/gpu-screen-qa-2026-10-14/native-material-transfer-78e84bf5/harness-first-failure.txt). No product/browser retry hid this.

The browser file-chooser event used real saved files; native OS dialog pointer/focus automation is not claimed. This finite case does not establish WebGPU Light #1676, device loss/restoration, stale asynchronous chooser races, oversize/UTF-8/omitted-default/signed-zero portable fixtures, general shader authoring, performance/resources, other browsers or full #1577/#1565/#1049/release acceptance. No issue is closed. #1577 was adopted directly without its own feature PR; PR #1822 receives this actual consumer Preview/Cancel/Apply regression evidence.
