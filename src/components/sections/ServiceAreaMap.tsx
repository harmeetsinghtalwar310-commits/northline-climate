"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { siteConfig } from "@/siteConfig";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const W = 800;
const H = 720;
const PAD = 70;

/**
 * A stylized, dependency-free service-area map. Cities, highways and the shop
 * location are projected from the lat/lng values in siteConfig, so a new
 * client's map draws itself from their city list.
 */
export function ServiceAreaMap({ activeSlug, className }: { activeSlug?: string; className?: string }) {
  const { cities, mapRoads, address } = siteConfig;
  const [hover, setHover] = useState<string | null>(null);
  const current = hover ?? activeSlug ?? cities[0].slug;
  const city = cities.find((c) => c.slug === current) ?? cities[0];

  const project = useMemo(() => {
    const lats = cities.map((c) => c.lat);
    const lngs = cities.map((c) => c.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);
    const k = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180));
    const spanX = (maxLng - minLng) * k;
    const spanY = maxLat - minLat;
    const scale = Math.min((W - PAD * 2) / spanX, (H - PAD * 2) / spanY);
    const ox = (W - spanX * scale) / 2;
    const oy = (H - spanY * scale) / 2;
    return (lat: number, lng: number) => [ox + (lng - minLng) * k * scale, oy + (maxLat - lat) * scale] as const;
  }, [cities]);

  const [hx, hy] = project(address.lat, address.lng);

  const roadPath = (pts: [number, number][]) => {
    const p = pts.map(([la, ln]) => project(la, ln));
    let d = `M ${p[0][0]} ${p[0][1]}`;
    for (let i = 1; i < p.length; i++) {
      const [x0, y0] = p[i - 1];
      const [x1, y1] = p[i];
      d += ` Q ${x0} ${y0} ${(x0 + x1) / 2} ${(y0 + y1) / 2}`;
    }
    d += ` L ${p[p.length - 1][0]} ${p[p.length - 1][1]}`;
    return d;
  };

  return (
    <div className={cn("grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14", className)}>
      {/* City list */}
      <div className="order-2 lg:order-1">
        <ul className="grid grid-cols-2 border-t hairline">
          {cities.map((c) => {
            const on = c.slug === current;
            return (
              <li key={c.slug} className="border-b hairline odd:pr-4 even:pl-4">
                <Link
                  href={`/service-areas/${c.slug}`}
                  onPointerEnter={() => setHover(c.slug)}
                  onFocus={() => setHover(c.slug)}
                  className={cn("group flex items-center justify-between gap-3 py-4 transition-colors duration-300", on ? "text-accent" : "hover:text-accent")}
                >
                  <span className="flex items-center gap-3">
                    <span className={cn("h-1.5 w-1.5 rounded-full transition-all duration-300", on ? "scale-150 bg-accent" : "bg-[var(--line)]")} />
                    <span className="font-display text-[1.25rem] leading-none tracking-[-0.02em] md:text-[1.45rem]">{c.name}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap text-xs tabular-nums text-muted">~{c.responseMins} min</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-muted">
          Don't see your town? We cover most of {siteConfig.region.name}.{" "}
          <a href={siteConfig.phone.href} className="font-semibold text-fg underline underline-offset-4">Call {siteConfig.phone.display}</a> and ask.
        </p>
      </div>

      {/* Map */}
      <div className="on-dark relative order-1 overflow-hidden rounded-xl bg-navy-900 shadow-[0_40px_100px_-40px_rgb(5_9_20/0.6)] lg:order-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={`Map of the ${siteConfig.region.short} area cities we serve`}>
          <defs>
            <pattern id="map-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="1.5" cy="1.5" r="1" fill="rgb(246 243 236 / 0.07)" />
            </pattern>
            <radialGradient id="map-glow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="var(--accent)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="map-fade" x1="0" x2="1">
              <stop offset="0" stopColor="var(--ice-500)" stopOpacity="0.16" />
              <stop offset="0.6" stopColor="var(--ice-500)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width={W} height={H} fill="url(#map-dots)" />
          {/* Foothills to the west: soft contour lines */}
          <rect width={W * 0.5} height={H} fill="url(#map-fade)" />
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M ${30 + i * 26} 0 C ${90 + i * 22} ${H * 0.2}, ${-10 + i * 30} ${H * 0.42}, ${70 + i * 24} ${H * 0.6} S ${20 + i * 28} ${H * 0.88}, ${60 + i * 26} ${H}`}
              fill="none"
              stroke="rgb(246 243 236 / 0.07)"
              strokeWidth="1"
            />
          ))}
          {/* Coverage rings from the shop */}
          {[120, 220, 320].map((r) => (
            <circle key={r} cx={hx} cy={hy} r={r} fill="none" stroke="rgb(246 243 236 / 0.08)" strokeDasharray="3 7" />
          ))}
          <circle cx={hx} cy={hy} r="330" fill="url(#map-glow)" opacity="0.5" />

          {/* Highways */}
          {mapRoads.map((r) => (
            <g key={r.name}>
              <path d={roadPath(r.points)} fill="none" stroke="rgb(246 243 236 / 0.16)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
          {mapRoads.map((r) => {
            const [x, y] = project(r.points[0][0], r.points[0][1]);
            return (
              <text key={r.name} x={Math.min(W - 40, Math.max(34, x))} y={Math.min(H - 16, Math.max(20, y - 8))} fontSize="10" fontWeight="600" letterSpacing="1.5" fill="rgb(246 243 236 / 0.35)" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }}>
                {r.name}
              </text>
            );
          })}

          {/* Shop */}
          <g>
            <rect x={hx - 7} y={hy - 7} width="14" height="14" rx="3" transform={`rotate(45 ${hx} ${hy})`} fill="var(--paper-50)" />
            <text x={hx - 16} y={hy - 12} textAnchor="end" fontSize="10" fontWeight="700" letterSpacing="1.2" fill="rgb(246 243 236 / 0.6)" style={{ fontFamily: "var(--font-sans)" }}>
              OUR SHOP
            </text>
          </g>

          {/* Cities */}
          {cities.map((c) => {
            const [x, y] = project(c.lat, c.lng);
            const on = c.slug === current;
            const flip = x > W * 0.72;
            return (
              <a key={c.slug} href={`/service-areas/${c.slug}`} onPointerEnter={() => setHover(c.slug)} onFocus={() => setHover(c.slug)} aria-label={`${c.name}, about ${c.responseMins} minutes away`}>
                {on && <line x1={hx} y1={hy} x2={x} y2={y} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 5" opacity="0.8" />}
                {on && (
                  <circle cx={x} cy={y} r="9" fill="none" stroke="var(--accent)" strokeWidth="1.5" className="animate-ping-slow" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                )}
                <circle cx={x} cy={y} r="22" fill="transparent" />
                <circle cx={x} cy={y} r={on ? 7 : 4.5} fill={on ? "var(--accent)" : "rgb(246 243 236 / 0.75)"} style={{ transition: "r 300ms, fill 300ms" }} />
                <text
                  x={x + (flip ? -14 : 14)}
                  y={y + 4.5}
                  textAnchor={flip ? "end" : "start"}
                  fontSize={on ? 15 : 13}
                  fontWeight={on ? 700 : 500}
                  fill={on ? "var(--paper-50)" : "rgb(246 243 236 / 0.62)"}
                  style={{ fontFamily: "var(--font-sans)", transition: "fill 300ms" }}
                >
                  {c.name}
                </text>
              </a>
            );
          })}
        </svg>

        {/* Selected city card */}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-lg border border-line bg-navy-950/80 p-4 backdrop-blur-md sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-[300px]">
          <div>
            <p className="eyebrow text-[0.62rem] text-muted">Typical arrival</p>
            <p className="font-display mt-1 text-[1.5rem] leading-none tracking-[-0.03em]">
              {city.name} <span className="text-accent">~{city.responseMins} min</span>
            </p>
          </div>
          <Link href={`/service-areas/${city.slug}`} aria-label={`HVAC service in ${city.name}`} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast transition-transform duration-500 ease-house hover:rotate-45">
            <Icon name="arrowUpRight" size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
}
