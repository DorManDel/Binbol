# BinBol v1.2 — Test evidence and gaps

## Browser checked
- 390 × 844 (mobile), 768 × 1024 (tablet), 1365 × 768 (desktop): Home and Workspace parse with no JavaScript page errors or horizontal overflow (Chromium via `page.set_content` with all CSS/JS inlined because direct URL navigation is blocked in the environment).
- Menu opens and User preferences panel closes on Home.
- Memory lab opens, 16 bits visible, 0x101B decodes SET R0 #27, stage Execute updates R0 to 27; editing operand to 29 updates word to 0x101D.
- Research XOR table always has four rows; 4-glyph sketch renders at least four glyphs.
- Standalone one-file preview: Home CTA opens actual embedded Lab, Buffer bit corruption produces Verify FAIL; no JS errors at 390 × 844 or 1180 × 730, without external scripts.
- Pure VM16 arithmetic: exhaustive loop over **65,536 words**, big/little-endian round-trips + field packing, error detection for invalid operand, unsupported opcode rejected.

## Tests still needed on physical device
- Galaxy Chrome `content://` display with keyboard/resizing, 360px narrow, low-memory behavior.
- Reduced motion is honored by Canvas animation (CSS transitions are suppressed; Canvas engine should be performance audited).
- Actual Github Pages isolated preview requires separate deployment arrangement; branch does not automatically give a live URL.
- All page navigation and interactions under very slow devices; a11y screen reader flows.
- Original project SVG art final approval.

## Source integrity
- `home-approved-original.html` untouched (SHA-256 pinned).
- Canonical Hero/glass/wordmark and two CTAs unchanged; only header/menu and scoped animation changes to index.

## Security/product boundaries
- No "secret dictionary" confidentiality claim; dev pages are publicly retrievable if deployed.
- No actual disk/RAM trace. The testbed operates on local browser state with deterministic numbers.
