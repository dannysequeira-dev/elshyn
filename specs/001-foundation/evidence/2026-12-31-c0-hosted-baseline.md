# C0 hosted baseline verification — 2026-12-31

Status: **verified historical hosted baseline; C0 approval pending**. This is not an independent reviewer sign-off, a local run, product validation or C1 authorization.

## Baseline

Reviewed GitHub Actions evidence for `083bc1f30fe77a679d74e241db63972dc60f692e`, branch `chore/engineering-foundation`, push run [49558613722](https://github.com/dannysequeira-dev/elshyn/actions/runs/49558613722) on 2026-12-15 UTC. The checkout and the canonical script both reported that full commit.

| Mandatory hosted job | Platform | Tooling tests | Failed | Skipped | Result |
| --- | --- | ---: | ---: | ---: | --- |
| [validate (ubuntu-24.04)](https://github.com/dannysequeira-dev/elshyn/actions/runs/49558613722/job/152591847867) | Ubuntu 24.04 x64 | 119 | 0 | 0 | PASS |
| [validate (windows-2025)](https://github.com/dannysequeira-dev/elshyn/actions/runs/49558613722/job/152591847616) | Windows Server 2025 x64 runner | 119 | 0 | 0 | PASS |

The canonical command was `node scripts/check-all.mjs`: Node 26.13.0, pnpm 12.16.1 frozen install, Rust 1.100.1, foundation/tooling checks, formatting, Clippy, locked Rust tests/build and WASM scaffold build, TypeScript check, configured secret scans, cargo-deny (advisories, bans, licenses, sources), npm audit and actionlint. Logs show exit 0 for each canonical phase, no known npm vulnerabilities at run time, and 0 Rust engine tests (stubs only). All four compatibility jobs also reported success on that run; they remain informative, not platform claims.

- Ubuntu command began 14:06:27 UTC and ended 14:06:42 UTC; Windows 14:06:37 UTC to 14:08:10 UTC.
- Raw logs: the linked GitHub jobs. The artifacts and local raw logs were not independently retrieved or hashed in this review; do not substitute hosted evidence for the checklist's local-baseline requirement.
- No engine code, WASM binding experiment, browser integration or publication occurred.

## Remaining closure conditions

- This report records a hosted baseline for the old candidate, not the green result of a later PR; rerun mandatory checks on the PR tip.
- The C0 checklist, official approval record, remaining real contact information, exact approved verification environment choices, and independent reviews naming the candidate remain required. Earlier reports and decisions are preserved; do not tick unchecked items without evidence.
- The previous Docker fallback is quarantined, not certified safe. Mandatory Linux validation runs on Ubuntu; no vulnerable container exception has been granted. A replacement requires a separate reviewed scan.
- The maintainer owns the final approval record and must name the reviewed full SHA. C1 is not authorized by this report.
