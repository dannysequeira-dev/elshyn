# Local quality and evidence

## Gates currently available

`node scripts/check-foundation.mjs`: verifies brand paths, structure, release feature/target IDs, agent/skill metadata relationships, private scaffold manifests and canonical docs parity. `--with-speckit` additionally requires the official generated constitution and core skills. `node scripts/sync-docs.mjs --check` verifies generated site/Wiki Markdown. Neither gate proves runtime behavior or deployed docs.

`pnpm run check:scaffold`: after owner approves toolchains and installs dependencies, run Rust fmt/clippy/test/WASM target and TS typecheck. No production features exist. Rust toolchain and TypeScript versions remain provisional; approve exact pins and commit real lockfiles before product work. Do not report unavailable tools as passing. No GitHub Actions initially. No automatic push hooks with long-running checks. Run local gates explicitly before owner-approved pushes; hook policy may be evaluated later.

## Future blocking gates (not implemented)

| Gate | Required evidence |
| --- | --- |
| Core | unit, property, replay, boundary, bounded allocation, concurrency where applicable |
| Interop | ABI compatibility, ownership, fuzzing, panic containment, differential fixtures |
| Web | typecheck, installed package, Chromium/Firefox/WebKit, SSR, workers, lifecycle |
| Mobile | Android/iOS build, integration and installed consumers, actual devices for performance |
| Performance | baseline/variant raw results, package sizes, approved latency/memory budgets |
| Security | dependency licenses/advisories, unsafe review, synthetic data and privacy |
| Documentation | generated references, website build, links, examples, Wiki parity |
| Release | all matrix IDs, artifact hashes, SBOM/provenance as approved, owner sign-off |

Every result records commit, scope IDs, command, exit code, environment, tool versions, duration, test counts, output and failures/skips. Save durable sanitized evidence under the relevant spec; large raw local logs in `.artifacts/`. Distinguish PASS, FAIL, BLOCKED and justified NOT_APPLICABLE. A required check cannot be skipped or made N/A without explicit scope decision. No fabricated counts. See `specs/001-foundation/evidence/README.md`.
