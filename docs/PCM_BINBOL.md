# BinBol PCM / Project Source of Truth — Integrated v1.0

## Canonical approved Home (immutable reference)
- Source supplied by user: `BinBol-v0.6-Home(1).html`.
- Unchanged copy: `home-approved-original.html`.
- SHA-256 original: `9a4d33e556d7b81867848fc0691bd554b3059f0f222b544130ff9424da54686f`.
- Published entry `index.html` is based **exclusively on that source**, with narrow CSS spacing fix and updated navigation links. Never silently substitute another design or mockup.
- The alternative v0.8 Home remains non-public within `workspace.html`; never route visitors to it.

## Current user-requested changes
1. Fix `B 01000010 i 01101001 n 01101110` legend so it sits separately above `From Binary to Symbol`, without overlap.
2. Link approved Home to the actual secondary site, not a dead standalone fragment.
3. Secondary screens: Discover, Live Lab (BinBol + Machine), Explorer (bases and true byte measurements), Forge (symbols and palette), Research (hash, reversible mixing, limitations).
4. Keep Matrix rain, glasses, binary and glyph wordmark, CSS theme editor, component editor, main logo and hex favicon intact.
5. Preserve legacy mechanics and Dev reference tools; do not put debugging on the public Home.

## Technical boundaries
- Visual token count is **not** stored size or network byte count.
- Shared dictionary wins must include dictionary cost/amortization, headers, packet framing, CPU, latency, round-trip.
- A symbol shown in a browser is not automatically an efficient wire encoding.
- SHA-256 hashing is not compression nor encryption; simple XOR scramblers are not security.
- Physical machine view is a conceptual visualization unless actual measurements exist.

## Branch / approvals
- Do not modify `main` or deploy a branch to the production Pages URL without explicit authorization.
- Keep user approved Home original, patch file, docs and UI changes separately traceable.
- QA must include: original file hash, keyboard/click mobile navigation, pipeline interaction, explicit scroll checks, round-trip and JS console errors.

## Next tasks
- Feedback on spacing on an actual phone; refine height adaptation only as needed.
- Build stronger synchronized animations and deeper wire/packet accounting.
- Add cross-page design tokens and safe export without losing original theme.
- Decide a dedicated authenticated preview for developer tools; hidden URLs are not security.
