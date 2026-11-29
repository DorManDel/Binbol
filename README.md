# BinBol — Development v1.2

**From Binary to Symbol · Source of truth: `docs/PCM_BINBOL.md`**

## Open the website
- `index.html` — approved user landing with additive navigation, preferences and subtle motion controls.
- `workspace.html` — Discover, Live Lab, Explorer, Glyph Forge and Research.
- `BinBol-All-in-One-v1.2.html` — mobile-friendly offline preview bundling Home and Workspace in a single file (Developer Library remains separate).
- `design/blueprint-v12.html` — interactive architecture map.
- `dev.html` — unlisted mechanics atlas, **not private or authenticated**.

## Implemented v1.2
- Unified navbar: Home / Discover / Live Lab / Explorer / Forge / Research, optional desktop auto-hide.
- User preferences separate from Developer Studio. User options: reduce motion, auto-hide nav, compact spacing; stored in browser only.
- Home periodic subtle shimmer, no replacement of user-approved wordmark/glass/Matrix/CTAs.
- New interactive Memory & Bit Map testbed: VM16 fields `[4,2,4,6]`, bit toggles, computed decoder, 2-byte big-/little-endian buffer, virtual registers, simulated bit error, Verify PASS/FAIL.
- Refactored pure `assets/memory-core.js` with exhaustive word round-trip tests.
- Research shows actual XOR bits for byte, A5 mask, result, restore; not encryption.
- Glyph Forge adds a visual-only 2×2 container sketch with editable background.
- Project comparisons gain consistent, original SVG artwork in `assets/projects/` (NOT official logos).
- Blueprint and PCM describe each screen, component, shared state, explicit conceptual vs computed mechanics.

## QA
```
node tests/memory-core.test.cjs
node --check assets/app.js
node --check assets/enhancements.js
node --check assets/ux-v12.js
node --check assets/memory-lab.js
node --check assets/labs-v12.js
```
Browser smoke tests were run with inline assets at 390px, 768px and 1365px, plus single-file preview at 390 and 1180px. Real Android testing before approval is still required.

## Research limits
- Representation count is not compressed bytes.
- A public shared-dictionary demonstration is not a secrecy mechanism.
- VM16 is an educational virtual instruction format, not ISA-specific machine code or physical memory.
- XOR with fixed mask A5 is reversible but **not secure**. Authenticated encryption is a separate future workstream.
- Game/project sizes are illustrative comparison inputs unless linked to exact audited files.
- Do not deploy development to `main` or production Pages without explicit approval.

## Rollback and review
- `home-approved-original.html` must remain byte-identical. SHA-256 is pinned in `project-manifest.json`.
- All additive v1.2 features are in `assets/ux-v12.*`, `assets/memory-*`, `assets/labs-v12.*`; remove these references to roll back the v1.2 feature layer.
- `docs/BLUEPRINT_V12_HE.md` is the detailed Hebrew engineering and UX plan.

## Development v1.3 — UX checkpoint

Open `index.html` for the approved Home in the regular multi-file site, or open `BinBol-All-in-One-v1.3.html` for an offline one-file preview. The new `assets/ux-v13.css` and `assets/ux-v13.js` are layered patches, not a rewrite of the approved landing artwork. See `docs/UX_AUDIT_V13_HE.md` for what changed, tests and remaining work. The exact approved original is preserved as `home-approved-original.html`.
