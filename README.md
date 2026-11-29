# BinBol — Integrated Development v1.1

## Start here

Open `index.html` from the **extracted folder**, not an isolated downloaded HTML file. Its buttons link to `workspace.html` and the workspace uses `assets/` files. For a single-file test, open `BinBol-All-in-One-Preview.html`.

- `index.html`: the user's approved v0.6 landing with **only** the responsive viewport-fit patch (CTA no longer clipped), and corrected Experiment navigation. Logo and palette preserved.
- `home-approved-original.html`: byte-identical baseline; do not edit without explicit approval.
- `workspace.html`: Discover, Live Lab, Explorer, Glyph Forge, Research and Dev.
- `assets/enhancements.css/js`: new visual Project Archive, real UTF-8 message/glyph demo, animated two-computer explanatory flow.
- `assets/app.css/js`: existing experiments, theme and presets, unchanged.
- `docs/PCM_BINBOL.md`: source-of-truth, gates and backlog.

## Accurate representation

Archive token ratios are *displayed symbol counts only*. Repeating the text `player.health -= damage;\n` eight times is an archived **200 B -> 23 B** case with a **pre-shared dictionary**; the dictionary creation, transfer, and cryptographic overheads are not included. The live message demo maps one byte to one decorative glyph and does **not** compress it. Linux LOC is not a file size.

## Development / deployment

Work on `development` branch. The repository currently restricts GitHub Pages deployments to `main`, so branch commits alone do not create a public Pages preview. A preview service / separate deploy environment is required for a public URL. Never merge without approval.

Explorer switches between **Known Projects / Number Bases / Real Benchmark** without stacking all three panels vertically on mobile.
