# Phase C2 — Experience Preferences & Localization Foundation R1

**Status:** Implemented on the development branch; browser and device validation pending.  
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

**Localization coverage boundary:** all preference-interface labels and descriptions are translated for the twelve locales. Shared navigation and 36 key heading, hero, action and product-summary phrases also have entries in each locale. Detailed project descriptions and long-form copy without a translation entry remain in English. This phase establishes the locale mechanism and first copy layer; it does not claim that every paragraph on every route has been fully translated.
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
- The dialog supports native Escape behavior and returns focus through the browser's dialog behavior.
- Arabic sets document direction to RTL; other supported locales use LTR.
- Existing reduced-motion CSS remains in place; the new controls do not add animation-dependent behavior.

## 7. Implementation files

- `assets/js/site.js` — shared preference store, 12-locale interface/catalogue, locale matching, theme application, dialog interactions and runtime event/API.
- `assets/css/site.css` — modal, mode cards, header trigger, light palette and responsive behavior.
- `README.md` — public implementation contract and known boundaries.

Key implementation commits:

- Initial experience layer: `902572e3235eb0dee2b0a83306a6cdfc23934ac5`.
- Navigation translation catalogue: `df146e7f01c59194348777cc1efbb97718b7b445`.
- Core product-summary translations across all twelve locales: `72c4f8e0d09ab425b0b13d24bd1022373f2c9f87`.
- Documentation coverage update: `c69bf742cbd5875d96c7c52ad21d526263770af2`.
- Twelve-language expansion and replacement of the previously supported Hindi locale: `cb8c69ef09f7706f2165ce8567806eb2e3c73785`.
- Thai label correction: `f38d0d5ac4afff6965b50bd67b53302ce0e8c055`.
- README language catalog update: `2b58220f5ae6b3d32d465fc3a5c58944e189f60d`; 36-phrase coverage update: `0c9083baf78f6e0d1ee3f0da5ac627d1342e824a`.
- C2 language table and simulated-flow verification update: `b59ef04b3241472c3503d725dae932d7ae579dec`.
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
- All 36 content-catalogue entries have a non-empty translation for each of the 11 non-English locales.
- The source defines three appearance choices, four rendering choices, local-storage error handling, RTL direction for Arabic and the runtime preference-change event.

**Simulated preference-flow checks (mock DOM / browser APIs):**

- Fresh browser locale `de-DE` resolves to `de`.
- Choosing Dark, Russian and Low-Remix updates the preference state and stores the expected JSON under the local storage key.
- Reinitializing the script with the same storage restores Dark / Russian / Low-Remix.
- Selecting Arabic applies document direction `rtl`.
- A browser storage exception is handled and the session-only warning is surfaced.
- A legacy saved `hi` locale is rejected and falls back to a supported locale; no Hindi locale option or Hindi translation entries remain in the code.
- System appearance responds to a simulated operating-system color-scheme change.

These are logic-level checks with mocked DOM/browser APIs, not real-browser visual or accessibility QA.

**Not verified yet:**

- No browser rendering or click-through was run.
- Theme behavior has not yet been checked across operating systems or browser color-scheme changes.
- Locale changes, RTL flow, persistence after reload, storage-denied behavior and all twelve translation outputs still need browser QA.
- Keyboard-only, screen-reader, contrast, 320px/390px/768px/1024px/1280px/1440px viewport checks remain pending.
- No GPU capability detection or WebGPU/WebGL2 rendering was implemented or tested.
- No GitHub Actions workflow was run.
- No Cloudflare preview or production deployment was created.

This is an implementation record, not an end-to-end PASS.

## 9. Next slice

1. Expand the translation catalogue to cover remaining long-form copy on every public route.
2. Run lightweight browser QA on a low-memory device before any heavy runtime validation.
3. Integrate render-mode preferences with the later runtime layer, including Standard / Medium / High and Low-Remix behavior.
4. Evaluate WebGPU capability detection and WebGL2 fallback only when the runtime phase begins.

