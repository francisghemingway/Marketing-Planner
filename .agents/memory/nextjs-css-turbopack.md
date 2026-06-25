---
name: Next.js Turbopack CSS @layer utilities conflict
description: Turbopack (Next.js 16 default dev bundler) generates invalid CSS when custom ::after pseudo-element selectors appear inside @layer utilities.
---

# Turbopack + @layer utilities + ::after conflict

## The rule
Never wrap custom CSS that uses `::after` or `::before` pseudo-element selectors inside `@layer utilities`. Move it to regular (non-layered) CSS after the `@tailwind utilities` directive.

## Why
Turbopack's PostCSS transform of `@layer utilities` causes it to generate Tailwind `after:` variant selectors (`.after\:border`) which combine with existing `::after` selectors in the layer, producing the invalid `::after::after` double pseudo-element. This throws "Parsing CSS source code failed / Invalid state" at build time.

The specific error: `::after::after,.after\:border.active-elevate:not(...)` — two `::after` chained together, which is invalid CSS.

## How to apply
When porting a project that has hover/elevation CSS with `::after` pseudo-elements inside `@layer utilities`, move those rules outside the `@layer` block to plain CSS at the bottom of the globals file. The `--no-turbopack` flag does NOT exist in Next.js 16 (Turbopack is the only dev option); fixing the CSS is the only solution.
