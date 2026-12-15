# C0 proposals (not applied, not approved)

Base: HEAD `ebee00785622c3a468e5536be24690490fdd3531`. C0 is BLOCKED and C1 is not authorized. Nothing here changes a contract, setting or manifest. Each section ends with the maintainer's decision.

P1-P5 summarize a read-only `architect` (Opus) pass, amended by the main session where marked **Amendment**. P6-P8 are main-session work. UNVERIFIED marks third-party behavior that was not tested or confirmed.

## P1. C0/C1 approval gates: fail-closed at maintainer merge, advisory locally

**Problem.** `workflow.yml` goes `tasks` to `implement` with no gate, and its verdicts are run inputs. `speckit-implement` is model-invocable, continues on a malformed `extensions.yml`, and turns unchecked checklists into a chat question. `SPECIFY_FEATURE_DIRECTORY` silently switches features. Approvals are checkboxes anyone can tick.

**Design.** Edit no upstream file.

1. One record per checkpoint, `governance/approvals/Cn.json`, with a strict schema: checkpoint, scope, active feature, base commit, SHA-256 of every governed file (constitution, matrix, contracts, ADRs, spec/plan/tasks, settings, both Spec Kit manifests, `workflow.yml`), required absence of `.specify/extensions.yml`, `extensions/`, `presets/` and `.mcp.json`, hash of the previous approval, `authorized_paths`, approver, date, decision.
2. A record counts only if it arrives in a commit or tag signed by a key in `governance/allowed_signers`, with a key that needs a human action (hardware touch or a separate machine). Changes to that file must be signed by an existing key.
3. The maintainer runs a copy of `scripts/check-approval.mjs` held outside the repository, with the signer fingerprint and allowed-signers file also held outside it, and takes the history base from a protected ref. In-repository copies are for convenience and prove nothing. It blocks on: missing, unparseable, schema-invalid, unsigned, unknown signer, stale hash, wrong feature, environment override, broken chain, path outside scope, unreviewed extension files, non-approval, or its own internal error. It never prints PASS for a skipped check.
4. Integration: permission denies (P2 below); a `PreToolUse` hook (optional); a merge-time `--history base..HEAD` check that requires a valid ancestor approval for every commit touching product paths; (not in `check-foundation.mjs`, which is a structure check); and no use of `specify workflow run speckit`.

**Amendments.** Claude Code behavior below comes from its documentation and is UNVERIFIED by test.

- Also govern `AGENTS.md`, `CLAUDE.md`, `.claude/agents/`, project skills, `scripts/check-*.mjs` and the allowed-signers file, and refuse to run when `.claude/settings.local.json` overrides hooks. Require a touch-enforcing hardware key type and test that it does.
- Nothing forces a local run; only the maintainer's merge-time check fails closed.
- A hook that crashes, times out or prints invalid output fails open by default. It must set `"onFailure": "block"`, which the Claude Code docs date to v2.1.295; the local version is 2.1.347. Exit code 2 blocks the call. Hooks also run inside subagents.
- Do not deny `Edit`/`Write` on all of `.specify/**`: Spec Kit writes `.specify/feature.json`. Deny `.specify/{scripts,templates,workflows,integrations}/**`, `.claude/settings.json` and `governance/**`.

**Not enforceable.** An agent running as the same OS user can edit files through a shell. Only the signature with an unreachable key, the maintainer's history check and OS-level separation hold. The rest reduces accidents.

**Alternatives.** Edit `workflow.yml` or the skill (breaks provenance, overwritten on upgrade); mandatory Spec Kit hook (model-executed, fails open); git pre-commit hook (bypassable); unsigned record (agent-writable).

**Verify.** One negative test per block condition plus one positive; a seeded unauthorized commit fails `--history`; manual attempts at each denied action.

**Decide:** signing method and key custody; hooks or not (`docs/agent-workflow.md` currently says no shell hooks); governed file set; path-to-checkpoint map; expiry.

## P2. Cross-shell permission enforcement

**Problem.** `.claude/settings.json` denies only `Bash(...)` patterns. The primary shell is PowerShell.

**Verified from the Claude Code docs:** `PowerShell(...)` rules use the Bash shape, match case-insensitively, canonicalize common aliases, and check each command of a compound line. Deny rules apply to subagents and in every permission mode. `Skill(name)` can be denied; the docs do not say whether that stops a user typing `/name`. The docs call these rules not a security boundary.

**Design.** Mirror each rule for both shells and add missing verbs. Proposed additions (syntax untested):

```json
"deny": [
  "PowerShell(git push *)", "PowerShell(gh repo delete *)", "PowerShell(gh pr merge *)",
  "PowerShell(gh release create *)", "PowerShell(npm publish *)", "PowerShell(pnpm publish *)",
  "PowerShell(cargo publish *)", "PowerShell(dart pub publish *)", "PowerShell(flutter pub publish *)",
  "PowerShell(twine upload *)",
  "Bash(git -C * push *)", "Bash(pnpm -r publish *)", "Bash(gh release upload *)",
  "Bash(cargo yank *)", "Bash(cargo owner *)", "Bash(npm unpublish *)", "Bash(npm dist-tag *)",
  "Bash(uv publish *)", "Bash(yarn publish *)", "Bash(*gradlew* publish*)", "Bash(mvn deploy *)",
  "Skill(speckit-implement)", "Skill(speckit-converge)",
  "Read(.env)", "Read(.env.*)", "Read(**/*.pem)", "Read(**/*.key)"
]
```

Each added `Bash` verb also needs its `PowerShell` twin. Add exact `git push` rules for both shells; whether `git push *` matches a bare push is UNVERIFIED. Still uncovered and to be added or accepted: `git -c ... push`, `git send-pack`, aliases, `mvn clean deploy`, `gradle publish` and `:module:publish`, `pod trunk push`, `fastlane`, `xcrun altool`, `changeset publish`, `semantic-release`, `release-it`, workspace-filtered publishes, `gh repo edit|create`, `gh release edit|delete`, `gh secret set`, `gh workflow run`, `gh api`, site deploy CLIs and shell wrappers (`bash -c`, `cmd /c`, `Invoke-Expression`). Pattern rules cannot cover network exfiltration.

Write `Read` denies with `**/` prefixes and include `*.p8`, `*.p12`, `*.jks`, `*.keystore`, `key.properties` and credential files; they would also hide synthetic fixtures from reviewers and do not stop shell reads. Publish denies may also block staging steps, which the maintainer would run by hand. `Read(.env.*)` would also block `.env.example`; narrow it if templates are added. A `gh api` call can publish too and is not covered by any pattern.

The real control is to keep registry and signing credentials off machines where agents run.

**Verify.** Try each denied command form in both shells on a machine with no credentials, network off, against dummy remotes, with the maintainer watching. Add a foundation-gate assertion that every Bash deny has a PowerShell twin.

**Decide:** apply the list; whether to add the gate assertion.

## P3. Toolchain compatibility matrix

Versions and dates were read from official registries on 2026-12-14 during the audit. They were not re-queried for this document, not installed and not build-tested together. Install commands are written from tool knowledge and have **not** been run (UNVERIFIED). Recheck all at C1.

| Tool | Pin | Constraint | Official source | Install | Lock |
| --- | --- | --- | --- | --- | --- |
| Rust | 1.100.1, edition 2024 | above MSRV of proptest 1.88, criterion 1.86, cargo-deny 1.95 (crates.io `rust_version`, audit query) | rustup.rs, static.rust-lang.org | `rustup toolchain install 1.100.1 --profile minimal -c rustfmt,clippy -t wasm32-unknown-unknown` | exact `channel`; `Cargo.lock`; `--locked` |
| Node | 26.15.0 | Angular `^22.22.3 \|\| ^24.15 \|\| >=26`; 7 days old at audit | nodejs.org/dist | installer, check `SHASUMS256.txt` | `.nvmrc`, `engines` |
| pnpm | 12.25.1 | | pnpm.io, registry.npmjs.org | `pnpm self-update 12.25.1` | `packageManager` with hash; `pnpm-lock.yaml`; `--frozen-lockfile` |
| TypeScript | 6.0.3 | Angular `>=6.0 <6.1`; TypeDoc up to 6.0 | npm | workspace devDependency | pnpm lock |
| wasm-bindgen | 0.2.130 | crate and CLI identical | crates.io | `cargo install wasm-bindgen-cli --version 0.2.130 --locked` | `=0.2.130` |
| Test/build cargo tools | cargo-deny 0.22.3, cargo-fuzz 0.13.2, cargo-ndk 4.1.2 | cargo-deny 11 days old; fuzz needs a pinned nightly on Linux | crates.io | `cargo install <tool> --version <v> --locked` | version script |
| SBOM/coverage/semver | cargo-cyclonedx 0.5.10, cargo-llvm-cov 0.9.4, cargo-semver-checks 0.52.0 (2026-12-02, under 14 days) | llvm-cov and semver-checks are under 14 days: pick an older patch at C1 | crates.io | as above | version script |
| Libraries for tests | proptest 1.12.0, criterion 0.8.2 | non-published crates only | crates.io | manifest | `Cargo.lock` |
| JS tools | Vitest 5.1.2, Playwright 1.65.1, Astro 7.4.13, Starlight 0.43.2, TypeDoc 0.28.20 | site needs its own manifest | npm | `pnpm install --frozen-lockfile` | pnpm lock |
| Frameworks | React 19.3.1, Vue 3.5.46, Svelte 5.59.2, Angular 22.3.0 | development pins; peer ranges at C1 | npm | as above | pnpm lock |
| React Native | 0.89.x | 0.89.0 was 5 days old; needs React `^19.3`; min iOS 15.1, min SDK 24 | npm, github.com/facebook/react-native | example app manifest | pnpm lock, Gradle, Pods |
| JDK | 17 | UNVERIFIED for AGP 9.2.1; local is 25 | adoptium.net | installer | Gradle toolchain |
| Gradle / AGP / Kotlin | 9.4.1 / 9.2.1 / 2.3.21 | from the RN 0.89.0 template; newer standalone releases exist | gradle.org, Google Maven, Maven Central | wrapper with `distributionSha256Sum` | version catalog, dependency locking, `verification-metadata.xml` |
| Android SDK / NDK | compile/target 37, min 24; NDK 28.2.13676358 | NDK is the RN 0.89 and Flutter 3.50 default; Flutter compile default is 36; r30 LTS is the alternative | dl.google.com | `sdkmanager "platforms;android-37.0" "build-tools;37.0.0" "ndk;28.2.13676358"` | exact strings |
| Flutter / Dart | 3.50.1 / 3.14.0 | `hooks` 2.2.0, `code_assets` 2.2.0 | docs.flutter.dev release archive, pub.dev | unpack release archive | `pubspec.lock` in apps; `--enforce-lockfile` |
| Xcode / Swift | 27.2 / 6.4.2 | needs macOS 26.6; no Mac available | developer.apple.com/download | manual | `.xcode-version`, `Package.resolved` |
| Spec Kit / uv | v1.5.0 at `5e688358d1b016b4ea9ff0c06d463e0a526bdecf`; uv version to record | installed copy records this commit | github.com/github/spec-kit | `uv tool install specify-cli --from git+https://github.com/github/spec-kit.git@5e688358d1b016b4ea9ff0c06d463e0a526bdecf` | constraints file |

Order: Rust, Node and pnpm are enough to run the baseline commands (C0 stays blocked on its other items). Android, Flutter and Apple tooling can follow before C1 spikes.

**Decide:** approve pins; the 14-day age rule and its exceptions; NDK line; who installs.

## P4. Licensing and third-party attribution policy

1. Project license: Apache-2.0 (candidate). Until ratified, `LICENSE.proposed` grants nothing.
2. Shipped runtime dependencies: zero for core and base JS; any exception needs an ADR.
3. Allowed: Apache-2.0, MIT, BSD-2/3, ISC, Unicode-3.0, Zlib. Case-by-case with a recorded exception: MPL-2.0, dual-licensed packages (elect the permissive option), build-only LGPL, test-only EPL, OFL fonts. Anything else is rejected.
4. Vendored material: keep the upstream license text, source, version and commit in `THIRD_PARTY_NOTICES.md`; verify hashes in the gate.
5. Every distributed artifact carries LICENSE and its own third-party notices, including Rust standard library components for native and WASM binaries. Generate them from lockfiles and check the packed file list.
6. Brand assets and name: state separately that the code license grants no trademark rights and define brand asset terms.
7. Contributions: DCO sign-off (proposed), no CLA.

**Decide:** license; copyright holder; allowlist; brand terms; DCO.

## P5. Native engine ownership and deduplication

**Problem.** Kotlin, Swift, React Native and Flutter packages can meet in one app: duplicate `.so` names, duplicate iOS symbols, two engines, double size.

**Design.**
- One core per platform, one `elshyn_` C symbol prefix: Android `libelshyn.so` shipped only by one Maven artifact; iOS one dynamic XCFramework. No JNI entry point or global panic hook in the core.
- Binding shims contain no engine code or Rust std. Android packages depend on the same coordinate. On iOS, SwiftPM and CocoaPods routes need one documented provider per app and an opt-out switch (UNVERIFIED).
- Lockstep versions; each binding checks `elshyn_abi_version()` at load and fails with `IncompatibleAbi`.
- Each binding owns its engine; handles carry instance and generation; buffers are caller-owned.
- Web: `@elshyn/web` is a peer of every adapter; a DOM-free contract package; no `globalThis` registry.

**Alternatives.** Static copy per package (no collisions, larger size, unmeasured); static iOS framework (size effects are unmeasured); UniFFI (adds a second symbol surface).

**Tension.** A Maven-hosted core conflicts with shipping Flutter binaries through a build hook; choose one route. **Verify:** coexistence apps per supported pairing on both OSes (Mac required).

Package and repository names here are unchecked for availability.

**Decide:** shared or per-package; iOS linkage; Flutter route; supported pairings; move packaging from C3 to C1.

## P6. F08 and F09 contracts (conceptual)

**F08 resources.** The core grants leases; the host does all I/O. Pool: max concurrency, reserved critical slots, max queued, optional cost budget per window. Request: pool, opaque token, class (`critical`, `user-blocking`, `user-visible`, `background`, `idle`), optional deadline, cost.
Operations: configure pool, submit, reprioritize, cancel (idempotent), plan batch (grant, cancel-request, expired), report outcome.
States: `Queued -> Granted -> Completed|Failed|Cancelled`; `Queued -> Cancelled|Expired`; `Granted -> CancelRequested -> Cancelled|Completed|Failed`. Expiry never applies to critical.
Order: class, deadline, bounded aging, submission sequence. A full queue rejects; admitted work is never evicted. A missing report holds the slot and shows in metrics.

**F09 diagnostics.** Off by default. Fixed counters and integer-microsecond histograms into caller buffers. Trace: start, stop, export with cursor, clear; bounded ring that counts drops. Records inputs (with explicit time) and decisions, only opaque numbers. Replay is a pure function returning matched or the first divergence; only traces complete from creation are replayable. Bounded parser; unknown version or event is an error. Capability report lists backend, fallback reason, per-feature status and limits.

**Errors to add,** apart from task outcomes: stale handle, foreign handle, invalid state, buffer too small, limit exceeded, busy, unknown pool, diagnostics disabled, malformed trace, incompatible trace version, internal/poisoned.

**Amendment.** The architect's state list allowed only `Cancelled` after a cancel request; work can finish first, so completion and failure are included.

**Decide:** shared or separate queue cap; cost budgets; expiry; replay in every binding or only export; ring overflow policy.

## P7. Backend selection and fallback

`backend: 'wasm' | 'ts-subset' | 'auto'` (default `'wasm'`); `fallback: 'none' | 'ts-subset'` (default `'none'`).

| Request | Result |
| --- | --- |
| `wasm` | full engine, or `BackendUnavailable{reason}`: no WebAssembly, CSP blocked, asset load, compile, instantiate, ABI, memory |
| `auto` | same as `wasm` in 1.0.0 |
| `wasm` with `fallback: 'ts-subset'` | subset with `fallback_reason`; missing features marked unsupported |
| `ts-subset` | never loads WASM |

A trap poisons the instance; no live backend switch. Unsupported calls throw `UnsupportedCapability`. Native targets report `native` and have no option. No CDN, no retry loop.

Proposed subset: F01, F07, F11 supported; F02 supported (aging/deadlines to decide); F03 static budget only; F04 fixed one-dimensional only; F05 signals for those policies; F06 unsupported; F08 without cost budgets; F09 report, counters and trace of supported features, no replay; F10 not applicable (needs approval); F12/F13 project-level.

**Alternatives.** Silent `auto` downgrade (breaks constitution II); drop `auto`; no subset (the web row promises one).

**Decide:** each row above and the defaults. React Native and Flutter use the full native engine; a subset there would be partial delivery and is not proposed.

## P8. SwiftPM topology and publication ordering

**Problem.** A git-URL Swift package needs `Package.swift` at the repository root and a tag (UNVERIFIED), while the matrix puts it under `packages/swift` and policy requires staging before public tags.

**Design.** A distribution repository `elshyn-swift` holding the manifest, wrapper sources copied byte-for-byte from the release commit, license files and source commit, with a checksummed `binaryTarget`. Keep it private while staging, then make it public so URL and checksum do not change (private-fetch authentication UNVERIFIED).
Stage everywhere first: tarballs, local Maven repository, dry runs, draft GitHub release. Build once; upload exactly the staged bytes.
Public order after a signed C9 approval: GitHub release; Swift repository; Maven; crates (core first); npm (contract, web, adapters, React Native); pub.dev last. Verify each from a clean consumer before the next; announce only when all pass.
Never move a tag or reuse a version. On partial failure stop, record, retry identical bytes for transient errors; for a content defect there is no default: the maintainer decides.

**Alternatives.** Root `Package.swift` in the monorepo; a Swift registry; CocoaPods only (does not meet the row); source build on consumer machines.

**Note.** A rolled-forward 1.0.1 would mean the first complete release is not numbered 1.0.0; the maintainer should decide this in advance.

**Decide:** topology; tag scheme; namespaces and signing custody; content-defect response; who publishes each step.
