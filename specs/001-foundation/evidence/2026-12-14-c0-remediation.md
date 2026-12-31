# C0 remediation report - 2026-12-14

**C0 is BLOCKED. C1 and product implementation are not authorized.** Base commit `ebee00785622c3a468e5536be24690490fdd3531`, branch `chore/engineering-foundation`; all changes are uncommitted. Earlier reports in this folder describe the state before this remediation and are unchanged.

## 1. Completed corrections

- Binding decisions recorded in the matrix, spec (AC04, AC10), plan, tasks, ADRs, contracts and guides: web-first, seven targets, WebAssembly only with no engine subset or fallback, typed initialization errors, CLI `elshyn`, Windows x64 and Linux x64 proposed mandatory.
- `check-foundation.mjs` rewritten; `sync-docs.mjs` hardened; `sync-agents.mjs` added; tooling tests added.
- Spec Kit integrity manifest for 29 vendored files; reviewed-fixture allowlist, empty.
- C1 requirements recorded in [c1-requirements.md](../c1-requirements.md); no spike executed.
- Proposals, not applied: [permissions](../../../docs/engineering/permissions.md), [secret scanning](../../../docs/engineering/secret-scanning.md), [toolchain](../../../docs/engineering/toolchain.md). Status of older proposals: [proposals/README.md](../proposals/README.md).

One combined edit command for the review fixes was denied. Nothing from it was applied; the maintainer then approved the fixes, which were made with the file edit tool.

## 2. Test results

Windows 11, Node 26.13.0. Raw log: `.artifacts/c0-remediation-gates-final.log` (local, ignored).

| Command | Exit | Result |
| --- | --- | --- |
| `node scripts/check-foundation.mjs` | 0 | pass, with a warning: no PowerShell deny rules |
| `node scripts/check-foundation.mjs --with-speckit` | 0 | pass |
| `node scripts/sync-docs.mjs --check` | 0 | pass |
| `node scripts/sync-agents.mjs --check` | 0 | pass |
| `node --test "scripts/tests/*.test.mjs"` | 0 | 95 tests: 94 pass, 0 fail, 1 skipped (file symlink needs privilege) |
| `git diff --check` | 0 | pass |
| `specify check` | 0 | pass |
| `node scripts/check-quality.mjs` | 1 | **blocked**: `cargo` not found; no Rust or TypeScript scaffold check ran |

These are structural and tooling checks. No engine behavior exists or was tested. `pnpm` scripts were not run, to avoid registry access. Brand assets, `CLAUDE.md`, `.claude/settings.json` and earlier evidence are unchanged.

## 3. Independent review

Read-only security, architecture and dependency reviews, static only (reviewers ran nothing).

| Review | Found | Status |
| --- | --- | --- |
| Security | High: raw HTML passed docs sync (escaped backtick, list fence, then lone carriage return). Medium: `.npmrc` literal credentials passed. Low: linked outputs, CLI checkbox state | fixed, with tests, and confirmed closed |
| Architecture | No contradiction with the binding decisions. Medium: no evidence of the revised gate; old proposals still offer decided choices. Low: feature-mapping values, missing negative tests, CLI checkpoint | addressed by this report, the proposals note and gate changes |
| Dependency | Medium: pnpm installed before integrity check. Low: install, validation and exception wording | fixed; confirmed, then one hash-format fix applied |

Not re-reviewed: the proposals status note and that last hash-format line.

Open and accepted for the maintainer to judge:

- The gate detects drift; it is not a security boundary.
- The secret scan reads the working tree, not the index, does not decode UTF-16 and knows few token formats.
- Docs sync has a validate-to-write race against a concurrent local writer.
- Spec Kit hashes were not compared with the GitHub commit.
- `mobile-browser` is listed as a support kind for web targets; it may only be claimed with device evidence.

## 4. Remaining blockers

- Rust, the WebAssembly target and lockfiles are absent; no Linux run; no license or advisory data.
- Permission settings not applied or tested; Claude Code discovery and routing not verified at runtime.
- Nothing is committed, so no commit can be approved.
- The unchecked C0 items in [the approval checklist](../checklists/approval.md).

## 5. Maintainer decisions

1. Constitution ratification (version, date, owners) and each proposed ADR.
2. Project name; registry name checks and namespace reservation.
3. Scope and support matrix, including Svelte style, Angular zone/zoneless, host and browser versions, mobile browsers claimed.
4. Windows x64 and Linux x64 as mandatory.
5. License, copyright holder, DCO, dependency license policy, NOTICE, brand terms.
6. Conduct and security contacts, governance and release ownership.
7. Permission settings and checkpoint authorization mechanism.
8. Toolchain pins, `rustup-init` version, Node and pnpm release dates, Spec Kit age exception, installation approval (and `sudo` in WSL).

## 6. Installation commands

The Windows and Linux blocks, their order and the validation commands are in [toolchain.md](../../../docs/engineering/toolchain.md). They have not been run. They stop until the maintainer fills in the `rustup-init` version and, on Linux, the pnpm hash.

## 7. Steps to approve C0

1. Make the decisions in section 5.
2. Set the Rust channel, TypeScript and `packageManager`; install; create lockfiles; review licenses and advisories.
3. Apply the permission settings and run their negative tests; verify agent and skill discovery.
4. Authorize a commit; run every gate on it on Windows and Linux and record the baseline.
5. Obtain the three reviews of that commit, resolve or accept findings, and record approval naming it.
