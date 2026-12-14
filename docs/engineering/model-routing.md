# Model routing

Use family aliases instead of version-specific model IDs. Use the following defaults for named agents:

- **opus**: `architect`, `architecture-reviewer`, `security-reviewer`, `release-auditor`.
- **sonnet**: `android-engineer`, `debugging-engineer`, `dependency-reviewer`, `docs-engineer`, `flutter-engineer`, `interop-engineer`, `ios-engineer`, `performance-engineer`, `quality-engineer`, `react-native-engineer`, `rust-core-engineer`, `tooling-engineer`, `web-adapter-engineer`, `web-runtime-engineer`.
- **haiku**: `repo-scout`, `evidence-scout`.

- Start architecture, difficult trade-off and final audit sessions with `claude --model opus`. Start approved execution sessions with `claude --model sonnet`. Do not use Opus as the routine implementer.
- Delegate bounded discovery and extraction of existing evidence to the Haiku scouts; delegate interpretation, fixes, tests, docs and benchmark implementation to Sonnet. Escalate difficult architecture, unsafe/FFI risks, security judgment and final release review to Opus.
- Avoid per-invocation model overrides unless explicitly justified by the maintainer. Do not force one model onto every subagent. If the selected model is unavailable or overridden, report that fact; do not silently substitute for critical review.
- Use named scouts rather than assuming built-in Explore uses Haiku. Verify actual model resolution in Claude Code using /agents and /tasks where supported. Skills are procedures, not independent model selectors.
- No additional runtime dependencies, permissions or concurrency changes. Maintainer approval remains mandatory.
