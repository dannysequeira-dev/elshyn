# Elshyn — Brand guidelines

Status: approved name and mark; asset exports and supporting tokens prepared for maintainer review.

## Identity

- Project name: Elshyn
- Wordmark: ELSHYN
- Tagline: Performance that adapts.
- Philosophy: Strength in adaptation.
- Inspiration: Isaiah 40:31
- Brand attributes: precision, adaptability, restraint, independence and efficiency.

The geometric mark is an open E with a central ascending trajectory. It expresses adaptation and continuity. Do not alter the two original paths, their proportions, square line caps or uniform stroke. A standalone mark is preferred at small sizes.

## Palette

| Token | Hex | Role |
| --- | --- | --- |
| Obsidian | `#0B111B` | Primary dark surface |
| Deep Navy | `#142033` | Primary ink on light surfaces |
| Adaptive | `#64E4D2` | Ascending stroke on dark surfaces |
| Signal | `#78A9FF` | Secondary accent |
| Frost | `#EDF4FF` | Primary ink on dark surfaces |
| Light background | `#F4F7FB` | Approved light surface |
| Adaptive light | `#168F83` | Ascending stroke on light surfaces |
| Muted dark | `#8D9EB4` | Tagline / secondary text on dark |
| Muted light | `#526477` | Proposed secondary text on light |

Use the light or dark variant appropriate to its background. Use monochrome assets when color is unavailable. Signal blue is not a replacement for the approved turquoise mark.

## Typography

Space Grotesk is the proposed display family; JetBrains Mono is the proposed technical family. Body text may use the system sans-serif stack. The approved logo's wordmark used inherited UI typography, so the editable vector lockup retains a system sans-serif treatment, 27-unit size, weight 600 and 8-unit letter spacing. The tagline retains its 8-unit size and 2.8-unit letter spacing. Raster exports depend on the installed fallback font; do not claim pixel-identical letterforms across systems. Fonts are not bundled.

## Usage

- Keep the artwork flat; do not add gradients, shadows, outlines or effects.
- Scale uniformly; never stretch, skew or rotate the mark.
- Preserve the clear space built into the SVG viewBoxes; keep additional space from nearby elements wherever possible.
- At small sizes, use the standalone mark rather than the full lockup. A 16 px favicon is supplied; use the mark at 32 px or greater where practical.
- Use the dark and light lockups for the repository README, documentation headers or presentation title treatments.
- Use the square icon for favicons and app icons. Social previews are 1280 × 640 with solid backgrounds.
- Do not imply that an unreleased engine is production-ready or publish unsupported performance claims.

## Source of truth

See [brand assets](../brand/README.md). The two approved path definitions are preserved in `brand/logos/approved-dark.svg`; standalone and alternate-color marks use the same geometry with a different viewBox placement. Brand tokens are design assets, not a runtime dependency. Do not add design tooling to the engine solely for branding.

The project's private naming history is intentionally not part of the public brand narrative.

## Change control

Name, geometry, colors and brand voice require explicit maintainer approval before changes. Trademark and brand-asset licensing terms remain to be defined separately from software licensing.
