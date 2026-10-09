# Material source line comments — #1030

Issue: [#1030](https://github.com/barocss/barocss/issues/1030).

## Ready owned authoring gap

The owner requests continued GPU grammar implementation. Render-editor proposal #1029 names original material source authoring. An annotated elapsed/fade material using `//` fails the actual public compiler (SYNTAX at the annotation period); the same authored source with an existing block comment succeeds. This is a bounded source-authoring gap, not evidence of CAD editor delivery. Open/all-state duplicate search found no matching material line-comment card. Existing block comments remain a working alternative.

## Frozen scope and dependency

Execute GPU owns an isolated clean branch from **5b54e3e901232754c8298f93eceedc39ee582fc8** (native #1027 over #1023/#1021). Only `packages/barocss-gpu/src/mesh-material.ts` and new `examples/gpu-scene/material-line-comments-flow.mjs`. #1027 native receipt6082499215 is available; its Integration adoption is separate and required before serially adopting this child. No manifest, exports, index, runtime, native provider, editor, root/lock/static or ownership transfer. GPU Wiki specification is separately owned.

## Exact syntax and compatibility

Outside a block comment, `//` consumes characters until LF, CR, U+2028, U+2029 or EOF. Terminators remain ordinary whitespace. No escaping or continuation, no string syntax, no nested block-comment change. An inline comment can follow a statement or expression token; tokens on either side of a terminator stay separate. Existing literal division `/` remains a numeric operator; two consecutive slashes start a comment. `//` inside an existing block comment has no separate meaning. Original source is stored byte-for-byte as a JavaScript string; diagnostic start/end stay half-open UTF-16 indices into that unchanged source.

Public compile/validate/lower signatures, MeshMaterialIR version0 and mesh-opaque-fragment-v0 profile, canonical expression/uniform IR and trusted GLSL remain unchanged. Comments introduce zero expression nodes or uniforms. Source64KiB still includes comment UTF-8 bytes; token4096 excludes comment contents exactly like existing block comments. Work256, depth16, locals16, uniforms16, own-data8192/depth24 and range limits remain. Source text and accepted IR stay copied/frozen; IR reconstruction checks the complete original commented source, and getter-bearing data still refuses without execution. Native geometry/F64/UV/IDs, units, frames and derived uploads are untouched. New commented source requires the new parser; this is not backwards source acceptance by an old parser.

## One acceptance flow

Affected GPU build, then ONE compiled public CPU/source/IR/file flow. Save/reopen original LF/CR/CRLF/Unicode-terminator/EOF comments; compare canonical IR and trusted lowering to working block-comment controls. Include RGB/locals/scalar mix/literal division, division separated from its numeric divisor by a line comment, punctuation inside comments and unchanged old syntax. Check exact diagnostic spans after multiline Unicode content, source/token budgets, unterminated block comments, missing syntax hidden by a comment, forged imported IR and getter0. Preserve accepted values on refusal. No broad suite or new browser/pixel/editor/consumer/publication claim.

Record exact clean parent/head, build/flow exits, first failures/repairs, compiled hash and limits. Hand immutable delta once to sole Integration and actual material consumer, then choose next genuinely ready owned work. Planner receives only this new number/title.

## Native completion

Clean `5b54e3e901232754c8298f93eceedc39ee582fc8` → `e5d0031fec73d789d19da9d053e7f5ca22494966`, [receipt6082782033](https://github.com/barocss/barocss/issues/1030#issuecomment-6082782033). Two owned paths; tree clean. Initial affected build emitted, but its zsh wrapper failed to capture the exit (readonly status variable). Retained failure; captured build rerun exit0 with no source repair. First actual public compiled CPU/source/IR/file flow exit0: ten cases,12 expected refusals,getter0. Exact original sources, canonical block-control IR/lowering, UTF-16 diagnostics and source/token budgets passed. Compiled SHA256 `b5c44588e8bdb77c60baca67541e6c1dfc081521a5ee40e7b9b75409efb70793`. Integration pending after1027; no GL/editor/publication claim. A consistent comment-only source edit reconstructs valid IR; the validator is not an immutable-file signature.

## Verified local integration — 2026-10-10

Exact native5b54e3e9→e5d0031f adopted once at `bc38df4cf2251f53101ae045e616012866b3e6b3`; [receipt](https://github.com/barocss/barocss/issues/1030#issuecomment-6083623404). First affected GPU build and first public compiled CPU/source/IR/lowering/cold-file flow passed: 10 cases, 12 expected refusals and zero getters. Actual publishConfig dist paths were consumed. Current emitted SHA256c8addf7058795acd0ee304ebbf1186f0aeeb664413353f8cab5c3df17d25fdf7. Original source/UTF16 spans and inherited RGB/division/mix/locals passed. No integration failure, repair, replay, GL/editor adoption or publication claim. Native wrapper failure remains a separate historical record. #1034 consumes this parent next.
