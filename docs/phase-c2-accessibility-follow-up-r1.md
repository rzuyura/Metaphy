# Phase C2 Accessibility & Contrast Follow-up R1

**Date:** 12 December 2026  
**Status:** Implemented on the development branch; automated keyboard and axe-core checks completed in isolated Chromium. Manual assistive-technology and physical-device QA remain open.  
**Repository:** [rzuyura/Metaphy](https://github.com/rzuyura/Metaphy)  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Final source commit:** [`c95c2fd40cfb0af968a91fc136b877c6070a8b47`](https://github.com/rzuyura/Metaphy/commit/c95c2fd40cfb0af968a91fc136b877c6070a8b47)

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

### Shared theme token checks

These ratios were calculated from computed CSS custom properties against the shared panel background. They are sample token checks, not a substitute for the route-wide axe scan.

| Theme | Muted text / panel | Accent text / panel | Focus ring / panel |
|---|---:|---:|---:|
| Dark | 5.67:1 | 14.24:1 | 7.18:1 |
| Light | 5.69:1 | 6.06:1 | 5.55:1 |

## 3. Keyboard verification

**Viewport:** 390×844, isolated Chromium, exact source commit `36013d4ff839a0dcb2c764273451cb5a14970fec`. The later commits in this follow-up changed CSS only.

All 12 routes passed the same matrix:

- HTTP 200 source retrieval.
- Skip link points to the page's `#main` landmark.
- Main landmark has `tabindex="-1"`, so the skip target can receive focus.
- Exactly one H1 per route.
- Menu toggle opens the mobile navigation with Enter.
- Escape closes the mobile navigation and restores focus to its toggle.
- Menu toggle reports a computed 3px focus outline.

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
**Source:** immutable development commit `c95c2fd40cfb0af968a91fc136b877c6070a8b47`

| Metric | Dark | Light |
|---|---:|---:|
| Routes checked | 12 | 12 |
| Passing rules, summed across route scans | 472 | 472 |
| Automated violations | 0 | 0 |
| Incomplete/manual-review checks, summed across route scans | 25 | 25 |

The scan initially exposed contrast issues in the fine-print callout, shared notices, and the portfolio's Light-theme surfaces and metadata. Those were corrected in the commits above. Breadcrumb links received an underline cue after the final Dark-mode link-distinction finding.

**Interpretation:** zero axe violations means this selected automated ruleset did not report a violation in this route/theme/viewport matrix. It is not a full WCAG conformance claim. axe marked 50 checks incomplete across both theme scans; those require human review rather than being treated as automatic passes or failures.

## 5. Files changed

- `assets/js/site.js`
- `assets/css/site.css`
- `assets/css/portfolio.css`
- 12 route HTML files, to make the main landmark a keyboard-focusable skip target.
- `README.md`
- `docs/phase-c2-experience-preferences-r1.md`
- This follow-up record.

## 6. Remaining verification

- Manual screen-reader review using an actual screen reader and supported browser.
- Full keyboard traversal through every interactive page control, not only the skip link, mobile menu and Preferences dialog.
- Forced-colors / high-contrast mode.
- 200% and 400% zoom, including reflow and modal behavior.
- Human review of the 50 axe incomplete checks, including cases where backgrounds or visual treatments require judgment.
- Manual visual QA across browsers and representative viewports.
- A physical low-memory-device check. The user's 4 GB PC was not used for these tests.
- GPU capability detection, WebGPU, WebGL2 fallback and real Low-Remix rendering remain in the separate renderer phase.

## 7. Production boundary

- Development branch only.
- Production branch remains `openai-business-profile-verification`.
- No merge or pull request was created.
- No Cloudflare preview or production deployment was created.
- No GitHub Actions workflow was run.

The browser checks loaded immutable GitHub source into an isolated Chromium page. They did not test the production deployment or change the stable public site.