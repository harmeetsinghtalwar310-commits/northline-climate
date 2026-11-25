import { siteConfig } from "@/siteConfig";
import { reasons } from "@/content/site-content";
import { images } from "@/content/images";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Icon } from "@/components/ui/Icon";
import { TextLink } from "@/components/ui/Button";
import { MaskImage } from "@/components/motion/MaskImage";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

export function WhyUs() {
  const { stats, rating } = siteConfig;
  const figures = [
    { value: stats.yearsInBusiness, suffix: "", label: "Years serving the Front Range" },
    { value: stats.homesServed, suffix: "+", label: "Homes made comfortable" },
    { value: rating.value, decimals: 1, suffix: "★", label: `From ${rating.count.toLocaleString("en-US")} Google reviews` },
    { value: stats.responseMins, prefix: "<", suffix: " min", label: "Average emergency arrival" },
  ];

  return (
    <section className="on-light grain section-y relative overflow-hidden bg-paper-100">
      <div className="container-x">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-24">
          {/* Layered, parallaxing photography */}
          <div className="relative order-2 min-h-[460px] sm:min-h-[620px] lg:order-1 lg:min-h-[760px]">
            <MaskImage
              src={images.techAtWork.src}
              alt={images.techAtWork.alt}
              className="absolute left-0 top-0 h-[78%] w-[76%]"
              sizes="(min-width: 1024px) 36vw, 76vw"
              parallax={7}
            />
            <Parallax speed={-0.18} className="absolute bottom-0 right-0 h-[46%] w-[52%]">
              <MaskImage
                src={images.family.src}
                alt={images.family.alt}
                className="h-full w-full shadow-[0_30px_80px_-30px_rgb(5_9_20/0.5)] ring-[10px] ring-paper-100"
                sizes="(min-width: 1024px) 24vw, 52vw"
                parallax={5}
                direction="left"
              />
            </Parallax>
            <Parallax speed={0.22} className="absolute right-[4%] top-[9%]">
              <div className="on-dark flex items-center gap-3.5 rounded-lg bg-navy-900 px-5 py-4 shadow-[0_24px_60px_-20px_rgb(5_9_20/0.6)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-contrast">
                  <Icon name="shieldCheck" size={21} />
                </span>
                <span className="leading-tight">
                  <span className="font-display block text-[1.5rem] leading-none">2 years</span>
                  <span className="mt-1 block text-xs text-muted">Warranty on every repair</span>
                </span>
              </div>
            </Parallax>
          </div>

          <div className="order-1 lg:order-2 lg:pt-6">
            <SectionHeader
              eyebrow={`Why ${siteConfig.shortName}`}
              title={["Done right", "the first time.", { text: "Or we make it right.", className: "italic-accent text-duality" }]}
              lead={`We've spent ${stats.yearsInBusiness} years earning a simple reputation: we show up when we say, charge what we quote and fix it so it stays fixed.`}
            />
            <RevealGroup as="ul" className="mt-12 border-t hairline">
              {reasons.map((r, i) => (
                <RevealItem as="li" key={r.title} className="group grid grid-cols-[auto_1fr] gap-x-6 border-b hairline py-7">
                  <span className="mt-1 text-xs font-semibold tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="display-sm flex items-center gap-3">
                      {r.title}
                    </h3>
                    <p className="mt-2.5 max-w-md text-[1rem] leading-relaxed text-muted">{r.body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
            <Reveal className="mt-9">
              <TextLink href="/about">Meet the family behind the trucks</TextLink>
            </Reveal>
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 border-t hairline pt-12 lg:mt-28 lg:grid-cols-4">
          {figures.map((f, i) => (
            <Reveal key={f.label} delay={i * 0.08}>
              <div className="flex flex-col-reverse">
                <p className="mt-3 max-w-[14rem] text-[0.92rem] leading-snug text-muted">{f.label}</p>
                <p className="font-display text-[clamp(2.6rem,6vw,5.2rem)] leading-none tracking-[-0.045em]">
                  <CountUp value={f.value} decimals={f.decimals ?? 0} prefix={f.prefix ?? ""} suffix={f.suffix} />
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
