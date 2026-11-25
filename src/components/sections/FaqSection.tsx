import { siteConfig } from "@/siteConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accordion, type QA } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Line = string | { text: string; className?: string };

/** FAQ accordion with matching FAQPage structured data. */
export function FaqSection({
  items,
  title = ["Straight answers", { text: "to fair questions.", className: "italic-accent" }],
  eyebrow = "FAQ",
  tone = "light",
  schema = true,
}: {
  items: readonly QA[];
  title?: Line[];
  eyebrow?: string;
  tone?: "light" | "dark";
  schema?: boolean;
}) {
  return (
    <section className={cn("grain section-y relative", tone === "light" ? "on-light bg-paper-50" : "on-dark bg-navy-950")}>
      <div className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader eyebrow={eyebrow} title={title} />
          <Reveal delay={0.15} className="mt-9 rounded-lg border hairline p-6">
            <p className="font-semibold">Still wondering about something?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">Talk to a real person, any time of day. No scripts, no pressure.</p>
            <Button href={siteConfig.phone.href} variant="outline" iconLeft="phone" icon={null} className="mt-5">
              {siteConfig.phone.display}
            </Button>
          </Reveal>
        </div>
        <Reveal>
          <Accordion items={items} />
        </Reveal>
      </div>
      {schema && <JsonLd data={faqSchema(items)} />}
    </section>
  );
}
