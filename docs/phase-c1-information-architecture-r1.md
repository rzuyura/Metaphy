# Phase C1 — Public Information Architecture R1

**Date:** 12 December 2026  
**Repository:** `rzuyura/Metaphy`  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Base:** Production head `68bda0e46cb7ae4dcee0cf43be24de80c5e7b6a7`  
**Status:** Proposed information architecture; no public page content has been changed yet.

## 1. Purpose and non-negotiable taxonomy

The public website must communicate three separate layers without mixing their ownership:

1. **UnRenatx** — studio identity that houses the studio's game and software work.
2. **Metaphy** — original-game brand. It contains MetaphyProject and the Metaphy development-tool family.
3. **ASTProject** — separate software family under UnRenatx Studio. It does not use the Metaphy brand.

### 1.1 MetaphyProject is an umbrella, not a single game title

MetaphyProject contains three separate games:

- **MetaphyRe:Memorized**
- **MetaphyUnMemorized**
- **MetaphyRPG**

They must appear as sibling game titles under one MetaphyProject umbrella. A project-family landing page can explain the common identity and link to the three individual title profiles. It must not make the umbrella itself look like a fourth game.

Public release status and detailed scope for each title must be populated only from confirmed evidence. Unknown values remain **Not announced** or **To be confirmed**, not guessed.

### 1.2 DevTools are not additional games

The Metaphy development-tool family should be presented as tooling supporting the Metaphy game ecosystem:

| Product / concept | Public category | Current naming / scope guardrail |
| --- | --- | --- |
| MetaphyStudio | Umbrella game editor | Future plan for editors across Metaphy series; exact first-instance scope remains subject to the RE + CE definition |
| MetaphyCE | RPG character editor | UCC and StudioNewRCTD2 are historical iterations / names in this same editor development line, not separate products |
| MetaphyDE | RPG dungeon editor | Canonical public relationship to the existing MetaphyDungeon foundation must be confirmed before final naming / URL changes |
| MetaphySE | Story editor | Intended for MetaphyUnMemorized; future plan |
| MeraphyRE / possible MetaphyRE | Rigging and texture-layer tool | Spelling is unresolved; keep provisional and do not publish as a settled brand name |
| MetaphyDev | Developer access / unlock concept | Exact purpose is unresolved; do not publish as a finished product |
| RCTD2 | Editor subsystem / feature | A feature within CE and planned for DE, not a separate product |
| VFX / animation libraries | Supporting systems | Classify as subsystems or content libraries unless a separate product decision is made |

The older **MetaphyDungeon** name is a legacy foundation / editor identity currently visible on the website. Do not present it as a fourth MetaphyProject game. Until the DE naming decision is resolved, preserve the existing route as a legacy compatibility entry and explain its tooling role neutrally; do not automatically issue a destructive redirect.

### 1.3 ASTProject is a separate software family

ASTProject belongs to UnRenatx Studio and must not display a Metaphy brand mark or be grouped under Metaphy games.

| Product | Type | Public status guardrail |
| --- | --- | --- |
| ASTReCad / AST:AC | CAD-like application | Not uploaded to GitHub; describe only as a project concept unless confirmed public material exists |
| ASTNovelisty / AST:NESL | Novel editor | Canonical name still under consideration |
| ASTEINS | Future software concept | Product type TBD |
| ASTPaint / AST:IE | Image editor | Prototype; ambitions are not current feature claims |
| ASTRigStudio / AST:RE | Rigging tool | Future plan |
| ASTFilmStudio / AST:VESL | Lightweight video editor | Future plan; SL denotes Super Lightweight |

Do not infer implementation progress from aspirations or product analogies.

## 2. Proposed primary navigation

Keep the main navigation concise and stable:

1. **Studio** — UnRenatx homepage.
2. **Games** — the three MetaphyProject titles.
3. **DevTools** — Metaphy game-editor and support-tool ecosystem.
4. **ASTProject** — separate UnRenatx software family.
5. **Selected Work** — portfolio and case studies.
6. **Status** — public project and verification dashboard.
7. **Changelog** — website, games, tools and software milestone history.
8. **Experience Settings** — theme, locale, rendering profile and motion controls, available from a compact utility control rather than an oversized navigation item.

On narrow screens, collapse primary navigation into one accessible menu and keep language/theme controls discoverable. Avoid an excessively crowded desktop header.

## 3. Proposed sitemap and route map

Existing stable routes should be preserved where practical. New routes are proposals for the development branch; no production redirects or links have been changed.

| Route | Page role | Content model |
| --- | --- | --- |
| `/` | Studio homepage | UnRenatx studio story; clear entry to Games, DevTools and ASTProject |
| `/games.html` | Metaphy games index | MetaphyProject umbrella and three sibling game titles |
| `/games/metaphyproject.html` | MetaphyProject family hub | Shared umbrella description, links to all three game profiles |
| `/games/metaphy-rememorized.html` | Game profile | MetaphyRe:Memorized |
| `/games/metaphy-unmemorized.html` | Game profile | MetaphyUnMemorized |
| `/games/metaphy-rpg.html` | Game profile | MetaphyRPG |
| `/devtools.html` | Metaphy tools index | Tooling ecosystem, group by editor and support subsystem |
| `/devtools/metaphy-studio.html` | Tool profile | MetaphyStudio; future umbrella editor |
| `/devtools/metaphy-ce.html` | Tool profile | MetaphyCE; RPG character editor |
| `/devtools/metaphy-de.html` | Tool profile | MetaphyDE; RPG dungeon editor, naming relationship pending |
| `/devtools/metaphy-se.html` | Tool profile | MetaphySE; story editor |
| `/devtools/rigging-texture-tool.html` | Tool concept profile | MeraphyRE / possible MetaphyRE; display name withheld pending decision |
| `/astproject.html` | ASTProject software index | Separate software family under UnRenatx |
| `/portfolio.html` | Selected Work | Curated case studies across Games, DevTools and ASTProject |
| `/status.html` | Public status dashboard | Product-level statuses and separate QA / validation evidence |
| `/changelog.html` | Release and milestone history | Separate streams for website, games, tools and ASTProject |
| `/games/metaphydungeon.html` | Legacy compatibility route | Preserve while migration is evaluated; identify it as a dungeon-tool foundation, not a standalone game |

Do not create a public page for MetaphyDev, ASTEINS or other unresolved concepts merely to fill the sitemap. They can remain internal until their purpose, name and public value are confirmed.

## 4. Homepage content hierarchy

The homepage should tell visitors what the studio is and let them choose an ecosystem without forcing every product into the first viewport.

1. **Hero / identity:** UnRenatx as the studio, Metaphy as the original-game brand, MZ as author credit.
2. **Ecosystem navigator:** three clear entry points — Metaphy Games, Metaphy DevTools, ASTProject Software.
3. **Featured games:** MetaphyProject with its three sibling titles. Do not depict MetaphyDungeon as another game.
4. **Tooling spotlight:** selected Metaphy tools, beginning with CE and DE when their public names and scope are confirmed.
5. **ASTProject spotlight:** show as a separate software family; use a different visual label from Metaphy.
6. **Selected work / methodology:** a few evidence-backed case studies rather than a long list of every idea.
7. **Progress & transparency:** product status with QA evidence clearly separated.
8. **Creator / studio footer:** MZ and official creator links, plus stable navigation.

Avoid presenting all future concepts as equal-weight launched products. A smaller, accurate selection is stronger than a large catalogue of speculative cards.

## 5. Games index and game profile model

The Games index has one umbrella introduction followed by three game-title cards. Each card should have:

- canonical title;
- one-sentence description grounded in known design intent;
- development status only when verified;
- platform / release information only when announced;
- public QA evidence only when it is explicitly published;
- a project-profile link.

The MetaphyProject family page describes the umbrella and provides sibling navigation. It is not a separate game card.

Individual game profiles should use the same content hierarchy: project premise, distinguishing pillars, current development status, confirmed milestones, public availability and links. Unknown fields should be omitted or marked Not announced.

## 6. DevTools and ASTProject page models

### DevTools index

Group tools by purpose:
- **Editors:** MetaphyStudio, MetaphyCE, MetaphyDE, MetaphySE.
- **Supporting workflow tools:** rigging / texture-layer tooling when its identity is resolved.
- **Subsystems:** RCTD2, VFX and animation functionality where applicable.

A tool card must say what it edits or enables. Do not use game-release language such as player rating or storefront status for editor tooling.

### ASTProject index

Use an independent heading and identity treatment: **UnRenatx Studio / ASTProject**. Do not put Metaphy labels on AST software. Separate implemented prototypes from planned concepts and unresolved names.

## 7. Portfolio, Status and Changelog rules

### Portfolio / Selected Work

Portfolio filters should distinguish at least:
- Games
- Game Editors / DevTools
- Software / ASTProject
- Design & Systems

A filter describes the type of work, not a maturity level. Each case study must distinguish completed implementation, current work and planned scope.

### Status dashboard

The status dashboard must be product-aware and not count internal checkpoints as products.

Recommended structure:
- MetaphyProject umbrella
  - MetaphyRe:Memorized — status pending confirmation
  - MetaphyUnMemorized — status pending confirmation
  - MetaphyRPG — use only the latest evidence-backed status
- Metaphy DevTools
  - MetaphyCE / DE / SE / Studio — each with its own confirmed lifecycle label
- ASTProject
  - separate software statuses, only when publicly meaningful

Use a conservative status vocabulary: **Concept**, **Planned**, **Prototype**, **In Development**, **Pending Validation**, **Released**, **Paused**. Do not assign a state without evidence.

QA checkpoint state is a separate field: **Not Run**, **In Progress**, **PASS**, **FAIL**, **Pending Review**. A CP number is not a project and a PASS does not imply public release readiness. Public user / critic review score remains **Not rated** until genuine public ratings exist.

### Changelog

Use separate sections or filters:
1. Website / studio site.
2. MetaphyProject game titles.
3. Metaphy DevTools.
4. ASTProject software.
5. Internal engineering checkpoints (clearly labelled internal).

Each entry should include product, version or checkpoint identifier, date, change summary and status. Planned items belong in a roadmap, not in a shipped changelog.

## 8. Shared design and experience rules

- Keep one shared site shell: header, footer, theme tokens, locale handling and accessible menu.
- Use semantic page templates for family index, product profile, case study, status dashboard and changelog entry.
- Keep theme (System / Light / Dark), locale, render preset and motion preference independent.
- System theme remains the default; theme and render selections must not override each other.
- Nine locales remain mandatory: English, Simplified Chinese, Spanish, Arabic, French, Portuguese, Russian, Japanese and Bahasa Indonesia. Indonesian is the canonical translation source; Arabic supports true RTL.
- The first-visit render gate and four profiles remain specified in the Phase B handoff. Core content and navigation must work even when GPU features or optional media fail.
- No audible autoplay and no initial camera / microphone prompt.
- No invented public score, release date, product status or technical capability.

## 9. Migration and backward compatibility

1. Treat current production content as a legacy baseline, not as proof that its taxonomy is correct.
2. Correct content in the development branch before considering redirects.
3. Preserve `/games/metaphyproject.html` as the family hub.
4. Preserve `/games/metaphydungeon.html` while DE naming and migration are evaluated. Later it can become a compatibility page or a clear link to the canonical dungeon-editor route.
5. Update navigation, homepage cards, sitemap and internal links together when the new routes are ready.
6. Avoid broken links and stale page metadata; keep title, description, canonical URL and social metadata consistent with the actual page purpose.

## 10. Open decisions intentionally left unresolved

- Is the canonical dungeon-editor product name `MetaphyDE`, `MetaphyDungeon`, or a branded relationship such as “MetaphyDE / MetaphyDungeon foundation”?
- Is the rigging / texture-layer tool name `MeraphyRE` or `MetaphyRE`?
- What precisely does RE mean in the first planned MetaphyStudio instance described as RE + CE?
- Is MetaphyDev a game-pass key, an access key, a developer unlock panel, or another concept?
- What are the confirmed public descriptions, development statuses and release plans of the three game titles?
- Which ASTProject names and project stages are approved for public display?
- Which tooling subsystems (VFX, animation library) should remain internal and which merit individual public case studies?

Until these are resolved, display neutral descriptions and provisional labels rather than inventing a product contract.

## 11. Acceptance checklist for C1

- [ ] MetaphyProject is presented as the umbrella for exactly three sibling game titles.
- [ ] MetaphyDungeon is not presented as an independent game or fourth title.
- [ ] DevTools are shown as development tools for Metaphy games, not games themselves.
- [ ] ASTProject is separate from the Metaphy brand.
- [ ] Homepage and primary navigation represent all three ecosystem entry points clearly.
- [ ] Games, DevTools, ASTProject, Portfolio, Status and Changelog have separate page roles.
- [ ] Product statuses and internal QA checkpoint statuses are separate.
- [ ] No invented release dates, ratings, storefront links or implementation claims.
- [ ] Legacy routes remain intact until route migration is deliberately reviewed.
- [ ] Unresolved names remain explicitly provisional.

## 12. Change boundary

This is a content architecture and routing proposal. It does not modify the live HTML, CSS, JavaScript, Cloudflare Pages configuration or production URL. C1 should be reviewed against the Figma design before implementation begins.


## 13. Figma IA board — R1

An editable ecosystem IA board has been added to the existing Figma page **02 — Work & Responsive**. Figma Starter limits this file to three pages, so this is a new top-level frame on the existing page rather than a fourth page.

- **Figma board:** [ECOSYSTEM IA / R1 — Studio, Games, DevTools & Software](https://www.figma.com/design/oONDxFVYjXV7tZXka8d1Zc?node-id=33-23)
- **Frame ID:** `33:23` · 1840 × 1880
- **Component source panel:** the companion component-source frame sits beside the board on the same page.
- **Reusable component sets:** IA Node / Game, IA Node / DevTool, IA Node / AST Software.
- **Instances:** 3 game cards, 4 DevTool cards, 6 ASTProject cards.
- **Board sections:** UnRenatx Studio root, MetaphyProject umbrella and three titles, Metaphy DevTools, ASTProject, proposed navigation/routes, legacy MetaphyDungeon handling, and shared experience settings.

Screenshot review was performed after a targeted spacing correction. The card descriptions and metadata now have sufficient wrapping space. A structural readback confirms 147 descendants: 91 text nodes, 21 frames, 22 rectangles and 13 component instances. No image-filled or flattened UI screenshot nodes are present; the board is editable.

This frame documents the architecture proposal. It does not implement website routes or change production source.
