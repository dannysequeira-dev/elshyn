# C0 and C1 approval checklist — pending

C0 is complete only when every C0 item below is checked with evidence and maintainer approval. These items cover the C0 definition in [plan.md](../plan.md) and [tasks.md](../tasks.md). Agents do not check them.

## C0 maintainer decisions

- [ ] C0: confirm the ratified constitution record: version, date and decision owners.
- [ ] C0: approve the project name.
- [ ] C0: approve scope: F01-F13, the seven 1.0.0 targets, deferred mobile targets, exclusions and one coordinated 1.0.0 release.
- [ ] C0: approve the support matrix draft, including the Svelte integration style and Angular zone/zoneless support.
- [ ] C0: confirm the ADR dispositions and what stays proposed for C1.
- [ ] C0: approve the license, copyright holder, dependency license policy, NOTICE decision and brand asset terms.
- [ ] C0: allow or decline registry name checks and namespace reservation.
- [ ] C0: establish real conduct and security contacts, including an alternate route.
- [ ] C0: assign governance and release ownership.
- [ ] C0: decide the checkpoint authorization mechanism, cross-shell permission rules and the Spec Kit implementation gate.

## C0 toolchain and environment

- [ ] C0: approve exact toolchain pins, including TypeScript and the documentation site tools, and installation of missing tools.
- [ ] C0: confirm Windows x64 and Linux x64 as mandatory verification platforms, declare their versions and the Chromium, Firefox and WebKit versions; macOS stays unclaimed.
- [ ] C0: commit real lockfiles and use locked, frozen installs and builds in the gates.
- [ ] C0: record a local baseline: foundation gate and `check:scaffold` pass, with exact commit, commands, versions, exit codes and raw logs.

## C0 verification and review

- [ ] C0: verify official Spec Kit and Claude skill/agent discovery and model routing; review settings and effective permissions.
- [ ] C0: activate the approved license and record third-party notices and attribution for vendored material.
- [ ] C0: confirm the release evidence list in the release matrix matches the release policy.
- [ ] C0: confirm the foundation gate covers scope, traceability, routing, integrity and secret checks, with passing negative tests.
- [ ] C0: record independent architecture, security and dependency reviews of the commit proposed for approval, with blocking findings resolved or explicitly accepted by the maintainer.
- [ ] C0: record maintainer approval naming the approved commit.

## C1

- [ ] C1: approve semantic contract, feature capabilities, initialization errors, ABI ownership and error model.
- [ ] C1: measure binding alternatives and approve decisions, resource budgets, reference workloads and hardware.
- [ ] C1: approve the AC09 traces, tolerance, frame count and step limit.
- [ ] C1: approve cancellation-versus-termination, executor-loss, timeout and late-report semantics.
- [ ] C1: approve replay completeness classes and truncation behavior.
- [ ] C1: approve handle, generation-width, threading, buffer and panic rules for the native ABI.
- [ ] C1: approve the proof of no duplicated engine from packed artifacts and consumer bundles.
- [ ] C1: define fixture schema, platform matrix, test plan and evidence collection.
- [ ] C1: review specs/plans/tasks via official Spec Kit; approve before product code.

Do not mark items complete without evidence and maintainer approval.
