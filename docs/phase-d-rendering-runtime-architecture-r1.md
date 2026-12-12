# Phase D Rendering Runtime Architecture R1

**Date:** 12 December 2026  
**Status:** D0/D1 are implemented. D2 adds the Portfolio Medium WebGL2 adapter and CSS fallback on the development branch. Adapter lifecycle and fallback paths were verified with a deterministic mock driver; the isolated Chromium host does not expose WebGL2, so real shader compilation, GPU output and hardware performance remain unverified. High/WebGPU is not implemented. Nothing is deployed to production.  
**Scope:** UnRenatx / Metaphy studio website visual runtime, consuming the Phase C2 experience-preference API. This is not the MetaphyProject RPG game renderer.

## 1. Design goals

1. Keep the website readable, navigable and visually complete without WebGPU, WebGL or Canvas support.
2. Treat Standard, Medium, High and Low-Remix as quality preferences, never as permission to break content or accessibility.
3. Load advanced graphics only when a page has a visual scene that needs them and the visitor has selected a mode that uses them.
4. Preserve the chosen preference even if the runtime must use a lower-capability fallback. Report requested and effective modes separately.
5. Keep the implementation suitable for ordinary laptops and constrained devices, including the project's current 4 GB RAM development constraint.
6. Keep appearance, locale, RTL layout and reduced-motion preferences independent from rendering quality.

## 2. Non-goals and hard constraints

- WebGPU is not mandatory. WebGL2 is not mandatory. Neither API may be required to load, navigate or read the site.
- No automatic camera access, microphone access, audio playback or permission prompt.
- No forced fullscreen, no blocking startup shader compilation, and no large graphics download before the user reaches a relevant visual scene.
- No mandatory autoplay. Visual motion is selective and user-controlled; reduced-motion settings take precedence over quality mode.
- No silent upgrade of Standard to High. Standard remains the predictable default.
- No analytics or device fingerprinting based on GPU identifiers, adapter names or memory probing.

## 3. Mode contract

| Requested mode | Preferred implementation | Degrade path | Visual intent |
|---|---|---|---|
| Standard (default) | Existing HTML/CSS/SVG; Canvas 2D only for small, bounded effects | Static HTML/CSS/SVG | Quiet, dependable baseline. No 3D context. |
| Medium | WebGL2 for a scene that benefits from GPU compositing | Canvas 2D, then CSS/SVG | Controlled depth and moderate motion with conservative budgets. |
| High | WebGPU when available and initialization succeeds | WebGL2, then Canvas 2D/CSS/SVG | Richest supported treatment, but never required for content. |
| Low-Remix | Lightweight Canvas 2D or CSS/SVG | Static CSS/SVG | Reduced layers, low-resolution rendering and restrained effects. |

Mode resolution must return both values, for example `{ requestedMode: 'high', effectiveMode: 'medium', reason: 'webgpu-unavailable' }`. A fallback must not overwrite the saved preference. The UI may show a small, dismissible note when a user-selected mode cannot be honored.

## 4. Runtime components

### 4.1 Preference adapter

Subscribe to `unrenatx:preferenceschange` and read `window.UnRenatxExperience.getPreferences()`. Treat `theme`, `locale` and `renderMode` as separate inputs. Do not create a second source of truth or duplicate localStorage state.

### 4.2 Capability probe

Probe only the minimum APIs needed by the selected scene:

- WebGPU: check `navigator.gpu`, request an adapter only when a High scene is actually needed, then request a device with explicit failure handling.
- WebGL2: request a test context only for Medium or as a High fallback; handle context loss and failed context creation.
- Canvas 2D: use as the broad lightweight path; retain a DOM/SVG fallback if even Canvas 2D is unavailable.
- Reduced motion: observe `prefers-reduced-motion`; disable continuous loops and use static scene states when reduction is requested.

Do not treat missing `navigator.deviceMemory` or non-standard performance fields as evidence of a specific hardware class. Capability APIs are hints, not a full benchmark.

### 4.3 Renderer registry

Keep renderer-specific code behind a small adapter contract:

```ts
type RenderMode = 'standard' | 'medium' | 'high' | 'low-remix';
type EffectiveRenderer = 'dom' | 'canvas2d' | 'webgl2' | 'webgpu';

interface RendererAdapter {
  readonly kind: EffectiveRenderer;
  initialize(root: HTMLElement, options: SceneOptions): Promise<void>;
  resize(width: number, height: number, pixelRatio: number): void;
  pause(reason: string): void;
  resume(): void;
  dispose(): void;
}

interface RenderResolution {
  requestedMode: RenderMode;
  effectiveRenderer: EffectiveRenderer;
  fallbackReason?: string;
  reducedMotion: boolean;
}
```

Every adapter must support `pause`, `resume` and `dispose`. The page must not hold more than one active graphics context for the same scene.

### 4.4 Scene lifecycle

1. Keep the default site shell and semantic content in the DOM.
2. Defer capability probing until a scene enters or approaches the viewport, or until the visitor activates a relevant interactive visual.
3. Load only the selected renderer adapter and only the assets required by that scene.
4. Pause animation when the document is hidden or the scene leaves the active viewport.
5. Release listeners, GPU resources, textures and contexts on teardown or route departure.
6. On any initialization or context-loss failure, reveal the static fallback immediately and keep site navigation usable.

## 5. Resource and motion policy

These are initial engineering guardrails, not measured performance guarantees. They must be validated with actual assets before being treated as acceptance budgets.

| Mode | Pixel ratio ceiling | Frame policy | Effects policy |
|---|---:|---|---|
| Standard | Native DOM layout | No continuous render loop | CSS transitions only when motion is allowed |
| Low-Remix | 1.0 | 30 fps ceiling for explicitly animated scenes | No blur chains, no depth-of-field, few layers, simple palette |
| Medium | 1.25 | Target 30–45 fps; pause when hidden | Limited shader passes, no default MSAA, bounded texture atlases |
| High | 1.5 initial ceiling | Target 60 fps where available; downgrade if frame pacing stays poor | WebGPU path may use richer shaders, but post-processing remains opt-in |

Shared policies:

- Clamp device-pixel ratio before allocating render targets. Recalculate on resize without allocating duplicate buffers.
- Load scene assets on demand. Reuse decoded textures and release unused ones.
- Avoid repeated large canvas allocations; use one active render surface per scene.
- No busy loop when a scene is static. Use a render-on-demand model where practical.
- Use `requestAnimationFrame` only for active visual change; cap or stop loops for reduced motion, hidden tabs and idle scenes.
- `prefers-reduced-motion: reduce` overrides all frame policies and removes parallax, looping particles, camera drift and auto-advancing sequences.
- Preserve keyboard access, focus order, readable contrast and screen-reader content even when the visual layer is disabled.

## 6. Theme, locale and accessibility

- Theme switches may update scene palette tokens but must not recreate the entire renderer unless required.
- Language changes update DOM labels and accessible names without resetting the selected rendering preference.
- Arabic RTL changes document layout and text direction; canvas scenes must not become the only source of meaning.
- Scene controls require keyboard alternatives, visible focus, clear labels and a non-canvas route to the same information.
- Avoid color-only status, flashing content and motion that cannot be paused.
- Keep audio, camera and microphone entirely outside this phase's requirements.

## 7. Proposed implementation milestones

| Milestone | Deliverable | Exit evidence |
|---|---|---|
| D0 — Runtime contract | Capability model, mode resolution and adapter interfaces | Unit-level contract checks; requested/effective mode fallback matrix documented |
| D1 — Standard + Low-Remix | DOM/SVG baseline and lightweight Canvas 2D path | No GPU API needed; reduced-motion and no-Canvas fallbacks tested |
| D2 — Medium | WebGL2 adapter with context-loss recovery | Creation failure, context loss, resize, pause/resume and disposal checks |
| D3 — High | WebGPU adapter with WebGL2 fallback | No-adapter, device-request failure and runtime loss all degrade cleanly |
| D4 — Stabilization | Performance, accessibility and low-memory evidence | Repeatable metrics by mode, route and viewport; no unsupported PASS claims |

Implementation order is intentionally incremental. D0/D1 must work before D2, and D2 must work before D3. Do not build all three graphics paths at once.

## 8. Verification strategy

- Continue on `metaphy-portfolio-dev-v2-x`; do not change the production branch or deploy previews without an explicit request.
- Use isolated browser checks and small deterministic fixtures first. Avoid large local builds or stress runs on the user's 4 GB RAM PC.
- Test every requested mode against each fallback branch, including simulated API absence and initialization failure.
- Check representative widths around 320, 390, 640 and desktop; include Light, Dark, System, RTL Arabic and reduced motion.
- Record actual startup time, asset bytes, texture bytes, frame-time distribution, memory observations where the browser exposes reliable metrics, and context-loss recovery. Distinguish observed data from targets.
- No GitHub Actions workflow until the user authorizes final stabilization and the available quota/account is agreed.
- A mode is not marked PASS until the documented test actually ran and its evidence is recorded.

## 9. Open decisions before implementation

1. Which actual website visual scene should be the first runtime consumer? The architecture must not introduce a graphics engine without a concrete scene.
2. Should Medium remain WebGL2-first, or should the first Medium scene use Canvas 2D until a demonstrated GPU benefit exists?
3. What visual assets and animation budget are approved for Low-Remix? Establish these from a real scene, not arbitrary benchmarks.
4. What user-facing fallback notice wording should appear when High resolves to Medium or Standard?

Until these decisions are confirmed by actual scene requirements, this document remains an architecture plan. It does not claim that WebGPU, WebGL2 or any renderer has been implemented or tested.

## 10. D0 implementation — capability/state contract

**Implementation:** `assets/js/render-runtime.js`, loaded after the shared preference layer on all 12 routes.

- Reads `window.UnRenatxExperience.getPreferences()`; it does not duplicate the local-storage preference source.
- Listens to `unrenatx:preferenceschange` and `prefers-reduced-motion` changes.
- Publishes immutable state through `window.UnRenatxRenderRuntime.getState()` and `getCapabilities()`.
- Exposes `data-effective-render-mode`, `data-render-backend`, `data-render-fallback-reason` and `data-render-motion` on the document root.
- Emits `unrenatx:renderstatechange` with the resolved state.
- Reports DOM/CSS/SVG availability and labels Canvas2D, WebGL2 and WebGPU adapter support as not probed. It only reports whether the WebGPU API surface is exposed; it does not request an adapter or device.
- Keeps requested mode separate from effective mode. Medium and High resolve to Standard with reason `renderer-not-implemented`; the saved preference is preserved.

## 11. D1 implementation — Standard and Low-Remix

**Standard:** keeps the existing semantic HTML/CSS/SVG site presentation as the default. It opens no canvas, WebGL or WebGPU context.

**Low-Remix:** uses the same DOM/CSS backend with a CSS-only lightweight treatment:

- Stops continuous CSS animation and transitions.
- Reflows the home ticker into a compact static row and removes duplicated loop-only ticker items, retaining each distinct label once.
- Removes selected decorative glow/shadow/filter work.
- Removes backdrop blur on the Preferences dialog backdrop.
- Preserves text, navigation, project information, focus indicators, theme, locale, RTL and interactive controls.

No Canvas2D implementation was added because the first scene does not require one; the current visuals are already CSS/DOM-based. This avoids introducing a canvas solely to claim that a renderer exists.

The Preferences dialog now explains in all 12 languages that Standard and Low-Remix are active while Medium and High currently fall back to Standard.

## 12. D0/D1 isolated verification record

- All 12 public routes load the new runtime module after the shared preference script.
- Fresh/default Standard resolves to effective Standard and the `dom-css` backend.
- Low-Remix resolves to effective Low-Remix; the ticker becomes static and wraps rather than animating across the viewport.
- Medium and High preserve their requested values while reporting effective Standard and `renderer-not-implemented`.
- Theme and language changes do not overwrite the render-mode selection.
- A simulated reduced-motion preference is reflected in runtime state and updates live when the media query changes.
- Runtime capability reporting does not call `getContext`, `requestAdapter` or request a GPU device. Canvas2D/WebGL2 remain `not-probed`; WebGPU is reported only as API exposed/not exposed.
- No external runtime library, large asset, build step or GPU context was added.
- Isolated Chromium route checks completed without JavaScript page errors.

These checks validate the D0/D1 state contract and CSS-only behavior, not GPU hardware performance. No WebGL2/WebGPU implementation is claimed.

## 13. Remaining milestones

1. **D2 — Medium:** implemented for the Portfolio orbital scene with WebGL2, bounded pixel ratio, 30 fps cap, reduced-motion handling, visibility suspension and DOM/CSS fallback.
2. **D3 — High:** implement WebGPU only after D2 is stable and a scene justifies the additional renderer; retain WebGL2/DOM fallback.
3. **D4 — Stabilization:** gather representative performance, accessibility and physical low-memory evidence.

Production, Cloudflare settings and Actions workflows were not touched by D0/D1.


## 14. Verified D0/D1 route and preference matrix

**Source commit:** `d4e81d7eb004d0072c61f40e78e47bfbcaf5808d`  
**Browser:** isolated Chromium, 390×844 by default; responsive Low-Remix checks also at 320×844.  
**Source handling:** linked production scripts/styles were stripped from each HTML fixture; immutable development CSS/JS were injected into the page's main execution context.

- 12/12 public routes initialized the runtime with requested/effective `standard` and backend `dom-css`.
- Standard remains the default and retains the existing CSS ticker animation.
- Low-Remix resolves to `low-remix`, switches the ticker to static wrapped content, removes duplicate loop-only ticker items, and keeps all distinct ticker labels visible.
- Medium and High resolve to effective Standard with `renderer-not-implemented`; the requested preference remains stored as Medium/High.
- Standard, Low-Remix, Medium and High each survived a simulated page reload with the requested mode restored and effective mode recalculated correctly.
- Light theme and Indonesian locale selection did not alter the requested/effective render mode.
- The Preferences dialog explanation for active and fallback modes was exercised in all 12 language options; all 12 messages were distinct and the outdated C2 wording was absent.
- The reduced-motion query was emulated from no-preference → reduce → no-preference; the runtime state changed `false → true → false` accordingly.
- Capability snapshot example in this Chromium session: DOM/CSS/SVG true; Canvas2D and WebGL2 `not-probed`; WebGPU API `exposed-unverified`; WebGPU adapter `not-probed`.
- The D0 module does not call Canvas `getContext`, WebGL context creation, `navigator.gpu.requestAdapter` or `requestDevice`. This is API-surface reporting only, not a hardware-performance or GPU-adapter test.
- Page JavaScript error list was empty in the isolated route and interaction tests.

### Post-D1 accessibility scan

axe-core 4.10.3 (WCAG 2.1 A/AA and best-practice tags) scanned all 12 routes in Light and Dark themes at 390×844:

| Result | Dark | Light |
|---|---:|---:|
| Summed passing checks | 472 | 472 |
| Automated violations | 0 | 0 |
| Incomplete checks requiring human review | 25 | 25 |

Low-Remix was additionally scanned on the Home, Portfolio and Status routes, at 390×844 and 320×844, in both themes. Across the six route/width cases, it reported 246 summed passes per theme, zero automated violations per theme, and no page-level horizontal overflow. This smaller Low-Remix scan does not claim every route has been manually reviewed.

These are isolated-browser automated results, not a WCAG conformance certification, physical-device test, or GPU benchmark. No Cloudflare deployment, production change or GitHub Actions workflow was performed.


## 15. D2 — Medium WebGL2 scene

### Scene selection

The Portfolio hero orbital artwork is the first and only D2 scene. Its existing three orbital paths and nodes provide a bounded visualization of connected creative systems. Other routes retain their current DOM/CSS presentation.

Medium enhances this one scene with a procedural WebGL2 orbital field. The central identity mark and editorial labels remain semantic HTML. The original CSS orbit rings and nodes remain the fallback.

### Adapter and lifecycle

- Portfolio-only adapter: `assets/js/portfolio-renderer.js`, loaded only by `portfolio.html`.
- WebGL2 is requested only when Medium is selected on that page.
- The adapter uses a transparent WebGL2 canvas and one full-screen triangle; no image/texture downloads or third-party rendering library are required.
- Adapter methods: `initialize`, `resize`, `pause`, `resume`, `setReducedMotion`, `dispose`.
- Context loss emits `unrenatx:renderadapterfailure`; the runtime releases the adapter and returns to Standard DOM/CSS.
- If WebGL2 is absent or shader/program initialization fails, the CSS orbital artwork remains visible with a diagnostic fallback reason.
- The runtime exposes `window.UnRenatxRenderRuntime.retry()` to retry after a failure or capability change.

### Resource guardrails

- The scene is page-scoped; no WebGL context is created on routes without the portfolio scene.
- Render loop is capped at 30 fps.
- Device pixel ratio is capped at 1.25 and the drawing buffer is capped at approximately one megapixel.
- Animation pauses when the document is hidden or the scene leaves the viewport.
- Reduced motion draws one static frame and suppresses the continuous render loop.
- No GPU vendor/device identifiers, hardware memory probes or telemetry are collected.
- Standard and Low-Remix do not request WebGL2. High remains unimplemented and resolves to Standard.

### User-facing behavior

- Medium: WebGL2 orbital scene on Portfolio when supported; all other routes and unsupported browsers use Standard.
- High: not implemented; Standard fallback.
- The selected mode is preserved across fallback and reload.
- Preferences descriptions and fallback notes are updated in all twelve locales.

### Verification boundary

D2 route behavior, lazy initialization, unsupported-browser fallback, adapter lifecycle, simulated shader failure/context loss, reduced motion, visibility suspension, responsive buffer limits and axe-core checks were exercised. The isolated Chromium host reports WebGL2 unavailable. The success path was therefore exercised with a deterministic mock WebGL2 driver only: this verifies adapter orchestration and cleanup, not GLSL compilation, rendered GPU output or performance. Representative WebGL2-enabled browser and physical-device validation remain open, including the developer's low-memory PC.
