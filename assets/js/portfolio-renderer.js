(() => {
  const visual = document.querySelector('.pf-hero-visual');
  const canvas = document.getElementById('portfolio-gl-scene');
  if (!visual || !canvas) return;
  const vertexSource = "#version 300 es\nprecision highp float;\nout vec2 vUv;\nvoid main() {\n  vec2 corner = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));\n  vUv = corner;\n  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);\n}";
  const fragmentSource = "#version 300 es\nprecision highp float;\nin vec2 vUv;\nuniform vec2 uResolution;\nuniform float uTime;\nuniform vec3 uViolet;\nuniform vec3 uAcid;\nout vec4 outColor;\nvec2 rotatePoint(vec2 p, float angle) {\n  float c = cos(angle), s = sin(angle);\n  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);\n}\nfloat orbitLine(vec2 p, float radius, float squash, float angle, float width) {\n  vec2 q = rotatePoint(p, angle);\n  float d = abs(length(vec2(q.x, q.y / squash)) - radius);\n  return exp(-(d * d) / (width * width));\n}\nvec2 orbitPoint(float phase, float radius, float squash, float angle) {\n  return rotatePoint(vec2(cos(phase) * radius, sin(phase) * radius * squash), angle);\n}\nfloat pointGlow(vec2 p, vec2 center, float spread) {\n  vec2 d = p - center;\n  return exp(-dot(d, d) * spread);\n}\nvoid main() {\n  vec2 p = (vUv - 0.5) * vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);\n  float t = uTime;\n  float a = orbitLine(p, 0.34, 0.62, -0.48, 0.0045);\n  float b = orbitLine(p, 0.43, 0.82, 0.64, 0.0032);\n  float c = orbitLine(p, 0.49, 0.48, 1.28, 0.0024);\n  vec3 light = uViolet * (a * 0.38 + c * 0.20) + uAcid * (b * 0.25);\n  float alpha = a * 0.42 + b * 0.28 + c * 0.18;\n  for (int i = 0; i < 5; i++) {\n    float id = float(i);\n    float pa = id * 1.256637 + t * 0.20;\n    float pb = id * 1.256637 - t * 0.13 + 0.45;\n    float pc = id * 1.256637 + t * 0.09 + 1.1;\n    float ga = pointGlow(p, orbitPoint(pa, 0.34, 0.62, -0.48), 950.0);\n    float gb = pointGlow(p, orbitPoint(pb, 0.43, 0.82, 0.64), 1100.0);\n    float gc = pointGlow(p, orbitPoint(pc, 0.49, 0.48, 1.28), 1250.0);\n    light += uAcid * ga * 0.42 + uViolet * gb * 0.32 + uAcid * gc * 0.24;\n    alpha += max(ga, max(gb, gc)) * 0.30;\n  }\n  float centerShade = 1.0 - smoothstep(0.12, 0.68, length(p));\n  light *= 0.72 + centerShade * 0.28;\n  alpha = clamp(alpha, 0.0, 0.82);\n  outColor = vec4(light, alpha);\n}";
  let gl = null, program = null, vertexArray = null, uniforms = null;
  let animationFrame = 0, resizeObserver = null, intersectionObserver = null;
  let active = false, visible = true, paused = false, reducedMotion = false;
  let lastFrame = 0, startTime = 0, failureReason = null;

  function parseColor(value, fallback) {
    const input = String(value || '').trim();
    const hex = input.match(/^#([0-9a-f]{6})$/i);
    if (hex) {
      const n = parseInt(hex[1], 16);
      return new Float32Array([((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]);
    }
    const rgb = input.match(/rgba?\(\s*([0-9.]+)[, ]+\s*([0-9.]+)[, ]+\s*([0-9.]+)/i);
    if (rgb) return new Float32Array([Number(rgb[1]) / 255, Number(rgb[2]) / 255, Number(rgb[3]) / 255]);
    return new Float32Array(fallback);
  }

  function getPalette() {
    const style = getComputedStyle(document.documentElement);
    return {
      violet: parseColor(style.getPropertyValue('--violet'), [0.68, 0.58, 1]),
      acid: parseColor(style.getPropertyValue('--acid-ink'), [0.82, 0.95, 0.42])
    };
  }

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    if (!shader) throw new Error('shader-allocation-failed');
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader) || 'shader-compilation-failed';
      gl.deleteShader(shader);
      throw new Error(message);
    }
    return shader;
  }

  function createProgram() {
    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    let fs;
    try {
      fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    } catch (error) {
      gl.deleteShader(vs);
      throw error;
    }
    const next = gl.createProgram();
    if (!next) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      throw new Error('program-allocation-failed');
    }
    gl.attachShader(next, vs);
    gl.attachShader(next, fs);
    gl.linkProgram(next);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(next, gl.LINK_STATUS)) {
      const message = gl.getProgramInfoLog(next) || 'program-link-failed';
      gl.deleteProgram(next);
      throw new Error(message);
    }
    return next;
  }

  function stopLoop() {
    if (animationFrame) cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  function canAnimate() {
    return active && !paused && visible && !document.hidden && !reducedMotion;
  }

  function refreshPalette() {
    if (!gl || !program || !uniforms) return;
    const colors = getPalette();
    gl.useProgram(program);
    gl.uniform3fv(uniforms.violet, colors.violet);
    gl.uniform3fv(uniforms.acid, colors.acid);
  }

  function draw(seconds) {
    if (!gl || !program || !active) return;
    gl.useProgram(program);
    gl.bindVertexArray(vertexArray);
    gl.uniform1f(uniforms.time, reducedMotion ? 0 : seconds);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function resize() {
    if (!gl || !active) return;
    const rect = visual.getBoundingClientRect();
    const w = Math.max(1, rect.width), h = Math.max(1, rect.height);
    const budgetRatio = Math.sqrt(1000000 / (w * h));
    const ratio = Math.max(0.75, Math.min(window.devicePixelRatio || 1, 1.25, budgetRatio));
    const width = Math.max(1, Math.round(w * ratio));
    const height = Math.max(1, Math.round(h * ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    gl.viewport(0, 0, width, height);
    gl.useProgram(program);
    gl.uniform2f(uniforms.resolution, width, height);
    refreshPalette();
    draw(0);
  }

  function frame(now) {
    animationFrame = 0;
    if (!canAnimate()) return;
    if (now - lastFrame >= 33) {
      draw((now - startTime) / 1000);
      lastFrame = now;
    }
    animationFrame = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (!active) return;
    if (reducedMotion) {
      stopLoop();
      draw(0);
      return;
    }
    if (canAnimate() && !animationFrame) {
      startTime = performance.now();
      lastFrame = 0;
      draw(0);
      animationFrame = requestAnimationFrame(frame);
    }
  }

  function updateLoop() {
    if (canAnimate()) startLoop();
    else stopLoop();
  }

  function handleContextLost(event) {
    event.preventDefault();
    failureReason = 'webgl2-context-lost';
    stopLoop();
    active = false;
    document.dispatchEvent(new CustomEvent('unrenatx:renderadapterfailure', {
      detail: { rendererId: 'portfolio-orbit', reason: failureReason, capability: 'context-lost' }
    }));
  }

  function handlePreferences() {
    refreshPalette();
  }

  function handleSystemTheme() {
    try {
      if (window.UnRenatxExperience?.getPreferences().theme === 'system') refreshPalette();
    } catch (error) {
      /* Static CSS remains available if preference state cannot be read. */
    }
  }

  function cleanupResources() {
    if (gl && !gl.isContextLost()) {
      if (vertexArray) gl.deleteVertexArray(vertexArray);
      if (program) gl.deleteProgram(program);
    }
    vertexArray = null;
    program = null;
    uniforms = null;
    gl = null;
  }

  const systemThemeQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

  function dispose() {
    active = false;
    stopLoop();
    if (resizeObserver) resizeObserver.disconnect();
    if (intersectionObserver) intersectionObserver.disconnect();
    resizeObserver = null;
    intersectionObserver = null;
    document.removeEventListener('visibilitychange', updateLoop);
    document.removeEventListener('unrenatx:preferenceschange', handlePreferences);
    canvas.removeEventListener('webglcontextlost', handleContextLost);
    window.removeEventListener('resize', resize);
    if (systemThemeQuery && typeof systemThemeQuery.removeEventListener === 'function') {
      systemThemeQuery.removeEventListener('change', handleSystemTheme);
    }
    cleanupResources();
  }

  const adapter = {
    id: 'portfolio-orbit',
    initialize(options = {}) {
      if (active && gl && !gl.isContextLost()) {
        this.setReducedMotion(Boolean(options.reducedMotion));
        return { ok: true, capability: 'available' };
      }

      paused = false;
      visible = true;
      reducedMotion = Boolean(options.reducedMotion);
      failureReason = null;

      try {
        gl = canvas.getContext('webgl2', {
          alpha: true,
          antialias: false,
          depth: false,
          stencil: false,
          premultipliedAlpha: true,
          preserveDrawingBuffer: false,
          powerPreference: 'low-power'
        });
        if (!gl) return { ok: false, reason: 'webgl2-unavailable', capability: 'unavailable' };

        program = createProgram();
        vertexArray = gl.createVertexArray();
        if (!vertexArray) throw new Error('vertex-array-allocation-failed');
        gl.bindVertexArray(vertexArray);
        gl.useProgram(program);
        uniforms = {
          resolution: gl.getUniformLocation(program, 'uResolution'),
          time: gl.getUniformLocation(program, 'uTime'),
          violet: gl.getUniformLocation(program, 'uViolet'),
          acid: gl.getUniformLocation(program, 'uAcid')
        };
        if (Object.values(uniforms).some(value => value === null)) throw new Error('shader-uniform-missing');

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.disable(gl.DEPTH_TEST);
        gl.disable(gl.CULL_FACE);

        canvas.addEventListener('webglcontextlost', handleContextLost, false);
        document.addEventListener('visibilitychange', updateLoop);
        document.addEventListener('unrenatx:preferenceschange', handlePreferences);
        window.addEventListener('resize', resize, { passive: true });
        if (typeof systemThemeQuery?.addEventListener === 'function') {
          systemThemeQuery.addEventListener('change', handleSystemTheme);
        }
        if (typeof ResizeObserver === 'function') {
          resizeObserver = new ResizeObserver(resize);
          resizeObserver.observe(visual);
        }
        if (typeof IntersectionObserver === 'function') {
          intersectionObserver = new IntersectionObserver(entries => {
            visible = entries.some(entry => entry.isIntersecting && entry.intersectionRatio > 0);
            updateLoop();
          }, { threshold: 0.01 });
          intersectionObserver.observe(visual);
        }

        active = true;
        resize();
        startLoop();
        return { ok: true, capability: 'available' };
      } catch (error) {
        failureReason = 'webgl2-initialization-failed';
        dispose();
        return { ok: false, reason: failureReason, capability: 'initialization-failed' };
      }
    },
    resize,
    pause() {
      paused = true;
      updateLoop();
    },
    resume() {
      paused = false;
      updateLoop();
    },
    setReducedMotion(value) {
      reducedMotion = Boolean(value);
      if (reducedMotion) {
        stopLoop();
        draw(0);
      } else {
        updateLoop();
      }
    },
    dispose,
    getFailureReason() {
      return failureReason;
    }
  };

  window.UnRenatxRenderers = Object.freeze({
    ...(window.UnRenatxRenderers || {}),
    medium: adapter
  });
})();