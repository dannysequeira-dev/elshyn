# Conformance and traceability plan

All rows are pending. Test family IDs denote required test suites, not existing tests. The release matrix JSON links feature, target, checkpoint, owner, acceptance criterion and required evidence. At C1 expand every family to concrete fixtures, assertions, runner and artifact paths; map every claimed host capability to passing evidence. No automatic waivers.

| Feature | Checkpoint | AC | Test family | Required evidence |
| --- | --- | --- | --- | --- |
| F01 | C2 | AC01/AC02 | T01-lifecycle | Create/dispose/recreate, suspend/resume, double cancel, no residual timers/handles/subscriptions. |
| F02 | C2 | AC02 | T02-scheduling | Priority ordering, aging, overflow, deadline, continuation, cancellation, bounded queues and backpressure. |
| F03 | C2 | AC02/AC05 | T03-adaptation | Replay with synthetic cadence/pressure, hysteresis, saturation, recovery, missing signals and stable limits. |
| F04 | C2 | AC02/AC05 | T04-ranges | Empty/large/invalid datasets, fixed/variable/grid, anchors, resize, overscan and memory/complexity limits. |
| F05 | C4/C6 | AC02/AC04 | T05-visibility | Hidden/background/foreground/resize transitions; critical work preserved, unavailable signals explicit. |
| F06 | C2 | AC02 | T06-invalidation | Dependency graph updates, batch invalidation, cycles, bounded graph, subscription removal. |
| F07 | C3/C4/C6 | AC02/AC03/AC04 | T07-executors | Registered jobs, saturation, transfer limits, cancellation, failure, UI affinity, inline fallback. |
| F08 | C2 | AC02 | T08-resources | Priority/concurrency limits, rejection, cancellation, starvation resistance and resource release. |
| F09 | C2/C7 | AC02/AC05/AC06 | T09-diagnostics | Bounded metrics, opt-in export, report schema, replay, no external collection or consumer payloads. |
| F10 | C3/C8 | AC03 | T10-interop | Version negotiation, cross-language replay, malformed input, unsafe lifetime/threading, buffer ownership and panic containment. |
| F11 | C5/C6/C9 | AC04/AC08 | T11-packaging | Isolated clean installs and builds from staged artifacts, export/type correctness, ABI slices, size and checksums. |
| F12 | C7/C9 | AC06/AC07/AC08 | T12-dx | CLI command tests, API coverage, all examples, site build, links, Wiki parity, versioning and launch checklist. |
| F13 | C7 | AC02/AC05 | T13-game-loop | Reference frame loop, bounded work and budgets under changing cadence; no renderer or engine dependency. |

## Interpretation

F12 and F13 are project-level deliverables, not a separate CLI or graphics adapter in every language. All platforms still require their own tested documentation and example. Rust/C ABI accepts host-supplied visibility/executor signals; it does not claim an OS UI scheduler. Frameworks inherit full web backend and its explicit no-WASM subset. Platform-specific capabilities must be precisely declared, not silently omitted. At C1 approve a feature x target x backend compatibility matrix with minimum versions, expected results and measured limits. Each required row must identify the test report, commit, environment and independent reviewer before release.
