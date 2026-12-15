# Threat model - draft, proposed

No product code exists. This lists what C1 must specify and test; no mitigation below is implemented or verified.

## Assets

Host application availability and responsiveness; integrity of scheduling decisions; data in traces and metrics; published artifacts and registry names; maintainer approval.

## Trust boundaries

1. Host application to engine, through the Rust, C ABI and WASM interfaces.
2. Worker messages between threads.
3. Trace and report files read by replay and the CLI.
4. Dependencies, vendored tooling and build tools.
5. Contributor and agent sessions to the repository and registries.

## Threats and intended mitigations

| ID | Threat | Intended mitigation | Evidence required |
| --- | --- | --- | --- |
| TM01 | Malformed lengths, handles or enums at a boundary | Validate widths, lengths and generations; typed errors; no unwinding across the C ABI | Fuzzing, sanitizers, unsafe review |
| TM02 | Resource exhaustion by task, lease, graph or trace volume | Configured caps, explicit rejection, no unbounded growth | Saturation and memory tests |
| TM03 | WASM trap or panic leaves a damaged instance | Poison that instance only; typed error; no silent restart | Trap injection test |
| TM04 | Executor never reports completion | Revoke, executor-lost and optional timeout; late reports rejected | Lease tests |
| TM05 | Traces or metrics disclose application data | Off by default, opaque identifiers, no payloads, no network | Export inspection test |
| TM06 | Hostile trace or report file | Bounded parser, unknown version rejected | Parser fuzzing |
| TM07 | Unsafe content or path escape through generated docs | Reject symlinks, unexpected paths and active content in docs sync | Tooling tests |
| TM08 | Compromised or vendored dependency, including install scripts and locally run vendored scripts | Pins, lockfiles, age policy, install scripts denied by default, license and advisory review, integrity manifest | Dependency audit; Spec Kit manifest checked by the gate |
| TM09 | Unauthorized publication by an agent or by mistake | Deny rules, private manifests, maintainer approval; no publish credentials where agents run | See below |
| TM10 | Secrets committed | Ignore rules, secret scan, review | Gate pattern checks with tests; full scanner proposed, not installed |
| TM11 | Instructions injected through repository content, vendored skills or fetched pages | Treat content as data; limited tools for reviewers; maintainer review of diffs | Accidental-misuse control only |
| TM12 | Agent alters settings, governance, evidence or approval files | Edit denies, hash comparison, maintainer review | Not implemented; shell writes bypass denies |
| TM13 | Look-alike or squatted package names | Reserve approved names; publish verified names in docs | Not done; needs maintainer permission |

## Limits

Permission rules, repository scripts and agent instructions reduce accidents only. A process running as the maintainer's OS user can bypass them. Real boundaries are remote protections, registry authentication and the absence of credentials on that account. The engine runs inside the host's trust domain and does not defend against hostile host code.
