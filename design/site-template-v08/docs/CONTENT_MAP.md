# BinBol Content / Component Map

Use this map to change or fill the template without breaking the underlying research concepts.

| What to edit | Location | Notes |
| --- | --- | --- |
| Landing CTA labels, slogan and SVG wordmark | `index.html` Home section | Wordmark digits/glyphs originate in `assets/bin-binary.svg` and `assets/bol-glyphs.svg` and are inlined for offline portability. |
| Dark Apple-like design, spacing, responsive layout | `assets/app.css` | Themes use CSS variables from `:root`, managed by Settings. |
| Digital rain intensity, movement and alphabet | `assets/app.js` `rainEngine()` | Canvas uses both bits and glyphs. Reduced-motion behavior included. |
| Five public explanation steps | `assets/app.js` `story[]` | Each has `title`, `text`, `label`, and a visual. Use plain-language terms. |
| Eight synchronized BinBol / Machine stages | `assets/app.js` `labStages[]`, `labValues()`, `renderLab()` | Two scenarios: restricted VM sample and BNB1 dictionary experiment. Their byte formats are distinct. |
| Binary widths and advanced bases | `assets/app.js` `updateBases()` | 2,16,64,256,65536. Counts are DISPLAY units, not storage reduction. |
| Fixed 200-byte compression comparison | `assets/app.js` `benchmark[]` | The original benchmark is cited. Do not change numbers without rerunning the experiment. |
| Glyph selection, meaning and registry | `assets/app.js` `shapes[]`, `palette[]`, Forge logic | Saved locally. Glyph bytes are not the IDs and no transport codec integration exists yet. |
| SHA-256 / mixing playground | `assets/app.js` `hashUpdate()`, `updateMix()` | Standard SHA-256 (Web Crypto or tested JS fallback), reversible fixed XOR only. |
| Future milestones and status | `assets/app.js` `road[]` | Use `done`, `planned`, `future`. |
| Dev reference components | `assets/app.js` `references[]` | Update as components are adapted and evaluated. |
| User presets and section visibility | `assets/app.js` `getConfig()`, `applyConfig()`, `renderDev()` | Schema `binbol.site.v0.8`; export JSON or self-contained HTML. |

## Communication hierarchy

1. **Public/Home:** BinBol is an experiment in meaning, bits and glyphs.
2. **Discover:** 200 B source / 23 B BNB1 for one favorable workload with a pre-shared dictionary (not free).
3. **Live Lab:** Step through how BinBol meaning relates to bytes; open physical-machine analogies only when useful.
4. **Explorer:** Compare bases, reversible representations and actual byte counts without conflating them.
5. **Forge:** Choose shape/color, give ID a meaning, export local definitions.
6. **Research:** Separate hashing, reversible transforms, encryption, codecs and future experiments.

## Non-negotiable contracts

- `same dictionary ID + version = same definition`.
- `lossless decode = exact original bytes`; a checksum alone is not sufficient for cryptographic integrity.
- `visual glyph = renderer`, independent of serialized identity.
- `no universal compression claims`; compare total bytes, overhead, baseline, time, RAM, error bounds and readability.
- `mechanics example ≠ literal OS/memory behavior` until instrumented trace data proves otherwise.
- `security` must be a separately designed and vetted layer (e.g. AEAD), not secrecy of glyphs or lookup IDs.
