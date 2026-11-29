# BinBol — Site & Engineering Blueprint v1.2 (2026-11-29)

**Status:** Development design + scoped working prototypes. **This is NOT an approved production design.**

## 0. Why we are building this

**BinBol — From Binary to Symbol** is an experimental representation and communication project. Investigate mapping structured meanings, instructions and repeated phrases to compact IDs/recipes, transporting bytes between parties that share the same versioned dictionary, and representing those IDs as readable, configurable glyphs. Explain the encoding layers clearly, then **measure whether a given workload benefits** after dictionary distribution, framing, integrity, latency and CPU costs.

**Keep five truths separate:** (1) readable glyphs, (2) numeric bases / visible-digit counts, (3) actual encoded bytes, (4) compression ratios on files or packets, (5) security / authenticated encryption. A colored glyph is **not** magically an additional bit of storage; 256 possible IDs require eight bits of discrimination. A hidden dictionary is not cryptographic security. XOR with a fixed mask is not encryption. Hashing is not compression.

**Primary visitor story:** "I write a message or action → a known recipe or token is selected → bits/bytes are encoded → a buffer/packet is created → the other side looks up the same definition → it reconstructs the original → I can inspect each bit." The *human explanation comes first*, machine mechanics open on demand. Technical guests may go directly to the bit map.

## 1. Approved baseline & guardrails

- The **user-provided Home** is `home-approved-original.html` (unchanged), SHA-256 `9a4d33e556d7b81867848fc0691bd554b3059f0f222b544130ff9424da54686f`.
- `index.html` extends the approved page with scoped navigation/utility upgrades. **Never substitute** a redesigned v0.8 hero. The actual wordmark, Matrix engine, CTA content, core glass and site icon are canonical.
- Follow `development` → review → future approved branch → `main` only after explicit acceptance. GitHub Pages does not automatically offer branch-isolated previews.
- New options must be reversible and default to safe/polished presentation. **No secret material** in publicly delivered dev pages or local storage.
- Keep PCM source-of-truth: decision, evidence, files changed, screenshot/test, branch SHA, unresolved questions, approval status.

## 2. Page architecture and visitor flows

```mermaid
flowchart TD
 A[Home · Approved] --> B[Guided tour / Discover]
 A --> C[Try BinBol / Lab]
 B --> D[Explorer · Projects / Bases / Benchmarks]
 C --> E[Memory & Bit Map · progressive disclosure]
 C --> F[Glyph Forge]
 D --> G[Research · limitations & methodology]
 E --> G
 F --> G
 H[Developer Library · public unlisted] --> I[Component Atlas & PCM Blueprint]
```

| Screen | Human question | What is on-screen immediately | Progressive details / interaction | Current state |
|---|---|---|---|---|
| **Home** `index.html` | What is BinBol? | Canonical wordmark, tagline, two glass CTAs, Matrix rain | Guided tour link, subtle shimmer; user vs dev settings | **Approved visual baseline**, nav/settings v1.2 pending review |
| **Discover** `workspace#discover` | Why send a short ID? | Five small story steps, source text and short explanation | UTF-8 → bytes → glyphs, shared dictionary sender/receiver animation, dictionary cost | Working prototype |
| **Live Lab** `workspace#lab` | What happened to one action? | Scenario + 8-step story; BinBol / Machine view | **Memory & Bit Map** beneath concise flow, choose bits, inspect decoder, bytes, virtual registers | Existing demo + **new v1.2 testbed** |
| **Explorer** `workspace#explorer` | How big is the difference? | Three tabs: Projects, Bases, Benchmark | Numeric percentages, source caveats, local file size, data provenance | Working; visuals upgraded; audit input ROM sizes later |
| **Glyph Forge** `workspace#forge` | Can I design a token? | Shape, palette, semantic ID | v1.2 4-symbol visual container and background; planned SVG authoring and source-to-byte encoder | Working token editor + concept study |
| **Research** `workspace#research` | Does it really help? Is it safe? | SHA-256, XOR, limitations | **XOR bit-by-bit**, packet accounting, reproducible benchmarks, secure transport with vetted AEAD | Working demo + explicitly future protection |
| **Dev / PCM** `dev.html`, `design/blueprint-v12.html` | What was used / planned? | Reference gallery, component/state inventory | Approvals, code references, controlled preview/export, tests | Unlisted prototype, not authenticated |

**On mobile:** one content panel at a time; persistent five-item dock (`Home`, `Discover`, `Lab`, `Explore`, `More`) where More exposes `Forge`, `Research`, `Preferences`. Avoid horizontal scrolling of figures. Keyboard, large touch targets and reduce-motion supported.

## 3. Ordered immediate fixes — screen by screen

### 3.1 Shared shell / all screens (P0)

1. **One nav vocabulary**: Home → Discover → Live Lab → Explorer → Forge → Research; keep Home mobile shortcuts compact and touch-friendly. No duplicate "Mechanics" vs "Experiment" names for the same destination.
2. **One token language**: mint/cyan/violet, `--bb-ui-surface`, SVG stroke weight 1.85–2px, 42–44px action targets, same frosted navigation; hero glass itself remains canonical.
3. **User settings vs Developer tools**: popup with separate destinations. User: reduce motion, compact display, optional auto-hide top bar. Dev: design editor and component library, **not login/security**.
4. **One-stage guided entry**: Home primary `Try BinBol` to Lab, secondary `Explore the Experiment` to Discover, top `Guided tour` to Discover; user can select other screens at any time.
5. **Navigation hiding**: optional, DESKTOP only; hidden on scroll; reveal when pointer enters top 16% or focus enters header. Default off; never automatically collapse on touch.
6. **Clean standalone review**: maintain separate `index.html` + `workspace.html` in development, and generated all-in-one preview. The preview must not overlap the dock with a secondary floating Home button.

### 3.2 Home (P0–P1)

- Preserve canonical Bin/Bol glyph art, animated Matrix and hero glass.
- Replay entrance on actual navigation/reload. Add subtle periodic shimmer on tagline, with reduced-motion fallback; keep replay controls in Dev only.
- Icon: hexagon site identity remains larger/readable; consistent GitHub Octicon and neutral settings icon; no mismatched oversized buttons.
- Exactly two CTAs within glass, no footer/debug clutter. Check 360×740, 390×844, 768×1024, 1180×730 and 1440×900 incl. browser UI and keyboard.

### 3.3 Discover (P1)

- Keep the five-stage narrated story (Compose, Dictionary, Encode, Transfer, Verify) with SVG scene/packet movement.
- Add a persistent tiny status trio (original bytes / encoded bytes / full effective cost) and click-to-expand tooltip for dictionary version and amortization.
- Replace paragraphs with a one-line **what happened**, one-line **why it matters**, optional details. Accessible narration and keyboard Next/Back.

### 3.4 Live Lab / Memory Inspector (P0-P1)

- **User intent → Symbol → Encode → Transfer → Decode → Resolve → Display → Verify.** BinBol meaning first; Machine view second, both keyed to one `scenarioId`, `word`, `dictionaryVersion` and pipeline stage.
- **v1.2 Memory testbed:** `SET R0, #27` with word `0x101B`. Field widths `[4,2,4,6]`, two bytes, changeable endian order, buffer, four virtual registers. Tap any bit, field filter, decoded meaning, Store → Execute → Verify. Do not fake physical memory addresses.
- Next: animated packet with packet header/ID/payload, receiver dictionary lookup, stable source/destination. Back-pressure, loss, retries, version mismatch and checksum errors become switchable scenarios, not fake happy paths.
- Machine label and precision: "educational virtual CPU; conceptual byte buffer". Actual browser computation is deterministic but does **not** claim hardware trace.
- **State contract:** `{scenarioId, input, dictionaryId, version, stage, word, fields, byteOrder, encodedBytes, bufferBytes, registersBefore, registersAfter, verification}`.

### 3.5 Explorer (P1)

- Keep three tabs as the content reduction mechanism. Cards display one picked project, metric change, and source note.
- Use **original monochrome/gradient SVG project art**: pixel grid (Tetris), platform (Mario), round token (Pokémon), orbital/guidance (Apollo), terminal/network (Linux). These are *inspired symbols*, not official game art or brand logos.
- For any file sizes: `display bits = bytes×8`; ideal visible units `ceil(bits / bitsPerToken)`; percentages compare **character counts**, not stored file bytes. Linux LOC ≠ archive bytes. Keep input sample/region/version provenance.
- Benchmark table must show shared-dictionary distribution caveat, baseline algorithms' parameters/versions and workload. Do not infer universal performance.

### 3.6 Glyph Forge (P1–P2)

- **Token atom**: shape + foreground color + background color + optional stroke/rotation/scale + semantic ID.
- **Composite/Container**: 2×2 glyph sketch now; design a versioned visual tile that may reference other glyph IDs/recipes later. Recursive depth/cycles require explicit limits; rendering is not on-wire encoding.
- Next: path editor SVG (sanitize paths; no arbitrary JS), palette selectors with accessibility, collision detection, compare view in grayscale, theme and contrast preview, stable IDs.
- Token state: `{id, name, schemaVersion, glyphShapeId, fg, bg, rotation, children, expansionRecipe, outputEncoding, selected}`. Version both symbol & dictionary.

### 3.7 Research & Security (P1–P3)

- **XOR demonstration**: input byte, fixed mask A5, XOR result, XOR again to restore — show all eight bits and decimal/hex. **Fixed-mask XOR is not secure encryption**, and even a shared secret dictionary is not a cryptographic guarantee.
- SHA-256 is an irreversible digest; a plain hash does not authenticate a packet.
- Future: versioned transport envelopes, *vetted* AEAD (e.g. AES-GCM/ChaCha20-Poly1305), nonce/key management, dictionary/version authentication, threat model, compression side channel tests. Never invent a homemade cipher as security proof.
- Random Generator may supply a research entropy input **after** appropriate statistical and cryptographic evaluation; camera-based entropy by itself is not a trusted CSPRNG.
- Clarify compression-before-encryption risks when secrets and attacker-controllable input share a compression context. CPU/latency/bandwidth/RAM must be measured.

## 4. System state and component registry

| Component / module | Input and owned state | Outputs / consumers | Source files / status |
|---|---|---|---|
| `DesignTokens` | `theme`, colors, glass, rain, animation | All screens | existing `app.css`; shared `ux-v12.css` prototype |
| `Preferences` | `reduceMotion`, `autoHideHeader`, `compact` | UI shell, animations | `ux-v12.js` **working v1.2**; local-only |
| `Router` | `route` | screen visibility, nav, hash | existing `app.js`; nav unified in HTML |
| `StoryEngine` | `storyStep`, `message`, `dictionaryVersion` | animation, textual explanation | existing, versioned dictionary UI pending |
| `LabState` | `scenario`, `stage`, `operand`, `meaning/machine` | two views | existing `app.js` |
| `MemoryVM` | 16-bit `word`, selected field, `endian`, buffer, regs, step | bit grid, bytes, register pulse, verify | `memory-lab.js` **new prototype** |
| `Explorer` | project, source size, base, benchmark | percent, SVG, comparison charts | `enhancements.js` with SVGs |
| `GlyphForge` | shape, color, meaning/ID; composite sketch | glyph tile and dictionary list | existing plus `labs-v12.js` |
| `Research` | message hash, XOR byte/mask | digest comparison, reversible bits | existing `app.js` + `labs-v12.js` |
| `DevRegistry` | reference, status, source URL, acceptance | Component Library and Blueprint | `dev.html`, `docs/BLUEPRINT_V12_HE.md` |

### Shared data contract (target)

```js
// Design intent, NOT yet a public implementation API
const event = {
  eventId: 12, scenarioId: 'set-r0', tick: 17, stage: 'encode',
  source: {meaning: 'SET R0, #27', dictionaryId: 'builtin-vm-1'},
  representation: {wordBits: 16, word: 0x101B, format: 'VM16-v1'},
  machine: {endian: 'big', bytes: [0x10, 0x1B], virtualRegister: 'R0'},
  evidence: {kind: 'computed', claims: ['exact packing'], warnings: ['not OS RAM']}
};
```

Use one immutable snapshot per active step so animations, captions, byte strips, and exports never disagree. Keep telemetry separate from the source of truth. Save snapshots/seed/version for deterministic replay later. Validate inputs, reject unsupported opcodes and unknown dictionary versions.

## 5. SVG and animation inventory

| Asset | Where | Description | Status |
|---|---|---|---|
| `site-hex.svg` | Header, favicon | 3 binary lines / slash / one glyph line | Existing approved |
| `github.svg`, `sliders.svg`, `user.svg`, `lab.svg`, `book.svg`, `chip.svg` | Nav/settings | One line weight & 24px box, consistent strokes; GitHub brand shape separately | In scope, shell prototype |
| `projects/blocks.svg` | Explorer | Pixel grid | v1.2 original SVG |
| `projects/mushroom.svg` | Explorer | Retro platform metaphor | v1.2 original SVG |
| `projects/ball.svg` | Explorer | Creature/capsule token metaphor | v1.2 original SVG |
| `projects/rocket.svg` | Explorer | Apollo orbit/guidance | v1.2 original SVG |
| `projects/terminal.svg` | Explorer | Linux terminal/kernel modules | v1.2 original SVG |
| `memory/word.svg`, `memory/buffer.svg`, `memory/registers.svg`, `memory/packet.svg`, `memory/decoder.svg` | Live Lab | Step-by-step diagrams that draw from live state, not decorative video | MVP uses DOM/CSS; reusable SVG assets planned |
| `forge/glyph-grid.svg`, `forge/color-ring.svg` | Forge | Local shape/palette editor | Planned |
| `security/xor.svg`, `security/aead-envelope.svg`, `security/hash.svg` | Research | Bitwise XOR / authenticated packet / digest | Bitwise view working; extra assets planned |

**Animation contract:** each effect has `start()`, `stop()`, `reset()`, `update(snapshot)`, `reducedMotion()`; no animation should become the only way to obtain information. Transition types (`dissolve`, `slide`, `morph`, `none`) are editable in Dev Settings later. Do not run heavy Canvas effects in background tabs; cap device pixel ratio and frame budgets.

## 6. Delivery batches and acceptance checkpoints

- **Batch A — v1.2 UX foundation (this review):** nav labels, icon language, settings split, optional auto-hide, subtle Home shimmer, fixed dock, original project SVG artwork, XOR bit view, composite glyph sketch, computed Memory map, and docs. **Not approved until user checks devices.**
- **Batch B — P0 memory/story polish:** live source-to-bit-to-buffer packet movement, side-by-side synchronized machine and meaning, guide overlays, all per-stage illustrations, incomplete/invalid packet cases. Acceptance: 16-bit roundtrip exact, change one bit updates each affected field and warns on invalid opcode, no accidental cryptographic claims.
- **Batch C — Forge engine:** save versioned IDs, compose nested recipes, detect references/cycles, safe SVG export, profile shape/color background levels, accessibility.
- **Batch D — fair experiments:** input data audit, reproduction scripts, gzip/Brotli/Zstd parity, CPU, memory, total on-wire bytes, dictionary distribution, per-packet framing, encrypted transport overhead.
- **Batch E — security and transport:** integrity/authentication, authenticated packet framing, replay/version checks, security model and legal licensing of external elements.

**Universal QA:** mobile 360/390/430px, tablet 768px, desktop 1180×730 and 1440×900; no lateral scroll, no hidden CTA behind toolbars, touch ≥44px, keyboard focus, reduced motion, dark contrast, no JS errors, round-trip tests, consistency between generated and published sources.

## 7. Decision register: resolved vs pending

**Resolved:** official spelling `BinBol`; original user Home approved; Matrix rain + liquid glass; two CTA hero; single navigation vocabulary; visual glyphs and transport bytes distinguished; Machine is supportive layer; dictionary cost cannot disappear; developer page cannot be treated as protected.

**Open:** actual serialized token format with fg/bg; visual cells vs bit-width profile; glyph nesting rules and stable ID ranges; direct binary packets vs compressed frames; dictionary migration/versioning; effective total on-wire cost across workloads; trustworthy entropy sourcing; keyboard and phone micro-interaction preferences; exact card art approvals; true optical refraction fallback; whether project list shrinks to a picker dialog on narrow phones.

## 8. PCM update contract for all subsequent PRs

Update `docs/PCM_BINBOL.md` at each approved checkpoint with: source design baseline; active branch/commit; user approvals; design tokens; component dependency graph; current route/state contracts; measured test fixtures & commands; unimplemented promises; screen captures; rollback path; next issue. Maintain `docs/COMPONENT_STATUS.md` and `project-manifest.json`. Never silently update canonical original Home. All UI experiments can be reverted independently.
