# Local projects, accepted state and Undo/Redo

[Manual index](CAD-Manual) · [CAD ↔ GPU transfer](CAD-GPU-Manual-Transfer)

## Availability

Integrated `.barocad.json` project1 and modelling history. Source2 and whole-body/feature documents are not admitted by this application file format.

Last checked: 2026-10-06. Both packages remain private experimental. API snippets use built local ES modules. Save Node snippets at the repository root after building the relevant package. Browser snippets require their stated host/canvas context.

## Save and reopen

1. Apply source or a supported tool update successfully.
2. Select Save project. It downloads `accepted.barocad.json` from accepted state.
3. Before Open, apply or discard pending source edits.
4. Choose the local file. The host validates format/version/fields/source/selected Surface/settings before one renderer transaction.
5. Confirm the intended accepted Surface and, for a recognized Sheet/Quarter-wall, restored dimension editing.

Staged text/fields are not saved. Project1 stores sourceVersion0/1, native source, selected Surface, grid/display settings and supported primitive hints. Hints regain editability only if IDs and canonical source match. It stores no cached validity proof or history stack. A native feature-document0 from [this page](CAD-Manual-Feature-Documents) is a different format.

## Undo and Redo

Undo/Redo cover accepted modelling actions such as source/selection/grid/placement/tool dimension changes. Typing, read-only inspection, camera gestures and Save do not add entries. Current camera settings remain during history restoration. A new successful modelling change truncates Redo; failure preserves prior state and Redo.

The stack retains at most20 states and8 MiB total, with at most300 KiB per project. Apply/discard pending source before restoring. A project file contains the current document only, not the stack.

## Errors and limits

File size≤300 KiB UTF-8; source≤256 KiB. Wrong versions/fields, nonfinite settings, unmatched primitive metadata, unsupported sourceVersion2 or failed rendering reject before adoption. The accepted scene and staged fields remain. Saved data preserves native numeric settings including -0 through its serializer. Project files retain edit intent; IGES is a separate selected geometry export.

## Expected result

Create a Sheet, change its dimensions, save, reopen and Update again. Reopened geometry and valid tool ownership must agree with the accepted source. An invalid file or failed Undo rendering must keep the prior accepted geometry and usable frame when the context is available.

## Evidence and related work

[#522 projects](https://github.com/barocss/barocss/issues/522) · [#525 history](https://github.com/barocss/barocss/issues/525). Reference: `examples/cad-preview/project.mjs`, `history.mjs`, and the project/history browser evidence.
