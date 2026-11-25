import { siteConfig } from "@/siteConfig";
import { Icon, type IconName } from "@/components/ui/Icon";

const icons: IconName[] = ["shieldCheck", "star", "award", "clock", "users"];

function Item({ label, detail, icon }: { label: string; detail: string; icon: IconName }) {
  return (
    <div className="flex shrink-0 items-center gap-3.5 px-6 lg:px-0">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-accent">
        <Icon name={icon} size={19} />
      </span>
      <span className="leading-tight">
        <span className="block whitespace-nowrap text-[0.95rem] font-semibold">{label}</span>
        <span className="block whitespace-nowrap text-[0.8rem] text-muted">{detail}</span>
      </span>
    </div>
  );
}

/** Licensed, insured, 4.9 stars, BBB A+, 24/7. A grid on desktop, a marquee on phones. */
export function TrustBar() {
  const items = siteConfig.trustBar;
  return (
    <section aria-label="Why homeowners trust us" className="on-dark relative border-y border-line bg-navy-950 py-6">
      <ul className="container-x hidden grid-cols-5 gap-6 lg:grid">
        {items.map((t, i) => (
          <li key={t.label}>
            <Item {...t} icon={icons[i % icons.length]} />
          </li>
        ))}
      </ul>
      <div className="overflow-hidden lg:hidden" style={{ maskImage: "linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)" }}>
        <div className="flex w-max animate-marquee">
          {[0, 1].map((dup) => (
            <ul key={dup} className="flex" aria-hidden={dup === 1}>
              {items.map((t, i) => (
                <li key={t.label}>
                  <Item {...t} icon={icons[i % icons.length]} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
