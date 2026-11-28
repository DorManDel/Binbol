# Validation report — BinBol Site Template v0.8

Validation was run in headless Chromium using generated self-contained HTML via browser `set_content`, because navigation to localhost and file URLs is blocked in this tool runtime. This is **not** a physical-phone test.

## Functional checks (passed)
- All six main routes became visible on click (`Home`, `Discover`, `Live Lab`, `Explorer`, `Forge`, `Research`).
- Guided Discover tour advanced to Step 2.
- Changing VM operand to `31` updated the meaning and packed 16-bit representation.
- Switching scenarios updated labels from educational VM to BNB1 dictionary.
- Base65536 with 32 input bytes displayed 16 idealized units, not 16 bytes of proven stored data.
- Glyph Forge added a named local dictionary definition.
- Settings opened and closed correctly.
- SHA-256 fallback for `BinBol` produced `13979288384edcf67c376020d328bf89d3878f624d8f2d53d786783b9e0f1cee`, matching Python hashlib SHA-256.
- Export standalone HTML preserved the selected mint color `#ff8800` when reopened and executed without JS errors.
- No JavaScript page errors in 1440×900, 390×844, and 360×720 browser checks.
- No horizontal overflow at the three tested viewport sizes.
- On mobile, BinBol/Machine display uses a compact view switch. Full demonstration is accessible without horizontal scrolling.

## Limits / follow-up
- On Android/Chrome content:// links to the modular site may not resolve external assets; use the standalone HTML preview.
- The full website is a design/prototype shell. No real network transport, automatic dictionary optimization, hardware instruction decoder, or secure messaging has been implemented here.
- More representative real-phone screen-size, accessibility and battery/performance testing is still needed.
- The preset editor controls sections and selected copy, not arbitrary code execution or a general WYSIWYG page-builder.
- `Dev` is **UI-hidden only**, not access controlled. Do not put secrets there.
