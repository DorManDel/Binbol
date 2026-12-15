# BinBol S0 deployment checkpoint

Date: 2026-12-15 (Israel).

## Production
- Cloudflare Pages project `binbol`, repository DorManDel/Binbol.
- Production branch `release/v1.5-r5`, commit `2103bb208b5498458f129995df6bb54e0defd5de`.
- Production deployment and Home loaded at https://binbol.pages.dev/#home (user screenshot); custom domain `binbol.dormandel.com` shown Active in Cloudflare dashboard. Git warning no longer displayed in latest user screenshot; automatic deployment still needs an actual trigger test.
- Build command: `mkdir -p dist && cp index.html dictionary-lab.html dictionary-lab.css dictionary-registry-core.js dictionary-lab.js dist/`; output: `dist`. Five source files previously verified on release/development.
- Do not change production branch or main while iterating on development.

## Development
- This documentation-only commit is intended to trigger a development preview without changing the website. Verify preview build status and actual URL in Cloudflare, then attach a branch-specific custom domain. Avoid replacing the production DNS record. Nested TLS coverage and physical phone validation remain open.
- Existing draft PR #2 (feat/binbol-s3-s5-labs -> development) remains the integrated labs candidate. Review preview before merge; not yet merged. Latest standalone S3.3/S5.2 workbench and PCM checkpoint are separate artifacts, not yet integrated.
- Fresh local checks of exact feature index blob 0ea5b2678793228b670e1d4e02c28b0e7e296fb1: five input QR round trips and QR generation, nested tree serialization round trip, executable fish source reconstruction (642 B -> 107 B packet with shared dictionary excluded; 252 matching frames) passed. Chromium launch failed due to missing executable in the environment, so no fresh UI tests or deployed runtime validation claimed. Previous PR documents 23 Node checks and prior browser tests.
- BB-29 partial: production hosted and custom domain active per screenshot; development preview and custom domain pending. BB-28: physical Android review pending. Preserve all prior backlog and approved Home design; later S3.3/S5.2 adaptive QR, QR Art, color symbol lab and compact fish remain experimental.
