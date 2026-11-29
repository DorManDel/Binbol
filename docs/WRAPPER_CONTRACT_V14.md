# BinBol Site Wrapper — Contract v1.4

Shared UI implementation: `assets/site-shell-v14.css` and `assets/site-shell-v14.js`. **Single source of truth:** approved Home brand SVG and a six-route navigation definition. Do not hand-edit separate brand SVG geometry inside the Workspace.

**DOM contract:** the two entry pages must include `header.topbar`, a `.brand` link, `nav`, and `.top-actions`. Workspace uses `#screen-root` and `BinBolTemplate.route(route)`; Home uses ordinary anchors. In Workspace wrapper links are `data-route` anchors and a click-capture handler cancels navigation before the existing SPA route handler executes. In Home they navigate to `workspace.html#...`.

**Canonical header:** 76px height / 44px icon at ≥651px; 70px / 40px on small screens. Six routes: Home, Discover, Live Lab, Explorer, Forge, Research. Actual brand graphic is injected from the approved Home markup in the versioned bundle step.

**Home invariant:** `home-approved-original.html` remains byte-for-byte unchanged. Live Home may receive explicit, scoped patching. No independent logo copy. Click Home from Workspace navigates back; from one-file HTML, iframe posts `{type:'binbol-preview-home'}` and the parent replays the reveal. `is-replaying` owns the logo animation, no idle glow.

**Glass token contract:** `--bb-glass-1`, `--bb-glass-2`, `--bb-glass-3` are shared defaults across cards and panels. Per-element overrides must be saved as token overrides, not copied CSS.

**Icons:** UI style: 24×24 stroke-based glyphs; GitHub uses brand-fill path (not Lucide because Lucide does not ship brand marks). Asset approval still pending for named games. No emoji as final icon assets.

**Responsive:** no horizontal scroll; navigation capsule hidden below 1050px and workspace bottom navigation remains; header always visible on mobile, auto-hide optional only on desktop. Closed settings drawer must not contribute to page overflow.

**State boundaries:** each Lab scenario owns `word`, `operand`, `packet`, `registry`, `roundTrip`; no sharing results between *visual symbol counts* and *measured transport bytes*. Forge's per-tile backgrounds and pixel editor are illustration-only until a serialization contract is approved.

**Deployment:** `development` -> review -> approved development -> `main`. Do not run Pages production deployment without explicit permission; use standalone HTML or Actions artifact for preview.
