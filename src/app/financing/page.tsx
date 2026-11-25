import { siteConfig } from "@/siteConfig";
import { PageHero } from "@/components/sections/PageHero";
import { PaymentEstimator } from "@/components/sections/PaymentEstimator";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { TrustLine } from "@/components/ui/TrustLine";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "HVAC Financing | 0% APR & Low Monthly Payments",
  description: "Finance a new furnace, AC or heat pump with 0% APR for 36 months or low fixed payments for up to 10 years. Check your rate in two minutes.",
  path: "/financing",
});

const steps: { icon: IconName; title: string; body: string }[] = [
  { icon: "home", title: "Get your free estimate", body: "A comfort advisor measures your home and gives you a firm, written price. No obligation." },
  { icon: "bolt", title: "Check your rate in 2 minutes", body: "Apply on a phone or tablet at your kitchen table. Checking your rate is a soft pull and won't touch your credit score." },
  { icon: "calendar", title: "Pick your payment", body: "Choose the term that fits your budget. We usually install within the week, and your first payment is 30 days later." },
];

const options = [
  { tag: "Most popular", title: "0% APR for 36 months", body: "Equal payments, zero interest. The simplest way to spread out the cost of a new system.", fine: "On qualifying systems with approved credit." },
  { tag: "Lowest payment", title: "6.99% fixed for up to 10 years", body: "Keep the monthly number low and predictable. Pay it off early any time with no penalty.", fine: "Terms of 60, 84 or 120 months." },
  { tag: "Flexible", title: "Deferred interest for 12 months", body: "No interest if paid in full within a year. A good fit if a bonus or tax refund is on the way.", fine: "Interest accrues if not paid in full." },
];

const faqsFin = [
  { q: "Will applying affect my credit score?", a: "Checking your rate is a soft inquiry and has no effect on your score. A hard inquiry only happens if you choose to accept an offer." },
  { q: "What credit score do I need?", a: "Our lending partners approve a wide range of credit profiles. Most homeowners with a score of 640 or higher qualify for a promotional plan, and we have second-look options below that." },
  { q: "Can I pay it off early?", a: "Yes, any time, with no prepayment penalty on any plan we offer." },
  { q: "What can I finance?", a: "New systems, major repairs, ductwork, indoor air quality upgrades and water heaters. The minimum project size is $1,500." },
  { q: "How fast is approval?", a: "Most decisions come back in under a minute. You'll see your approved amount and payment options before your advisor leaves." },
  { q: "Do rebates and tax credits still apply if I finance?", a: "They do. Utility rebates and federal tax credits come to you directly, and many customers use them to pay down their balance." },
];

export default function FinancingPage() {
  return (
    <>
      <PageHero
        eyebrow="Financing"
        crumbs={[{ name: "Financing", path: "/financing" }]}
        title={["Comfort now.", { text: "Pay over time.", className: "italic-accent text-duality" }]}
        lead="A failed furnace doesn't check your calendar first. Our financing turns a big, surprise expense into a monthly payment you choose."
      >
        <div className="flex flex-wrap gap-3">
          <Button href="/book?service=new-system" size="lg" magnetic glow>Get a free estimate</Button>
          <Button href="#estimator" size="lg" variant="outline" icon="arrowDown">Estimate my payment</Button>
        </div>
        <TrustLine className="mt-7" items={["No prepayment penalty", "Soft credit check", "Decisions in 60 seconds"]} />
      </PageHero>

      {/* Estimator */}
      <section id="estimator" className="on-light grain section-y relative bg-paper-100">
        <div className="container-x grid items-start gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div className="lg:sticky lg:top-32">
            <SectionHeader
              eyebrow="Payment estimator"
              title={["See your", { text: "monthly number.", className: "italic-accent" }]}
              lead="Slide to the size of your project, pick a term and a rate. This is the same math our lenders use."
            />
            <Reveal delay={0.15} className="mt-9 rounded-lg border hairline bg-white p-6">
              <p className="flex items-center gap-3 font-semibold">
                <Icon name="leaf" size={20} className="text-accent" />
                Often cheaper than waiting
              </p>
              <p className="mt-2 text-[0.96rem] leading-relaxed text-muted">
                Replacing a 15-year-old system typically saves $40 to $70 a month in energy. For many homeowners that covers a good part of the payment.
              </p>
            </Reveal>
          </div>
          <Reveal y={40}>
            <PaymentEstimator />
          </Reveal>
        </div>
      </section>

      {/* How it works */}
      <section className="on-dark grain section-y relative overflow-hidden bg-navy-950">
        <div className="container-x">
          <SectionHeader eyebrow="How it works" title={["Three steps.", { text: "About ten minutes.", className: "italic-accent" }]} />
          <RevealGroup as="ol" className="mt-14 grid gap-6 md:grid-cols-3 lg:mt-20">
            {steps.map((s, i) => (
              <RevealItem as="li" key={s.title}>
                <div className="relative h-full overflow-hidden rounded-xl border border-line p-8">
                  <span aria-hidden="true" className="font-display absolute -right-2 -top-6 text-[9rem] leading-none tracking-[-0.06em] text-fg/[0.05]">{i + 1}</span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-contrast">
                    <Icon name={s.icon} size={24} />
                  </span>
                  <h3 className="display-sm mt-10">{s.title}</h3>
                  <p className="mt-3 text-[1rem] leading-relaxed text-muted">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Options */}
      <section className="on-light grain section-y relative bg-paper-50">
        <div className="container-x">
          <SectionHeader eyebrow="Your options" title={["Plans that fit", { text: "real budgets.", className: "italic-accent" }]} lead={`Offered through ${siteConfig.financing.partner}.`} />
          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
            {options.map((o) => (
              <RevealItem key={o.title}>
                <div className="flex h-full flex-col rounded-xl bg-white p-8 ring-1 ring-[var(--line)] transition-all duration-500 ease-house hover:-translate-y-1.5 hover:shadow-[0_40px_80px_-40px_rgb(10_18_36/0.4)]">
                  <span className="self-start rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{o.tag}</span>
                  <h3 className="display-sm mt-6">{o.title}</h3>
                  <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-muted">{o.body}</p>
                  <p className="mt-6 border-t hairline pt-4 text-xs text-muted">{o.fine}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <FaqSection items={faqsFin} eyebrow="Financing FAQ" tone="light" />
      <FinalCta title={["Start with a", { text: "free estimate.", className: "italic-accent text-duality" }]} body="No pressure and no obligation. We'll measure your home, show you options at a few price points and leave you with a written quote." />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Financing", path: "/financing" }])} />
    </>
  );
}
