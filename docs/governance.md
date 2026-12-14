# Governance and release checklist

Proposed model: maintainer-led at first, with technical decisions documented in issues and ADRs. Grant additional maintainers permissions based on sustained contributions and review. Maintain an alternate conduct escalation route with conflict-of-interest handling. No implied affiliation with Apache Software Foundation or any consumer application.

Proposed software license: Apache-2.0 (explicit contributor patent grant; commercial use permitted subject to terms). The owner must approve this choice and rights/attribution, rename `LICENSE.proposed` to `LICENSE`, set package metadata, decide whether NOTICE is needed, and review third-party licenses. Contributor Covenant 3.0 is a separate community document with its own CC BY-SA 4.0 license; do not relicense that text as Apache-2.0. DCO sign-off is proposed, not mandatory until approved. No CLA or copyright assignment by default.

Before any public launch: confirm name and namespace availability (GitHub, npm, crates.io, pub.dev, Maven Central, Swift package identity, domain, relevant trademark checks); choose copyright holder; approve brand; set private security and conduct contacts; adopt final policies; confirm the coordinated 1.0.0 release and support matrix; run all approved gates; review license and dependency notices; verify package exports, size and docs; record benchmark limitations; approve remote and publishing workflow. No fake email addresses or links. No automatic publishing in this draft.

Single-release policy: `release-policy.md`; complete docs website and GitHub Wiki are mandatory. No public incomplete releases. All registry actions require explicit maintainer approval.
