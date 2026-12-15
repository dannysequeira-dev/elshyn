# C0 consolidated report (2026-12-14)

Base: HEAD `ebee00785622c3a468e5536be24690490fdd3531` plus uncommitted working-tree changes. **C0 is BLOCKED. C1 and product implementation are not authorized.** Nothing was committed, pushed, installed or published, no package registry was queried and no setting changed. This report approves nothing.

## 1. Status

The scope and documentation corrections are applied. **The foundation gate now FAILS** (`Target matrix incomplete`): it still asserts the eleven-target list. A command that would have rewritten the gate and docs-sync scripts and created the integrity manifest and fixture allowlist was denied, so none of that was done, by that or any other route. See section 8.

| Authorized correction | State |
| --- | --- |
| F05, F07, F11, F13 traceability | Done |
| Measurable F13 criterion (AC09) | Done, numeric limits left to C1 |
| CLI distribution and clean-consumer requirements | Done |
| Release evidence aligned with release policy | Done |
| `FOUNDATION_STATUS.md`, setup instructions, Spec Kit commit pin | Done |
| Agent catalog and preloaded skills | Done, maintained by hand (no generator) |
| Spec Kit integrity review | Reviewed (section 4); **manifest not created** |
| Documentation sync against traversal, symlinks, unsafe content | Reviewed (section 4); **not fixed** |
| Foundation validation of mappings, routing, manifests | **Not done** |
| Credential ignore rules | Done |
| Threat model, conformance and performance definitions | Drafts done |

## 2. Release scope for 1.0.0 (maintainer decision, ADR-0010)

All thirteen domains F01-F13 on seven targets: native Rust; portable C ABI; WebAssembly with vanilla JavaScript/TypeScript; React; Vue; Angular; Svelte. Plus the standalone CLI deliverable. One coordinated release; not an MVP. The vanilla API must serve any web framework.

Support is stated in five separate kinds (`support_dimensions` in the release matrix): architectural portability, verified native OS, desktop browser, mobile browser, native mobile SDK. Nothing is verified today.

## 3. Deferred mobile scope (provisional 2.0.0)

React Native, Flutter, Kotlin/Android, Swift/iOS. No SDK, packaging, UniFFI experiment or device requirement blocks 1.0.0. Checkpoint C6 is reserved and empty.

Kept and inactive: four mobile agents and two mobile skills (marked `DEFERRED` in their descriptions), `packages/`, `examples/`, `native/`, `crates/uniffi` scaffolds (marked), and four adapter drafts moved to `docs/deferred/mobile/`. Deactivation is by instruction only. A hard block would need `Agent(<name>)` deny rules, which is a settings change awaiting approval.

## 4. Traceability and consistency results

A one-off read-only check on the working tree (not a persistent gate). It covers IDs and mappings only; the independent review (section 11) found wording problems it could not.

- 13 features, 7 targets, 4 deferred targets, no overlap.
- Matrix, conformance table, plan, tasks, product-scope wording and acceptance-criterion IDs: no inconsistencies found.
- `.specify/memory/constitution.md` equals `docs/constitution.md`. Both were edited under the instruction to reconcile constitution drafts: version line, principle I (no mandatory global registry), principle IV (seven targets, mobile deferred) and principle V wording. Please confirm; the constitution remains proposed.
- Generated site/Wiki Markdown matches `docs/manual` (22 pages and sidebar).
- Historical evidence and the earlier proposals file are byte-identical to the hashes recorded before this pass. No change in `brand/`, `docs/brand.md`, `.claude/settings.json` or `CLAUDE.md`.

| ID | Checkpoints | Acceptance | Test family |
| --- | --- | --- | --- |
| F01 | C2 | AC01/AC02 | T01 |
| F02-F04 | C2 | AC02 (F03, F04 also AC05) | T02-T04 |
| F05 | C2/C3/C4 | AC02/AC04 | T05 |
| F06 | C2 | AC02 | T06 |
| F07 | C3/C4 | AC02/AC03/AC04 | T07 |
| F08 | C2 | AC02 | T08 |
| F09 | C2/C7 | AC02/AC05/AC06 | T09 |
| F10 | C3/C8 | AC03 | T10 |
| F11 | C3/C4/C5/C9 | AC04/AC08 | T11 |
| F12 | C7/C9 | AC06/AC07/AC08 | T12 |
| F13 | C7 | AC07/AC09 | T13 |

**Spec Kit integrity review.** Compared with the installed `specify-cli` 1.5.0 distribution (commit per its `direct_url.json`), line endings normalized:

- Identical: `workflow.yml`, `constitution-template.md`, `spec-template.md`, `common.ps1`, `create-new-feature.ps1`, `resolve-template.ps1`, `setup-plan.ps1`, `markdown_sections.py`.
- Differ only by command-name rendering: `check-prerequisites.ps1`, `setup-tasks.ps1`, `checklist-template.md`, `plan-template.md`, `tasks-template.md` (template diffs vanish after substituting `__SPECKIT_COMMAND_X__`; the script diffs were read and are command-name lookups replaced by literals).
- Not comparable file-for-file (generated at init): the nine `speckit-*` skills, `init-options.json`, `integration.json`, `.specify/.gitignore`, the two integration manifests, `workflow-registry.json`, `.constitution-template.json`.
- Gap that remains: no project manifest covers all of these, so a later edit to `workflow.yml` or an unlisted file would go unnoticed.

**Documentation sync review** (`scripts/sync-docs.mjs`): follows symlinks and junctions in both source and output trees; no path containment or file-name rules; no rejection of raw HTML or `javascript:` links. No current manual page contains raw HTML. Required before any site or Wiki publication.

**Routing and manifests.** 20 agents (4 Opus, 14 Sonnet, 2 Haiku) and 21 project skills are unchanged in number and model. The gate still does not reject extra frontmatter keys, check read-only tool sets, or compare routing documents.

## 5. Architecture and governance proposals (not approved, not implemented)

From an Opus `architect` pass; third-party behavior is UNVERIFIED.

**A. No duplicated engine.** Only `@elshyn/web` ships the `.wasm` and loader. Adapters declare it as a peer, build with it external, import its public entry, ESM only, and identify runtimes by contract version, never `instanceof`. Proof required, since peer dependencies alone are not enough: packed adapters contain no `.wasm` or engine symbols; npm, pnpm isolated and hoisted installs resolve one copy; Vite, webpack, Rollup, esbuild and Angular CLI bundles contain one `.wasm` with the expected hash and one loader module; SSR import in Node does not instantiate. An explicit `createRuntime({ wasm })` input covers bundler and CSP setups.
*Open finding (UNVERIFIED for wasm-bindgen 0.2.130):* standard `--target web` glue keeps one module-scope instance, which conflicts with independent runtimes and per-instance trap isolation. Options: a small hand-written fixed-width export surface instantiated per runtime (recommended by the architect; diverges from ADR-0002's wasm-bindgen choice), or wasm-bindgen with several engines in one instance, where one trap poisons all. Spike at C1.

**B. F08 leases.** Host supplies monotonic `now`; core never retries. A lease is released by outcome report, `revoke`, `executor_lost`, an opt-in pool timeout, or dispose; late reports are rejected and counted. Without a timeout a missing report holds the slot and shows as lease age. Critical work never times out by default.

**C. F09 diagnostics.** Fixed event and byte capacity; at capacity stop and mark truncated (keeps the replayable prefix); opaque IDs and relative times; only traces started at runtime creation are replayable; replay returns matched or the first divergence; integer-only decisions so native and WASM can be compared bit for bit; bounded, fuzzed parser.

**D. WASM memory and traps.** Allocate from validated limits at configure time; return `LimitExceeded` instead of trapping; link-time memory maximum; no cached typed-array views. A trap poisons that runtime only, with no silent restart. C ABI catches unwinding at every export; core avoids recursion.

**E. TypeScript subset.** Recommendation: **drop it from 1.0.0** and fail with a typed `BackendUnavailable` reason; keep F07's inline executor fallback. It would be a second implementation of most scheduling semantics with its own fixtures and drift risk, to serve CSP-restricted or WASM-disabled pages. Product cost: the web target then requires WebAssembly. Alternative: an F01+F02 subset. This changes promises in product-scope, architecture, API contract and matrix, so none was edited.

**F. Portable contracts.** u64 monotonic microseconds; integer or fixed-point decisions with checked inputs; u32 wire lengths; byte-encoded messages instead of shared struct layouts; opaque C runtime pointer (no global registry, so a freed pointer is caller error); typed stale/foreign object handles; caller-owned all-or-nothing buffers; runtime is `Send` not `Sync`; stable numeric error codes and an ABI version. Note: the proposed 16-bit handle generation can wrap; decide width at C1.

**G. Checkpoint authorization (replaces the earlier signed-record proposal).**
- One maintainer-written, maintainer-committed `specs/001-foundation/approvals/Cn.json`: checkpoint, feature IDs, authorized paths, full reviewed commit, review report paths naming that commit, decision, approver, date.
- A dependency-free `check-approval` script, failing closed: schema, commit ancestry, matching reviews, changes (committed and uncommitted) inside authorized paths, governed files unchanged.
- Reviewers report; only the maintainer approves; agents do not write records or settings. No hooks, no signing keys.
- Permission denies mirrored for `Bash` and `PowerShell`, extended to `git tag`, `gh release|repo|api|secret|workflow`, registry login/publish/yank/owner commands and shell wrappers, plus `Edit`/`Write` on settings and approvals and `Skill(speckit-implement)`/`Skill(speckit-converge)`. Broad patterns also block harmless reads; decide each. Mid-pattern `*` support is UNVERIFIED.
- Negative tests in a throwaway clone with no credentials, network off and local bare remotes, in both shells and from a subagent. Expected not blocked, to be recorded: `node -e` spawning `git push`, shell writes to settings.

| Real boundaries | Accidental-misuse controls only |
| --- | --- |
| No push or registry credentials reachable by the agent's OS user; remote branch and tag protection; registry 2FA; maintainer review before push or publish; separate OS account if chosen | Permission denies, approval script, skill denies, private manifests, agent instructions, reviewer agents |

**Review amendments to G and the table above.** Remote protection is a real boundary only if the agent's user holds no admin or publish token. "Maintainer-committed" cannot be proven without signing, the in-repository script is agent-editable, and a path check does not cover ignored paths. Edit/Write denies should also cover `.claude/**`, `CLAUDE.md`, `AGENTS.md` and `scripts/check-*`. Registry 2FA may not apply to every publishing route (UNVERIFIED).

**Licensing and governance candidates, pending ratification:** Apache-2.0; maintainer-led; DCO, no CLA; separate brand policy (the code license grants no trademark rights); zero runtime dependencies for core and base JS; license allowlist Apache-2.0, MIT, BSD-2/3, ISC, Unicode-3.0, Zlib, with recorded exceptions (MPL-2.0, build-only LGPL, test-only EPL, OFL fonts); third-party notices preserved and shipped with artifacts. No contact address has been invented.

## 6. Toolchain matrix (proposed)

**Age policy.** A third-party version must be at least 14 days old when pinned (today: released on or before 2026-11-30), or carry a named exception. A version whose release date is not recorded is **not yet eligible**. Dates come from the audit's registry reads; nothing was re-queried. No pin below has been installed or build-tested together, and **no license, advisory or transitive-dependency data has been collected for any pin**. The age rule must also cover transitive resolution when lockfiles are generated (pnpm has a minimum-release-age setting, UNVERIFIED for 12; Cargo needs a manual check).

| Tool | Proposed pin | Release date on record | Status |
| --- | --- | --- | --- |
| Rust | 1.100.1, edition 2024 | 2026-11-25 | eligible; **not installed** |
| Node | 26.13.0 (installed; `process.release.lts` is "Lithium") | not recorded | candidate; not eligible until the date is verified. Audit proposed 26.15.0 (12-07, inside 14 days) |
| pnpm | 12.16.1 (installed) | not recorded | candidate; not eligible until the date is verified (lower version than the audit's 12.25.1 of 11-29) |
| TypeScript | 6.0.3 | 2026-04-16 | eligible; current manifest says 5.8.3 |
| wasm-bindgen crate and CLI | =0.2.130 | 2026-10-30 | eligible; depends on proposal A |
| React / Vue / Svelte / Angular | 19.3.1 / 3.5.46 / 5.59.2 / 22.3.0 | not recorded | verify; the recorded TypeScript `>=6.0 <6.1` range was read from compiler-cli 22.3.3, not 22.3.0 |
| ng-packagr | 22.3.0 | not recorded | verify |
| Vitest / Playwright | 5.1.2 / 1.65.1 | 11-25 / 11-13 | eligible |
| Astro / Starlight / TypeDoc | 7.4.13 / 0.43.2 / 0.28.20 | not recorded | verify |
| proptest / criterion | 1.12.0 / 0.8.2 | not recorded | verify |
| cargo-deny, llvm-cov, semver-checks, binaryen | choose at C1 | newest were inside 14 days | deferred to C1 |
| Spec Kit | v1.5.0 at `5e688358d1b016b4ea9ff0c06d463e0a526bdecf` | 2026-12-09 | **exception awaiting maintainer approval**: commit-pinned and compared with the installed distribution |

Still missing from the matrix: cargo-fuzz and its pinned nightly, an SBOM tool (required by the release policy), the bundlers in proposal A and `@angular/compiler-cli`, C compiler versions, and the Python/uv constraints file.

Node and pnpm: the installed versions look suitable and no global upgrade is recommended, subject to verifying their release dates. No mobile, JDK, Android or Apple tooling is needed for 1.0.0.

**Isolated installation (outline only; NOT run, UNVERIFIED).** Order matters: approve pins; set `channel = "1.100.1"` in `rust-toolchain.toml` **before** running cargo or rustc in the repository (it says `stable`, which would fetch the newest release); then install; then generate lockfiles.

Windows, PowerShell, Rust kept outside the repository and off the global PATH:

```powershell
$env:RUSTUP_HOME = "$env:LOCALAPPDATA\elshyn-toolchain\rustup"
$env:CARGO_HOME  = "$env:LOCALAPPDATA\elshyn-toolchain\cargo"
$env:RUSTUP_TOOLCHAIN = "1.100.1"
# Choose and record a rustup-init version; download it and its .sha256 from static.rust-lang.org
# into a new empty directory; compare with Get-FileHash, then run it from there:
.\rustup-init.exe --no-modify-path --default-toolchain 1.100.1 --profile minimal -c rustfmt,clippy -t wasm32-unknown-unknown
$env:PATH = "$env:CARGO_HOME\bin;$env:PATH"
```

WSL Ubuntu 22.04 (no Rust, Node or compiler today): clone into the Linux filesystem **after** the changes are committed (a clone does not carry this working tree). Use the same three variables under `~/.local/elshyn-toolchain`; run the Linux `rustup-init` (same version and checksum rule) with `--no-modify-path --default-toolchain 1.100.1 --profile minimal -c rustfmt,clippy -t wasm32-unknown-unknown`. Node tarball from nodejs.org unpacked under `~/.local` after checking `SHASUMS256.txt` and its signature. pnpm from a pinned release with a recorded integrity hash (Corepack may not ship with Node 26, UNVERIFIED). `build-essential` needs `sudo` and explicit approval. A checksum from the same origin detects corruption, not a compromised origin.

**Lockfiles.** Commit `Cargo.lock` and `pnpm-lock.yaml`; pin `channel = "1.100.1"` and `packageManager` with hash; build scripts denied by default in pnpm. Generating lockfiles queries registries, so it needs approval.

**Validation (same on both):** `rustc -Vv`, `node -v`, `pnpm -v`, `pnpm install --frozen-lockfile`, `cargo fmt --check`, `cargo clippy --locked --all-targets -- -D warnings`, `cargo test --locked`, `cargo build --locked --target wasm32-unknown-unknown -p elshyn-wasm`, `pnpm run check:scaffold`, `node scripts/check-foundation.mjs --with-speckit`. `--locked` and `--frozen-lockfile` work only after lockfiles exist. `check-quality.mjs` does not yet pass `--locked`.

## 7. Observed validation evidence

Raw log `.artifacts/c0-consolidated-gates.log`, started 2026-12-14T23:21:27Z, Windows 11, Node 26.13.0, pnpm 12.16.1.

| Command | Result | Exit |
| --- | --- | --- |
| `node scripts/check-foundation.mjs` | **FAIL** `Target matrix incomplete` | 1 |
| `node scripts/check-foundation.mjs --with-speckit` | **FAIL**, same | 1 |
| `node scripts/sync-docs.mjs --check` | PASS | 0 |
| `node scripts/check-quality.mjs` | **FAIL** at the foundation step; Rust steps not reached. `cargo` and `rustc` are also absent | 1 |
| `specify check` | PASS (tool availability only) | 0 |
| `git diff --check` | PASS | 0 |

Behavior tests: none exist. Not run: any build, browser, performance, permission or installation test.

**Snapshot.** The tracked diff alone is not the working tree. Reviewed snapshot: `.artifacts/c0r-tracked.diff` plus the per-file hashes of untracked files in `.artifacts/c0r-untracked.sha256`, taken before this report existed. Edits made after the review (section 11) are **not independently reviewed**. The final manifest of every changed and untracked file, including this report, is `.artifacts/c0-final.sha256` (`.artifacts/` is ignored by Git).

## 8. Remaining blockers and unresolved decisions

Blockers:

1. Foundation gate fails on the revised scope; hardening, negative tests and integrity manifest not done.
2. `scripts/sync-docs.mjs` has no symlink, path or content checks.
3. No PowerShell publication or push denies; no implementation gate before Spec Kit.
4. License inactive; no conduct or security contacts; constitution and ADRs unapproved.
5. Rust absent; no pins applied; no lockfiles.
6. No verification hosts declared; no macOS host.
7. No independent review of a commit proposed for approval (changes are uncommitted).

Unresolved decisions: whether any no-WASM subset ships (documents currently mix "candidate" and "subset" wording); Svelte stores or runes; Angular zone or zoneless; keep the root `.npmrc` ignore exception before a token scan exists; reduce mobile agents to read-only tools as a firmer deactivation; whether F10 and F05 need adapter checkpoints (C4/C5); TypeScript subset; wasm-bindgen or hand-written boundary; lease timeouts and backwards time; replay scope; mobile-browser claims; handle generation width; agent `git commit`; content-defect response after a partial publication.

## 9. Maintainer checklist (minimal)

1. Allow or refuse the denied work: update `scripts/check-foundation.mjs` and `scripts/sync-docs.mjs`, add negative tests, a Spec Kit integrity manifest and an empty reviewed-fixture list.
2. Review and commit (or amend) the working tree.
3. Choose cross-shell deny rules and the approval mechanism (5G), or edit settings yourself.
4. Ratify license, copyright holder, DCO, brand policy; provide contacts.
5. Approve pins, the age policy and the Rust installation.
6. Declare verification hosts and architectures; say which browsers are claimed.
7. Approve or supersede the constitution and ADRs.
8. After a passing gate and fresh reviews on the commit, record C0 approval.

## 10. C1 preparation plan (not authorized)

1. **Charter:** `spikes/` outside workspaces, never promoted to product code.
2. **Spikes, each a decision with measurements:** WASM boundary and per-instance isolation (A, D); C ABI shape with a C99 harness (F); adapter dedup matrix across package managers and bundlers; backend/fallback decision (E); size baseline for an empty boundary.
3. **Contract freeze:** semantic contract, wire format, errors, capabilities, ownership, time and numeric rules; F08 and F09 state machines.
4. **Fixtures:** language-neutral schema, hand-reviewed expectations, reference model, property and fuzz targets; AC09 traces and limits.
5. **Performance:** reference hosts, workloads W1-W8, method, memory accounting, baselines; then proposed budgets become gates by approval.
6. **Threat model:** complete `docs/threat-model.md` against the chosen boundaries.
7. **Exit:** independent architecture, security and dependency reviews on the C1 commit; maintainer approval before any product code.

## 11. Independent review results

Three read-only reviewers on the pre-review snapshot: architecture (Opus), security (Opus), dependency (Sonnet, per routing). They ran no commands and approve nothing.

| Reviewer | Findings | Addressed after review (not re-reviewed) | Left open |
| --- | --- | --- | --- |
| Architecture | 4 medium, 5 low, 1 info | AC09 precision and C1 item; broken scaffold links; ADR-0007 back-reference; WebKit/Safari note; constitution edit and snapshot wording disclosed; fallback question flagged | Fallback subset decision; F10/F05 adapter checkpoints; support kinds not linked per target row; provisional CLI command name `adaptive` |
| Security | 1 high, 9 medium, 6 low | Release credential and incident steps; threat rows TM11-TM13 and corrected evidence; more ignore patterns; limits on proposal G | High: no PowerShell or other publish denies (settings). Docs-sync symlink, write-through and active-content defects (denied script change). Root `.npmrc` and template exceptions have no content check. Mobile agents deactivated by instruction only |
| Dependency | 5 high, 11 medium, 6 low | Install order and `rust-toolchain.toml` warning; WSL outline; validation command; Node/pnpm eligibility; dates and exceptions; missing-tool list; artifact notices; `specify-cli` dependency note | No license or advisory data per pin (needs approved registry queries); no lockfiles; transitive age enforcement; manifests still hold old values |

The security reviewer noted that this session ran in auto mode, while `CLAUDE.md` says no broad auto-approval. Please confirm that setting is intended.
