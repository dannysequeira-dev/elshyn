# Model routing

Use family aliases instead of version-specific model IDs. Use the following defaults for named agents:

<!-- agents:begin -->
- **opus**: `architect`, `architecture-reviewer`, `release-auditor`, `security-reviewer`.
- **sonnet**: `android-engineer`, `debugging-engineer`, `dependency-reviewer`, `docs-engineer`, `flutter-engineer`, `interop-engineer`, `ios-engineer`, `performance-engineer`, `quality-engineer`, `react-native-engineer`, `rust-core-engineer`, `tooling-engineer`, `web-adapter-engineer`, `web-runtime-engineer`.
- **haiku**: `evidence-scout`, `repo-scout`.
<!-- agents:end -->


Mobile agents (`android-engineer`, `ios-engineer`, `react-native-engineer`, `flutter-engineer`) keep their definitions and models but are deferred (ADR-0010): do not delegate to them.

- Start architecture, difficult trade-off and final audit sessions with `claude --model opus`. Start approved execution sessions with `claude --model sonnet`. Do not use Opus as the routine implementer.
- Delegate bounded discovery and extraction of existing evidence to the Haiku scouts; delegate interpretation, fixes, tests, docs and benchmark implementation to Sonnet. Escalate difficult architecture, unsafe/FFI risks, security judgment and final release review to Opus.
- Avoid per-invocation model overrides unless explicitly justified by the maintainer. Do not force one model onto every subagent. If the selected model is unavailable or overridden, report that fact; do not silently substitute for critical review.
- Use named scouts rather than assuming built-in Explore uses Haiku. Verify actual model resolution in Claude Code using /agents and /tasks where supported. Skills are procedures, not independent model selectors.
- No additional runtime dependencies, permissions or concurrency changes. Maintainer approval remains mandatory.
