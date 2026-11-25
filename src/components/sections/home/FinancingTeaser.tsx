import { siteConfig } from "@/siteConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/motion/Reveal";
import { PaymentEstimator } from "@/components/sections/PaymentEstimator";

const points = [
  "0% APR for 36 months on qualifying systems",
  "Check your rate in two minutes with no impact on your credit",
  "No prepayment penalties, ever",
];

export function FinancingTeaser() {
  return (
    <section className="on-light grain section-y relative bg-paper-100">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader
            eyebrow="Financing"
            title={["Comfort now.", { text: "Pay over time.", className: "italic-accent" }]}
            lead="A new system shouldn't wait for a perfect month. Spread the cost into payments that fit your budget, often less than what the old unit wastes in energy."
          />
          <ul className="mt-9 space-y-4">
            {points.map((p, i) => (
              <Reveal as="li" key={p} delay={i * 0.07} className="flex items-start gap-3.5 text-[1.02rem]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast">
                  <Icon name="check" size={13} strokeWidth={2.6} />
                </span>
                {p}
              </Reveal>
            ))}
          </ul>
          <Reveal className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="/financing" size="lg" magnetic>
              See financing options
            </Button>
            <p className="text-sm text-muted">Through {siteConfig.financing.partner}</p>
          </Reveal>
        </div>
        <Reveal y={40}>
          <PaymentEstimator compact />
        </Reveal>
      </div>
    </section>
  );
}
