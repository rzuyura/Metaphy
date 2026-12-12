# Phase C2 — Experience Preferences & Localization Foundation R1

**Status:** C2 preferences and core localization implemented on the development branch. All 12 public routes passed the current isolated Chromium keyboard matrix and axe-core WCAG 2.1 A/AA + best-practice scans in both themes with zero automated violations. Screen-reader, forced-colors, zoom and physical low-memory QA remain pending.  
**Branch:** \`metaphy-portfolio-dev-v2-x\`  
**Production boundary:** No production branch, Cloudflare setting, stable URL or deployment was changed.

## 1. Objective

Deliver a shared website experience layer that works across the 12 public routes:

1. System / Light / Dark appearance preferences.
2. Twelve selectable website languages.
3. Local browser persistence for user preferences.
4. A single preferences popup containing four rendering-mode choices.
5. A small runtime-facing contract so a later renderer can consume these choices without coupling the renderer to the settings UI.

## 2. Language set

| Locale | Language | Notes |
|---|---|---|
| `en` | English | Fallback language |
| `zh-CN` | Simplified Chinese | Chinese-language coverage |
| `es` | Spanish | International |
| `de` | German | International |
| `fr` | French | International |
| `ar` | Arabic | RTL document direction enabled |
| `pt-BR` | Portuguese (Brazil) | International |
| `ja` | Japanese | Japanese |
| `id` | Bahasa Indonesia | Developer-origin language |
| `ru` | Russian | International |
| `th` | Thai | International / regional |
| `vi` | Vietnamese | International / regional |

When no saved locale exists, the site attempts to match a supported browser language. English is the fallback when no supported browser language is found. The selector itself offers the twelve locales above.

**Localization coverage boundary (updated 12 Dec 2026):** the merged page-copy catalogue contains 229 unique entries, each with a non-empty translation in all 11 non-English locales. This includes the 94 previously audited long-form page strings, priority short labels and calls to action, all 12 page titles, all 12 meta descriptions (also used as Open Graph descriptions), the corresponding Open Graph titles, and 10 shared accessibility labels/alt descriptions. The 26 preferences-interface labels/descriptions remain complete across all 12 locales. Some decorative identifiers, product names, short split inline fragments and secondary captions are intentionally not translated or still need a separate polish pass. Metadata and accessible attributes are switched client-side when the selected locale is applied; the static HTML fallback remains English for crawlers that do not execute the page script. Locale-specific URLs or server-rendered metadata are not part of C2.
## 3. Appearance behavior

- Fresh preference default: \`system\`.
- \`system\` follows \`prefers-color-scheme\` and responds to operating-system theme changes.
- \`light\` and \`dark\` override the system preference.
- The original dark palette remains the default visual foundation.
- Light mode uses the shared semantic color tokens and targeted overrides for the existing dark-surface components.
- Theme selection is applied immediately and persisted locally.

## 4. Rendering preference catalog

| Mode | Intended direction | C2 behavior |
|---|---|---|
| Standard | Broad-compatibility baseline | Saved as preference |
| Medium | Moderate visual detail and effects | Saved as preference |
| High | High-detail target, future WebGPU path with WebGL2 fallback | Saved as preference only |
| Low-Remix | Lightweight target with reduced effects and visual load | Saved as preference only |

The popup deliberately states that render-mode selection is a preference, not an active graphics-engine switch. WebGPU activation, WebGL2 fallback selection, render-quality adaptation and Low-Remix behavior remain in the later runtime phase.

## 5. Persistence and integration contract

Storage key: \`unrenatx.experience-preferences.v1\`

Stored shape:

\`\`\`json
{
  "theme": "system",
  "locale": "en",
  "renderMode": "standard"
}
\`\`\`

The values above are defaults; actual values depend on the visitor's choice and browser locale. Storage failures are caught and fall back to an in-session preference state.

The document root exposes:

- \`data-theme\`: effective visual theme (\`light\` or \`dark\`).
- \`data-theme-preference\`: selected preference (\`system\`, \`light\` or \`dark\`).
- \`data-locale\`: selected locale.
- \`data-render-mode\`: selected render-mode preference.

On preference changes, the site dispatches \`unrenatx:preferenceschange\` with a frozen preference snapshot in \`event.detail\`. Runtime code can also read:

\`\`\`js
window.UnRenatxExperience.getPreferences()
\`\`\`

Preferences stay in local browser storage. They are not sent to an account or server.

## 6. UI and accessibility decisions

- A shared Preferences action is inserted into the existing site header on every route.
- One native \`dialog\` contains appearance, language and four render-mode cards.
- Theme and render choices expose their current state through \`aria-pressed\`.
- The language selector is a native \`select\`.
- The native dialog supports Escape and returns focus to its Preferences trigger. Explicit Tab / Shift+Tab boundary handling keeps keyboard focus cycling between the first and last focusable controls inside the dialog.
- All 12 route mains are programmatically focusable for the shared skip link. The mobile navigation closes on Escape and returns focus to its toggle.
- Global interactive controls expose a visible 3px focus outline; light and dark native form control color schemes follow the selected theme.
- Arabic sets document direction to RTL; other supported locales use LTR.
- Existing reduced-motion CSS remains in place; the new controls do not add animation-dependent behavior.

## 7. Implementation files

- `assets/js/site.js` — shared preference store, 12-locale interface/catalogue, locale matching, theme application, dialog interactions and runtime event/API.
- `assets/css/site.css` — modal, mode cards, header trigger, light palette and responsive behavior.
- `README.md` — public implementation contract and known boundaries.

Key implementation commits:

- Initial experience layer: `902572e3235eb0dee2b0a83306a6cdfc23934ac5`.
- Navigation translation catalogue: `df146e7f01c59194348777cc1efbb97718b7b445`.
- Studio overview and product taxonomy translations: `ba9852ea9e849eb67ba754a4a03b20e2b1828e48`.
- MetaphyProject and game-profile translations: `f944d8671568a7e3b917a3b7582b577d20b23fa6`.
- RPG, DevTools and legacy Dungeon translations: `c1b6911adaa4e17a9c7a538afd281986ca12f2d8`.
- ASTProject catalogue translations: `022e7ce29d9b428f1e3b7d122ec8949ef8baebaf`.
- Portfolio and creative-method translations: `a6f241a090213ec2a347e987da2f47ca95a9638a`.
- Status and changelog translations: `df2f1c77ff3b6b09f4d0371cd8308745126a05a9`.
- Vietnamese coverage completion patches: `cd7826b915a07c5a2820ee927a15786f497cc2fc`, `ee998306dcfbee32d4c1ea2cfe00b7cfbe2665a3`, `0785620b19110813ffef409ce6f8999ae10992de`, `f81aef52dc82f00e4d4ce3dbb159c6121f9685c0`.
- Core product-summary translations across all twelve locales: `72c4f8e0d09ab425b0b13d24bd1022373f2c9f87`.
- Documentation coverage update: `c69bf742cbd5875d96c7c52ad21d526263770af2`.
- Twelve-language expansion and replacement of the previously supported Hindi locale: `cb8c69ef09f7706f2165ce8567806eb2e3c73785`.
- Thai label correction: `f38d0d5ac4afff6965b50bd67b53302ce0e8c055`.
- README language catalog update: `2b58220f5ae6b3d32d465fc3a5c58944e189f60d`; 36-phrase coverage update: `0c9083baf78f6e0d1ee3f0da5ac627d1342e824a`.
- C2 language table and simulated-flow verification update: `b59ef04b3241472c3503d725dae932d7ae579dec`.
- Mobile ticker overflow hardening: final CSS commit `4cb4a72ba8a78613cffc6a5c3fb51d6023cd95c5` (intermediate investigation commit `313ffd56093bcaa858b47d3a1534013c793263b8`).
- Priority short-label, page-title, meta-description, Open Graph and accessibility-label translations plus client-side attribute application: `b93ed2fc9207b355321792d80c6aa9b36369e0f5`.
- Preferences dialog keyboard focus-loop hardening after isolated Chromium exposed a focus-boundary escape: `86106ab56454bd85f85d2baa6a82a46b8b4c6acb`.
## 8. Verification record

**Source-level observations:**

- All 12 sitemap routes were read from the development branch.
- All 12 routes load the shared \`assets/js/site.js\` and \`assets/css/site.css\`.
- The shared implementation therefore inserts the same settings entry point across the page set without duplicating page-specific controls.
- The storage key, twelve locale identifiers, three theme choices and four rendering choices are defined in the shared script.
- The script catches local-storage read/write errors and includes an English fallback.
- The light palette and mobile dialog layout are included in the stylesheet.
- The shared script passed a JavaScript syntax compilation check.
- All twelve locale dictionaries contain all 26 required preferences-interface labels and descriptions.
- Shared navigation and key actions are included in the localized text catalogue.
- The merged source catalogue contains 229 unique page-copy entries, all with non-empty translations in each of the 11 non-English locales. All 94 previously extracted long-form page strings remain mapped.
- All 229 catalogue entries have non-empty values for all 11 non-English locales. Twelve page titles, twelve meta descriptions, the matching Open Graph titles/descriptions, and 10 shared accessibility labels/alt descriptions are represented in the catalogue.
- The source defines three appearance choices, four rendering choices, local-storage error handling, RTL direction for Arabic and the runtime preference-change event.

**Simulated preference-flow checks (mock DOM / browser APIs):**

- Fresh browser locale `de-DE` resolves to `de`.
- Choosing Dark, Russian and Low-Remix updates the preference state and stores the expected JSON under the local storage key.
- Reinitializing the script with the same storage restores Dark / Russian / Low-Remix.
- Selecting Arabic applies document direction `rtl`.
- A browser storage exception is handled and the session-only warning is surfaced.
- A legacy saved `hi` locale is rejected and falls back to a supported locale; no Hindi locale option or Hindi translation entries remain in the code.
- System appearance responds to a simulated operating-system color-scheme change.

**Isolated Chromium checks against the exact development-branch source (not a deployment):**

- Settings dialog opened successfully with exactly three theme choices, four render choices and twelve language options; Hindi was absent.
- System appearance followed simulated `prefers-color-scheme` changes from Light to Dark and back to Light.
- Explicit Dark and Light choices applied their respective page palettes.
- German and Vietnamese headings changed to their localized text; Arabic applied RTL document direction.
- Theme / locale / render-mode preferences were saved in local storage and restored after a page reload.
- Escape closed the native preferences dialog.
- At a 390×844 viewport the preferences dialog remained within the viewport. The animated ticker enlarged the document's reported `scrollWidth`, but root clipping and `.site-shell` clipping kept horizontal scroll position at zero.
- A 1440px desktop viewport also reported no horizontal page movement during the scroll attempt.
- No JavaScript page errors were recorded in the isolated browser run.
- The latest isolated Chromium regression run injected immutable source commit `b93ed2fc9207b355321792d80c6aa9b36369e0f5` into a local page context. German, Indonesian and Arabic were selected through the actual Preferences dialog.
- In all three tested locales, `document.title`, `meta[name="description"]` and `og:title` changed to the expected translation. German and Arabic `og:description` also matched the localized page description.
- The shared home, navigation-toggle and primary-navigation accessible names changed to German and Arabic; the studio-focus and game-profile accessible names were also verified. Arabic retained `dir="rtl"`.
- The browser displayed the localized heading and CTA in German and Indonesian. The 12-language selector still contained no Hindi option.
- No JavaScript page errors were recorded during this latest metadata/accessibility-label regression run.
- No page errors were recorded.
- Keyboard test on implementation commit `86106ab56454bd85f85d2baa6a82a46b8b4c6acb`: the Preferences dialog opened with Enter from its trigger; Tab traversed the close button, theme controls, language selector and four render choices without leaving the dialog; the last-to-first and first-to-last boundaries wrapped correctly; Escape closed the dialog and restored focus to the Preferences trigger. No page errors were recorded.
- A second route-matrix regression loaded all 12 public HTML routes from the same immutable source commit, opened Preferences, selected German, and compared the document title, meta description, Open Graph title/description and root locale/direction. All 12/12 routes passed: `lang="de"`, LTR direction, localized title equals Open Graph title, and localized meta description equals Open Graph description. No page errors were recorded.

These browser checks used an isolated Chromium session and source fetched from immutable GitHub commits. They do not constitute QA on the user's 4 GB PC.

**Not verified yet:**

- Full keyboard traversal through every page control beyond the tested skip link, mobile navigation and Preferences dialog boundaries; screen-reader behavior, forced-colors/high-contrast mode, 200%/400% zoom and manual visual QA. Automated color contrast scans are complete for the current route/theme matrix, with 50 axe checks marked incomplete for human review.
- A further pass over decorative identifiers, product tokens, secondary captions and split inline text fragments. These are not yet claimed as fully localized.
- Search/social crawler previews in non-English languages. The current metadata translation is client-side; static HTML still contains the English fallback, so locale-specific URLs or server-side rendering would be required for crawler-visible localized previews.
- QA on the user's low-memory PC or a representative physical low-memory device.
- GPU capability detection, WebGPU activation, WebGL2 fallback or actual Low-Remix rendering behavior.
- No GitHub Actions workflow was run.
- No Cloudflare preview or production deployment was created.

This is a source and isolated-browser validation record, not a full cross-device end-to-end PASS.

## 9. Next slice

1. Continue the remaining decorative-label and split-fragment polish pass without translating product names, identifiers or technical tokens unnecessarily.
2. Run full keyboard-only, focus-order, screen-reader, contrast and broader route/viewport checks in a supported browser/device environment. Keep heavy runtime tests off the user's 4 GB PC.
3. Decide whether future localized search/social previews require locale-specific URLs or server-rendered metadata. Current C2 metadata changes apply in the browser only.
4. Begin the separate renderer phase only after the C2 preference and accessibility contract is signed off: Standard / Medium / High, WebGPU with WebGL2 fallback, and Low-Remix behavior.


## 10. Accessibility and contrast follow-up R1 (12 Dec 2026)

The follow-up implementation and browser evidence are recorded in [`docs/phase-c2-accessibility-follow-up-r1.md`](phase-c2-accessibility-follow-up-r1.md).

**Implementation commits:**

- `36013d4ff839a0dcb2c764273451cb5a14970fec` — skip-link main focus target, mobile-navigation Escape and focus restoration, 3px global focus-visible outline, semantic theme tokens and native color-scheme synchronization.
- `67c217cd49e1c2f2341e16465e2008766d6eb039` — fine-print color contrast correction.
- `24aa2bffd857d06f3ba5af6b64a1f88b14b604e8` — light-theme notice and portfolio surface/text contrast corrections.
- `c95c2fd40cfb0af968a91fc136b877c6070a8b47` — visible underline treatment for breadcrumb links, so color is not the only identifying cue.

**Isolated Chromium evidence:** all 12 public HTML routes passed the mobile keyboard/skip-link/navigation matrix. axe-core 4.10.3 was run at a 1440×900 viewport for all 12 routes in Dark and Light themes using WCAG 2.1 A/AA and best-practice tags: 472 passing rules per theme, zero automated violations in either theme, and 50 incomplete/manual-review checks across the two theme scans. Incomplete checks are not reported as passes or failures.

These are automated/source-injected checks in an isolated browser, not screen-reader certification, a complete WCAG conformance claim, physical-device testing or a production deployment. No Actions workflow or Cloudflare deployment was used.
