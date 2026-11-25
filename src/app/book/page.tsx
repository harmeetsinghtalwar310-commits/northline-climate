import { siteConfig } from "@/siteConfig";
import { BookingForm } from "@/components/forms/BookingForm";
import { RiseTitle } from "@/components/motion/RiseTitle";
import { Stars } from "@/components/ui/Stars";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Book Service Online | Same-Day Appointments",
  description: `Book heating or cooling service with ${siteConfig.name} in about two minutes. Same-day appointments, upfront pricing and 24/7 emergency dispatch.`,
  path: "/book",
});

export default function BookPage() {
  return (
    <>
      <section className="on-dark grain relative min-h-screen overflow-hidden bg-navy-950 pb-24 pt-[9.5rem] lg:pt-[12rem]">
        <div
          aria-hidden="true"
          className="grain-under absolute inset-0"
          style={{
            background:
              "radial-gradient(50% 60% at 0% 0%, color-mix(in srgb, var(--ice-500) 22%, transparent), transparent 65%), radial-gradient(60% 70% at 100% 100%, color-mix(in srgb, var(--ember-500) 26%, transparent), transparent 65%)",
          }}
        />
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
            <div>
              <p className="intro-fade eyebrow mb-6 flex items-center gap-3 text-accent" style={{ "--d": "0s" } as React.CSSProperties}>
                <span aria-hidden="true" className="h-px w-8 bg-current" />
                Book now
              </p>
              <RiseTitle className="display-xl" lines={["Two minutes now.", { text: "Comfort by tonight.", className: "italic-accent text-duality" }]} />
            </div>
            <p className="intro-fade flex items-center gap-3 text-sm text-muted" style={{ "--d": "0.5s" } as React.CSSProperties}>
              <Stars />
              <span>
                <strong className="font-semibold text-fg">{siteConfig.rating.value}</strong> from {siteConfig.rating.count.toLocaleString("en-US")} homeowners
              </span>
            </p>
          </div>
          <div className="intro-fade" style={{ "--d": "0.55s" } as React.CSSProperties}>
            <BookingForm />
          </div>
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Book Service", path: "/book" }])} />
    </>
  );
}
