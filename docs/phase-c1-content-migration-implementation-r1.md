# Phase C1 — Content Migration & Source Implementation R1

**Date:** 12 December 2026  
**Repository:** `rzuyura/Metaphy`  
**Working branch:** `metaphy-portfolio-dev-v2-x`  
**Production base:** `68bda0e46cb7ae4dcee0cf43be24de80c5e7b6a7`  
**Status:** Source changes implemented in development branch; browser and production validation pending.

## 1. Summary

The first public information-architecture migration has been implemented in the development branch. The website now separates:

- UnRenatx as the studio identity.
- MetaphyProject as the umbrella for exactly three sibling game titles.
- Metaphy DevTools as the editor / supporting-system family.
- ASTProject as a separate UnRenatx software family, outside the Metaphy brand.

MetaphyDungeon's existing URL is retained as a legacy dungeon-tool foundation route. It is no longer presented as a standalone game or a fourth MetaphyProject title. The canonical public relationship between MetaphyDE and the existing MetaphyDungeon foundation remains unresolved.

## 2. Source changes in this phase

The main source migration was committed as:

- `9daf7232d18b7db59274e6d43d1faf845e09066f` — `feat(website): align public pages with ecosystem taxonomy`

Follow-up source corrections:

- `762709160941203556f841f0aa1c4f387b921f23` — loaded the portfolio page-specific stylesheet after the page shell was simplified.
- `cd86056a94f0b317a9cb10c54578b5031db17e57` — preserved the exact visible title spelling for MetaphyRe:Memorized and MetaphyUnMemorized.

### 2.1 Changed and added files

| File | Change |
| --- | --- |
| `index.html` | Studio homepage now presents three MetaphyProject titles and separate DevTools / ASTProject entry points |
| `games.html` | Three distinct game cards; MetaphyProject shown as the umbrella |
| `games/metaphyproject.html` | Reworked into the three-title family hub |
| `games/metaphy-rememorized.html` | New profile with only confirmed public information |
| `games/metaphy-unmemorized.html` | New profile describing the story-first, turn-based direction without inventing more features |
| `games/metaphy-rpg.html` | New RPG-specific profile and recorded CP-006 QA evidence |
| `devtools.html` | New Metaphy development-tool index |
| `games/metaphydungeon.html` | Legacy URL retained and reclassified as a dungeon-editor foundation |
| `astproject.html` | New separate ASTProject software catalogue |
| `portfolio.html` | Selected work now distinguishes RPG, dungeon tooling and ASTProject |
| `status.html` | Three game titles separated from tool / software families; internal QA separated from product status |
| `changelog.html` | Website, games, DevTools and ASTProject milestones separated |
| `assets/css/site.css` | Responsive three-column game cards, separate ecosystem entry cards, and responsive seven-item navigation |
| `sitemap.xml` | Updated with all 12 current public routes, including the new game pages and the retained legacy route |
| `README.md` | Updated brand taxonomy, page inventory and deployment branch documentation |

The portfolio page also explicitly loads `assets/css/portfolio.css`; its bespoke design rules remain separate from the shared site stylesheet.

## 3. Public information architecture now represented in source

### MetaphyProject games

- `/games.html` — three game titles.
- `/games/metaphyproject.html` — family hub, not an additional game.
- `/games/metaphy-rememorized.html` — MetaphyRe:Memorized.
- `/games/metaphy-unmemorized.html` — MetaphyUnMemorized.
- `/games/metaphy-rpg.html` — MetaphyRPG.

### Development tools and software

- `/devtools.html` — MetaphyStudio, MetaphyCE, MetaphyDE and MetaphySE, with scope and naming uncertainty clearly labelled.
- `/games/metaphydungeon.html` — preserved legacy route for the existing dungeon-editor foundation. No redirect has been introduced.
- `/astproject.html` — ASTProject software family with six projects and separate concept / prototype / future-plan labels.

The development branch does not yet create individual detail pages for every tool or ASTProject product. The index pages avoid making unconfirmed tools appear as completed or released products.

## 4. Content and accuracy guardrails applied

- The MetaphyProject umbrella is not counted as a fourth game.
- MetaphyDungeon is not listed as a standalone game.
- ASTProject is not branded as Metaphy.
- MetaphyCE's UCC / StudioNewRCTD2 development line is not split into extra products.
- RCTD2 is described as a subsystem, not an independent product.
- The MetaphyDE / MetaphyDungeon name relationship remains pending.
- MeraphyRE / possible MetaphyRE and MetaphyDev are not presented as settled public products.
- ASTNovelisty / AST:NESL remains a name under review; ASTEINS remains a concept with type TBD.
- Release dates, storefronts, public player ratings and unconfirmed feature claims are not invented.
- The CP-006 36/36 result is labelled as internal validation, not a public review score.

## 5. Static source checks performed

The development-branch files were read back from GitHub and checked structurally.

| Check | Result |
| --- | --- |
| Main public pages have one primary navigation block | Verified |
| All seven navigation destinations appear on main pages | Verified |
| Shared footer exists on the main page set | Verified |
| HTML source includes closing head / body / html tags | Verified by source check |
| Internal links on checked pages map to current routes / assets | No missing route found in checked links |
| New game-profile page links | No missing route found |
| Sitemap | 12 entries; all expected current pages are represented |
| Three-column game card CSS | Present |
| Responsive rules for desktop / tablet / mobile cards and navigation | Present |
| Existing reduced-motion CSS support | Preserved |
| Portfolio-specific stylesheet | Explicitly linked from `portfolio.html` |

These are static source-structure checks, not a browser render or a full HTML conformance validation.

## 6. Validation still pending

- [ ] Browser rendering and visual review at 1440, 1280, 1024, 768, 390 and 320 px.
- [ ] Manual click-through of every new route and navigation state.
- [ ] Keyboard navigation, focus visibility and screen-reader review.
- [ ] Contrast and long-copy / localization expansion review.
- [ ] Verify responsive navigation with seven destinations at tablet widths.
- [ ] Full portfolio filter behavior review, if the filtering controls return in a later iteration.
- [ ] Confirm all current product descriptions and statuses with the latest product decisions.
- [ ] Implement System / Light / Dark theme preference.
- [ ] Implement nine locales and Arabic RTL.
- [ ] Implement first-visit Standard / Medium / High / Low-Remix selection.
- [ ] Implement real WebGPU / WebGL capability initialization and fallbacks.
- [ ] Implement optional audio / camera policy and reduced-motion preference control.
- [ ] Run performance tests on modest hardware and a separate capable High-mode device.

Do not mark this migration as end-to-end PASS. It has not been deployed or manually tested in a browser.

## 7. Release boundary

- Production branch remains `openai-business-profile-verification`.
- Stable public URL remains https://metaphy.pages.dev/.
- Cloudflare Pages preview deployments remain disabled.
- No preview URL was created.
- No GitHub Actions workflow was run.
- No production branch, Cloudflare setting or live deployment was changed.

The source changes are available only on `metaphy-portfolio-dev-v2-x` for review and continued implementation.
