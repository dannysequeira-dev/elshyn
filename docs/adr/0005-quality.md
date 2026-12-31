# ADR-0005: Local-first quality and release

Status: Superseded by ADR-0011 (2026-12-14).

## Context

Contributors need reproducible gates; external infrastructure is not a core runtime requirement.

## Decision

Canonical local gate; pin tools and lockfiles at C0; add tests and checks with capabilities. No remote CI or publish automation without separate approval.

## Consequences

A hosted gate can be added later for public collaboration. This draft does not verify the full gate.
