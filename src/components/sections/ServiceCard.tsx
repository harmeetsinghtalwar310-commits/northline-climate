import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";
import { images } from "@/content/images";
import { Icon } from "@/components/ui/Icon";

const modeLabel = { cool: "Cooling", warm: "Heating", both: "Year-round" } as const;

export function ServiceCard({ service, index }: { service: Service; index?: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_0_rgb(10_18_36/0.06)] ring-1 ring-[var(--line)] transition-all duration-500 ease-house hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(10_18_36/0.45)]"
    >
      <div className="photo-tint relative aspect-[16/10] overflow-hidden bg-navy-800">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(120% 90% at 15% 10%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 55%), radial-gradient(120% 90% at 90% 95%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 55%)" }} />
        <Image src={images[service.image].src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="photo-grade object-cover transition-transform duration-[1200ms] ease-house group-hover:scale-[1.06]" />
        <span className="on-dark absolute left-4 top-4 z-10 rounded-full bg-navy-950/70 px-3 py-1 text-xs font-semibold text-fg backdrop-blur">
          {modeLabel[service.mode]}
        </span>
        <span className="on-dark absolute -bottom-6 left-6 z-10 flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-accent ring-4 ring-white">
          <Icon name={service.icon} size={24} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-11">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display-sm">{service.name}</h3>
          {index !== undefined && <span className="text-xs font-semibold tabular-nums text-muted">{String(index + 1).padStart(2, "0")}</span>}
        </div>
        <p className="mt-3 flex-1 text-[0.98rem] leading-relaxed text-muted">{service.summary}</p>
        <div className="mt-6 flex items-center justify-between border-t hairline pt-5">
          <span className="text-sm text-muted">
            From <strong className="font-semibold text-fg">{service.pricing.from}</strong>
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border hairline transition-all duration-500 ease-house group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
            <Icon name="arrowUpRight" size={17} />
          </span>
        </div>
      </div>
    </Link>
  );
}
