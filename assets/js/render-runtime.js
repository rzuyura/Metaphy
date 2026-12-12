(() => {
  const root = document.documentElement;
  const allowedModes = ['standard', 'medium', 'high', 'low-remix'];
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let currentState = null;
  let activeAdapter = null;
  let adapterBlockedReason = null;
  let webgl2Status = 'not-probed';

  function readPreferences() {
    const api = window.UnRenatxExperience;
    if (!api || typeof api.getPreferences !== 'function') return { renderMode: 'standard' };
    try { return api.getPreferences() || { renderMode: 'standard' }; }
    catch (error) { return { renderMode: 'standard' }; }
  }

  function readCapabilities() {
    const hasNavigator = typeof navigator !== 'undefined';
    return Object.freeze({
      semanticDom: typeof document !== 'undefined',
      css: typeof CSS !== 'undefined',
      svg: typeof SVGSVGElement !== 'undefined',
      canvas2d: 'not-probed',
      webgl2: webgl2Status,
      webgpuApi: hasNavigator && 'gpu' in navigator ? 'exposed-unverified' : 'not-exposed',
      webgpuAdapter: 'not-probed'
    });
  }

  function disposeActiveAdapter() {
    if (!activeAdapter) return;
    const adapter = activeAdapter;
    activeAdapter = null;
    try { adapter.dispose?.(); }
    catch (error) { /* DOM/CSS fallback is the recovery path. */ }
  }

  function standardFallback(requested, reason, reducedMotion) {
    disposeActiveAdapter();
    return {
      requestedMode: requested,
      effectiveMode: 'standard',
      renderer: 'dom-css',
      scene: null,
      fallbackReason: reason,
      reducedMotion
    };
  }

  function resolve(requestedMode, reducedMotion) {
    const requested = allowedModes.includes(requestedMode) ? requestedMode : 'standard';
    if (requested !== 'medium') {
      adapterBlockedReason = null;
      disposeActiveAdapter();
    }

    if (requested === 'low-remix') {
      return { requestedMode: requested, effectiveMode: 'low-remix', renderer: 'dom-css', scene: null, fallbackReason: null, reducedMotion };
    }

    if (requested === 'medium') {
      if (adapterBlockedReason) return standardFallback(requested, adapterBlockedReason, reducedMotion);
      const adapter = window.UnRenatxRenderers?.medium;
      if (!adapter || typeof adapter.initialize !== 'function') {
        return standardFallback(requested, 'scene-unavailable', reducedMotion);
      }

      if (activeAdapter === adapter) {
        try {
          adapter.setReducedMotion?.(reducedMotion);
          return { requestedMode: requested, effectiveMode: 'medium', renderer: 'webgl2', scene: adapter.id || 'page-scene', fallbackReason: null, reducedMotion };
        } catch (error) {
          adapterBlockedReason = 'webgl2-runtime-failed';
          webgl2Status = 'initialization-failed';
          return standardFallback(requested, adapterBlockedReason, reducedMotion);
        }
      }

      disposeActiveAdapter();
      try {
        const result = adapter.initialize({ reducedMotion });
        if (result && result.ok) {
          activeAdapter = adapter;
          webgl2Status = result.capability || 'available';
          return { requestedMode: requested, effectiveMode: 'medium', renderer: 'webgl2', scene: adapter.id || 'page-scene', fallbackReason: null, reducedMotion };
        }
        webgl2Status = result?.capability || 'unavailable';
        adapterBlockedReason = result?.reason || 'webgl2-initialization-failed';
        return standardFallback(requested, adapterBlockedReason, reducedMotion);
      } catch (error) {
        webgl2Status = 'initialization-failed';
        adapterBlockedReason = 'webgl2-initialization-failed';
        return standardFallback(requested, adapterBlockedReason, reducedMotion);
      }
    }

    if (requested === 'high') return standardFallback(requested, 'renderer-not-implemented', reducedMotion);
    return { requestedMode: 'standard', effectiveMode: 'standard', renderer: 'dom-css', scene: null, fallbackReason: null, reducedMotion };
  }

  function applyRuntimeState() {
    const preference = readPreferences();
    const reducedMotion = Boolean(motionQuery && motionQuery.matches);
    const resolved = resolve(preference.renderMode, reducedMotion);
    currentState = Object.freeze({ ...resolved, capabilities: readCapabilities() });
    root.dataset.effectiveRenderMode = resolved.effectiveMode;
    root.dataset.renderBackend = resolved.renderer;
    root.dataset.renderFallbackReason = resolved.fallbackReason || '';
    root.dataset.renderScene = resolved.scene || '';
    root.dataset.renderMotion = reducedMotion ? 'reduced' : 'full';
    document.dispatchEvent(new CustomEvent('unrenatx:renderstatechange', { detail: currentState }));
  }

  document.addEventListener('unrenatx:preferenceschange', applyRuntimeState);
  document.addEventListener('unrenatx:renderadapterfailure', event => {
    if (!activeAdapter || event.detail?.rendererId !== activeAdapter.id) return;
    adapterBlockedReason = event.detail.reason || 'renderer-context-lost';
    webgl2Status = event.detail.capability || 'context-lost';
    disposeActiveAdapter();
    applyRuntimeState();
  });

  if (motionQuery) {
    if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', applyRuntimeState);
    else if (typeof motionQuery.addListener === 'function') motionQuery.addListener(applyRuntimeState);
  }

  window.UnRenatxRenderRuntime = Object.freeze({
    getState() { return currentState; },
    getCapabilities() { return currentState ? currentState.capabilities : readCapabilities(); },
    retry() {
      adapterBlockedReason = null;
      applyRuntimeState();
      return currentState;
    }
  });

  applyRuntimeState();
})();