# Phase C — Developer Handoff & Repository Inspection R1

**Date:** 12 December 2026  
**Workstream:** Metaphy / UnRenatx studio website redesign  
**Status:** Repository inspected; handoff baseline committed; implementation not started.

## 1. Deployment and branch topology

| Item | Verified value |
| --- | --- |
| Repository | `rzuyura/Metaphy` |
| Cloudflare Pages project | `metaphy` |
| Stable public URL | https://metaphy.pages.dev/ |
| Cloudflare production source branch | `openai-business-profile-verification` |
| Production head at inspection | `68bda0e46cb7ae4dcee0cf43be24de80c5e7b6a7` |
| GitHub default branch | `main` |
| Development branch created for this redesign | `metaphy-portfolio-dev-v2-x` |
| Development branch base | Exact production head `68bda0e46cb7ae4dcee0cf43be24de80c5e7b6a7` |

### Important branch findings

- GitHub's default `main` branch is still at `d435b57866e77729022afae827b6a59a02998123`. Its tree contains only the original `README.md`; it is not the deployed website source and must not be used as the implementation base.
- The active production branch is `openai-business-profile-verification`, currently at `68bda0e46cb7ae4dcee0cf43be24de80c5e7b6a7`.
- The older `metaphy-portfolio-dev-v1-x` branch remains in GitHub. Its file tree matches the production tree at `101e5bb89b358237141ef6ba6c04fa4d25e03e83`, but its commit history diverges from production because the previous portfolio PR was squash-merged. Do not continue this old branch for the next redesign iteration.
- PR #1 (`feat(portfolio): redesign UnRenatx selected work page`) is merged. Its source is already part of the production snapshot.
- The new `metaphy-portfolio-dev-v2-x` branch was created directly from the verified production head. This is the isolated working branch for the next redesign increment.
- The inspected GitHub branch metadata reports `protected: false` for `main` and the production branch. This is a repository governance risk. The user's intended convention is to keep `main` protected; branch protection should be configured separately before broader team use. No branch protection settings were changed in this handoff.
- Cloudflare preview deployments remain disabled. Do not enable preview URLs or change the production Pages branch as part of this phase. No new public preview URL is required.

## 2. Current repository structure

The production tree contains 17 tracked files, organized as a small static website:

| Area | Current files |
| --- | --- |
| Main pages | `index.html`, `games.html`, `portfolio.html`, `status.html`, `changelog.html` |
| Project profiles | `games/metaphyproject.html`, `games/metaphydungeon.html` |
| Global styling | `assets/css/site.css` |
| Portfolio styling | `assets/css/portfolio.css` |
| Global behavior | `assets/js/site.js` |
| Portfolio interaction | `assets/js/portfolio.js` |
| Brand asset | `assets/metaphy-mark.svg` |
| SEO / site metadata | `robots.txt`, `sitemap.xml`, `site.webmanifest` |
| Documentation | `README.md`, `docs/portfolio-redesign-v1.md` |

### Existing technical approach

- Static HTML, CSS and vanilla JavaScript.
- No `package.json`, bundler, framework, application router, or build step was found in the production tree.
- No `.github/workflows` directory or repository CI workflow was found in the inspected tree.
- `assets/js/site.js` currently handles the mobile navigation toggle and dynamic copyright year only.
- `assets/js/portfolio.js` handles the portfolio category filter and its `aria-pressed` state.
- The portfolio filter is the only current bespoke page interaction identified in the inspected JavaScript.
- `assets/css/site.css` owns the global visual tokens, shared layout, mobile navigation and page styles. `assets/css/portfolio.css` owns the editorial portfolio page styles.
- Global colors and typography are currently defined in a single dark-oriented `:root` token set. The global stylesheet imports DM Mono, DM Sans and Space Grotesk through Google Fonts.
- Responsive breakpoints currently include approximately 900 px and 680 px. Reduced-motion CSS support already exists.
- Current HTML pages declare `lang="en"`. No locale dictionary or translation loader was found.
- No theme preference manager, render preset manager, GPU capability manager, WebGPU/WebGL runtime, asset retry manager, audio preference manager or camera permission workflow was found.
- No custom `404.html` was found in the production tree.

### Lightweight implementation constraint

Retain the static-first architecture unless a measured requirement proves a framework or build pipeline necessary. The website must remain comfortable on modest hardware. Heavy scene bundles must not be required for the core site shell, reading, navigation or contact paths.

## 3. Content architecture correction — implementation blocker

The current public site content does not match the latest confirmed project taxonomy.

### Current public-site representation

The production pages currently present:

- `MetaphyProject` as one original PC-first RPG.
- `MetaphyDungeon` as a second original RPG / game-editor project.
- The Status page reports two active projects and mixes a project-level row with a CP-007 implementation checkpoint.
- The Changelog has a dedicated MetaphyDungeon game-build section.
- The portfolio's selected-work section presents MetaphyProject and MetaphyDungeon as two game projects.

### Current confirmed ecosystem taxonomy

**MetaphyProject** is the umbrella for three distinct game titles:

1. `MetaphyRe:Memorized`
2. `MetaphyUnMemorized`
3. `MetaphyRPG`

**DevTools** is the development-tool group for Metaphy products. It includes the RPG-specific character, dungeon, story and other editor concepts. The current `MetaphyDungeon` foundation belongs to the dungeon-editor/tooling line, not as a separate fourth game beside the MetaphyProject titles.

The precise canonical public name and URL relationship between `MetaphyDE` and the existing `MetaphyDungeon` foundation is still an open naming decision. Do not silently assert that they are separate products or rename the foundation without confirmation.

**ASTProject** is a separate UnRenatx Studio software family and does not carry the Metaphy brand.

### Pages requiring content and information-architecture review

| Page | Required review |
| --- | --- |
| `index.html` | Replace the current two-item game listing with the three MetaphyProject titles; decide where the Metaphy development tools are introduced. |
| `games.html` | Make MetaphyProject the correct umbrella and represent its three game titles distinctly. |
| `games/metaphyproject.html` | Rework from a single-game description into the MetaphyProject umbrella / portfolio hub, with three title summaries. |
| `games/metaphydungeon.html` | Reassess as a dungeon-editor / tooling profile or route. Preserve the legacy foundation context until the MetaphyDE naming decision is confirmed. |
| `portfolio.html` | Distinguish game work from editor/tooling work; do not represent MetaphyDungeon as a separate released or standalone game. |
| `status.html` | Separate game-title status, umbrella status, editor/tool status and internal checkpoints. Do not count a checkpoint as a separate active project. |
| `changelog.html` | Separate website version history, game-title milestones, tool/editor milestones and internal engineering checkpoints. |

**Do not invent release dates, store listings, ratings, product completion claims or QA results while correcting this structure.** Keep planned, implemented, pending-validation and confirmed states distinct.

## 4. Experience architecture to implement

The Figma checkpoint specifies a first-visit experience gate and four rendering profiles. The website implementation must make the choices real and persistent; Figma prototype navigation is not a substitute for runtime state.

### 4.1 First-visit gate

- Present the experience choice before downloading or initializing optional heavy scene assets.
- The lightweight site shell and accessible structure may load first; heavy visual layers wait until a mode is selected.
- Four choices are available: **Continue / Standard**, **Medium**, **High**, and **Low-Remix**.
- Standard is the recommended default path.
- Explain each mode and its expected visual / device impact before the visitor chooses.
- Allow the visitor to change the mode later through Experience Settings.
- Do not block essential page navigation, content, project information or contact while optional visual assets load.

### 4.2 Rendering profiles

| Profile | Contract |
| --- | --- |
| Standard | 2D-first and dependable. Core content works without WebGPU or WebGL. Selected motion only. |
| Medium | Progressive visual enhancement, ambient motion, particles and selected 3D layers only where supported. Downgrade safely. |
| High | Advanced real-time scene and cinematic effects. Prefer WebGPU after successful adapter/device initialization; attempt WebGL2 compatibility when applicable; fall back to Standard if initialization fails. |
| Low-Remix | Deliberate static-first mode for modest Windows hardware and constrained devices. No required GPU scene, decorative motion off, compact asset budget. Essential interactions remain usable. |

Feature detection alone is not proof that a renderer initialized. The implementation must distinguish API availability, successful adapter/context creation, resource initialization and context/device loss.

### 4.3 Theme preference

- Supported values: System, Light and Dark.
- System is the default and follows `prefers-color-scheme`.
- Explicit Light or Dark overrides the system preference.
- Theme state is independent of render mode and locale.
- Use semantic CSS variables and logical layout properties rather than duplicating page markup.

### 4.4 Nine locales

Required locales:

| Code | Locale |
| --- | --- |
| `en` | English |
| `zh-Hans` | Simplified Chinese |
| `es` | Spanish |
| `ar` | Arabic |
| `fr` | French |
| `pt` | Portuguese |
| `ru` | Russian |
| `ja` | Japanese |
| `id` | Bahasa Indonesia |

Bahasa Indonesia is the developer's canonical source language for translation content. Browser-language matching may select a supported locale; use a documented fallback when there is no match. Arabic requires true RTL document direction and layout support. Latin product names such as `MetaphyRPG` must remain LTR inside RTL content where appropriate.

Translation completeness includes navigation, dialogs, status labels, forms, metadata where applicable, validation messages, accessible labels, dates and long-copy layouts. Locale selection must not rely on changing only a language name label.

### 4.5 Optional media, privacy and motion

- No audible autoplay.
- Sound starts only after explicit user action and has a visible mute control.
- No camera or microphone prompt during the initial render setup.
- Request camera permission only when a visitor deliberately opens a camera-dependent feature and after explaining the purpose.
- Permission denial, skip or revocation must not block core browsing.
- Respect `prefers-reduced-motion` and provide an understandable site-level motion setting.
- Low-Remix defaults to no decorative animation.

### 4.6 Failure and recovery

- Keep the site shell, navigation and critical content visible when the renderer or an optional asset fails.
- Provide a deliberate retry action; avoid infinite reload or GPU-initialization loops.
- Provide immediate Standard and Low-Remix recovery paths.
- Replace non-critical failed media with a lightweight placeholder or alternate asset.
- Handle WebGL context loss and WebGPU device loss without leaving a blank overlay over the website.

## 5. Suggested static-first module layout

The following is a proposal for implementation organization, not a claim that these modules already exist:

- `assets/js/experience/settings-store.js` — versioned theme, locale, render-mode and motion preferences.
- `assets/js/experience/bootstrap.js` — read preferences, resolve System theme and supported locale before optional bundles load.
- `assets/js/experience/i18n.js` — translation lookup, document `lang`, Arabic `dir`, fallback behavior and interpolation.
- `assets/js/experience/render-runtime.js` — Standard / Medium / High / Low-Remix behavior and renderer lifecycle.
- `assets/js/experience/capability-check.js` — WebGPU / WebGL2 availability and successful initialization checks.
- `assets/js/experience/recovery.js` — renderer/device loss, asset failure, retry and safe fallback.
- `assets/i18n/` — nine locale resource files, with Indonesian as the canonical source.
- `assets/css/themes.css` — System / Light / Dark semantic tokens.
- `404.html` — accessible, branded not-found route with recovery navigation.

Persist only user experience preferences locally, not personal or sensitive data. Version the preference schema so future releases can safely handle outdated stored values. Do not let optional visual dependencies become prerequisites for static content.

## 6. Implementation sequence

1. **C1 — Content taxonomy and information architecture:** correct game/tool classification and project counts before polishing the public content.
2. **C2 — Experience preference foundation:** settings schema, first-visit gate, theme and locale state.
3. **C3 — Localization and RTL:** complete nine locale resources, browser matching, Indonesian source workflow and Arabic layout behavior.
4. **C4 — Rendering lifecycle:** Standard/Medium/High/Low-Remix profiles, capability checks, progressive enhancement and fallback.
5. **C5 — Motion and optional media:** reduced-motion, optional sound, mute behavior and user-initiated camera permission.
6. **C6 — Accessibility and performance:** keyboard, screen-reader labels, focus, contrast, text expansion, mobile layout, memory and asset budgets.
7. **C7 — Release candidate:** regression review, manual browser checks, deployment gate and source-to-production traceability.

Do not create CI workflows or trigger GitHub Actions during this phase. The repository and source have not yet reached final stabilization; avoid spending the user's restricted Actions quota on exploratory builds.

## 7. Acceptance checklist

- [ ] The public site describes three separate MetaphyProject game titles under the correct umbrella.
- [ ] The MetaphyDungeon editor/tooling foundation is not presented as a separate game without an explicit product decision.
- [ ] Status and changelog distinguish game titles, tooling, releases and internal QA checkpoints.
- [ ] The first-visit gate appears before optional heavy scene assets are requested.
- [ ] Standard works without a GPU renderer and keeps core content usable.
- [ ] Medium progressively enhances but downgrades safely.
- [ ] High proceeds only after real WebGPU initialization; WebGL2 is used only after a valid compatibility context; Standard is the fallback.
- [ ] Low-Remix is static-first, GPU-independent and free of required decorative animation.
- [ ] System / Light / Dark behave independently of rendering and locale; System is the default.
- [ ] All nine locales are complete; Indonesian is the source language; Arabic supports true RTL.
- [ ] No audible autoplay and no initial camera/microphone prompt.
- [ ] Optional media denial or skipping does not block browsing.
- [ ] GPU/device/asset errors never leave a blank site or infinite retry.
- [ ] Keyboard, screen-reader, contrast, focus, reduced-motion and long-copy states are reviewed.
- [ ] Responsive checks cover at least 320, 390, 768, 1024, 1280 and 1440 px widths.
- [ ] Performance is reviewed on a modest 4 GB Windows 11 device in Standard / Low-Remix, and High is tested separately on a capable environment.
- [ ] Production remains on the approved Cloudflare production branch and stable URL until explicit release approval.

## 8. Validation boundary and release safety

Repository inspection and branch creation are complete. This document is a planning/handoff artifact only.

- No HTML, CSS or JavaScript source file was changed.
- No production branch, Cloudflare setting or production deployment was changed.
- No preview deployment was enabled or created.
- No GitHub Actions workflow was run.
- No browser end-to-end test, GPU runtime test or device performance test was executed.
- Do not mark this phase or the website as PASS.

**Stable production URL:** https://metaphy.pages.dev/  
**Current production branch:** `openai-business-profile-verification`  
**New working branch:** `metaphy-portfolio-dev-v2-x`
