# CAD mounting plate: physical QA — 2026-10-14

[#1644](https://github.com/barocss/barocss/issues/1644) added the existing modeling editor's mounting-plate preset, two named outputs and a displayed stored-rational plate hole. The 28-path product change was adopted on `develop` at `2fa6d5ce353a0f1947927e16012535de329ad883`. The retained Native baseline is 277,591 bytes, SHA-256 `3ee3d585448a24ad6d8fcdbc3cddd927eb6e13b399db6a707444940080fc4024`. [Manual run 38309246205](https://github.com/barocss/manual/actions/runs/38309246205) published the exact source and its 22 typed downloads. Current develop `c86e465702a3f57cea702943575e04f27abe53e2` passed [CI 38574774611](https://github.com/barocss/barocss/actions/runs/38574774611).

Actual headed Chrome 148/WebGL2 at DPR 2 loaded the genuine preset. It kept `blank` and `plate`, showed `Certified volume unavailable` for the hole, and reported no WebGL or page errors. In Top view the hole was visible and a center click missed the plate. A top-cap click hit the sampled Native face with its original face, surface, inner-loop and edge identity. Selecting `blank` removed the hole from view while the authored source hash stayed unchanged; selecting `plate` restored it. The initial isometric view made the hole hard to see, so the Top view and pick checks are the visual evidence.

The editor accepted a supported radius change from 5 mm to 2.5 mm. Undo and Redo restored the exact authored source bytes. A real 540-byte `part.cad.json` download followed by a fresh browser context and file chooser staged the file without adopting it. Explicit Open restored the plate choice. A later edit of `centerX` to 32.5 mm and `centerY` to 18.75 mm succeeded. Other sampled radii 4 and 6 mm returned the provider's stored-pole-chart refusal and preserved the accepted state; they are not represented as supported edits.

- [Top-view pixel/pick and output-choice report](evidence/cad-plate-1644/baseline-receipt.json), SHA-256 `cbe58fa16e824842d8c831ebb88466f1d0d10f477b106bd90e1e071ebd041d73`.
- [Edit, Undo/Redo and physical file report](evidence/cad-plate-1644/full-receipt.json), SHA-256 `8738e14367f0c942fcfae3097fdd30e18d581916bba48a15e2f45b639e786106`.
- First harness failures and unsupported-radius refusals remain in the local evidence at `/Users/user/.codex/evidence/cad-plate-1644-c86e4657/`. No product source changed during this physical check.

![Plate with a visible through-hole in Top view](images/cad-plate-1644/plate-top.png)

![Fresh file Open followed by a plate edit](images/cad-plate-1644/cold-reedit.png)

This closes the external screen/file gate for the bounded mounting-plate editor preset. The preview remains `solid:false` and `topologyCertified:false`; the separate Native qualification is not a manufacturing or ideal-cylinder volume certificate. Parent #536, #534 and #535 and full #1254/#674 integration remain open.
