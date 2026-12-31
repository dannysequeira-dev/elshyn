# Contributing

External contributions are **not yet accepted**: the reporting and conduct contacts in [SECURITY.md](SECURITY.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) must be established first.

## Licensing and sign-off

Project code is licensed under [Apache-2.0](LICENSE). Contributions are accepted under the same license, with a [Developer Certificate of Origin 1.1](DCO) sign-off on every commit (`git commit -s`). There is no CLA and no copyright assignment. The name and visual identity follow the [brand policy](docs/brand-policy.md).

## Working rules

Use English for public technical documents, issues and APIs. Discuss nontrivial features or changes to dependency direction through an issue and ADR first. Use small reviewable changes and conventional commits, with tests, documentation and reproducible baseline comparisons for performance changes. Do not share production data, credentials or vendor feeds.

Run `node scripts/check-all.mjs` before review; CI runs the same script. See [engineering setup](docs/engineering/setup.md), [CI](docs/engineering/ci.md), the [constitution](docs/constitution.md) and the [evidence policy](docs/engineering/quality.md). Link requirement IDs, state limitations, and do not push or merge on behalf of a maintainer.

New dependencies need a stated reason and a license on the allowlist in [deny.toml](deny.toml); exceptions are reviewed individually by the maintainer.
