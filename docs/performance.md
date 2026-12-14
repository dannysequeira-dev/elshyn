# Performance and evidence contract - provisional

Lightweight applies to deployed libraries, not just source size. These are proposed budgets, not measurements. C1 names reference hardware, OS/SDK/framework versions, workload seeds, baseline, thresholds, tolerance and maximum native per-ABI incremental size before implementation. No budget may be weakened merely to pass a regression.

| Initial web target | Budget |
| --- | --- |
| Scheduler JS entry (first-party glue included) | <= 10 KiB gzip |
| Full web host JS excluding optional WASM, adapters | <= 20 KiB gzip (validate full scope) |
| Optional optimized WASM | <= 100 KiB gzip (validate full scope) |
| Core production external crates | zero initially; ADR for exceptions |
| Base JS third-party runtime dependencies | zero initially; ADR for exceptions |
| Small-workload decision/admission overhead | p95 <= 0.5 ms on explicitly named reference hardware; validate per host |

Additional blocking budgets set at C1: per-adapter size and import cost; native library stripped bytes and incremental app download/install size per ABI; cold startup and initialization p50/p95; RSS/heap/allocations and buffer/queue/graph limits; FFI/JSI/worker per-batch cost; sustained workload throughput, p95/p99 frame and task latency, input latency, dropped frames/jank; thermal/battery cost for named mobile workloads where measurable. No numeric native claims until measured. Compare absolute and relative effects, including overhead for sparse/idle work. No fixed FPS promise.

Measure baseline using native platform APIs and straightforward equivalent workloads; compare TS fallback, WASM, native and adapters as applicable, not artificially slow baselines. Capture raw data, seeds, warmup, repeats, quantiles, toolchain, commit, device, OS, power state and build flags. Include cold/warm, payload transfer, queue saturation, variable-size scroll, grid, invalidation bursts, cancellation, background/foreground, worker failure, memory/dispose loops, frame pacing and resource prioritization. Run real Android/iOS hardware for mobile performance, not emulator-only evidence. Browser tests include Chromium, Firefox, WebKit and physical mobile browser checks. No marketing claim until evidence supports exact scope.

Tools proposed: Criterion/Proptest (Rust), Vitest (web), Playwright (browser), Gradle/JUnit and Android instrumentation, XCTest/Instruments (iOS), Dart/Flutter integration_test and frame timing, RN device harness; fuzzing/sanitizers/Miri where supported for unsafe boundaries. Compare UniFFI/JNA vs alternatives. Use tools in development only unless a justified bridge dependency is approved. Test release-mode installed packages, not only workspace imports. Benchmark reports are reproducible offline fixtures; no consumer data.
