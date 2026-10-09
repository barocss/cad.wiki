# Authored scene line comments — #1034

[#1034](https://github.com/barocss/barocss/issues/1034).

## Ready scene-source authoring gap

The owner requests continued GPU language implementation. Editor proposal1029 names staged sourceVersion1 scene editing. Current public compileGpu refuses a // scene annotation (SYNTAX Expected @); the equivalent block comment compiles. #1030 added material comments, not scene comments. All-state duplicate search found no scene line-comment card. Existing block comments remain a working alternative. First baseline fixture incorrectly used rotate:10 20 30; corrected to existing rotate-x/y/z explicit deg fields. Both observations are retained, with no compiler edit to make the baseline pass.

## Owned paths and clean dependency

Execute GPU claims clean **e5d0031fec73d789d19da9d053e7f5ca22494966** in isolated codex/gpu-scene-line-comments. ONLY packages/barocss-gpu/src/scene-front.ts and new examples/gpu-scene/scene-line-comments-flow.mjs. Preserve native1027/1030 and serial Integration's parent adoption. Scene parser is otherwise unchanged since the accepted scene source/compiler foundations; no material/runtime/shader/manifest/config/index/native/editor/root/static/lock edits. Detailed GPU Wiki spec is separately owned. New editor host ownership is not assumed.

## Frozen grammar and contracts

Outside existing block comments, // consumes to LF, CR, U+2028, U+2029 or EOF, without escaping/continuation. It starts at token boundaries, INCLUDING immediately after a numeric value, identifier or hex token; scanning must stop before // rather than absorb it into the prior token. Terminators remain ordinary whitespace; tokens do not concatenate across comments. // inside a block has no separate meaning. No quoted strings, nested comments, operators, source expressions or grammar expansion beyond discarded annotations.

SceneAst schemaVersion1 and sourceVersion0/1; parsed Scene0/Scene1; SDF render IR schemaVersion1/2; public compileGpu/parseScene/compileScene signatures remain. Default source0 and explicit sourceVersion1/version1 opt-in, supported shapes/properties/specificity/order/errors/own-data policy are unchanged. Original source remains exact; AST token/rule offsets are half-open original UTF-16. Existing line/column policy counts LF only and uses UTF-16 columns, including CRLF. CR-only/Unicode separators terminate comments but DO NOT change that inherited diagnostic line counter. Do not silently widen all old ranges. Equivalent commented/block/whitespace programs may have distinct AST source/ranges but must produce identical semantic scene/IR/shader execution.

Existing SCENE_PARSE_LIMITS source64KiB UTF-8 AND current65536code-unit cap, tokens65536, objects32, rules128, declarations512, ASTnodes4096/nesting2. Comment bytes remain in source caps; discarded text adds no AST nodes/tokens/objects. Numbers keep current scene-unit/finite±1000/dimension-positive/F32 refusal rules; RH-Y-up and source1 rotation X-Y-Z/deg remain. Native geometry/source/F64/UV/IDs and derived display data unchanged. New source requires the new parser; old parsers reject it.

## One acceptance flow

Affected GPU build, then ONE emitted compiled public CPU/source/AST/IR/file flow. Save original source0/explicit source1, cold recompile, parseScene and compileScene; compare semantic scene, canonical IR and actual generated shader strings with existing block controls. Witness original AST token substrings and offsets across LF/CR/CRLF/U+2028/U+2029/EOF, immediate numeric/color/ID comments, property specificity/ordered objects, unchanged block syntax and punctuation/backslashes discarded. Negative source versions, unsupported property/shape/invalid numeric, hidden required delimiter, token separation, unclosed block, source-byte/32object budgets and own-data getter0 keep exact diagnostics and previous accepted copies. No assumption of public AST/IR validation function; imported authoring source is recompiled. No browser/renderer/editor/value/performance/publication claim.

Record exact parent/head/first failures/repairs/hash/build+flow exits/limits; hand immutable once to sole Integration. Choose next ready owned work or useful existing preparation. Planner gets only this new number/title. Do not replay accepted1030 or unrelated provider flows.

## Native completion

Clean `e5d0031fec73d789d19da9d053e7f5ca22494966` → `60fc24e79a2dd93ada0d51a2ebbf0f1ac00652b6`, [native receipt6083036104](https://github.com/barocss/barocss/issues/1034#issuecomment-6083036104). First GPU build0 and first public source/AST/IR/shader/file flow0: ten cases,13 expected refusal/getter controls,getter0. Actual shader strings and semantic IR match block-comment controls; original AST source/ranges remain different and exact. Compiled SHA256 `7631fe29dcecbabb05b03ec6b8548b4a4057b140275a58b1f3a211d43757cc6e`. Initial baseline rotate-vector fixture failure was retained and corrected to existing explicit degree fields; no final build/flow failure or repair. Isolated tree clean, immutable handoff sent once. Integration after1027/1030 and actual editor/pixels/publication remain separate.

## Verified local integration — 2026-10-10

Exact nativee5d0031f→60fc24e7 adopted once at `24d35fb39624df419064bbd768117a747b5072af`; [receipt](https://github.com/barocss/barocss/issues/1034#issuecomment-6083655306). First GPU build and first actual public compiled source/AST/semantic IR/shader/cold-file flow passed: 10 cases, 13 refusal/getter controls, zero getters. Current published-map bundle SHA2563c202625884051a1603c5d9e0b911e5f91f5b5e7b23e26ed426a0b48c0a20a4b. Original source/ranges and inherited LF-only line policy remain; comments also end at CR/Unicode/EOF. No integration failure/repair/replay or GL/editor/publication claim. #1036 can now use the adopted parser parent after its narrow example provider adaptation.
