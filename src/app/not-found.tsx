import type { Metadata } from "next";
import { siteConfig } from "@/siteConfig";
import { Button } from "@/components/ui/Button";
import { RiseTitle } from "@/components/motion/RiseTitle";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="on-dark grain relative flex min-h-screen items-center overflow-hidden bg-navy-950 py-40">
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(60% 70% at 15% 100%, color-mix(in srgb, var(--ice-500) 30%, transparent), transparent 65%), radial-gradient(60% 70% at 85% 0%, color-mix(in srgb, var(--ember-500) 34%, transparent), transparent 65%)" }} />
      <div className="container-x text-center">
        <p className="font-display text-duality inline-block text-[clamp(7rem,26vw,20rem)] leading-[0.8] tracking-[-0.06em]">404°</p>
        <RiseTitle as="h1" className="display-lg mt-8" lines={["Well, that's not comfortable."]} />
        <p className="lead mx-auto mt-6 max-w-md">The page you're after has moved or never existed. Let's get you somewhere warmer. Or cooler. Your call.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" size="lg" magnetic>Back to home</Button>
          <Button href={siteConfig.phone.href} size="lg" variant="outline" iconLeft="phone" icon={null}>{siteConfig.phone.display}</Button>
        </div>
      </div>
    </section>
  );
}
