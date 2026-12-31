# Performance and evidence contract - provisional

Lightweight applies to deployed libraries, not just source size. These are proposed budgets, not measurements. C1 names reference hardware, OS/SDK/framework versions, workload seeds, baseline, thresholds, tolerance and maximum native library size per architecture before implementation. No budget may be weakened merely to pass a regression.

| Initial web target (gzip) | Proposed budget |
| --- | --- |
| Web host JS: loader, execution, lifecycle, observers, worker transport | <= 10 KiB |
| WASM engine (required) | <= 100 KiB |
| First load, host JS plus WASM | <= 110 KiB |
| Each framework adapter over the web host | <= 3 KiB; Angular <= 4 KiB |
| Core production external crates | zero initially; ADR for exceptions |
| Base JS third-party runtime dependencies | zero initially; ADR for exceptions |
| Small-workload decision/admission overhead | p95 <= 0.5 ms on explicitly named reference hardware; validate per host |

Every number above is a **proposed budget**. No baseline has been measured. A proposed number becomes a hard gate only after its workload, hardware, method and memory accounting are fixed, a baseline is recorded, and the maintainer approves the threshold.

Additional budgets set at C1: per-adapter size and import cost; stripped native library size per architecture; cold startup and initialization p50/p95; allocations and buffer/queue/graph limits; WASM and C ABI and worker per-batch cost; sustained throughput, p95/p99 frame and task latency and dropped frames. No fixed FPS promise.

## Workloads

| ID | Workload | Features | Baseline |
| --- | --- | --- | --- |
| W1 | Submit, plan and report 10, 100 and 1,000 tasks, mixed priorities and cancellation | F02 | hand-written priority queue with the platform scheduler |
| W2 | Cadence replay: steady, faster, slower, irregular, stalled | F03, F13 | fixed-budget loop |
| W3 | Fixed and variable range queries and updates at 1k and 100k items, grid | F04 | straightforward prefix-sum implementation |
| W4 | Invalidation bursts on 1k and 10k node graphs | F06 | naive traversal |
| W5 | Queue saturation, resource leases, worker failure | F07, F08 | platform workers without the engine |
| W6 | Cold load, initialization, idle for 60 s | F01 | empty application |
| W7 | 1,000 create, use and dispose cycles | F01 | none; growth test |
| W8 | Diagnostics off against on | F09 | diagnostics off |

Seeds, sizes and operation mixes are fixed with each workload.

## Hardware and method

Name one desktop reference machine per claimed OS and a lower-end class for browsers; record CPU, memory, OS, power state and browser version. Measure release builds of installed packages, warm up, repeat at least 30 times, report median and p95 (p99 where the sample supports it) and keep raw data with commit, toolchain, flags and seed. Include cold and warm, transfer cost and idle overhead. Compare against credible baselines. A mobile browser result requires a physical device.

## Memory accounting

Report separately: core heap (counting allocator in test builds), WASM linear memory size, JavaScript heap (browser or Node tooling, with its method named) and process resident memory as context only. Never add them into one number. Growth tests compare after warmup.

## Early regression checks

From C2 each checkpoint records size and overhead baselines and fails on regression beyond the approved tolerance; C8 is the full audit, not the first measurement.

Tools proposed: Criterion/Proptest (Rust), Vitest (web), Playwright (browser); fuzzing, sanitizers and Miri where supported for unsafe boundaries. Use tools in development only. Test release-mode installed packages, not only workspace imports. Benchmark reports are reproducible offline fixtures; no consumer data. No marketing claim until evidence supports the exact scope.
