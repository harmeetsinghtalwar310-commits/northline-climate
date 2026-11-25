"use client";

import { useCallback, useRef, useState } from "react";
import { tokens } from "@/design-tokens";
import { modeFor, setTemperature, useTemperature, type Mode } from "@/lib/temperature";
import { cn } from "@/lib/utils";

const { min: MIN, max: MAX } = tokens.temperature;
const START = 135; // degrees, bottom-left
const SWEEP = 270;
const TICKS = (MAX - MIN) * 2; // a tick every half degree

const rad = (deg: number) => (deg * Math.PI) / 180;
const polar = (r: number, deg: number) => [200 + r * Math.cos(rad(deg)), 200 + r * Math.sin(rad(deg))] as const;
const angleFor = (v: number) => START + ((v - MIN) / (MAX - MIN)) * SWEEP;

const label: Record<Mode, string> = { cold: "Too cold", right: "Just right", hot: "Too hot" };

/**
 * The thermostat. Drag it (or use the arrow keys) and the whole site's accent
 * color follows, from icy cyan through neutral to ember orange.
 */
export function Thermostat({ className }: { className?: string }) {
  const temp = useTemperature();
  const mode = modeFor(temp);
  const ref = useRef<HTMLDivElement>(null);
  const [grabbing, setGrabbing] = useState(false);
  const [touched, setTouched] = useState(false);

  const fromPointer = useCallback((e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let a = (Math.atan2(dy, dx) * 180) / Math.PI; // -180…180, 0 = east
    if (a < 90) a += 360; // 90…450 so the sweep (135…405) is continuous
    // In the dead zone at the bottom, snap to the nearer end.
    const clamped = a < START ? (a < 112.5 ? START + SWEEP : START) : Math.min(a, START + SWEEP);
    const next = Math.round(MIN + ((clamped - START) / SWEEP) * (MAX - MIN));
    if (next !== temp) {
      setTemperature(next);
      if ("vibrate" in navigator) navigator.vibrate?.(4);
    }
  }, [temp]);

  const onKey = (e: React.KeyboardEvent) => {
    const step: Record<string, number> = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 4, PageDown: -4 };
    if (e.key in step) {
      e.preventDefault();
      setTouched(true);
      setTemperature(temp + step[e.key]);
    } else if (e.key === "Home") {
      e.preventDefault();
      setTemperature(MIN);
    } else if (e.key === "End") {
      e.preventDefault();
      setTemperature(MAX);
    }
  };

  const angle = angleFor(temp);
  const [kx, ky] = polar(158, angle);
  const arc = (r: number, a0: number, a1: number) => {
    const [x0, y0] = polar(r, a0);
    const [x1, y1] = polar(r, a1);
    return `M ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
  };

  return (
    <div className={cn("relative mx-auto aspect-square w-full max-w-[520px] select-none", className)}>
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute -inset-[18%] rounded-full opacity-80 blur-3xl transition-[background] duration-500"
        style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 38%, transparent), transparent)" }}
      />

      <div
        ref={ref}
        role="slider"
        tabIndex={0}
        aria-label="Thermostat. Set how your home feels."
        aria-valuemin={MIN}
        aria-valuemax={MAX}
        aria-valuenow={temp}
        aria-valuetext={`${temp} degrees. ${label[mode]}.`}
        data-cursor="Drag"
        onKeyDown={onKey}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setGrabbing(true);
          setTouched(true);
          fromPointer(e);
        }}
        onPointerMove={(e) => grabbing && fromPointer(e)}
        onPointerUp={() => setGrabbing(false)}
        onPointerCancel={() => setGrabbing(false)}
        className={cn(
          "relative h-full w-full touch-none rounded-full outline-offset-8 transition-transform duration-300 ease-house",
          grabbing ? "scale-[0.985] cursor-grabbing" : "cursor-grab",
        )}
      >
        <svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" aria-hidden="true">
          <defs>
            <linearGradient id="t-scale" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--ice-500)" />
              <stop offset="0.5" stopColor="var(--pearl)" />
              <stop offset="1" stopColor="var(--ember-500)" />
            </linearGradient>
            <radialGradient id="t-bezel" cx="0.35" cy="0.25" r="0.95">
              <stop offset="0" stopColor="#22335f" />
              <stop offset="0.55" stopColor="#0d1730" />
              <stop offset="1" stopColor="#060b18" />
            </radialGradient>
            <radialGradient id="t-face" cx="0.4" cy="0.3" r="0.9">
              <stop offset="0" stopColor="#15213f" />
              <stop offset="1" stopColor="#070c1a" />
            </radialGradient>
            <filter id="t-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="18" stdDeviation="22" floodColor="#000" floodOpacity="0.55" />
            </filter>
            <filter id="t-knob" x="-80%" y="-80%" width="260%" height="260%">
              <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#000" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* Bezel */}
          <circle cx="200" cy="200" r="196" fill="url(#t-bezel)" filter="url(#t-shadow)" />
          <circle cx="200" cy="200" r="195.500" fill="none" stroke="rgb(255 255 255 / 0.14)" />
          <circle cx="200" cy="200" r="184" fill="none" stroke="rgb(0 0 0 / 0.5)" strokeWidth="1.5" />

          {/* Scale: faint full sweep + lit portion up to the current value */}
          <path d={arc(176, START, START + SWEEP)} fill="none" stroke="url(#t-scale)" strokeOpacity="0.16" strokeWidth="2" strokeLinecap="round" />
          <path d={arc(176, START, Math.max(START + 0.01, angle))} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />

          {/* Ticks */}
          {Array.from({ length: TICKS + 1 }).map((_, i) => {
            const v = MIN + i / 2;
            const a = angleFor(v);
            const major = i % 8 === 0;
            const whole = i % 2 === 0;
            const [x0, y0] = polar(major ? 141 : whole ? 147 : 151, a);
            const [x1, y1] = polar(165, a);
            const lit = v <= temp;
            return (
              <line
                key={i}
                x1={x0}
                y1={y0}
                x2={x1}
                y2={y1}
                stroke={lit ? "var(--accent)" : "rgb(246 243 236 / 0.2)"}
                strokeWidth={major ? 2.2 : 1.2}
                strokeLinecap="round"
                opacity={lit ? (whole ? 1 : 0.6) : 1}
              />
            );
          })}

          {/* Scale numbers */}
          {[60, 64, 68, 72, 76, 80, 84].map((v) => {
            const [x, y] = polar(124, angleFor(v));
            return (
              <text key={v} x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="600" fill="rgb(246 243 236 / 0.45)" style={{ fontFamily: "var(--font-sans)" }}>
                {v}
              </text>
            );
          })}

          {/* Face */}
          <circle cx="200" cy="200" r="104" fill="url(#t-face)" stroke="rgb(255 255 255 / 0.08)" />
          <circle cx="200" cy="200" r="104" fill="none" stroke="var(--accent)" strokeOpacity="0.5" strokeWidth="1" />

          {/* Knob */}
          <g filter="url(#t-knob)">
            <circle cx={kx} cy={ky} r={grabbing ? 17 : 15} fill="var(--paper-50)" style={{ transition: "r 200ms" }} />
            <circle cx={kx} cy={ky} r="6" fill="var(--accent)" />
          </g>
          {!touched && (
            <circle cx={kx} cy={ky} r="15" fill="none" stroke="var(--paper-50)" strokeWidth="1.5" className="origin-center animate-ping-slow" style={{ transformBox: "fill-box" }} />
          )}
        </svg>

        {/* Readout */}
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="eyebrow text-[0.62rem] text-muted">Your home feels</p>
          <p className="font-display mt-1 text-[clamp(3.6rem,17vw,6.2rem)] leading-none tracking-[-0.05em] tabular-nums text-fg">
            {temp}
            <span className="text-accent">°</span>
          </p>
          <p className="mt-1 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-accent" aria-live="polite">
            {label[mode]}
          </p>
        </div>
      </div>
    </div>
  );
}
