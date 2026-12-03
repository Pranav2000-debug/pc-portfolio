import { fragmentShader, vertexShader } from "./shaders";

export type WarpLens = "bulge" | "pinch" | "swirl";

export type WarpOptions = {
  warpStrength: number;
  warpScale: number;
  speed: number;
  pointerInfluence: number;
  pointerStrength: number;
  refraction: number;
  chromatic: number;
  ripple: boolean;
  idleDrift: number;
  lens: WarpLens;
};

export type WarpHooks = {
  /** Fired after the first rasterize has uploaded the glyph texture. */
  onReady?: () => void;
  /** Fired after the WebGL context is lost; the renderer has already disposed itself. */
  onLost?: () => void;
};

export type WarpRenderer = { dispose: () => void };

export const DEFAULT_WARP_OPTIONS: WarpOptions = {
  warpStrength: 0.06,
  warpScale: 1.7,
  speed: 0.55,
  pointerInfluence: 0.42,
  pointerStrength: 0.4,
  refraction: 0.018,
  chromatic: 0.35,
  ripple: true,
  idleDrift: 0.15,
  lens: "bulge",
};

const LENS: Record<WarpLens, number> = { bulge: 0, pinch: 1, swirl: 2 };
const INTRO_MS = 1600;
const BLEED = 48;

/**
 * Raw WebGL2 port of WarpText. Glyph positions are read from the h1's `.line` / `.ch` spans, so layout stays
 * CSS-driven. Returns null when WebGL2 or the shaders are unavailable (the DOM text then stays visible).
 */
export function createWarpRenderer(
  h1: HTMLElement,
  options: Partial<WarpOptions> = {},
  hooks: WarpHooks = {},
): WarpRenderer | null {
  const o: WarpOptions = { ...DEFAULT_WARP_OPTIONS, ...options };

  const canvas = document.createElement("canvas");
  Object.assign(canvas.style, {
    position: "absolute",
    inset: `-${BLEED}px`,
    width: `calc(100% + ${BLEED * 2}px)`,
    height: `calc(100% + ${BLEED * 2}px)`,
    pointerEvents: "none",
  });
  canvas.setAttribute("aria-hidden", "true");

  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: true });
  if (!gl) return null;

  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("warp: createShader failed");
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "warp: shader error");
    return shader;
  };
  const prog = gl.createProgram();
  try {
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vertexShader));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fragmentShader));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog) ?? "warp: link error");
  } catch {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return null;
  }
  gl.useProgram(prog);

  // One oversized triangle covers the viewport; uv runs 0..2 so the visible part is 0..1.
  const attr = (name: string, data: number[]) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  };
  gl.bindVertexArray(gl.createVertexArray());
  attr("position", [-1, -1, 3, -1, -1, 3]);
  attr("uv", [0, 0, 2, 0, 0, 2]);

  const locations = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!locations.has(name)) locations.set(name, gl.getUniformLocation(prog, name));
    return locations.get(name) ?? null;
  };

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  gl.uniform1i(u("uTextTexture"), 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  gl.uniform1f(u("uWarpStrength"), o.warpStrength);
  gl.uniform1f(u("uWarpScale"), o.warpScale);
  gl.uniform1f(u("uSpeed"), o.speed);
  gl.uniform1f(u("uPointerInfluence"), o.pointerInfluence);
  gl.uniform1f(u("uPointerStrength"), o.pointerStrength);
  gl.uniform1f(u("uRefraction"), o.refraction);
  gl.uniform1f(u("uChromatic"), o.chromatic);
  gl.uniform1f(u("uRipple"), o.ripple ? 1 : 0);
  gl.uniform1f(u("uLens"), LENS[o.lens] ?? 0);
  gl.uniform1f(u("uMotion"), reduce ? 0 : 1);
  gl.uniform1f(u("uBackdrop"), 0);
  gl.uniform4fv(u("uClicks"), new Float32Array(16));

  h1.appendChild(canvas);

  let textReady = false;
  let intro = reduce ? 1 : 0;
  let raf = 0;
  let last = 0;
  let visible = true;
  let disposed = false;
  let readyFired = false;

  // Paint every glyph where CSS laid it out (offsets ignore the h1's scroll transform).
  const rasterize = async () => {
    await document.fonts?.ready;
    if (disposed) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = h1.offsetWidth + BLEED * 2;
    const h = h1.offsetHeight + BLEED * 2;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u("uResolution"), canvas.width, canvas.height);

    const src = document.createElement("canvas");
    src.width = canvas.width;
    src.height = canvas.height;
    const ctx = src.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cs = getComputedStyle(h1);
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--foreground").trim() || "#fff";
    ctx.font = `700 ${cs.fontSize} ${cs.fontFamily}`;
    ctx.textBaseline = "alphabetic";
    const ascent = ctx.measureText("H").actualBoundingBoxAscent;
    for (const ch of h1.querySelectorAll<HTMLElement>(".line .ch")) {
      let x = 0;
      let y = 0;
      let el: HTMLElement | null = ch;
      while (el && el !== h1) {
        x += el.offsetLeft;
        y += el.offsetTop;
        el = el.offsetParent as HTMLElement | null;
      }
      // Each glyph box is line-height tall; centre the cap height in it.
      ctx.fillText(ch.textContent ?? "", x + BLEED, y + BLEED + (ch.offsetHeight + ascent) / 2);
    }
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    textReady = true;
    if (!readyFired) {
      readyFired = true;
      hooks.onReady?.();
    }
  };

  const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, target: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    const r = canvas.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    pointer.target = inside ? 1 : 0;
    if (inside) {
      pointer.tx = (e.clientX - r.left) / r.width;
      pointer.ty = 1 - (e.clientY - r.top) / r.height;
    }
  };
  addEventListener("pointermove", onMove, { passive: true });

  const start = performance.now();
  const frame = (now: number) => {
    const t = (now - start) / 1000;
    const dt = last ? Math.min(now - last, 50) : 16;
    last = now;
    if (textReady && intro < 1) intro = Math.min(1, intro + dt / INTRO_MS);
    const engaged = pointer.target > 0;
    const drift = o.idleDrift;
    const follow = 1 - Math.exp(-dt / (engaged ? 130 : 470));
    pointer.x += ((engaged ? pointer.tx : 0.5 + Math.sin(t * 0.33) * (0.08 + drift * 0.2)) - pointer.x) * follow;
    pointer.y += ((engaged ? pointer.ty : 0.5 + Math.cos(t * 0.27) * (0.06 + drift * 0.2)) - pointer.y) * follow;
    pointer.active += ((engaged ? 1 : drift) - pointer.active) * (1 - Math.exp(-dt / 270));
    const settle = 1 - intro;
    const s = Math.min(1, intro / 0.45);
    gl.uniform2f(u("uPointer"), pointer.x, pointer.y);
    gl.uniform1f(u("uPointerActive"), reduce ? pointer.active * 0.35 : pointer.active);
    gl.uniform1f(u("uTime"), reduce ? 0 : t);
    gl.uniform1f(u("uIntro"), settle ** 3);
    gl.uniform1f(u("uReveal"), textReady ? s * s * (3 - 2 * s) : 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = visible && !document.hidden && !disposed ? requestAnimationFrame(frame) : 0;
  };
  const wake = () => {
    if (!raf && visible && !document.hidden && !disposed) {
      last = 0;
      raf = requestAnimationFrame(frame);
    }
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  io.observe(h1);
  const ro = new ResizeObserver(() => void rasterize());
  ro.observe(h1);
  document.addEventListener("visibilitychange", wake);

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    removeEventListener("pointermove", onMove);
    document.removeEventListener("visibilitychange", wake);
    canvas.removeEventListener("webglcontextlost", onLost);
    if (!gl.isContextLost()) gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };
  function onLost(e: Event) {
    e.preventDefault();
    dispose();
    hooks.onLost?.();
  }
  canvas.addEventListener("webglcontextlost", onLost);

  void rasterize().then(wake);

  return { dispose };
}
