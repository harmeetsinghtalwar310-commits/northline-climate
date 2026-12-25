import { siteConfig } from "@/siteConfig";
import { cn } from "@/lib/utils";

/** The mark: a dial, half cool and half warm, with a needle pointing north. */
export function LogoMark({ size = 36, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
      <path d="M20 4.5A15.5 15.5 0 0 0 20 35.5" stroke="var(--ice-500)" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 4.5A15.5 15.5 0 0 1 20 35.5" stroke="var(--ember-500)" strokeWidth="3" strokeLinecap="round" />
      <path d="M20 11.5v10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <circle cx="20" cy="26.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, size = 36 }: { className?: string; size?: number }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.32rem] tracking-[-0.03em]" style={{ lineHeight: 1 }}>
          {first}
        </span>{" "}
        <span className="mt-[3px] text-[0.56rem] font-semibold uppercase tracking-[0.3em] opacity-70">
          {rest.join(" ")}
        </span>
      </span>
    </span>
  );
}
