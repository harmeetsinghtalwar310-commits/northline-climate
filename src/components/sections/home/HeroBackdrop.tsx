"use client";

import { useEffect, useRef } from "react";

/**
 * The hero's living background: a WebGL heat-haze field that is icy on one
 * side and ember-warm on the other, with a wandering "weather front" between
 * them that follows the pointer (or drifts on its own on touch screens).
 * A 2D canvas on top draws airflow streaks: cool air sinks, warm air rises.
 *
 * `onWarmth` reports 0 (coldest) to 1 (hottest) every frame so the hero can
 * update its temperature readout without re-rendering React.
 */

const FRAG = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_warmth;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.,0.)), u.x), mix(hash(i + vec2(0.,1.)), hash(i + vec2(1.,1.)), u.x), u.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  mat2 m = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p * 2.03; a *= 0.5; }
  return v;
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res;
  vec2 p = uv; p.x *= u_res.x / u_res.y;
  float t = u_time * 0.045;
  vec2 q = vec2(fbm(p * 1.3 + vec2(0.0, t)), fbm(p * 1.3 + vec2(5.2, -t * 1.3)));
  vec2 r = vec2(fbm(p * 1.7 + 3.0 * q + vec2(1.7, 9.2) + t * 1.4), fbm(p * 1.7 + 3.0 * q + vec2(8.3, 2.8) - t));
  float f = fbm(p * 1.5 + 2.6 * r);

  // The front: everything right of it is warm. More warmth pushes it left.
  float front = mix(1.25, -0.25, u_warmth) + (q.x - 0.5) * 0.55 + (r.y - 0.5) * 0.3;
  float warm = smoothstep(front - 0.42, front + 0.42, uv.x);

  vec3 navy = vec3(0.020, 0.035, 0.078);
  vec3 ice = vec3(0.18, 0.77, 0.95);
  vec3 ember = vec3(1.0, 0.42, 0.17);
  vec3 deepIce = vec3(0.02, 0.17, 0.36);
  vec3 deepEmber = vec3(0.42, 0.09, 0.02);
  vec3 glow = mix(ice, ember, warm);
  vec3 deep = mix(deepIce, deepEmber, warm);

  // Keep the middle-left calm for the headline; let the light pool at the edges.
  float pool = smoothstep(0.15, 1.05, length((uv - vec2(0.42, 0.52)) * vec2(1.0, 1.25)));
  float ridge = pow(smoothstep(0.32, 0.9, f), 1.6);

  vec3 col = navy;
  col += deep * (0.25 + 1.25 * f) * (0.35 + 0.85 * pool);
  col += glow * ridge * 0.6 * (0.2 + pool);
  // A thin bright seam where warm meets cool.
  float seam = exp(-pow((uv.x - front) * 5.5, 2.0));
  col += mix(ice, ember, 0.5) * seam * 0.07 * f;
  // Vignette
  col *= 1.0 - 0.45 * pow(length(uv - 0.5) * 1.15, 2.4);
  // Dither to kill banding
  col += (hash(gl_FragCoord.xy + u_time) - 0.5) / 255.0 * 2.0;
  gl_FragColor = vec4(col, 1.0);
}`;

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0.0, 1.0); }`;

type P = { x: number; y: number; s: number; l: number; o: number };

export type Steer = { set: (w: number) => void };

export function HeroBackdrop({ onWarmth, steerRef }: { onWarmth?: (w: number) => void; steerRef?: React.RefObject<Steer | null> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const glCanvas = useRef<HTMLCanvasElement>(null);
  const airCanvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = wrap.current;
    const c1 = glCanvas.current;
    const c2 = airCanvas.current;
    if (!host || !c1 || !c2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const gl = c1.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    const ctx = c2.getContext("2d");

    let uTime: WebGLUniformLocation | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uWarm: WebGLUniformLocation | null = null;
    if (gl) {
      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      uTime = gl.getUniformLocation(prog, "u_time");
      uRes = gl.getUniformLocation(prog, "u_res");
      uWarm = gl.getUniformLocation(prog, "u_warmth");
      c1.style.opacity = "1";
    }

    let w = 0;
    let h = 0;
    // The noise is soft, so render the shader at reduced resolution. Big perf win.
    const glScale = coarse ? 0.4 : 0.5;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles: P[] = [];

    const resize = () => {
      w = host.clientWidth;
      h = host.clientHeight;
      c1.width = Math.max(2, Math.round(w * glScale));
      c1.height = Math.max(2, Math.round(h * glScale));
      gl?.viewport(0, 0, c1.width, c1.height);
      c2.width = Math.round(w * dpr);
      c2.height = Math.round(h * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, (w * h) / 16000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        s: 0.35 + Math.random() * 0.9,
        l: 14 + Math.random() * 46,
        o: 0.12 + Math.random() * 0.4,
      }));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    let target = 0.5;
    let warmth = 0.5;
    let pointerActive = false;
    let lastPointer = 0;
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      if (e.clientY < r.top || e.clientY > r.bottom) return;
      target = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      pointerActive = true;
      lastPointer = performance.now();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    // Direct control from the readout slider (used on touch screens).
    if (steerRef) {
      steerRef.current = {
        set: (v: number) => {
          target = Math.min(1, Math.max(0, v));
          pointerActive = true;
          lastPointer = performance.now() + 3000;
        },
      };
    }

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(host);

    let raf = 0;
    let n = 0;
    const start = performance.now();
    let prev = start;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) {
        prev = now;
        return;
      }
      const dt = Math.min(48, now - prev) / 16.67;
      prev = now;
      const time = (now - start) / 1000;

      // With no recent pointer input, the front drifts on its own.
      if (!pointerActive || now - lastPointer > 5000) {
        target = 0.5 + Math.sin(time * 0.22) * 0.34;
      }
      // Scrolling down the hero nudges everything warmer, like walking inside.
      const scrolled = Math.min(1, Math.max(0, window.scrollY / Math.max(1, h)));
      const goal = Math.min(1, Math.max(0, target + scrolled * 0.25));
      warmth += (goal - warmth) * 0.045 * dt;
      onWarmth?.(warmth);

      // The haze moves slowly, so phones redraw it every other frame.
      if (gl && (!coarse || n++ % 2 === 0)) {
        gl.uniform1f(uTime, time);
        gl.uniform2f(uRes, c1.width, c1.height);
        gl.uniform1f(uWarm, warmth);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }

      if (ctx) {
        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = "round";
        ctx.lineWidth = 1;
        const frontX = (1.25 - 1.5 * warmth) * w;
        for (const p of particles) {
          const k = Math.min(1, Math.max(0, (p.x - frontX) / (w * 0.4) + 0.5)); // 0 cool … 1 warm
          const wob = Math.sin(p.y * 0.008 + time * 0.6 + p.l) * 0.5;
          const vx = (1.2 + wob * 0.5) * p.s;
          const vy = (0.38 - 0.95 * k + Math.sin(p.x * 0.006 + time * 0.5) * 0.35) * p.s; // cool sinks, warm rises
          p.x += vx * dt;
          p.y += vy * dt;
          if (p.x - p.l > w) { p.x = -p.l; p.y = Math.random() * h; }
          if (p.y < -20) p.y = h + 20;
          if (p.y > h + 20) p.y = -20;
          const mag = Math.hypot(vx, vy) || 1;
          const r = Math.round(90 + 165 * k);
          const g = Math.round(214 - 96 * k);
          const b = Math.round(245 - 180 * k);
          const grad = ctx.createLinearGradient(p.x - (vx / mag) * p.l, p.y - (vy / mag) * p.l, p.x, p.y);
          grad.addColorStop(0, `rgba(${r},${g},${b},0)`);
          grad.addColorStop(1, `rgba(${r},${g},${b},${p.o})`);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(p.x - (vx / mag) * p.l, p.y - (vy / mag) * p.l);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();
        }
      }
    };

    if (reduced) {
      // One still frame, no loop.
      if (gl) {
        gl.uniform1f(uTime, 12);
        gl.uniform2f(uRes, c1.width, c1.height);
        gl.uniform1f(uWarm, 0.5);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      onWarmth?.(0.5);
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [onWarmth, steerRef]);

  return (
    <div ref={wrap} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {/* CSS fallback shown until WebGL paints (and if it can't). */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(70% 80% at 0% 100%, color-mix(in srgb, var(--ice-500) 34%, transparent), transparent 62%), radial-gradient(70% 80% at 100% 0%, color-mix(in srgb, var(--ember-500) 40%, transparent), transparent 62%), var(--navy-950)",
        }}
      />
      <canvas ref={glCanvas} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1400ms]" />
      <canvas ref={airCanvas} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-950 to-transparent" />
    </div>
  );
}
