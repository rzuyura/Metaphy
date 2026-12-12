# Phase C2 Accessibility & Contrast Follow-up R1

**Date:** 12 December 2026  
**Status:** Implemented on the development branch; automated keyboard and axe-core checks completed in isolated Chromium. Manual assistive-technology and physical-device QA remain open.  
**Repository:** [rzuyura/Metaphy](https://github.com/rzuyura/Metaphy)  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Final source commit:** [`049f55cde61c98f59421b3d359e2536639182340`](https://github.com/rzuyura/Metaphy/commit/049f55cde61c98f59421b3d359e2536639182340)

## 1. Scope

This is a follow-up to the Phase C2 experience preferences, localization and shared header work. It covers keyboard access, focus visibility, the portfolio's Light theme, shared notice panels and automated accessibility checks across the 12 public routes.

It does not implement the graphics renderer. The four rendering choices remain preference state only.

## 2. Implementation

| Commit | Change |
|---|---|
| `36013d4ff839a0dcb2c764273451cb5a14970fec` | Added `tabindex="-1"` to each of the 12 main landmarks; mobile navigation closes on Escape and restores focus to its toggle; global 3px `:focus-visible` outline; dim/accent semantic tokens and theme-aware native `color-scheme`. |
| `67c217cd49e1c2f2341e16465e2008766d6eb039` | Corrected the remaining fine-print text contrast on the lime callout surface. |
| `24aa2bffd857d06f3ba5af6b64a1f88b14b604e8` | Added a Light-theme notice treatment and adapted the portfolio's backgrounds, text, metadata, links and accents to Light mode. |
| `c95c2fd40cfb0af968a91fc136b877c6070a8b47` | Underlined breadcrumb links so link identity is not conveyed through color alone. |
| `48d56358bef3fa0ccea8092abb725af99271c4d7` | Made the portfolio signal strip and status tables keyboard-focusable for horizontal overflow, while keeping their labels localizable. |
| `def00b66a6602d3f3ce9b03df10756880e342862` | Added ArrowLeft/ArrowRight and Home/End keyboard scrolling to marked horizontal content regions; added translated names for the scrollable status regions. |
| `049f55cde61c98f59421b3d359e2536639182340` | Updated the localization resolver so page-copy translations also apply to accessible-label attributes. |

### Shared theme token checks

These ratios were calculated from computed CSS custom properties against the shared panel background. They are sample token checks, not a substitute for the route-wide axe scan.

| Theme | Muted text / panel | Accent text / panel | Focus ring / panel |
|---|---:|---:|---:|
| Dark | 5.67:1 | 14.24:1 | 7.18:1 |
| Light | 5.69:1 | 6.06:1 | 5.55:1 |

## 3. Keyboard verification

**Viewport:** 390×844, isolated Chromium, exact source commit `049f55cde61c98f59421b3d359e2536639182340`. HTML/CSS/JS were loaded from immutable development-branch source; page-linked scripts and stylesheets were removed before injection to prevent the production site from being loaded alongside the test source.

All 12 routes passed the same matrix:

- HTTP 200 source retrieval.
- Skip link points to the page's `#main` landmark.
- Main landmark has `tabindex="-1"`, so the skip target can receive focus.
- Exactly one H1 per route.
- Menu toggle opens the mobile navigation with Enter.
- Escape closes the mobile navigation and restores focus to its toggle.
- Menu toggle reports a computed 3px focus outline.
- The hidden skip link becomes visible when focused and remains inside the viewport.
- On the portfolio route, ArrowRight scrolls the focusable areas-of-focus strip to its far edge and Home returns it to the start.
- On the status route, ArrowRight scrolls the focusable game-title table and Home returns it to the start.
- The portfolio strip and both status tables expose translated accessible names when German or Indonesian is selected through the Preferences dialog.

The Preferences dialog check also passed:

- Enter opens the dialog from its trigger.
- Tab from the last render choice wraps to Close.
- Shift+Tab from Close wraps to the last render choice.
- Escape closes the dialog and returns focus to the Preferences trigger.
- Light and Dark update both the document theme and computed native `color-scheme`.
- No JavaScript page errors were recorded during this interaction test.

## 4. axe-core route/theme matrix

**Tool:** axe-core 4.10.3  
**Rulesets:** WCAG 2.1 A, WCAG 2.1 AA, and axe best-practice tags  
**Viewport:** 1440×900  
**Routes:** all 12 public HTML routes  
**Themes:** Dark and Light  
**Source:** immutable development commit `049f55cde61c98f59421b3d359e2536639182340`

| Metric | Dark | Light |
|---|---:|---:|
| Routes checked | 12 | 12 |
| Passing rules, summed across route scans | 472 | 472 |
| Automated violations | 0 | 0 |
| Incomplete/manual-review checks, summed across route scans | 25 | 25 |

The same clean-source scan was repeated at a 390×844 mobile viewport for all 12 routes. It produced the same result: 472 passes per theme, zero automated violations, and 25 incomplete checks per theme. The desktop and mobile matrices are separate results, not added together.

The scan initially exposed contrast issues in the fine-print callout, shared notices, and the portfolio's Light-theme surfaces and metadata. Those were corrected in the commits above. Breadcrumb links received an underline cue after the final Dark-mode link-distinction finding.

**Interpretation:** zero axe violations means this selected automated ruleset did not report a violation in this route/theme/viewport matrix. It is not a full WCAG conformance claim. axe marked 50 checks incomplete across both theme scans; those require human review rather than being treated as automatic passes or failures.

## 5. Files changed

- `assets/js/site.js`
- `assets/css/site.css`
- `assets/css/portfolio.css`
- `portfolio.html` and `status.html` for focusable/localized horizontal regions.
- 12 route HTML files, to make the main landmark a keyboard-focusable skip target.
- `README.md`
- `docs/phase-c2-experience-preferences-r1.md`
- This follow-up record.

## 6. Remaining verification

- Manual screen-reader review using an actual screen reader and supported browser.
- Full keyboard traversal through every interactive page control, not only the skip link, mobile menu and Preferences dialog.
- Forced-colors / high-contrast mode.
- Actual browser-level 200% and 400% zoom settings, platform scaling and assistive-technology zoom. Responsive reflow equivalents were tested at 640px and 320px CSS viewport widths across all 12 routes; those tests are not a literal browser zoom conformance test.
- Human review of the 50 axe incomplete checks, including cases where backgrounds or visual treatments require judgment.
- Manual visual QA across browsers and representative viewports. The 640px/320px reflow-equivalent checks did confirm no page-level horizontal scroll, no offscreen visible focusable controls, a visible skip link on focus, and a Preferences dialog fully within the 320×800 test viewport.
- A physical low-memory-device check. The user's 4 GB PC was not used for these tests.
- GPU capability detection, WebGPU, WebGL2 fallback and real Low-Remix rendering remain in the separate renderer phase.

## 7. Production boundary

- Development branch only.
- Production branch remains `openai-business-profile-verification`.
- No merge or pull request was created.
- No Cloudflare preview or production deployment was created.
- No GitHub Actions workflow was run.

The browser checks loaded immutable GitHub source into an isolated Chromium page. They did not test the production deployment or change the stable public site.
## 8. Final clean-source responsive check

**Source:** immutable commit `049f55cde61c98f59421b3d359e2536639182340`. All external HTML script and stylesheet references were removed before each page was loaded, then the exact source branch assets were injected into the isolated Chromium page. This prevented duplicate production and development scripts from affecting keyboard behavior.

- 12 routes × 2 responsive widths: 640×800 and 320×800 CSS px (reflow-equivalent to a 1280px layout viewed at 200% and 400%, respectively). All 24 combinations passed.
- The skip link, hidden until keyboard focus, became visible and stayed inside the viewport on every route.
- No other visible focusable control was found outside the viewport; document-level horizontal scrolling stayed at zero.
- At 320×800, the Preferences dialog measured 296×776 px and remained inside the viewport; its Close button remained visible.
- The portfolio signal strip and status dashboard table responded to ArrowRight and Home key presses. ArrowRight reached the horizontal scroll limit; Home returned to scroll position zero.
- German and Indonesian locale changes updated the accessible names of the newly focusable regions through the real Preferences selector.
- The clean-source 12-route keyboard matrix passed every check: skip-link visibility, mobile menu open/close with Escape/focus return, Preferences open, Tab/Shift+Tab wrap, Escape close/focus return. No JavaScript page errors were recorded.

This is responsive-width simulation, not browser UI zoom at exact 200%/400% settings. Physical screen-reader, high-contrast/forced-colors, actual zoom and low-memory device checks remain open.
