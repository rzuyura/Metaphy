# Portfolio Redesign v1

**Project:** UnRenatx Studio / Metaphy portfolio  
**Implementation branch:** `metaphy-portfolio-dev-v1-x`  
**Base:** `openai-business-profile-verification`  
**Deployment target:** Cloudflare Pages project `metaphy`  
**Public route:** `/portfolio.html`

## Intent

Turn the portfolio from a plain index of projects into a deliberate editorial case-study surface. The visual language stays aligned with the existing studio site: near-black surfaces, violet accents, acid-lime interaction cues, Space Grotesk display typography, and restrained mono labels.

The page should communicate creative and technical range without pretending planned features are shipped or internal QA is a public review score.

## Page structure

1. **Hero:** clear positioning, studio/game/author credits, and a CSS-built orbital identity visual.
2. **Signal strip:** concise disciplines that describe the work.
3. **Selected work:** MetaphyProject and MetaphyDungeon, with clear scope summaries and profile links.
4. **Capabilities:** six areas, with lightweight client-side category filtering.
5. **Working method:** Define → Build → Verify.
6. **Identity & authorship:** UnRenatx (studio), Metaphy (original-game brand), MZ (author credit).
7. **Creator CTA:** public creator hub via Linktree.

## Content guardrails

- Do not present internal QA records as public player ratings.
- Do not invent release dates, public reviews, or commercial availability.
- Keep studio brand, original-game brand, and author credit distinct.
- Project claims remain descriptions of focus and scope, not declarations that every system is complete.

## Technical approach

- Static HTML, CSS, and vanilla JavaScript only.
- Reuse the existing site header, footer, typography, and root design tokens.
- Page-specific styles live in `assets/css/portfolio.css`.
- The capability filter lives in `assets/js/portfolio.js`.
- No framework, build step, animation library, remote image, or heavy runtime dependency.
- Responsive layouts cover desktop, tablet, and narrow mobile.
- Interactive filters expose `aria-pressed`, an accessible group label, and a live item count.
- Visible keyboard focus and reduced-motion handling are included.

## Changed files

- `portfolio.html`
- `assets/css/portfolio.css` (new)
- `assets/js/portfolio.js` (new)
- `docs/portfolio-redesign-v1.md` (new)

## Preview deployment

Cloudflare Pages project `metaphy` previously had preview deployments disabled. The project is now configured to generate preview deployments only for `metaphy-portfolio-dev-v1-x`; the production branch remains `openai-business-profile-verification`. This isolates the portfolio preview from the public production site.

## Verification status

Source changes are committed. Browser layout and interaction checks are not yet complete. Before production merge, manually check:
- Desktop layout around 1440 px and 1280 px.
- Tablet layout around 768 px.
- Mobile layout around 390 px and 320 px.
- Navigation collapse and keyboard operation.
- Capability filters (All, Design, Engineering, World & story).
- All internal routes and the MetaphyDungeon editor link.
- Reduced-motion preference.
- No horizontal overflow or clipped project copy.
