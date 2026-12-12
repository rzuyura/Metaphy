(() => {
  const root = document.documentElement;
  const allowedModes = ['standard', 'medium', 'high', 'low-remix'];
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;

  function readPreferences() {
    const api = window.UnRenatxExperience;
    if (!api || typeof api.getPreferences !== 'function') {
      return { renderMode: 'standard' };
    }

    try {
      return api.getPreferences() || { renderMode: 'standard' };
    } catch (error) {
      return { renderMode: 'standard' };
    }
  }

  function readCapabilities() {
    const hasNavigator = typeof navigator !== 'undefined';
    return Object.freeze({
      semanticDom: typeof document !== 'undefined',
      css: typeof CSS !== 'undefined',
      svg: typeof SVGSVGElement !== 'undefined',
      canvas2d: 'not-probed',
      webgl2: 'not-probed',
      webgpuApi: hasNavigator && 'gpu' in navigator ? 'exposed-unverified' : 'not-exposed',
      webgpuAdapter: 'not-probed'
    });
  }

  function resolve(requestedMode) {
    const requested = allowedModes.includes(requestedMode) ? requestedMode : 'standard';

    if (requested === 'low-remix') {
      return {
        requestedMode: requested,
        effectiveMode: 'low-remix',
        renderer: 'dom-css',
        fallbackReason: null
      };
    }

    if (requested === 'medium' || requested === 'high') {
      return {
        requestedMode: requested,
        effectiveMode: 'standard',
        renderer: 'dom-css',
        fallbackReason: 'renderer-not-implemented'
      };
    }

    return {
      requestedMode: 'standard',
      effectiveMode: 'standard',
      renderer: 'dom-css',
      fallbackReason: null
    };
  }

  let currentState = null;

  function applyRuntimeState() {
    const preference = readPreferences();
    const resolved = resolve(preference.renderMode);
    const reducedMotion = Boolean(motionQuery && motionQuery.matches);
    const capabilities = readCapabilities();

    currentState = Object.freeze({
      ...resolved,
      reducedMotion,
      capabilities
    });

    root.dataset.effectiveRenderMode = resolved.effectiveMode;
    root.dataset.renderBackend = resolved.renderer;
    root.dataset.renderFallbackReason = resolved.fallbackReason || '';
    root.dataset.renderMotion = reducedMotion ? 'reduced' : 'full';

    document.dispatchEvent(new CustomEvent('unrenatx:renderstatechange', {
      detail: currentState
    }));
  }

  document.addEventListener('unrenatx:preferenceschange', applyRuntimeState);

  if (motionQuery) {
    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', applyRuntimeState);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(applyRuntimeState);
    }
  }

  window.UnRenatxRenderRuntime = Object.freeze({
    getState() {
      return currentState;
    },
    getCapabilities() {
      return currentState ? currentState.capabilities : readCapabilities();
    }
  });

  applyRuntimeState();
})();
