# CAD feature manual

Last checked: 2026-10-06. [Other engine manual](GPU-Manual) · [Shared transfer](CAD-GPU-Manual-Transfer)

## Start here

Use [the current gallery](http://127.0.0.1:51208/) for examples and [the CAD workspace](http://127.0.0.1:51208/workspace.html) for existing authoring tools on the running local host. Both packages are private experimental; do not use a public npm install command for them. API snippets run from a local checkout containing the stated implementation.

Build the local package before saving a Node snippet at the repository root:

```sh
pnpm --filter @barocss/cad build:library
```

Local examples import `./packages/barocss-cad/dist/index.js`. A separately packed/installed consumer uses the public package specifier `@barocss/cad`. Browser samples use the host-served module URL and a dedicated canvas.

## Feature pages

| Task | Manual | Availability |
|---|---|---|
| Source and parameters | [Source and parameters](CAD-Manual-Source-and-Parameters) | Integrated |
| Curves/surfaces and D1 | [Curves/surfaces and D1](CAD-Manual-Curves-and-Surfaces) | Integrated |
| Closed polygon regions | [Closed polygon regions](CAD-Manual-Polygon-Regions) | #561 native build/run; #562 filled preview active |
| XY profiles and arcs | [XY profiles and arcs](CAD-Manual-Profiles-and-Arcs) | #553 integrated; #554 native verified/integration active |
| Open/capped extrusion | [Open/capped extrusion](CAD-Manual-Extrusion) | Open integrated; capped native verified |
| Topology and restricted solids | [Topology and restricted solids](CAD-Manual-Topology-and-Solids) | Integrated bounded families |
| Preview and workspace | [Preview and workspace](CAD-Manual-Preview-and-Workspace) | Integrated |
| Projects and Undo/Redo | [Projects and Undo/Redo](CAD-Manual-Projects-and-History) | Integrated source0/1 project1 |
| Feature documents and edits | [Feature documents and edits](CAD-Manual-Feature-Documents) | Native verified; host integration pending |
| IGES and STEP | [IGES and STEP](CAD-Manual-IGES-and-STEP) | IGES integrated; STEP blocked |
| Sketch constraints | [Sketch constraints](CAD-Manual-Sketch-Constraints) | #558 native verified; #559 driving extension active |
| CAD→GPU transfer | [CAD→GPU transfer](CAD-GPU-Manual-Transfer) | Integrated supported consumers |

## Version and verification checkpoint

Current verified application checkpoint: #553 `c7b958f8`, retaining #556 camera behavior and exact full/native/browser/file/history/reader gates. Latest independently verified CAD native package: #558 `f4ef7066`, including #553/#554/#555/#557. Those native children await GPU serial current-host integration. #558 equality/anchor constraints are native verified; #559 driving axis dimensions are active, not completed. Source version, native Model version, IR schema, packet version, document version and file format are distinct.

## Manual update rule

Every feature page uses Availability → Purpose/procedure → Example/expected result → Input/errors → Limits → Evidence. Mark planned, active implementation, native verified and integrated separately. Native prechecks do not establish application availability. A closed Issue alone is insufficient without exact final gates.

On each native handoff, Planner updates the bounded API/manual example and evidence. On exact integration completion, Planner updates availability/current-host steps and remaining limits. A changed schema/API/failure rule requires a matching manual change. Examples must be checked against the stated committed package; browser claims cite actual browser/readback gates. Keep English Wiki content, source syntax in code fences/inline code, original units/IDs/version boundaries and private/release status. Do not document planned syntax as accepted.

Related direction: [Native model specification](CAD-Native-Model-Spec) · [Feature backlog](CAD-Feature-Backlog) · [Compiler architecture](GPU-Compiler-Pipeline) · [Goal #503](https://github.com/barocss/barocss/issues/503).

## Current owner prototype-first gate

Implement -> affected build -> short real run -> next feature. Older full-gate requirements in historical records are superseded for current GPU/CAD prototype development. New entries must say prototype build/run checkpoint or fully validated according to actual evidence. Unit/full/reader/packed/all-browser campaigns are deferred; existing evidence is preserved. Function manuals follow actual implemented usage without blocking development on another proof campaign.

Current visible prototype: [Box workspace](http://127.0.0.1:51208/workspace.html#box), #546 at5f9ff0e8. New integrations use affected build/run only; historical full proofs and deferred validation are separate.

## Original one-hole planar trim feature

[Planar faces with holes](CAD-Manual-Planar-Holes) documents actual native572 construction, two-loop identity and point classification. Native build/demo passed; integration is queued. Native575 now adds hole-preserving actual Surface/D1 tessellation with original boundary paths, build/API demo passed and integration queued. Assigned576 adds original annular caps/inner walls/shared through-hole shell incidence. Broader validation is deferred.
