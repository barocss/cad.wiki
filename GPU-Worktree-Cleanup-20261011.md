# GPU owned completed worktree cleanup

Human request `안쓰는 워크트리 정리해줘` was read from Execute Integration's actual userMessage. GPU checked actual native/adopted heads, clean tracked/untracked state, process cwd/open files, caller symlinks and current pinned inputs before acting. This is reversible local checkout cleanup, not product/history/release changes.

NINE unused completed unmanaged GPU checkouts removed. Before EVERY removal, all ignored regular files and symlink targets were externally archived and read back byte/SHA-verified. Branch refs/native commits, shared dependency targets and all external native/source/browser proof remained. Root retained active/blocked1391/1375/source-server/renderer/current primary/other-lane and genuinely pinned inputs. Root separately owns gpu-surface-area cleanup; GPU did not touch it.

Actual allocated checkout bytes removed: 845725696; recovery archive bytes: 2882937; net checkout allocation minus new archives: 842842759. Verified ignored regular files: 1216. Global free-space change also includes other lanes; it is not attributed to this cleanup.

| Removed checkout | Issue | Native branch/head | Adopted code |
| --- | --- | --- | --- |
| gpu-box-geometry | #1359 | codex/gpu-box-geometry / 8ac645da6c9d9c9d23405ab902a8915d42310798 | b97647a79e63afa760f05f1f2953fd122355dd66 |
| gpu-plane-geometry | #1376 | codex/gpu-plane-geometry / c34c56ba9bfc6a670493fa09327217d4e52a947c | 472429d3f3bcd6dfc264959d8bdc772a7a34988c |
| gpu-sphere-geometry | #1379 | codex/gpu-sphere-geometry / 2449de36d92add7218c35f41546bd776bdbed3c4 | 9e00c357559cf47abee5c0b5bd0da7c95565a960 |
| gpu-torus-geometry | #1389 | codex/gpu-torus-geometry / 23d5c066d343cf1aae9f8c81ccda7f79df845bd0 | 9d8cb20e86f34e71271e9b04bb2f55fdd08717de |
| gpu-cylinder-geometry | #1396 | codex/gpu-cylinder-geometry / bef852311db5c7ba1b894ded68d8be546f892f75 | ccc7eba04ea8612530a38d8abf23afa7918f051b |
| gpu-cone-geometry | #1400 | codex/gpu-cone-geometry / 8dbbff137e461e8489e82e217723d4b3965a0d0b | d71c50f46b45c12d023df870228e7bf55b14df85 |
| gpu-capsule-geometry | #1404 | codex/gpu-capsule-geometry / 36420a7e95e624c10a9ac8ef3d9daac0c6cd10f9 | 6d159650af09cafe31f853cc0e23726817b94bdc |
| gpu-recipe-loft-frame | #1405 | codex/gpu-recipe-loft-frame / f6b9f4351933c9024613e79dc4736f1e883322cb | e43885c90a922db3e9ea0aa1178d51a52a3adb44 |
| gpu-surface-elevation-frame | #1409 | codex/gpu-surface-elevation-frame / bc623132cc17e34fdb43a5a5cfbf9f6f3fda5d95 | 74333e3d79781183224389676836941c7ef96c3f |

Exact summary, per-path manifests, regular-file hashes/link targets and verified ignored-proof.tar.gz: `/Users/user/.barocss-ai/v3/gpu-cleanup-20261011/`. RESTORE.md explains restoring ORIGINAL worktree path/native SHA/sparse paths/ignored archive before historical cold configs run. Historical recipe files were not rewritten and no native flow reran. Removal was ordinary git worktree remove; no force/ref deletion/stash/reset/history rewrite. No shared integration tree/source/cache deletion or process kill.

THREE attached managed1059/1072/1082 checkouts were ALREADY absent and not registered in Git; active app attachments are stale metadata. Native/adopted branches and external proof remain, but historical ignored compiled dist preservation is unconfirmed. GPU did not create a false archive, recreate/reset those paths, or count cleanup savings for them. Their missing compiled proof limitation is preserved; any later restoration must qualify actual availability rather than invent old emitted bytes. Scope primary/pinned/active/dirty/reused/blocked paths was retained.

Next independent implementation is selected1414 RoundedBox with exact before-code contract, three disjoint transient helpers, root admission/final evidence; no public1390 or graphics waiting gate. Routine whole-gallery/unit/performance/publication remains deferred.
