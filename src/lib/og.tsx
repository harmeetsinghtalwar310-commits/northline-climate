import { ImageResponse } from "next/og";
import { siteConfig } from "@/siteConfig";
import { ogSize } from "@/lib/og-size";
import { tokens } from "@/design-tokens";

export { ogSize };

/** Shared Open Graph card: navy field, cool and warm glows, big headline. */
export function ogImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const c = tokens.color;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: c.paper[100],
          backgroundColor: c.navy[950],
          backgroundImage: `radial-gradient(circle at 0% 100%, ${c.ice[500]}66, transparent 48%), radial-gradient(circle at 100% 0%, ${c.ember[500]}77, transparent 50%)`,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <path d="M20 4.5A15.500 15.500 0 0 0 20 35.500" stroke={c.ice[500]} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M20 4.5A15.500 15.500 0 0 1 20 35.500" stroke={c.ember[500]} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M20 11.500v10" stroke={c.paper[100]} strokeWidth="3" strokeLinecap="round" />
            <circle cx="20" cy="26.500" r="2.2" fill={c.paper[100]} />
          </svg>
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -1 }}>{siteConfig.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: c.ember[300], fontFamily: "Arial, sans-serif", marginBottom: 22 }}>{eyebrow}</div>
          <div style={{ display: "flex", fontSize: title.length > 44 ? 68 : 92, lineHeight: 1, letterSpacing: -3, maxWidth: 1020 }}>{title}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "Arial, sans-serif", fontSize: 26 }}>
          <div style={{ display: "flex", color: `${c.paper[100]}cc` }}>
            {siteConfig.demo ? "Demo site for a fictional business" : `${siteConfig.rating.value} stars on Google · Licensed & insured · 24/7`}
          </div>
          <div style={{ display: "flex", fontWeight: 700 }}>{siteConfig.phone.display}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
