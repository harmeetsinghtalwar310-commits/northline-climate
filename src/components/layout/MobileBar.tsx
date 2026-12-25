"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/siteConfig";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** Sticky Call / Book / Text bar for phones. Most emergency visitors are on mobile. */
export function MobileBar() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // The home hero already has its own booking button on the first screen.
  const show = scrolled || pathname !== "/";

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 320);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  if (pathname === "/book") return null;

  return (
    <div
      className={cn(
        "on-dark fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-500 ease-house md:hidden",
        show ? "translate-y-0" : "translate-y-[130%]",
      )}
    >
      <nav
        aria-label="Quick contact"
        className="grid grid-cols-[1fr_1.25fr_1fr] gap-1.5 rounded-full border border-line bg-navy-900/90 p-1.5 shadow-[0_18px_50px_-10px_rgb(0_0_0/0.7)] backdrop-blur-xl"
      >
        <a href={siteConfig.phone.href} className="flex h-12 items-center justify-center gap-2 rounded-full text-[0.92rem] font-semibold active:bg-surface">
          <Icon name="phone" size={17} className="text-accent" />
          Call
        </a>
        <Link href="/book" className="glow-cta flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-[0.92rem] font-semibold text-accent-contrast">
          <Icon name="calendar" size={17} />
          Book
        </Link>
        <a href={siteConfig.sms.href} className="flex h-12 items-center justify-center gap-2 rounded-full text-[0.92rem] font-semibold active:bg-surface">
          <Icon name="message" size={17} className="text-accent" />
          Text
        </a>
      </nav>
    </div>
  );
}
