# Phase D2 — Medium WebGL2 Portfolio Scene R1

**Date:** 12 December 2026  
**Status:** D2 adapter and fallback implementation are on the development branch. Lifecycle and state transitions were verified with a deterministic mock driver. Real WebGL2 shader compilation and GPU rendering remain unverified because the isolated Chromium host does not expose WebGL2.  
**Repository:** [rzuyura/Metaphy](https://github.com/rzuyura/Metaphy)  
**Branch:** `metaphy-portfolio-dev-v2-x`  
**D2 source commit:** [`3c2f3bde1c9f97aa503f6d95f069b6874b091b20`](https://github.com/rzuyura/Metaphy/commit/3c2f3bde1c9f97aa503f6d95f069b6874b091b20)

## 1. Scene decision

**Chosen scene:** Portfolio hero orbital artwork (`portfolio.html`).

The scene already represents linked creative systems through three orbital paths and nodes. D2 replaces those decorative paths with a small procedural WebGL2 orbital field only when Medium is selected on Portfolio. The central U/M identity mark and all editorial labels remain HTML. The original CSS orbit remains the fallback.

No other page receives a GPU scene. Medium on Home, Games, DevTools, ASTProject, Status, Changelog or game-profile pages resolves to Standard because those routes have no D2 scene.

## 2. Implementation

| File | Change |
|---|---|
| `assets/js/portfolio-renderer.js` | Portfolio-only WebGL2 adapter, procedural vertex/fragment shader, bounded canvas sizing, color palette, animation lifecycle and context-loss event. |
| `assets/js/render-runtime.js` | Loads the selected adapter only when Medium is requested, separates requested/effective mode, records fallback reasons, handles adapter failure and exposes retry. |
| `portfolio.html` | Adds an aria-hidden canvas and loads the Portfolio adapter before the shared runtime. |
| `assets/css/portfolio.css` | Keeps canvas hidden by default, shows it only for the WebGL2 backend, and retains CSS orbits for fallback. |
| `assets/js/site.js` | Updates Medium/High descriptions and runtime explanations across all twelve locales. |
| Architecture document | Records the Portfolio scene decision, adapter contract, resource caps and verification boundary. |

## 3. Runtime behavior

| Requested mode | Portfolio | Other routes |
|---|---|---|
| Standard | DOM/CSS, no WebGL context | DOM/CSS, no WebGL context |
| Low-Remix | DOM/CSS lightweight treatment | DOM/CSS lightweight treatment |
| Medium | WebGL2 orbital scene when initialization succeeds; otherwise Standard | Standard with `scene-unavailable` fallback |
| High | Standard with `renderer-not-implemented` fallback | Standard with `renderer-not-implemented` fallback |

The requested setting remains in local preferences when the effective backend falls back. The runtime state reports `requestedMode`, `effectiveMode`, `renderer`, `scene`, `fallbackReason`, `reducedMotion` and a capability snapshot.

## 4. Resource and accessibility constraints

- WebGL2 context creation occurs only after the visitor selects Medium on Portfolio.
- Transparent canvas, one full-screen triangle, procedural shader; no downloaded textures or third-party rendering library.
- Render loop capped at 30 fps.
- Device pixel ratio capped at 1.25; drawing buffer capped at approximately one megapixel.
- Rendering pauses when the document is hidden or the scene leaves the viewport.
- Reduced motion stops continuous rendering and draws one static frame.
- Explicit `pause`, `resume`, `resize` and `dispose` adapter methods.
- Context loss and shader initialization failure return to the original CSS art.
- `window.UnRenatxRenderRuntime.retry()` clears the current adapter failure lock and retries.
- No GPU vendor identifiers, device memory probing, telemetry or hardware fingerprinting.

## 5. Verification record

### Route and lazy-load checks

Clean-source isolated Chromium checks used immutable files from the D2 development commit. Production-linked styles and scripts were stripped from each HTML fixture before injecting the exact development source.

- All 12 routes initialized with Standard / DOM-CSS.
- No WebGL2 context was requested on any route during initial page load.
- The Portfolio canvas exists only on Portfolio; the other eleven routes do not load the Portfolio renderer.
- The isolated Chromium host returned `false` for `canvas.getContext('webgl2')`.
- When Medium was selected on Portfolio in that host, the runtime kept the requested mode as Medium and resolved to Standard with `webgl2-unavailable`; the CSS orbit art remained visible.
- High resolved to Standard with `renderer-not-implemented`.
- Low-Remix kept its DOM/CSS backend and hides the canvas.

### Mock-driver success path

Because this browser host does not expose WebGL2, a deterministic mock driver was used to exercise the adapter contract. This validates runtime orchestration, not real shader output.

- Medium resolved to effective Medium / `webgl2` / `portfolio-orbit`.
- Exactly one mock context initialization and one program creation occurred for the first activation.
- The canvas became visible and the original CSS orbit rings were hidden.
- At 390×844, the drawing buffer measured 335×315 pixels. At a 700×900 viewport, it measured 633×390 pixels (246,870 pixels, below the one-megapixel cap).
- Switching Medium → Standard disposed the adapter and deleted its program and vertex array.
- A forced shader compilation failure returned to Standard with `webgl2-initialization-failed`.
- A simulated WebGL context-loss event returned to Standard with `webgl2-context-lost`; the CSS orbit was restored. GPU resources were not deleted after simulated context loss because the driver reported the context as lost.
- Calling `retry()` cleared the failure lock and reinitialized the mocked adapter.
- Reduced-motion simulation stopped continuous draw calls and left a static frame. Removing reduced motion resumed animation.
- Explicit pause/resume and simulated document-hidden/visible transitions stopped and restarted draw calls.

### Accessibility and responsive checks

axe-core 4.10.3 scanned Portfolio with Preferences closed, in Standard and mocked-Medium, Light and Dark themes, at 390×844:

| Case | Passing checks | Incomplete/manual review | Automated violations |
|---|---:|---:|---:|
| Standard / Dark | 42 | 2 | 0 |
| Standard / Light | 42 | 2 | 0 |
| Medium / Dark (mock driver) | 42 | 2 | 0 |
| Medium / Light (mock driver) | 42 | 2 | 0 |

Responsive layout checks at 320×900, 390×900 and 1440×900 found no page-level horizontal overflow. The Portfolio visual remained inside its page layout, and the canvas backing dimensions followed the visual container.

The Preferences dialog was checked in all twelve languages. Medium describes the Portfolio-only WebGL2 scene and Standard fallback on other pages/unsupported browsers; High is explicitly described as not implemented.

## 6. Known verification gap

The isolated Chromium environment used for this task does not expose WebGL2. The implementation's real GLSL compile/link and visual rendering therefore have **not** been verified by an actual GPU/WebGL2 driver. The mock-driver checks must not be interpreted as that proof.

No physical-device test, GPU benchmark, frame-time claim, or 4 GB PC stress test was performed. The current branch is a development implementation with deterministic fallback behavior, not a GPU-certified release.

## 7. Next step

Keep Medium as an optional Portfolio-only feature. Before treating D2 as fully hardware-verified, run the shader on a WebGL2-enabled browser and inspect the actual visual output, compile diagnostics, context restoration/fallback behavior and measured frame time. Keep Standard as the default. D3/WebGPU remains blocked until this validation is complete and High has a justified visual need.

No Cloudflare deployment, production change, merge or GitHub Actions workflow was performed.
