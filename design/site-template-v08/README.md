# BinBol — From Binary to Symbol

## Interactive website template v0.8 (design preview)

This is a **static, framework-free, local-first site template** built to explain the BinBol research program to non-technical visitors while keeping the technical mechanics available to curious readers. It extends the v0.6 landing visuals and complements the v0.7 architecture blueprint. It does **not** replace the tested BNB1/BND1 dictionary implementations or claim a new compression standard.

### Fast start

- **Phone / offline:** open `BinBol-Template-Live.html` (all CSS, JavaScript, favicon, and vector logo in one file).
- **Edit locally:** open this folder in VS Code, start `python -m http.server 8000`, and open `http://localhost:8000`.
- **Source structure:** `index.html` + `assets/app.css` + `assets/app.js`; editable content and demo state are in `app.js`.
- **Previous working site:** `legacy/index.html`, `legacy/mechanics.html`, and `legacy/dev.html` remain available as references and are not overwritten.

### Site map

| Screen | Visitor-facing purpose | Demonstration / feature | Status |
| --- | --- | --- | --- |
| Home | Explain what BinBol is in one glance | Real digit-built `Bin`, original SVG glyph-built `Bol`, Canvas matrix rain, glass CTA | Integrated visual prototype |
| Discover | A five-stop explanation without jargon | Shared dictionary 200 B → 23 B case, verified data label | Guided conceptual narrative |
| Live Lab | Follow one action in BinBol + machine representations | 8 synchronized stages, 16-bit educational VM, BNB1 shared dictionary example, 4/2/4/6 bitfield | Interactive explanation; simulated transport |
| Explorer | Separate display bases from actual compressed bytes | Base2/16/64/256/65536, idealized token counts, measured gzip/Brotli/Zstd/BinBol results | Calculated display count + recorded benchmark |
| Glyph Forge | Design symbols without confusing graphics with storage | Shape/color picker, assigned numeric IDs, local registry & JSON export | Local proof of concept; no codec integration yet |
| Research | Explore information limits and security concepts | Standard SHA-256 digest + bit difference, reversible fixed XOR byte mix, roadmap | Actual hash computation; illustrative mixing |
| Dev Studio | Change and preserve the look | Component visibility, editable hero copy, presets, export JSON, CSS and standalone HTML | Local editor, **not private authentication** |

### Accessibility and mobile

- A compact five-item mobile dock, no horizontal scrolling in viewport tests at 360/390/1440px.
- The Live Lab shows BinBol and Machine views as toggleable panels on small screens.
- Motion can be reduced through settings or OS `prefers-reduced-motion`.
- Inputs and links have accessible labels, focus outlines, and meaningful states.
- No remote CDNs or runtime dependencies.

### What is NOT claimed

- Fewer displayed characters **do not** imply fewer serialized bytes.
- The Base65536 example is an **idealized display-unit count**, not reliable Unicode storage, compression, or an optical encoding.
- The 16-bit instruction sample is an educational **virtual machine** format, **not native CPU assembly**.
- BNB1 shared-dictionary samples and VM bitfield examples are **different formats**.
- The packet-transfer animation does **not** open network sockets or write physical RAM/disk addresses.
- SHA-256 digests are one-way and cannot reconstruct source. A digest alone is not message authentication.
- XOR with a fixed mask is reversible **but not secure encryption**.
- The documented 200-byte sample is intentionally dictionary-friendly. `23 B` assumes the dictionary is pre-installed and excludes its initial distribution.
- Glyph shape/color reliability and RGBA/brightness capacity must be tested; visual combination counts are not promised error-free data channels.

### Prototype data and source credits

The fixed 200-byte benchmark and baseline results are preserved from:
[`benchmarks/RESULTS_2026-11-18.md`](https://github.com/DorManDel/Binbol/blob/main/benchmarks/RESULTS_2026-11-18.md).

Source examples: raw 200 B; pre-shared BNB1 23 B; embedded BNB1 52 B; gzip 48 B; Brotli 33 B; Zstandard 45 B. Measured byte counts, not timing measurements.

Design references: [freedesignmd Count-up Stats](https://freedesignmd.com/components/count-up-stats), [Glass Slider](https://freedesignmd.com/components/glass-slider), [Liquid Glass](https://freedesignmd.com/components/liquid-glass), [Matrix Master](https://matrix.logic-wire.de/). These are visual inspiration. The template does **not** install or reproduce their React source components.

### Editing & presets

1. Click the top-right sliders icon and choose a palette or adjust the editable variables.
2. Save a named local variation. Export preset JSON or CSS variables.
3. For a complete offline single-file snapshot (with the current settings), click **Export standalone HTML**.
4. Open the Dev Studio through Settings → **Open developer components**, `?dev=1#dev`, or `Ctrl+Shift+B`. Toggle sections and edit the hero text. This is discoverability, not authentication.
5. Visit `legacy/dev.html` to inspect the earlier Developer Library and its reference gallery.

### Next implementation passes

1. Connect the Live Lab to the **actual** BNB1/BND1 codec modules, retaining correct framing and dictionary version checks.
2. Build a reusable `RepresentationContract` for IDs, glyph definitions and serialization profiles.
3. Add byte-for-byte `round-trip` and corrupted-registry fixtures in the new interface.
4. Compare additional datasets and include full dictionary distribution and time/RAM overhead.
5. Replace the educational placeholder inspector with exported trace events from the engine.
6. Further refine color/shape accessibility, phone performance, preset management and shareable experiments.

**Repo workflow:** Keep this template in `design/site-template-v08/` on the preview branch until reviewed. Do not merge to `main` as part of a visual experiment.
