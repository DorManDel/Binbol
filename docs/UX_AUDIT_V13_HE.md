# BinBol v1.3 — UX Fixes, Review & PCM Checkpoint

Date: 2026-11-29. Target branch: `development`. Approved `home-approved-original.html` remains unchanged.

## Completed in v1.3

| Area | Change | Why |
|---|---|---|
| Shared header | Same 76px desktop / 70px mobile shell, 44px desktop / 38px mobile BinBol mark, same 50px capsule, same icon dimensions | Remove layout jump between Home and Workspace |
| Home motion | Removed unmasked animated rectangle. Added brightness/shadow pulses on glyph letter shapes and tagline text only; respects reduced motion | No floating clipped light square |
| Home navigation | Public Replay button hidden, debug mode `?dev=1` only | Keep production Hero clean |
| Guided mode | `Guided tour` routes to `workspace.html?guided=1#discover`, with a visible beginner walkthrough state. `Explore the Experiment` remains normal Discover | Distinguish guidance vs browsing |
| Discover | Reduced unused paddings, shorter intro and step heights. Original scientific caveat retained | Fit more content without aggressive font shrink |
| Live Lab | Compact 8-stage strip and panes; contextual stage help; inspector remains expandable | See changes first, drill into bits when interested |
| Explorer | Vertical project list on desktop and horizontal scroll selector on mobile; active project details beside it; file analysis surfaced near tabs | Avoid giant unused illustrations / multiple page lengths |
| Number bases | Added 8, 32, 2^24 and 2^32 alongside existing options | Extend representation research |
| Benchmark | Added explicit *hypothetical* ID-width calculator (8/16/24/32-bit references + fixed 7-byte header) | Clarify true measured data vs new serialization design |
| Research | Tabs: Hashing / XOR Mixing / Research Plan | Show one major experiment at a time |
| Forge | Add visual flow: glyph → local dictionary → encode/decode concept | Explain what a created glyph actually does |
| Icons | Normalize SVG size and use a locally embedded GitHub brand mark; context-help SVG | Consistent offline interface |
| Single-file preview | Standalone HTML includes Workspace through an inline srcdoc package | Usable from mobile downloads without extra files |

## P0 QA

- Source JS syntax checked using `node --check`.
- VM16 exact encoding test on 65,536 inputs passed (`tests/memory-core.test.cjs`).
- Chromium offline rendering checked desktop width 1365 and mobile 390, no uncaught page JS errors in home + Workspace.
- Verified shared mobile logo dimensions in the two shells are exactly 38 px.
- Verified standalone Home → Discover and Guided tour activation in real Chromium.
- Browser at `http://127.0.0.1` is blocked in the current environment; offline HTML rendering is a useful smoke test but not a complete on-device test.

## Still pending / approval required

1. **Game project art:** Do NOT claim temporary SVG shapes are approved. Replace only after reviewing thumbnails, source license and whether real game screenshots/logos may be embedded. Avoid false brand association.
2. **Shared glass engine:** CSS fallback is now visually closer but physical refraction is not implemented. Need a tested progressive enhancement.
3. **Full user-guided scenario:** Five-step Discover works, but integrated cross-page tours and annotations need a versioned tour manifest.
4. **Forge:** Per-glyph backgrounds, nested glyph groups, image token formats, import SVG editor, serialization and round-trip test are future work.
5. **Hashing/security:** Keep XOR demo separate from encryption. Future AEAD must use established cryptography, nonces, key management and replay protection. Secret dictionaries are not cryptographic security.
6. **Results:** True benchmark numbers for alternative word widths must be measured by the real codec. A change in visible display base alone never affects bytes or bandwidth.
7. **Bit & Memory Map:** Uses educational VM16 and conceptual memory layout, not physical process memory addresses. Need step synchronization with actual BinBol binary BNB1/BND1 codec and dictionary registry.
8. **Accessibility:** Real Android phone, iPad, screen readers, keyboard-only nav and Safari still need human review.

## Recommended page checkpoints

- Home / shell: freeze after visual acceptance; dedicated screenshot regression tests.
- Discover: compress one-step illustration, contextual help and explicit sender/receiver packet view.
- Lab: use one state store for BinBol meaning, fields, bytes, memory buffer, decoded result and verification.
- Explorer: review and license accurate visual assets, then implement only approved entries.
- Forge: proper schema for glyph appearance versus storage identity. No unsupported compression claims.
- Research: show measured vs modeled counters with source/method/tool versions.

### Core research invariant

**Visual symbols are display units, not bytes saved.** Real transport cost includes header, reference width, dictionary synchronization and optional security overhead. Never change a measured benchmark chart merely by changing a display-base dropdown.
