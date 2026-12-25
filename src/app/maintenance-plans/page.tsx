import { siteConfig } from "@/siteConfig";
import { planComparison, plans } from "@/content/site-content";
import { getService } from "@/content/services";
import { PageHero } from "@/components/sections/PageHero";
import { PricingTable } from "@/components/sections/PricingTable";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "HVAC Maintenance Plans | Comfort, Comfort+ & Total Care",
  description: `Two precision tune-ups a year, priority service and up to 20% off repairs. ${siteConfig.shortName} maintenance memberships from $${plans[0].monthly} a month.`,
  path: "/maintenance-plans",
});

const numbers = [
  { value: 80, suffix: "%", label: "of breakdowns are preventable with regular maintenance" },
  { value: 15, suffix: "%", label: "lower energy use from a clean, tuned system" },
  { value: 5, suffix: " yrs", label: "of extra life for well-maintained equipment" },
];

const visits: { season: string; icon: IconName; title: string; points: string[] }[] = [
  {
    season: "Spring",
    icon: "snowflake",
    title: "21-point cooling tune-up",
    points: ["Check refrigerant charge and pressures", "Clean the outdoor coil", "Test capacitors and contactors", "Clear the condensate drain", "Measure temperature split and airflow"],
  },
  {
    season: "Fall",
    icon: "flame",
    title: "24-point heating tune-up",
    points: ["Inspect the heat exchanger by camera", "Test for carbon monoxide", "Clean burners and flame sensor", "Set gas pressure for altitude", "Run a full combustion analysis"],
  },
];

export default function PlansPage() {
  const faqsMaint = [
    ...getService("maintenance")!.faqs,
    { q: "When do you schedule the tune-ups?", a: "We reach out each spring and fall to book a time that suits you, well before the busy season. Members always get first pick of the calendar." },
    { q: "I have two systems. How does pricing work?", a: "Each additional system on the same plan is half price. Many larger homes in the area have two, and we service them in a single visit." },
    { q: "Do you cover systems you didn't install?", a: "Yes. We maintain every major brand, whoever installed it. If we spot an issue from the original install, we'll tell you and show you photos." },
  ];

  return (
    <>
      <PageHero
        eyebrow="Maintenance plans"
        crumbs={[{ name: "Maintenance Plans", path: "/maintenance-plans" }]}
        title={["Small visits.", { text: "No big surprises.", className: "italic-accent text-duality" }]}
        lead="A certified tech looks after your system every spring and fall. You get priority service, lower repair bills and a home that just stays comfortable."
        aside={
          <dl className="intro-fade grid gap-6 border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0" style={{ "--d": "0.5s" } as React.CSSProperties}>
            {numbers.map((n) => (
              <div key={n.label} className="flex items-baseline gap-5">
                <dd className="font-display w-[7.5rem] shrink-0 text-[3.2rem] leading-none tracking-[-0.05em] text-accent">
                  <CountUp value={n.value} suffix={n.suffix} />
                </dd>
                <dt className="text-[0.95rem] leading-snug text-muted">{n.label}</dt>
              </div>
            ))}
          </dl>
        }
      />

      <section className="on-light grain section-y relative bg-paper-100">
        <div className="container-x">
          <PricingTable />
          <Reveal className="mt-14 flex flex-col items-center gap-4 text-center">
            <TrustLine items={["Cancel anytime", "No contracts", "Transferable if you move"]} className="justify-center" />
          </Reveal>
        </div>
      </section>

      {/* What's in a visit */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
        <div className="container-x">
          <SectionHeader
            eyebrow="What you get"
            title={["Two visits a year.", { text: "About an hour each.", className: "italic-accent" }]}
            lead="A real tune-up ends with measurements, photos and a written report. Not a sticker and a sales pitch."
          />
          <RevealGroup className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-2">
            {visits.map((v, i) => (
              <RevealItem key={v.season}>
                <div className="relative h-full overflow-hidden rounded-xl border border-line p-8 md:p-10">
                  <div aria-hidden="true" className="absolute inset-0" style={{ background: `radial-gradient(80% 70% at 100% 0%, color-mix(in srgb, var(${i === 0 ? "--ice-500" : "--ember-500"}) 22%, transparent), transparent 65%)` }} />
                  <div className="relative flex items-center justify-between">
                    <span className="eyebrow" style={{ color: `var(${i === 0 ? "--ice-400" : "--ember-400"})` }}>{v.season}</span>
                    <Icon name={v.icon} size={30} style={{ color: `var(${i === 0 ? "--ice-400" : "--ember-400"})` }} />
                  </div>
                  <h3 className="display-md relative mt-6">{v.title}</h3>
                  <ul className="relative mt-8 border-t border-line">
                    {v.points.map((p) => (
                      <li key={p} className="flex items-center gap-4 border-b border-line py-3.5 text-[1rem] text-fg/85">
                        <Icon name="check" size={15} strokeWidth={2.4} style={{ color: `var(${i === 0 ? "--ice-400" : "--ember-400"})` }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Comparison */}
      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <SectionHeader eyebrow="Compare" title={["Side by side."]} size="md" />
          <Reveal className="mt-12" y={30}>
            <div className="relative overflow-x-auto" role="region" aria-label="Plan comparison" tabIndex={0}>
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Maintenance plan comparison</caption>
              <thead>
                <tr className="border-b-2 border-navy-900">
                  <th scope="col" className="py-5 pr-4 text-sm font-semibold text-muted">What's included</th>
                  {plans.map((p) => (
                    <th key={p.id} scope="col" className="w-[19%] px-4 py-5">
                      <span className="font-display text-[1.5rem] tracking-[-0.03em]">{p.name}</span>
                      <span className="block text-sm font-normal text-muted">${p.monthly}/mo</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {planComparison.map((row) => (
                  <tr key={row.label} className="border-b hairline transition-colors hover:bg-white">
                    <th scope="row" className="py-4 pr-4 text-[0.98rem] font-medium">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`px-4 py-4 text-[0.95rem] ${i === 1 ? "bg-navy-900/[0.04]" : ""}`}>
                        {v === true ? (
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-contrast">
                            <Icon name="check" size={12} strokeWidth={2.8} />
                            <span className="sr-only">Included</span>
                          </span>
                        ) : v === false ? (
                          <span className="text-muted" aria-label="Not included">—</span>
                        ) : (
                          <span className="font-semibold">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection items={faqsMaint} eyebrow="Plan FAQ" tone="light" />
      <FinalCta title={["Join once.", { text: "Relax all year.", className: "italic-accent text-duality" }]} body={`Sign up online or call ${siteConfig.phone.display}. Your first tune-up can usually be scheduled within the week.`} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Maintenance Plans", path: "/maintenance-plans" }])} />
    </>
  );
}
