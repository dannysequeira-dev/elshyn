# CI and validation

The foundation's Linux x64 and Windows x64 hosted validation succeeded on commit `083bc1f30fe77a679d74e241db63972dc60f692e`. See the [recorded run](../../specs/001-foundation/evidence/2026-12-31-c0-hosted-baseline.md). This verifies scaffolding and tooling, not engine behavior. The current PR must pass its own checks.

## One entry point

`node scripts/check-all.mjs` runs, in order: frozen pnpm install (pinned binary), [quality gate](../../scripts/check-quality.mjs) (foundation gate, tooling tests, rustfmt, Clippy, tests and builds with `--locked`, WebAssembly build, TypeScript check) and [supply-chain checks](../../scripts/check-supply-chain.mjs) (secret scan of files, staged changes and history; license, advisory, source and ban checks; npm audit; workflow lint). Logs go to `.artifacts/logs/`.

On Linux x64, install the pinned toolchain on a native host or WSL and use the same entry point. The former Docker helper is disabled pending remediation and a reviewed image scan; use the mandatory hosted Ubuntu runner when a local environment is unavailable.

It needs Git, Node from `.node-version`, the toolchain from `rust-toolchain.toml` on `PATH`, and network access for the first download of the tools pinned in [tools.json](tools.json) and for advisory data.

## Workflow

[ci.yml](../../.github/workflows/ci.yml) runs on pushes to `main` and `chore/**`, on pull requests and on demand.

| Job | Runners | Meaning |
| --- | --- | --- |
| `validate` | `ubuntu-24.04`, `windows-2025` | Required. Runs `check-all.mjs`. |
| `required-ci` | `ubuntu-24.04` | Required stable check. Succeeds only when the complete mandatory validation matrix succeeds; failures, skips and cancellations fail the gate. |
| `compatibility` | `macos-15-intel`, `macos-15`, `ubuntu-24.04-arm`, `windows-11-arm` | Informative (`continue-on-error`). Foundation gate, tooling tests and Rust scaffold only. No support is claimed from a pass. |

Each job times out after 30 minutes, superseded runs are cancelled and logs are kept seven days. Contract, framework, browser, installed-artifact, package and documentation-site checks join the same scripts when the code they test exists. None is faked in advance.

## Security rules

Enforced by the foundation gate: external actions pinned to full commit SHAs, top-level `contents: read` only, checkout without persisted credentials, no `pull_request_target` or `workflow_run`, no secrets, no OIDC token and no event data in shell commands.

- The three JavaScript actions used have no nested actions, so SHA pinning fixes their whole content. A workflow dependency lockfile is not used; revisit if a composite action is ever added.
- The only cache holds tool download archives, each re-verified against its pinned SHA-256 on every use. A release workflow must restore no cache.

## Cost

Standard GitHub-hosted runners are free for public repositories; the repository was public on 2026-12-14. Do not add larger runners, self-hosted paid infrastructure or a visibility change. Re-check [billing terms](https://docs.github.com/billing/managing-billing-for-github-actions/about-billing-for-github-actions) if visibility changes.

## Maintainer actions

The maintainer authorizes remote operations. Confirm repository settings independently; workflow configuration alone does not enforce merge requirements.

1. Review the candidate commit, then push it: `git push -u origin chore/engineering-foundation`. This starts CI.
2. Watch it: `gh run watch` or `gh run list --branch chore/engineering-foundation`.
3. After a green run, protect `main` (Settings → Branches): require a pull request and the checks `required-ci`, `validate (ubuntu-24.04)` and `validate (windows-2025)` from GitHub Actions, require branches to be up to date, block force pushes and deletion, and do not grant any bypass (including administrators). The informative compatibility jobs are not required checks.
4. Settings → Actions → General: read-only default workflow permissions, approval for workflows from first-time contributors, and allow only the actions listed in the workflow.
