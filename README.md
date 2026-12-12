# UnRenatx Studio Website

Public studio website for **UnRenatx**, the independent studio identity behind original games and creative software.

## Brand and product structure

- **UnRenatx** — studio brand.
- **Metaphy** — original-game brand.
  - **MetaphyProject** — umbrella for three games: MetaphyRe:Memorized, MetaphyUnMemorized and MetaphyRPG.
  - **Metaphy DevTools** — development editors and supporting systems for Metaphy games. MetaphyDungeon is the legacy dungeon-editor foundation; its naming relationship to MetaphyDE is still under review.
- **ASTProject** — separate software family under UnRenatx Studio. It does not use the Metaphy brand.
- **MZ** — author credit. Public creator channels: https://linktr.ee/miyurairza

## Pages

- `index.html` — studio landing page and business profile verification meta tag
- `games.html` — three MetaphyProject game titles
- `games/metaphyproject.html` — MetaphyProject family hub
- `games/metaphy-rememorized.html` — MetaphyRe:Memorized profile
- `games/metaphy-unmemorized.html` — MetaphyUnMemorized profile
- `games/metaphy-rpg.html` — MetaphyRPG profile
- `devtools.html` — Metaphy development-tool index
- `games/metaphydungeon.html` — retained legacy dungeon-editor foundation route
- `astproject.html` — ASTProject software family
- `portfolio.html` — selected work across games, tooling and software
- `status.html` — product lifecycle and internal QA records
- `changelog.html` — website, games, tools and software milestones

## Deployment

- Cloudflare Pages project: `metaphy`
- Stable public URL: https://metaphy.pages.dev/
- Production branch: `openai-business-profile-verification`
- Development branch: `metaphy-portfolio-dev-v2-x`
- Static HTML/CSS/vanilla JavaScript. No framework or build step required.

## Accuracy rules

- MetaphyProject is the umbrella for three game titles, not a fourth game.
- MetaphyDungeon is a development-tool foundation, not a standalone game.
- ASTProject is separate from the Metaphy brand.
- Product lifecycle, internal QA checkpoints and public review scores are distinct.
- Do not invent release dates, store listings, ratings or implementation claims.
- Planned names remain provisional until confirmed.

## Experience preferences — Phase C2

The shared experience layer is available on all 12 public routes:

- Appearance: `System` (default), `Light` and `Dark`.
- Languages: English, Simplified Chinese, Spanish, German, French, Arabic, Brazilian Portuguese, Japanese, Indonesian, Russian, Thai and Vietnamese.
- Rendering preference: `Standard`, `Medium`, `High` and `Low-Remix`.
- Preferences are stored locally in the browser under `unrenatx.experience-preferences.v1`. No account or server-side profile is used.
- `System` follows the operating system's color-scheme preference. Locale defaults to a supported browser language, with English as fallback.
- The website exposes `data-theme`, `data-theme-preference`, `data-locale` and `data-render-mode` on the document root. Runtime code can subscribe to `unrenatx:preferenceschange` or read `window.UnRenatxExperience.getPreferences()`.

**Runtime boundary:** render-mode selection is a saved preference only. WebGPU activation, WebGL2 fallback and Low-Remix rendering behavior are not implemented in C2; they belong to the later runtime phase.

**Localization boundary:** the preference UI has all 26 interface labels/descriptions translated across all 12 languages. The shared page-copy catalogue contains 229 unique entries, each translated in all 11 non-English locales. This includes 94 long-form page strings, priority short labels and calls to action, all 12 page titles and descriptions (including Open Graph title/description values), and 10 shared accessibility labels/alt descriptions. Decorative identifiers, product tokens and some split inline fragments remain outside the completed coverage. Metadata and accessible attributes update client-side when a visitor changes locale; the static HTML fallback remains English for crawlers that do not execute the page script.

Implementation record: [`docs/phase-c2-experience-preferences-r1.md`](docs/phase-c2-experience-preferences-r1.md).

## Accessibility follow-up — Phase C2 R1

The current development source includes a keyboard and contrast hardening pass:

- The skip link moves focus to the main landmark on all 12 routes.
- The mobile navigation opens with the keyboard, closes with Escape, and restores focus to its toggle.
- Interactive controls have a visible 3px focus-visible outline.
- Light and dark modes use adjusted muted/accent text tokens; the portfolio surfaces and notice panels now adapt to Light mode instead of retaining dark-only text/surface combinations.
- Native control color-scheme follows the selected appearance.

**Automated verification:** axe-core 4.10.3 ran WCAG 2.1 A/AA and best-practice tags on all 12 public routes in both themes at a 1440×900 viewport: 472 passes per theme, zero automated violations, and 50 incomplete checks requiring human review across both scans. A separate 390×844 Chromium keyboard matrix verified skip-link target, one H1 per route, menu open/close and focus restoration on all 12 routes. Preferences-dialog Tab/Shift+Tab boundaries and Escape focus restoration were also checked.

This is not a full WCAG conformance statement. Screen-reader, forced-colors, 200%/400% zoom, remaining keyboard paths, incomplete axe review and physical low-memory device checks remain open. Tests ran in isolated Chromium against immutable development source; no production branch, Cloudflare deployment or GitHub Actions workflow was changed.

Detailed record: [`docs/phase-c2-accessibility-follow-up-r1.md`](docs/phase-c2-accessibility-follow-up-r1.md).

## Final accessibility verification — 12 Dec 2026

The current development source adds keyboard-operable horizontal regions: ArrowLeft/ArrowRight scroll, while Home/End move to the beginning/end. The portfolio focus strip and both status tables provide localizable accessible names; the localization resolver now applies page-copy translations to aria-label attributes as well as visible page text.

**Clean isolated Chromium results:**

- All 12 routes passed the keyboard matrix at 390×844: skip link visibility, mobile menu activation and Escape/focus return, Preferences open, Tab/Shift+Tab boundary behavior, Escape closure and focus return. No JavaScript errors.
- axe-core 4.10.3, WCAG 2.1 A/AA and best-practice tags: at both 390×844 and 1440×900, each 12-route theme matrix reported 472 passes, zero automated violations, and 25 incomplete checks per theme. Incomplete checks require human review.
- Responsive reflow equivalents at 640×800 and 320×800 across all 12 routes (24 cases) found no page horizontal scrolling and no visible focusable controls outside the viewport. The skip link became visible when focused.
- At 320×800 the Preferences dialog fit within the viewport. Horizontal scrolling in the portfolio signal strip and status table responded to ArrowRight/Home.

These are automated/source-injected tests, not a full WCAG conformance claim. Actual browser-level 200%/400% zoom, screen readers, forced-colors, manual review of axe incomplete checks and physical low-memory device testing remain open. Production was not changed and no Actions workflow was run.

## Next phase — Rendering Runtime

The D0 runtime state/capability contract and D1 Standard + Low-Remix CSS implementation are now present on the development branch. Standard is the GPU-free baseline; Low-Remix uses a compact static DOM/CSS treatment. Medium and High remain unimplemented and resolve to Standard without overwriting the saved preference. No Canvas2D/WebGL2/WebGPU context is created in D0/D1. See [`docs/phase-d-rendering-runtime-architecture-r1.md`](docs/phase-d-rendering-runtime-architecture-r1.md).


D0/D1 implementation evidence: [`docs/phase-d0-d1-runtime-foundation-r1.md`](docs/phase-d0-d1-runtime-foundation-r1.md).


D2 Medium WebGL2 implementation and isolated verification: [`docs/phase-d2-medium-webgl2-r1.md`](docs/phase-d2-medium-webgl2-r1.md).

D2 Medium WebGL2 implementation and verification limits: [`docs/phase-d2-medium-webgl2-r1.md`](docs/phase-d2-medium-webgl2-r1.md).
