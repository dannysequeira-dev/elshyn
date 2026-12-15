# Local quality and evidence

## Gates currently available

`node scripts/check-foundation.mjs`: verifies structure, release scope and traceability, release evidence, agent roster and model routing, Spec Kit file integrity and attribution, extension surfaces, key material in tracked and untracked files, and canonical docs safety and parity. `--with-speckit` additionally requires the core Spec Kit skills. `pnpm run test:tooling` runs positive and negative tests of the gate and sync scripts on temporary copies. `node scripts/sync-docs.mjs --check` and `node scripts/sync-agents.mjs --check` verify generated files. None of these proves engine behavior or deployed docs.

`node scripts/check-all.mjs` is the canonical entry point, locally and in CI ([CI](ci.md)): frozen install, the quality gate (`check:scaffold`: gates above, tooling tests, rustfmt, Clippy, locked tests and builds, the WebAssembly build and TypeScript check) and the supply-chain checks (`check:supply-chain`). These check placeholders and tooling; no production features exist. Do not report unavailable tools or skipped tests as passing. No automatic push hooks.

## Future blocking gates (not implemented)

| Gate | Required evidence |
| --- | --- |
| Core | unit, property, replay, boundary, bounded allocation, concurrency where applicable |
| Interop | ABI compatibility, ownership, fuzzing, panic containment, differential fixtures |
| Web | typecheck, installed package, Chromium/Firefox/WebKit, SSR, workers, lifecycle |
| CLI | clean install from staged artifacts on each claimed OS, command tests, no runtime dependency |
| Performance | baseline/variant raw results, package sizes, approved latency/memory budgets |
| Security | dependency licenses/advisories, unsafe review, synthetic data and privacy |
| Documentation | generated references, website build, links, examples, Wiki parity |
| Release | all matrix IDs, artifact hashes, SBOM/provenance as approved, owner sign-off |

Every result records commit, scope IDs, command, exit code, environment, tool versions, duration, test counts, output and failures/skips. Save durable sanitized evidence under the relevant spec; large raw local logs in `.artifacts/`. Distinguish PASS, FAIL, BLOCKED and justified NOT_APPLICABLE. A required check cannot be skipped or made N/A without explicit scope decision. No fabricated counts. See `specs/001-foundation/evidence/README.md`.
