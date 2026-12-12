# Metaphy Website D3 — Awwwards Visual Research & Art Direction R1

**Date:** 12 December 2026  
**Status:** Research and art-direction proposal. No page implementation or production deployment in this phase.  
**Target repository:** `rzuyura/Metaphy`  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Live site reviewed:** https://metaphy.pages.dev/  
**Pages reviewed:** Home (`index.html`) and Portfolio (`portfolio.html`), plus shared and portfolio stylesheets.

---

## 1. Executive decision

The current site has a working information architecture and a coherent technical foundation, but it does not yet communicate the visual confidence of a high-end creative studio portfolio.

The main weakness is not the absence of WebGL. It is the lack of a distinctive art direction and a lack of authentic project imagery. The homepage and portfolio rely heavily on abstract CSS artwork, repeated typographic covers, metadata, and explanatory text. Visitors are told what the studio is building, but are not shown enough of the work itself.

**Recommended direction: FIELD ATLAS — an editorial archive of worlds, systems, and experiments.**

Build a visual identity around actual game frames, tool interfaces, character art, and software artifacts. Use a strong editorial type hierarchy, disciplined grids, small coordinate-like metadata, large image compositions, and restrained motion. Keep the site static-first and lightweight. Do not add 3D or WebGL merely to imitate award-winning sites.

This is a direction inspired by observed principles, not a reproduction of any single reference.

## 2. Research method and references

The review combines:
1. A live review of the production homepage and portfolio page.
2. A source-code review of their HTML and CSS on the development branch.
3. A comparative review of creative studios and award-recognized work.
4. A translation of the references into the actual content, brand boundaries, and runtime constraints of UnRenatx / Metaphy.

### Reference A — Pangram Pangram Foundry

- Awwwards inspiration entry: https://www.awwwards.com/inspiration/pangram-pangram-foundry-free-to-try-quality-fonts-and-typefaces
- Studio case study by Locomotive: https://locomotive.ca/en/work/pangram-pangram-foundry
- Current website: https://pangrampangram.com/
- Foundry's redesign notes: https://pangrampangram.com/blogs/journal/new-website

**What works:** The product itself is the visual material. Typography is not decoration added around the product; type specimens, glyphs, and font-in-use examples are the product demonstration. The current platform provides browsing, filtering, sorting, list/card views, and contextual examples. Locomotive documents the project as an Awwwards E-Commerce of the Year winner.

**Lesson for Metaphy:** Show the work in its native form. RPG gameplay, character animation, dungeon layouts, editor interfaces, and software UI should become the visual substance of the site, not generic decorative orbits around a logo.

### Reference B — Obys Agency

- Current website: https://obys.agency/
- Visual reference: https://www.landing.love/sites/obys/

**What works:** A deliberately sparse project index, strong project naming, and useful category/discipline metadata. Projects remain the main event. The layout gives each project room to carry its own visual identity instead of forcing all work into identical cards.

**Lesson for Metaphy:** Build a curated work index with distinct image treatments for games, tools, and software. Keep the navigation and metadata quiet. Do not make the visitor read a long capabilities section before seeing the projects.

### Reference C — Lusion

- Current website: https://lusion.co/
- Awwwards reference and studio profile: https://www.awwwards.com/sites/lusion

**What works:** The studio states its specialty clearly, then moves quickly to featured work. Its 3D and interactive treatment is justified by the studio's actual specialty in 3D visual storytelling and interactive web experiences.

**Lesson for Metaphy:** A signature interaction must express the studio's actual work. Metaphy is an original-game and creative-software ecosystem, so game footage, editor interactions, and world-building artifacts are more meaningful than a generic 3D scene.

### Reference D — Lustre

- Official Awwwards entry: https://www.awwwards.com/sites/lustre
- Award: Honorable Mention, 11 April 2023.

**What works:** Oversized type is used as a framing device for recent work, rather than as an excuse to avoid showing work. Project thumbnails and category cues make the studio's range legible quickly.

**Lesson for Metaphy:** Typography can establish the studio's tone, but project visuals must remain the main evidence.

### Reference E — KOTA

- Current website: https://kota.co.uk/

**What works:** A clear first statement, supporting imagery, a comprehensible service structure, and an explicit process. It demonstrates how to explain a studio's work without making every section compete for attention.

**Lesson for Metaphy:** Keep the UnRenatx / Metaphy / ASTProject distinction, but explain it once, visually and clearly. Give each audience a direct path to the relevant work.

### Wider Awwwards signals

- A secondary archive of Awwwards, FWA, and CSS Design Awards winners, updated 8 December 2026: https://awards.exhibita.design/canon
- Its Site of the Year archive lists 31 winners and notes that 25 use 3D. This is a count from that secondary archive, not a claim that every good studio site must use 3D.
- Its 8 December 2026 trend summary highlights scroll-driven camera movement, film texture, kinetic typography, restraint, and a film-like visual language: https://awards.exhibita.design/
- An independent article by an Awwwards Young Jury 2026 member describes the published scoring weights as Design 40%, Usability 30%, Creativity 20%, and Content 10%: https://www.ecrin.digital/newsroom/awwwards-level-website-criteria-budget-timeline

**Interpretation:** Award-level work balances visual design, usability, original ideas, and real content. A 3D scene can be effective when the idea calls for it, but it is not a substitute for art direction, content, or navigation.

---

## 3. Audit of the current Metaphy site

### Homepage

Observed in the current source:
- The opening message is “Build worlds. Shape systems.” It communicates the general studio area, but does not yet give visitors a specific visual or narrative hook.
- The hero artwork is a CSS-generated orbit around a typographic studio mark.
- The three MetaphyProject cards reuse the same broad CSS cover treatment, with numbers and text instead of distinct game imagery.
- Public-facing cards repeat “Details pending” and “Not rated”. These labels are honest, but they occupy space that should introduce the actual concept, art direction, or available work.
- The homepage exposes an internal CP-006 “36/36 checks passed” QA record. This is useful evidence, but it is not the same thing as a player review or creative portfolio item. It belongs in a clearly labelled project-status or engineering section.
- Studio, game brand, and author identity are explained in several places. The distinction matters, but repeating it makes the page feel more administrative than editorial.

### Portfolio

Observed in the current source:
- The hero again uses an abstract orbit and the U/M mark.
- The principal project presentations are MetaphyRPG and MetaphyDungeon Foundation, both using generated CSS geometry/glyph artwork rather than authentic product imagery.
- Several long sections explain capabilities, working method, and identity. These are valid topics, but their weight currently exceeds the amount of shown project work.
- The page has no substantial gallery of real gameplay, character, editor, or software captures in its main project presentations.

### Shared design system

Observed in the current CSS:
- Existing type stack: Space Grotesk, DM Sans, DM Mono.
- Existing palette: near-black, violet, and acid lime in the dark foundation.
- The graphic system repeats rings, grids, metadata, and abstract marks.
- The technical base is static HTML/CSS/JS with a small custom renderer. This is a useful advantage for performance and should be preserved.

### Core diagnosis

| Area | Current state | What must change |
|---|---|---|
| Identity | Understandable but repetitive | One distinctive visual identity, clear brand hierarchy |
| Hero | Text + abstract orbital symbol | Specific statement + authentic work-led composition |
| Project display | Similar CSS placeholders | Distinct, authentic images/artifacts per project |
| Portfolio | Explanation-heavy | Project-first editorial storytelling |
| Content | Placeholder statuses are prominent | Specific project descriptions and visible proof |
| Motion | Technical rendering feature exists | Small, purposeful motion tied to the work |
| Navigation | Seven top-level destinations | Reduce visual noise; group secondary destinations |
| Performance | Lightweight static base | Keep it lightweight while upgrading imagery and composition |

---

## 4. Proposed art direction — FIELD ATLAS

### Concept

An editorial archive for worlds and systems. It should feel like a carefully art-directed studio publication with the energy of an indie-game world guide.

The site should not look like a generic SaaS landing page, a game launcher, or a template agency website.

### Visual language

- **Composition:** asymmetric editorial grids, oversized display type, generous negative space, large project imagery, occasional full-bleed sections.
- **Signature motif:** a restrained atlas/grid language using project numbers, coordinates, crop marks, chapter markers, and fine rules. Avoid making orbital rings the universal graphic for every project.
- **Typography:** one expressive display family, one highly readable text family, and monospace only for small technical labels. Review multilingual glyph coverage and font loading before choosing or shipping a replacement.
- **Color:** refine the existing ink / violet / signal-lime identity. Light theme should use a warm paper-like base and dark ink; dark theme should use deep ink and comfortable text contrast. Lime is a signal accent, not a background for large paragraphs. Violet is used selectively.
- **Imagery:** authentic in-game frames, character art, editor views, software interfaces, diagrams, and project-specific visual assets. Every featured project must have its own visual identity.
- **Motion:** short image reveals, restrained parallax or depth, precise hover transitions, and scroll-triggered entrances. Motion should clarify hierarchy and invite exploration, not delay access to content.

### First-screen composition

1. A compact studio header with a clear work destination.
2. One decisive headline that explains what UnRenatx creates.
3. A large visual composition built from real project artifacts.
4. A short supporting sentence that clarifies the studio / game-brand boundary.
5. One primary action: Explore the work.

Avoid putting a long list of capabilities or project-status labels in the hero.

### Homepage narrative

1. **Hero / studio thesis:** UnRenatx as the independent studio.
2. **Selected worlds:** the strongest available Metaphy game projects, with their own real covers or screenshots.
3. **Tools that build the worlds:** DevTools as a supporting product family, not another game.
4. **Independent software:** ASTProject, clearly separate from Metaphy.
5. **Studio / author:** concise credit and creator link.
6. **Footer:** direct navigation and current project states.

Internal QA evidence should be shown only where it helps explain a project's maturity and should always be labelled as internal validation.

### Portfolio / case-study narrative

Each project should use the same information architecture, but not the same visual composition:

1. Large project-specific cover or visual.
2. Project name, category, and current maturity.
3. A concise one-sentence premise.
4. What was designed or built.
5. The most important systems or creative decisions.
6. Authentic screenshots, captures, diagrams, or prototype footage.
7. A clear evidence/status block separating completed work, in-progress work, and planned scope.
8. Related work and next project.

A prototype can still have a compelling case study. The page should show what exists and explain what is being explored, rather than filling the page with “details pending”.

---

## 5. Constraints that must remain intact

- Keep the site static-first. No mandatory WebGL, WebGPU, autoplay audio, microphone, or camera.
- Do not introduce a large rendering framework merely for decorative motion.
- Preserve System / Light / Dark, with System as the default.
- Use the latest requested nine-language set: English, Simplified Chinese, Spanish, German, French, Arabic, Brazilian Portuguese, Japanese, and Indonesian. The previous codebase had twelve locales; reconcile this during the localization pass without silently adding or removing language support.
- Arabic must retain correct RTL layout.
- Keep motion optional and respect reduced-motion preferences.
- Do not replace the native cursor with an intrusive cursor follower.
- Keep responsive layouts usable at small mobile widths.
- Do not present invented player ratings, public awards, shipping status, or screenshots of features that do not exist.
- Keep internal QA evidence distinct from public ratings.
- Do not deploy to production during visual exploration.

---

## 6. Implementation progress: D3A and D3B

### D3A — Asset inventory

The full inventory is in [phase-d3a-asset-inventory-r1.md](phase-d3a-asset-inventory-r1.md).

- Three real MetaphyDungeon editor captures were inspected: wide, medium, and narrow.
- The wide editor capture is approved for the D3B product-image prototype, labelled clearly as a development capture and not gameplay.
- A verified browser gameplay capture for the current CP-010E RPG snapshot is not available. The RPG must not be illustrated with a fabricated battle screen.
- The character sample sheet is not a confirmed unique Metaphy character key visual.
- Third-party asset packs and reference artwork with unresolved provenance are excluded from public imagery.
- The UCC preview artifact has a filename / embedded CP-version mismatch and needs a current capture before promotion.

### D3B — First Field Atlas prototype

A standalone static prototype is available at [preview/field-atlas.html](../preview/field-atlas.html). It uses the authentic MetaphyDungeon editor capture, project-specific editorial hierarchy, truthful project states, a System / Light / Dark control, reduced-motion-safe CSS, and a nine-language first-screen copy study (EN, zh-CN, ES, DE, FR, AR, PT-BR, JA, ID).

A Cloudflare **preview** deployment was created for visual review:
https://701b0370.metaphy.pages.dev/preview/field-atlas.html

The preview deployment completed successfully. It is not the production deployment. No production branch merge, production promotion, or production deployment was performed for D3B.

## 6. D3B verification update — 12 December 2026

### Updated preview

- Latest prototype commit: `d4beb27694469140c47d08f87c255928aadecbc7`.
- Updated Cloudflare preview: https://80fdd7ed.metaphy.pages.dev/preview/field-atlas.html
- Deployment ID: `80fdd7ed-b4bf-4265-a570-985dbac2fdf8`.
- Cloudflare queued, initialized, cloned, built, and deployed successfully.
- Environment: `preview`, branch: `metaphy-portfolio-dev-v2-x`.
- Production branch was not changed and production was not redeployed.

### Visual and functional checks

| Check | Result | Evidence / boundary |
|---|---|---|
| Desktop composition | Reviewed | Full-page browser capture at 1440 px |
| Mobile Indonesian heading | Corrected | 390 px capture no longer crops the hero headline |
| Mobile Arabic RTL | Reviewed | 390 px capture shows RTL navigation and copy layout |
| Responsive widths | No horizontal overflow | DOM width checks at 320, 390, 768, 1440, and 1920 px |
| Feature capture | Loaded | Browser confirmed natural image width greater than zero |
| Duplicate image use | Removed | Main work card no longer repeats the hero capture |
| Nine-language selector | Confirmed | EN, zh-CN, ES, DE, FR, AR, PT-BR, JA, ID |
| Project-detail translations | Confirmed | Terrain, layers, map workflow, and capture label switch in all nine |
| Arabic direction | Confirmed | `document.documentElement.dir === "rtl"` |
| Theme control | Confirmed | System default, Dark and Light modes; computed backgrounds changed |
| Reduced-motion | Checked | Browser emulation confirmed `prefers-reduced-motion: reduce`, root scroll behavior becomes `auto`, and CTA transition reduces to `0.00001s` |
| Basic semantics and names | Checked | One H1; internal anchors resolve; image has descriptive alt text and loads; theme button has an accessible name; language select has a label; IDs are unique |\n| Automated accessibility | Not completed | axe-core was unavailable in the isolated browser; do not claim an accessibility pass |
| Screen-reader / keyboard review | Not completed | Remains in the quality-review phase |

### Corrections made after visual inspection

- Removed the duplicate MetaphyDungeon screenshot from the project card. Its card now presents verified capabilities as an editorial text/specification panel.
- Added minimum-width handling to the work grid and project cards to prevent mobile intrinsic-width overflow.
- Reduced and constrained the mobile hero headline so longer Indonesian text does not clip.
- Added localized capability and capture labels across the nine requested languages.
- Verified that the single product screenshot remains correctly labelled as a development capture, not gameplay footage.

### Current readiness

D3B is a reviewable design prototype, not an approved replacement for the homepage. The direction is worth continuing, but D3C should begin only after authentic visual material for the wider Metaphy project family is available and the nine-language layout is reviewed beyond the first-screen copy. No production deployment is authorized by this report.

## 7. Work plan

### D3A — Asset inventory and content truth

- Inventory existing game captures, character art, animations, dungeon editor screenshots, tool UI, and ASTProject screens.
- Match each authentic asset to its correct project.
- Record gaps. Do not fabricate a screenshot or present concept art as an existing product.
- Select 3–5 strongest projects for the first portfolio pass.

### D3B — Art-direction prototype

- Create one complete first-screen prototype and one project-card pattern.
- Test the direction in both Light and Dark.
- Verify type hierarchy, spacing, crop rules, image treatment, and motion timing.
- Compare it against the reference principles, not against a pixel-for-pixel imitation.

### D3C — Homepage redesign

- Rebuild the homepage narrative around the strongest authentic assets.
- Reduce repeated explanation and surface-level metadata.
- Give each project its own identity and visual anchor.

### D3D — Portfolio and project case studies

- Build a curated work index.
- Create project-specific case-study compositions.
- Keep planned work, implemented work, and tested evidence distinct.

### D3E — Quality review

Review at 320, 390, 768, 1440, and 1920 px widths.
Check:
- First-screen hierarchy and clarity.
- Navigation and keyboard access.
- Light / Dark / System.
- All nine requested languages (EN, zh-CN, es, de, fr, ar, pt-BR, ja, id) and correct Arabic RTL.
- Reduced motion and no-autoplay behavior.
- No horizontal overflow or broken project images.
- No runtime errors.
- Low memory and network overhead.
- Authenticity of every public claim and project capture.

Only after D3E should a static production release be considered.

---

## 8. Acceptance criteria

The redesign is not complete merely because the CSS is different.

- The first screen has a distinct, recognisable UnRenatx visual signature.
- The first meaningful section shows authentic work, not only a studio logo or abstract motif.
- Featured projects look different because their underlying work is different.
- Visitors can understand the studio, game brand, and software-family boundaries without reading repeated explanations.
- Each featured project can be understood from its case-study page without relying on placeholder copy.
- The site remains usable without WebGL and without motion.
- Light/Dark/System and all nine requested languages remain functional.
- The site is still lightweight enough for low-memory devices.
- No production change occurs until a reviewable static build has been checked.

## 9. Sources

1. Awwwards — Lustre award entry: https://www.awwwards.com/sites/lustre
2. Locomotive — Pangram Pangram Foundry case study: https://locomotive.ca/en/work/pangram-pangram-foundry
3. Pangram Pangram — current font catalogue and examples: https://pangrampangram.com/
4. Pangram Pangram — notes on its 2025 redesign: https://pangrampangram.com/blogs/journal/new-website
5. Obys Agency — current portfolio: https://obys.agency/
6. Lusion — current studio site: https://lusion.co/
7. KOTA — current studio site: https://kota.co.uk/
8. EXHIBITA — secondary archive of award winners: https://awards.exhibita.design/canon
9. Ecrin Digital — Awwwards criteria analysis by a 2026 Young Jury member: https://www.ecrin.digital/newsroom/awwwards-level-website-criteria-budget-timeline

**Research boundary:** These references were inspected as examples of composition, content presentation, and interaction. They are not all the same award category, and their visual techniques should not be copied indiscriminately.
