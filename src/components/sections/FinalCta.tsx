import { siteConfig } from "@/siteConfig";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { EstimateButton } from "@/components/ui/EstimateButton";
import { TrustLine } from "@/components/ui/TrustLine";

type Line = string | { text: string; className?: string };

/** The closing call to action used at the bottom of every page. */
export function FinalCta({
  title = ["Let's get you", { text: "comfortable.", className: "italic-accent text-duality" }],
  body = "Book online in two minutes or call any time. A real person answers, a certified tech shows up and the price is settled before the work starts.",
}: {
  title?: Line[];
  body?: string;
}) {
  const { offer, phone } = siteConfig;
  return (
    <section className="on-dark grain relative overflow-hidden bg-navy-950 py-[clamp(6rem,14vw,12rem)]">
      <div
        aria-hidden="true"
        className="grain-under absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 75% at 12% 100%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 68%), radial-gradient(55% 75% at 88% 100%, color-mix(in srgb, var(--ember-500) 36%, transparent), transparent 68%)",
        }}
      />
      <div className="container-x text-center">
        <Reveal y={12}>
          <p className="mx-auto mb-9 inline-flex items-center gap-2.5 rounded-full border border-line bg-navy-950/50 px-4 py-2 text-[0.82rem] font-semibold backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {offer.headline} with code {offer.code}
          </p>
        </Reveal>
        <SplitText as="h2" className="display-hero mx-auto max-w-[12ch] !text-[clamp(3rem,10vw,9.5rem)]" lines={title} />
        <Reveal delay={0.2}>
          <p className="lead mx-auto mt-9 max-w-xl">{body}</p>
        </Reveal>
        <Reveal delay={0.3} className="mt-11 flex flex-wrap items-center justify-center gap-3">
          <Button href="/book" size="lg" magnetic glow>
            Book Service
          </Button>
          <Button href={phone.href} size="lg" variant="outline" iconLeft="phone" icon={null}>
            {phone.display}
          </Button>
          <EstimateButton size="lg" variant="ghost" />
        </Reveal>
        <Reveal delay={0.4}>
          <TrustLine className="mt-10 justify-center" />
        </Reveal>
      </div>
    </section>
  );
}
