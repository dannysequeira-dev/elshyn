# C0 foundation audit (2026-12-14)

Commit `8ee008abcda81c9b6682c5021ba67e8a5d171a3f`, branch `chore/engineering-foundation`, clean tree at start. Scope: C0 only. No product code, manifest, policy, brand or settings change. This file is the only tracked-path addition; raw logs are in the ignored `.artifacts/`.

Status: **not ready to approve C0.** Nothing here is an approval. All checklist boxes stay unchecked.

Scope preserved: F01-F13 and all eleven targets (rust, c-abi, web, react, vue, svelte, angular, react-native, flutter, kotlin, swift) in one coordinated stable 1.0.0. Nothing below defers or removes any of them.

## 1. Observed evidence

Run 2026-12-14T22:40:30Z on Windows 11 (build 26300), Node 26.13.0. No behavioral tests exist: 0 run, 0 passed, 0 failed.

| Command | Result | Exit | Duration |
| --- | --- | --- | --- |
| `node scripts/check-foundation.mjs` | PASS (43 paths, 13 features, 11 targets, 21 skills, 18 agents) | 0 | 425 ms |
| `node scripts/check-foundation.mjs --with-speckit` | PASS (file presence, constitution parity) | 0 | 387 ms |
| `node scripts/sync-docs.mjs --check` | PASS (26 pages and sidebar) | 0 | 288 ms |
| `specify check` | PASS (tool availability only) | 0 | 3320 ms |
| `specify version` | 1.5.0 | 0 | 2020 ms |
| `node scripts/check-quality.mjs` | **BLOCKED**: `spawnSync cargo ENOENT` | 1 | 432 ms |
| `.specify/scripts/powershell/check-prerequisites.ps1 -Json -PathsOnly` | No active feature (`.specify/feature.json` absent) | 1 | not timed |

`pnpm run check:scaffold` was not used, to avoid an implicit dependency install. The script was run directly with Node, so its pnpm typecheck step was never reached.

Other checks:

- Spec Kit manifests: 22 of 22 SHA-256 hashes match (9 skills, 13 `.specify` files). `workflow.yml` is in neither manifest.
- Upstream tag `v1.5.0` resolves to commit `5e688358d1b016b4ea9ff0c06d463e0a526bdecf`. Upstream license: MIT, copyright GitHub, Inc.
- Constitution and its mirror have identical SHA-256.
- Brand: no diff between the brand commit and HEAD for `brand/` and `docs/brand.md`.
- Secret patterns (AWS, GitHub, npm, Slack, private key headers) over all 3 commits: 0 matching lines. This is a pattern scan, not a dedicated scanner.
- Commit authors and committers: one configured identity; no AI attribution trailers.
- Five `.specify` JSON files are CRLF in the working tree despite `eol=lf` (index is LF).
- Discovery: Claude Code 2.1.347 lists all 18 project agents and all 30 project skills (21 local, 9 Spec Kit). Effective permission enforcement was not tested.

### Local toolchains and hardware

| Item | Observed | Needed |
| --- | --- | --- |
| Rust, cargo, rustup | absent (Windows and WSL) | required for C0 baseline |
| Node / pnpm | 26.13.0 / 12.16.1 | pin |
| Python / uv / specify | 3.12.10 / 0.13.7 / 1.5.0 | ok |
| Git / gh / CMake | 2.43.0 / 2.103.3 / 4.4.4 | ok |
| MSVC | Visual Studio 2022 17.8 with x64 C++ tools | ok for Windows C ABI; confirm version at C1 |
| Linux | WSL Ubuntu 22.04.3, no rustc, node, clang, gcc, cmake | required for Linux target and sanitizers |
| JDK | Temurin 25.0.5 | add the pinned build JDK |
| Android SDK | platforms 33, 34; build-tools 30.0.3, 34.0.0; adb 34.0.5; one API 34 AVD | platform 36/37, NDK absent, Gradle absent |
| Android devices | none attached | physical low and mid tier |
| Flutter / Dart | 3.16.9 / 3.2.6 (January 2024) | far behind the proposed pin |
| Swift, Xcode, macOS | none | **BLOCKED** for all iOS evidence |
| wasm-bindgen, wasm-opt, cargo-deny, cargo-ndk | absent | per pin plan |

Desktop reference candidate: this machine (Intel Core i5-12450H, 31.7 GiB).

## 2. Prioritized blockers

### P0: block C0 approval

| ID | Blocker | Evidence | Remediation | Owner |
| --- | --- | --- | --- | --- |
| P0-1 | License inactive; no private security or conduct route; constitution and ADRs 0001-0009 are Proposed | `LICENSE.proposed`, `SECURITY.md:3-5`, `CODE_OF_CONDUCT.md:11` | Maintainer decisions | maintainer |
| P0-2 | No toolchain pins or lockfiles, which C0 requires | `rust-toolchain.toml:1-3`, `package.json`, no `Cargo.lock`/`pnpm-lock.yaml` | Section 4 | main session |
| P0-3 | TypeScript 5.8.3 pin cannot build the Angular adapter: `@angular/compiler-cli` 22.3.3 and `ng-packagr` 22.3.0 require `>=6.0 <6.1` | npm registry metadata | Pin 6.0.3 | main session |
| P0-4 | Local baseline cannot run: Rust absent | section 1 | Approve rustup install of the pinned release | maintainer |
| P0-5 | F05 is in C2 in the plan and tasks, but in C4/C6 in the matrix and conformance | `plan.md:15`, `tasks.md:7`, `release-matrix.json` F05, `conformance.md:11` | Core policy in C2, host signals in C4/C6 | main session |
| P0-6 | Approval checklist is weaker than the C0 definition: no ADR or name disposition, "lockfile strategy" instead of real lockfiles, no Svelte/Angular style decision | `checklists/approval.md:3-7` vs `plan.md:7` | Adopt section 9 | main session |
| P0-7 | Nothing enforces "no implementation before approval" on the Spec Kit path: `workflow.yml` goes `tasks` to `implement` with no gate, gate verdicts are run inputs, and `speckit-implement` is model-invocable | `.specify/workflows/speckit/workflow.yml:36-80` | Deny the implement skill until C1 approval, and gate or remove the step | maintainer (settings) |
| P0-8 | Publication deny rules match only `Bash(...)`; the primary shell here is PowerShell; several publish verbs are absent | `.claude/settings.json:4-15` | Add PowerShell rules and verbs, then test; keep registry credentials off agent machines | maintainer (settings) |
| P0-9 | Vendored Spec Kit files carry no upstream MIT notice | no license text under `.specify/` | Add third-party notice with commit SHA | main session |
| P0-10 | macOS/Xcode and physical Android and iOS devices unconfirmed (C0 requires confirmation) | section 1 | Name the machines and devices | maintainer |

### P1: must be decided before C1 closes

1. **Backend selection.** `backend: 'auto'` behavior without WASM is undefined; the no-WASM subset is not enumerated (`api-contract.md:22,28`, `architecture.md:29`).
2. **Contract omissions.** No resource-task operation (F08), no trace export or replay operation (F09) (`api-contract.md:7-16`).
3. **Bounded queue against critical work.** No `critical` class exists and full-queue behavior with critical work is undecided.
4. **Time and numbers.** Unit, width, origin, regressions, `usize` on wasm32, the JS 2^53 limit, overflow rule, coordinate type, float determinism.
5. **Handles, buffers, wire.** Generation and reuse, stale or cross-instance use, allocation owner, layout, version negotiation, unknown enum values, batch atomicity.
6. **Errors and threading.** Numeric registry separate from task outcomes; missing codes (stale handle, cycle, buffer too small, limit exceeded, busy, internal); reentrancy, dispose with an outstanding plan, finalizer threads.
7. **Panic strategy.** `catch_unwind` needs `panic=unwind`; size pressure favors `abort`. No profile exists.
8. **Native binary duplication.** Kotlin, Swift, React Native and Flutter packages can meet in one app: duplicate `.so` names, duplicate iOS symbols, two engines. Packaging is currently finalized at C3, after the ABI freeze.
9. **SwiftPM layout and staging** (from tool knowledge, verify by spike). A git-URL Swift package needs `Package.swift` at the repository root, not under `packages/swift/`, or a distribution repository. Publication is a public tag plus hosted XCFramework, which conflicts with staging before public tags.
10. **Spike authorization.** C1 requires prototypes, but no rule authorizes throwaway code or says where it lives.
11. **Feature x target x backend matrix** does not exist.

### P2: fix during C0 or early C1

- Gate coverage (`check-foundation.mjs`): does not check the deny list, hooks, Spec Kit hashes, brand hashes, Cargo or peer dependencies, matrix/plan/conformance agreement, or `examples/game-loop`. P0-5 passes it today.
- `check-quality.mjs`: no `--locked`, no frozen install, `cargo check` instead of a real WASM build.
- F11 checkpoint (C5/C6/C9) omits Rust/C ABI (C3) and web (C4) clean-install gates.
- F13 maps to AC02/AC05, but AC02 covers only F01-F09.
- F05 and F07 have no owning checkpoint for the Rust and C ABI caller-supplied forms.
- Report and replay schema is defined at C7 but needed from C1/C2.
- Size and overhead gates appear only at C8; add them to C2-C6.
- Release evidence list lacks SBOM, checksums, provenance, locked builds, budget pass, device evidence (`release-matrix.json` vs `release-policy.md:5`).
- CLI has no matrix row or distribution channel.
- No shared contract package or peer-dependency topology for web adapters and React Native.
- `site/` has no manifest and is outside the workspace.
- `.gitignore` lacks signing and credential patterns (`*.key *.pem *.p8 *.p12 *.pfx *.jks *.keystore *.mobileprovision .npmrc local.properties`).
- Generated skills run mandatory hooks from `.specify/extensions.yml` if present; the gate should fail when it, `extensions/`, `presets/` or `.mcp.json` appear unreviewed.
- `sync-docs.mjs` follows symlinks and copies raw HTML.
- Agent catalog and agent workflow disagree on preloaded skills.
- Package namespace availability was **not checked**: it would send the project name to third-party services. Needs maintainer permission.

## 3. Platform requirements and interoperability risks

| Target | Proposed floor | Build requirement | Main risk |
| --- | --- | --- | --- |
| Rust | Linux, Windows, macOS | three hosts | MSRV against dev tools |
| C ABI | C99; same three | MSVC, gcc/clang, Apple clang | unwinding, ownership, ABI drift |
| Web, React, Vue, Svelte, Angular | Chromium, Firefox, WebKit; exact versions at C1 | Node, browsers, one physical mobile browser per OS | memory growth detaches views; trap poisons instance; CSP; bundler asset location; duplicate WASM instances |
| React Native | RN 0.89 line, New Architecture, Android 24, iOS 15.1 | NDK, Xcode | no reliable 64-bit in Codegen/JS; reload must destroy handles; thread affinity |
| Flutter | Flutter 3.50 line, Android 24, iOS 15.x | NDK, Xcode | hot restart leaks; isolate sharing; finalizers; build hooks must not require Rust or fetch unverified binaries |
| Kotlin | Android 24 | AGP, NDK, emulator and arm64 device | JNA cost if UniFFI; 16 KB page alignment |
| Swift | iOS 15.1 | macOS, Xcode, XCFramework | SwiftPM layout and tag order |

## 4. Proposed toolchain versions and pinning

Verified against official registries or release feeds on 2026-12-14. Rule proposed: third-party packages at least 14 days old when pinned. None is installed or build-tested together. Recheck at C1.

| Tool | Proposed pin | Released | Note |
| --- | --- | --- | --- |
| Rust | 1.100.1, edition 2024, resolver 3 | 2026-11-25 | set `rust-version`; MSRV policy in ADR-0010 |
| Node | 26.15.0 (LTS), engines floor `>=24.15` | 2026-12-07 | inside 14 days; Angular 22 needs `^22.22.3 \|\| ^24.15 \|\| >=26` |
| pnpm | 12.25.1 via `packageManager` with hash | 2026-11-29 | latest is 12.29.0 |
| TypeScript | 6.0.3 | 2026-04-16 | not 7.0.2: Angular excludes it |
| wasm-bindgen crate and CLI | =0.2.130 | 2026-10-30 | versions must match |
| Vitest / Playwright | 5.1.2 / 1.65.1 | 11-25 / 11-13 | |
| React / Vue / Svelte / Angular | 19.3.1 / 3.5.46 / 5.59.2 / 22.3.0 | | development pins; peer ranges decided at C1 |
| Astro / Starlight / TypeDoc | 7.4.13 / 0.43.2 / 0.28.20 | | |
| proptest / Criterion | 1.12.0 / 0.8.2 | | separate non-published crates |
| cargo-deny / cargo-fuzz / cargo-ndk | 0.22.3 / 0.13.2 / 4.1.2 | | cargo-deny is 11 days old; fuzz needs pinned nightly on Linux |
| cargo-semver-checks / cargo-llvm-cov / cargo-cyclonedx | 0.52.0 / 0.9.4 / 0.5.10 | | newest two are inside 14 days; step back one patch |
| cbindgen / uniffi | 0.29.4 / 0.33.0 | | spike candidates only |
| React Native | 0.89.x | 0.89.0: 2026-12-09 | inside 14 days; older lines not inspected |
| AGP / Gradle / Kotlin | 9.2.1 / 9.4.1 / 2.3.21 | | follow RN 0.89; newest standalone are 9.5.3 / 9.9.4 / 2.5.0 |
| Android NDK | 28.2.13676358 | | default of RN 0.89 and Flutter 3.50; r30 LTS (30.0.16248370) is the alternative |
| compileSdk / targetSdk / minSdk | 37 / 37 / 24 | | Flutter defaults to 36 |
| Build JDK | 17 | | from tool knowledge; verify against AGP 9.2.1 |
| Flutter / Dart | 3.50.1 / 3.14.0 | 2026-11-20 | 3.50.3 is inside 14 days |
| hooks / code_assets | 2.2.0 / 2.2.0 | 08-18 / 11-06 | |
| Xcode / Swift / iOS SDK | 27.2 / 6.4.2 / 27.2 | 2026-10-29 | needs macOS 26.6; 27.3 released today |
| Spec Kit | v1.5.0 at `5e688358d1b016b4ea9ff0c06d463e0a526bdecf` | | tag is 5 days old; already vendored and hash-verified |

Lockfiles: commit `Cargo.lock` and `pnpm-lock.yaml`; use `--locked` and `--frozen-lockfile`; pnpm build scripts denied by default. Gradle wrapper checksum, version catalog, dependency locking and `verification-metadata.xml`. `Package.resolved` for examples; `binaryTarget` checksum. `pubspec.lock` for example and test apps with `--enforce-lockfile`. uv/Python recorded with a constraints file.

## 5. Dependency choices

| Layer | Recommendation | Alternative | Zero-runtime-dependency impact |
| --- | --- | --- | --- |
| core | std only | `hashbrown`, `smallvec`, `serde` | alternatives need an ADR |
| web binding | wasm-bindgen only in `crates/wasm`; no js-sys/web-sys unless measured | raw exports with hand-written TS glue | linked third-party crate and generated glue: needs ADR |
| C header | hand-written contract with C99 layout tests | cbindgen (MPL-2.0, build only) | none |
| Kotlin and Swift | bias to one C ABI: Swift direct import, Kotlin thin JNI shim; spike UniFFI and decide on data | UniFFI (MPL-2.0 runtime); Kotlin UniFFI also needs JNA (Apache-2.0 or LGPL-2.1+, elect Apache) | UniFFI breaks it without an ADR |
| React Native | C++ TurboModule with Codegen over the C ABI | Kotlin/Swift modules; Nitro; uniffi-bindgen-react-native | peers only with the recommendation |
| Flutter | dart:ffi with a build hook bundling hash-checked prebuilt binaries | compile Rust on consumer machine; download at build | hook packages are pubspec dependencies: classify |
| web adapters | framework peers only, native primitives, `importHelpers: false` | tslib, shims, rxjs API | tslib would break it |
| CLI | Rust; clap and serde confined to the CLI crate | hand-written parsing | libraries unaffected |

License allowlist proposal: Apache-2.0, MIT, BSD-2/3, ISC, Unicode-3.0, Zlib. Explicit exceptions for MPL-2.0, JNA under Apache, build-only LGPL (site image library), test-only EPL, OFL fonts. Licenses of packages not queried above are unverified.

## 6. Performance budgets (proposed, nothing measured)

The first five come from `docs/performance.md`; the rest are new proposals to confirm or revise at C1 from spike data.

| Budget | Value |
| --- | --- |
| Scheduler JS entry | <= 10 KiB gzip |
| Full web host JS, excluding WASM and adapters (includes TS subset) | <= 20 KiB gzip |
| Optimized WASM | <= 100 KiB gzip |
| Third-party runtime dependencies, core and base JS | 0 |
| Decision/admission overhead (define at 1,000 queued tasks) | p95 <= 0.5 ms |
| Framework adapter | <= 3 KiB gzip; Angular <= 4 KiB |
| Native engine per ABI, stripped | <= 400 KiB; added compressed download <= 250 KiB |
| WASM cold instantiate, bytes cached | p95 <= 30 ms desktop, <= 100 ms low-tier phone |
| Engine create | p95 <= 2 ms desktop, <= 10 ms low-tier phone |
| Fixed-size range query | p95 <= 0.05 ms |
| Variable-size query or update, 100k items | p95 <= 0.2 ms |
| Boundary crossing, batch of 256 records | p95 <= 0.02 ms C ABI, 0.1 ms WASM, 0.3 ms JSI/JNI/dart:ffi |
| Memory | idle engine <= 256 KiB; 100k variable items <= 2 MiB; initial WASM memory <= 2 MiB |
| Default limits | 4,096 queued tasks; 10k graph nodes, 50k edges; 1,024 metric samples |
| Idle and steady state | 0 timers or wakeups; 0 core heap allocations per plan |
| 1,000 create/dispose cycles | no net growth after warmup |
| Regression tolerance | fail above +5% size or +10% p95 |

Method: release builds of installed packages, fixed seeds, warmup, at least 30 repeats, raw data with commit, device, OS, power state and flags. Reference classes: desktop (above), low-tier and mid-tier Android, one older and one current iPhone. Emulators and simulators never count for performance.

## 7. Contract testing strategy

1. **Fixtures:** versioned, language-neutral JSON with a schema; each case states inputs, explicit timestamps, expected decisions, error codes and state transitions. Expected values are reviewed by hand, never copied from implementation output.
2. **Model and property tests:** a naive reference model for scheduling, ranges and invalidation checks the optimized core; seeds are recorded.
3. **Differential runs:** native, C99 harness, WASM (Node and three browsers), TS subset (only claimed capabilities), Kotlin, Swift, React Native, Flutter. Decisions are bit-exact; tolerance only for declared float outputs.
4. **Host integration:** lifecycle, cancellation, saturation, executor failure, UI affinity, reload and hot restart, SSR import, strict-mode remount.
5. **Adversarial:** fuzz batches, handles and lengths; ASan/UBSan and Miri where supported; panic containment.
6. **Coexistence:** one app with two native Elshyn packages.
7. **Surface diff:** C header, TS declarations, Kotlin, Swift and Dart APIs compared at every checkpoint.
8. **Installed artifacts:** run fixtures against packed packages, not workspace paths.
9. **Matrix check:** each feature x target x backend cell needs a result with fixture hash and commit; a missing cell fails.

## 8. ADR proposals (all Proposed, none written to `docs/adr/`)

| ADR | Decision recommended | Main alternative | Consequence |
| --- | --- | --- | --- |
| 0010 Toolchain pinning and lockfiles | exact pins, committed locks, frozen gates, 14-day age, MSRV and update cadence | floating stable | reproducible; periodic updates |
| 0011 Dependency policy and licenses | define runtime, peer, hook and dev; name unavoidable ones (Rust std, kotlin-stdlib); allowlist | per-case review | enforceable zero-dependency rule |
| 0012 Time and numerics | host-supplied integer microseconds, u64 in core, fixed wire widths, integer or fixed-point policy math, safe integers in JS | f64 ms; BigInt | determinism; explicit limits |
| 0013 IDs, handles, threading | u32 slot plus u32 generation; single-owner instance; reentrant or concurrent call returns `busy` | raw pointers; internal mutex | stale detection; hosts serialize |
| 0014 ABI, wire, ownership | versioned flat little-endian batches, size-prefixed, caller-owned output with required size; hand-written header | JSON; FlatBuffers | no dependency; needs fuzzing |
| 0015 Errors and panic | numeric registry apart from task outcomes; unwind profile plus `catch_unwind`, then poison the instance | `panic=abort` | no foreign unwinding; size cost |
| 0016 Backend selection | `auto` means full WASM or a typed error; TS subset only on explicit request | silent downgrade with report | no hidden partiality |
| 0017 Priorities and overload | enumerated classes with `critical` and reserved bounded capacity; full queue rejects at submit, never drops admitted work | unbounded critical lane; eviction | bounds hold; callers handle rejection |
| 0018 One native artifact | one core library and symbol prefix per platform, shared by Kotlin, Swift, RN, Flutter | static copy per package | no duplication; lockstep versions across registries |
| 0019 Binding technology | spike UniFFI against C ABI wrappers, decide on size, call cost, threading, maintenance | adopt UniFFI now | evidence first |
| 0020 Web and JS topology | DOM-free contract/types package; web runtime as peer of adapters | direct dependency | single runtime instance |
| 0021 Determinism, replay, report schema | freeze at C1; fixed tie-breaks, ordered collections | define at C7 | differential tests possible from C2 |
| 0022 Distribution and publication order | settle SwiftPM layout, prebuilt binaries, checksums, signing, SBOM, partial-publish runbook | per-registry ad hoc | staging proven before C9 |
| 0023 Local supply-chain gates | dependency, license, advisory, secret, hash and artifact-content checks | manual review | blocking evidence without CI |

## 9. C0 approval checklist

Maintainer decisions:

- [ ] Adopt the constitution (version, date, decision owners).
- [ ] Approve scope: F01-F13, eleven targets, exclusions, one 1.0.0 release.
- [ ] Approve or supersede ADRs 0001-0009; accept the 0010-0023 topics, with 0010 and 0011 decided now and the rest at C1.
- [ ] Choose license, copyright holder and brand licensing carve-out.
- [ ] Provide private security route and conduct contacts, including an alternate; state release ownership.
- [ ] Confirm project name; allow or decline registry name checks and namespace reservation without publishing.
- [ ] Approve toolchain pins (section 4) and installation of missing tools.
- [ ] Confirm macOS/Xcode access, Android devices and iPhones by model.
- [ ] Decide the settings changes (PowerShell denies, implement-skill deny) and the `workflow.yml` gate.
- [ ] Decide Svelte integration style and Angular zone/zoneless support.

Repository work after those decisions:

- [ ] Fix F05 checkpoint, F13 mapping, approval checklist, release evidence list.
- [ ] Commit pins and real lockfiles; upgrade TypeScript.
- [ ] Add LICENSE, third-party notices (Spec Kit MIT with SHA), ignore patterns.
- [ ] Extend the foundation gate (P2, first item) and use locked builds.
- [ ] Run the foundation gate and `check:scaffold` to PASS with raw logs.
- [ ] Re-run independent architecture, security and dependency review on the resulting commit.

## 10. C1 implementation preparation plan

Entry: C0 approved and recorded. Specify C1 as `specs/002-contracts/` with Spec Kit and set the active feature. No product code.

| WP | Work | Owner | Depends on | Exit evidence |
| --- | --- | --- | --- | --- |
| 1 | Spike charter: `spikes/`, outside workspaces and packages, never promoted to product code | main + maintainer | C0 | approved ADR or note |
| 2 | Semantic spec: all operations including F08 and F09, ADRs 0012-0017, 0021 | architect | 1 | approved contract; independent review |
| 3 | Fixture schema, report schema, feature x target x backend matrix, per-family T01-T13 cases | quality-engineer | 2 | schema validation; every cell has a runner and artifact path |
| 4 | S1 web binding: wasm-bindgen vs raw ABI, size and call cost, CSP and bundlers | interop-engineer | 1, 2 | raw data |
| 5 | S2 C ABI: header, handles, panic profile, size per ABI | interop-engineer | 2 | C harness, sanitizer logs |
| 6 | S3 Android: JNI shim vs UniFFI | android-engineer | 5; NDK, device | size and latency data |
| 7 | S4 Apple: direct import vs UniFFI; SwiftPM layout from a private tag | ios-engineer | 5; macOS | same; **BLOCKED** without a Mac |
| 8 | S5 RN TurboModule, Flutter hook, two-package coexistence app | react-native-, flutter-engineer | 6, 7 | clean-install logs on both OSes |
| 9 | Reference hardware, workloads, seeds, baselines; confirm section 6 | performance-engineer | 4-8 | approved budget table |
| 10 | Threat model, unsafe policy, supply-chain and artifact gates | security-reviewer, dependency-reviewer (review); tooling-engineer (scripts) | 2 | approved model; gates running |
| 11 | ADRs 0018-0020, 0022, 0023 from spike data; support matrix with exact ranges | architect | 4-10 | maintainer approval |
| 12 | `/speckit-analyze`, C1 report, independent review | main | all | C1 approval |

WP2 is the critical path: no transport or adapter work starts before the contract freezes. Run at most two writing agents at once. A failed or blocked spike blocks the decision it feeds; it does not remove a target.

## 11. Draft threat model (input to C1)

| Boundary | Threats | Controls |
| --- | --- | --- |
| C ABI | dangling or forged handles, double free, length overflow, unwinding, cross-thread use | generational handles, checked math, size/version fields, one allocator owner, fuzzing |
| WASM/JS | detached views, truncation, poisoned instance, asset substitution, CSP | re-acquire views, explicit widths, recreate on trap, no remote fetch |
| UniFFI/JNI | finalizer vs dispose race, wrong thread | idempotent explicit close, no callback under lock |
| JSI/TurboModules | use after reload, off-thread calls, buffer lifetime | invalidate on teardown, copy on retention |
| dart:ffi | isolate lifetime, shared pointers, hook downloads | isolate affinity, NativeFinalizer plus dispose, pinned hashes |
| Workers | untrusted messages, late results, floods | registered job IDs only, validation, generation tags |
| Diagnostics | identifiers in traces, hostile replay files | opt-in, no payloads, bounded parser |
| Supply chain (crates.io, npm, pub.dev, Maven Central, SwiftPM, GitHub Releases) | typosquat, token or key theft, install scripts, mutable tags, replaced assets, partial publish | 2FA, scoped tokens, scripts off, checksums and signatures, immutable tags, runbook |

## 12. Independent review record

Three read-only agents in separate contexts, spawned from this session on commit `8ee008a`. None ran commands; none approves.

| Reviewer | Verdict |
| --- | --- |
| architecture-reviewer | C0 not ready: 4 C0 blockers, 6 C1 blockers |
| security-reviewer | no critical findings, 2 high (P0-7, P0-8), 0 secrets in working tree |
| dependency-reviewer | C0 not ready: 4 blockers (notice, lockfiles, pins, license) |

Their unrun hash, history and registry checks were completed by the main session (section 1 and 4). Their platform-behavior statements are engineering judgment and need spike confirmation.

Raw gate log (re-run after writing this report, ignored path): `.artifacts/c0-gates-2026-12-14.log`, SHA-256 `d03aa069d22b12a270507bf07d7218524c1e207f62a5281502eb1f250c6ba367`. Same exit codes as section 1.
