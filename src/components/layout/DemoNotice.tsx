import { siteConfig } from "@/siteConfig";

/** Thin strip above the header that says the business is fictional. Controlled by `siteConfig.demo`. */
export function DemoNotice() {
  if (!siteConfig.demo) return null;
  return (
    <p className="flex h-[var(--demo-strip)] items-center justify-center bg-paper-100 px-3 text-center text-[0.7rem] font-semibold leading-none text-navy-950 sm:text-[0.76rem]">
      Demo site. {siteConfig.shortName} and its reviews are fictional.
    </p>
  );
}
