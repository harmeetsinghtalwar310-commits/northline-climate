import { siteConfig } from "@/siteConfig";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";
import { ServiceAreaMap } from "@/components/sections/ServiceAreaMap";

export function AreaSection() {
  return (
    <section className="on-light grain section-y relative bg-paper-50">
      <div className="container-x">
        <SectionHeader
          eyebrow="Service area"
          title={["Close by.", { text: "All across the metro.", className: "italic-accent" }]}
          lead={`Our trucks are staged around ${siteConfig.region.name}, so help is usually less than an hour away. Pick a city to see how fast we get there.`}
        />
        <Reveal className="mt-14 lg:mt-20" y={40}>
          <ServiceAreaMap />
        </Reveal>
      </div>
    </section>
  );
}
