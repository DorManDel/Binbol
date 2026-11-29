# BinBol Development v1.4

# BinBol Development v1.4

Start at **`index.html`**, then navigate to Workspace. To use one file offline/on mobile, open **`BinBol-All-in-One-v1.4.html`**.

- **Approved source remains** `home-approved-original.html`, untouched.
- **Site Wrapper**: same SVG brand, same header geometry and navigation for both entrypoints.
- **Discover**: real UTF-8 input + simulated reversible token/raw-byte packet from Computer A to B. Teaching packet ≠ production BNB1 codec.
- **Live Lab**: synchronized Symbolic / Machine views, VM16 bits and registers, memory inspector on demand.
- **Explorer**: scrollable contained projects, theoretical display-unit comparisons vs measured benchmark. Unapproved game art stays a placeholder.
- **Forge**: local ID/shape/color registry; experimental per-tile background mode and 8×8 SVG pixel editor. Container codec not implemented.
- **Research**: Hash and XOR alongside each other, collapsible research plan; neither plain hashing nor fixed XOR provides encryption.

Read **`docs/REQUEST_MATRIX_V14_HE.md`** for all requested items and status, and **`docs/WRAPPER_CONTRACT_V14.md`** for component contracts. The v1.4 experiments are intentionally not merged to main.

## Test

`node tests/memory-core.test.cjs`

`node --check assets/site-shell-v14.js && node --check assets/experience-v14.js`

`python3 build_standalone.py` regenerates the one-file standalone from the latest Home and Workspace files.

Some browsers disallow opening linked HTML files from a downloaded `content://` URI. In that case use the **All-in-One** file or serve extracted files over HTTP. Pages preview is not automatically available from a development branch.
