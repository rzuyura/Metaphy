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
