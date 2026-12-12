# Phase D0–D1 Runtime Foundation R1

**Date:** 12 December 2026  
**Status:** Implemented on the development branch; isolated Chromium checks completed.  
**Repository:** [rzuyura/Metaphy](https://github.com/rzuyura/Metaphy)  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**Implementation commit:** [`d4e81d7eb004d0072c61f40e78e47bfbcaf5808d`](https://github.com/rzuyura/Metaphy/commit/d4e81d7eb004d0072c61f40e78e47bfbcaf5808d)

## 1. Delivered scope

- D0 capability/state contract: requested mode vs effective mode, API availability snapshot, reduced-motion state, runtime events and document attributes.
- D1 Standard: existing semantic DOM/CSS/SVG presentation remains the default; it does not request a GPU or create a canvas.
- D1 Low-Remix: CSS-only compact treatment that reduces animation, transition, glow/shadow/filter and backdrop-blur work. The home ticker becomes a static wrapped line with its duplicate loop-only items removed.
- Medium and High remain explicitly unimplemented and safely resolve to Standard. The requested selection is still saved and restored.

This is the website's visual runtime. It is not the MetaphyProject RPG renderer.

## 2. Files and integration

| File | Role |
|---|---|
| `assets/js/render-runtime.js` | D0 runtime mode resolver, capability snapshot, reduced-motion observer, public runtime API and state event. |
| `assets/js/site.js` | Existing preference API remains the source of requested settings; Preferences note updated in all 12 locales. |
| `assets/css/site.css` | D1 Low-Remix presentation rules, selected through the effective mode. |
| All 12 public HTML routes | Load `render-runtime.js` after the shared `site.js` preference layer. |
| `README.md` and Phase D architecture doc | Public contract and technical decision record. |

## 3. Runtime state contract

Read the state through `window.UnRenatxRenderRuntime.getState()` and capability snapshot through `getCapabilities()`.

State fields:

- `requestedMode`: selected visitor preference (`standard`, `medium`, `high`, `low-remix`).
- `effectiveMode`: the mode actually applied (`standard` or `low-remix` in D1).
- `renderer`: `dom-css` for the implemented D0/D1 modes.
- `fallbackReason`: `null` when the requested mode is active, otherwise `renderer-not-implemented` for Medium/High.
- `reducedMotion`: current `prefers-reduced-motion` state.
- `capabilities`: immutable snapshot of DOM/CSS/SVG availability and deferred graphics API probe states.

Document root attributes:

| Attribute | Meaning |
|---|---|
| `data-render-mode` | Requested mode, from the C2 preferences layer. |
| `data-effective-render-mode` | Resolved mode used by CSS/runtime. |
| `data-render-backend` | Current backend (`dom-css`). |
| `data-render-fallback-reason` | Empty when no fallback, otherwise reason code. |
| `data-render-motion` | `reduced` or `full`. |

Event: `unrenatx:renderstatechange`, with the immutable runtime state in `event.detail`. The runtime listens to `unrenatx:preferenceschange` and to changes in the reduced-motion media query.

Capability snapshot deliberately avoids initializing graphics APIs:

- `semanticDom`, `css`, `svg`: basic platform feature presence.
- `canvas2d`: `not-probed`.
- `webgl2`: `not-probed`.
- `webgpuApi`: `exposed-unverified` or `not-exposed` based only on whether the browser exposes `navigator.gpu`.
- `webgpuAdapter`: `not-probed`.

`exposed-unverified` does not mean a GPU adapter/device is available or usable. No adapter or rendering context was requested in D0/D1.

## 4. Mode behavior

| Selected mode | Effective mode | Backend | Fallback |
|---|---|---|---|
| Standard | Standard | DOM/CSS | None |
| Low-Remix | Low-Remix | DOM/CSS | None |
| Medium | Standard | DOM/CSS | `renderer-not-implemented` |
| High | Standard | DOM/CSS | `renderer-not-implemented` |

The Preferences dialog explains this boundary in all twelve supported locales. The selection is not overwritten when Medium/High falls back.

## 5. Verification evidence

### Route initialization and preference behavior

- All 12 public routes returned HTTP 200 source and initialized the runtime with Standard / DOM-CSS.
- Low-Remix became effective and changed the ticker animation to `none`, switched its layout to wrapping, and displayed the distinct ticker labels once.
- Medium and High retained their selected value in local storage while resolving to Standard with a clear fallback reason.
- Standard, Low-Remix, Medium and High each survived a simulated reload and were recalculated to the same effective result.
- Changing theme to Light and language to Indonesian left render preference state independent.
- All 12 localized Preferences notes were checked through the language selector and reported the correct active/fallback boundary.
- The reduced-motion media query changed runtime state false → true → false when emulated in Chromium.
- No Canvas `getContext`, WebGL context creation, WebGPU `requestAdapter` or `requestDevice` call appears in the D0 runtime module.
- No JavaScript page errors were recorded during the clean-source route and interaction checks.

### axe-core regression: all 12 routes

Tool: axe-core 4.10.3. Rules: WCAG 2.1 A/AA and best-practice tags. Viewport: 390×844.

| Metric | Dark | Light |
|---|---:|---:|
| Routes | 12 | 12 |
| Passing checks, summed across route scans | 472 | 472 |
| Automated violations | 0 | 0 |
| Incomplete checks requiring manual review | 25 | 25 |

### Low-Remix responsive/accessibility spot checks

Home, Portfolio and Status were tested in Low-Remix at 390×844 and 320×844, in both themes:

- Six route/viewport combinations, all with effective mode `low-remix`.
- 246 summed axe passes per theme across the six scans.
- Zero automated violations per theme.
- Document scroll width matched client width in each check.
- The Low-Remix ticker at Home was static and wrapped to a 68px-high layout.

This is a targeted Low-Remix check, not a claim of exhaustive manual review on all routes.

## 6. Deliberately not implemented yet

- No Canvas2D scene renderer; the first D1 visuals are already DOM/CSS and do not need a canvas.
- No WebGL2 context/renderer for Medium.
- No WebGPU adapter/device/renderer for High.
- No GPU benchmark, hardware inference, memory probing or GPU fingerprinting.
- No production Cloudflare deployment.

## 7. Next milestones

1. D2 — Medium/WebGL2, only after a concrete visual scene justifies it; include context-loss recovery and deterministic teardown.
2. D3 — High/WebGPU with WebGL2/DOM fallback, only after D2 is stable.
3. D4 — performance, accessibility and representative low-memory physical-device stabilization.

Production branch and stable URL remain untouched. No merge, Cloudflare deployment or GitHub Actions workflow was performed.