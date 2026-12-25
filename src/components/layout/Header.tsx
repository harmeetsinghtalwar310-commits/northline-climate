"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/siteConfig";
import { services } from "@/content/services";
import { DemoNotice } from "@/components/layout/DemoNotice";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { EASE_OUT } from "@/design-tokens";
import { ui, useUi } from "@/lib/ui-store";
import { useDialog, useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const { menuOpen } = useUi();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    ui.setMenu(false);
    setServicesOpen(false);
  }, [pathname]);

  useScrollLock(menuOpen);
  useDialog(menuRef, menuOpen, () => ui.setMenu(false));

  const openServices = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };
  const closeServices = () => {
    closeTimer.current = window.setTimeout(() => setServicesOpen(false), 140);
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[300] -translate-y-24 rounded-full bg-paper-100 px-5 py-3 text-sm font-semibold text-navy-950 transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <header className="on-dark fixed inset-x-0 top-0 z-50">
        <DemoNotice />
        {/* 24/7 emergency banner */}
        <div
          className={cn(
            "grid overflow-hidden bg-ember-700 text-white transition-[grid-template-rows] duration-500 ease-house",
            scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]",
          )}
        >
          <div className="min-h-0">
            <a
              href={siteConfig.phone.href}
              className="container-x flex h-9 items-center justify-center gap-3 text-[0.8rem] font-medium"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-white" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              <span>
                <strong className="font-semibold">24/7 emergency service.</strong>
                <span className="hidden sm:inline"> No heat or no AC? A real person answers right now.</span>
              </span>
              <span className="font-semibold underline decoration-white/50 underline-offset-4">{siteConfig.phone.display}</span>
            </a>
          </div>
        </div>

        <div
          className={cn(
            "border-b transition-[background-color,border-color,backdrop-filter] duration-500",
            scrolled || servicesOpen
              ? "border-line bg-navy-950/80 backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <div className="container-x flex h-[68px] items-center justify-between gap-6 lg:h-[76px]">
            <Link href="/" aria-label={`${siteConfig.name} home`} className="shrink-0 text-fg">
              <Logo />
            </Link>

            <nav aria-label="Main" className="hidden xl:block">
              <ul className="flex items-center gap-1">
                {siteConfig.nav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  const isServices = item.href === "/services";
                  return (
                    <li
                      key={item.href}
                      onMouseEnter={isServices ? openServices : undefined}
                      onMouseLeave={isServices ? closeServices : undefined}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        aria-expanded={isServices ? servicesOpen : undefined}
                        onFocus={isServices ? openServices : undefined}
                        onBlur={isServices ? closeServices : undefined}
                        onKeyDown={(e) => e.key === "Escape" && setServicesOpen(false)}
                        className={cn(
                          "group relative flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors duration-300",
                          active ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        {item.label}
                        {isServices && (
                          <Icon
                            name="chevronDown"
                            size={13}
                            strokeWidth={2}
                            className={cn("transition-transform duration-300", servicesOpen && "rotate-180")}
                          />
                        )}
                        <span
                          aria-hidden="true"
                          className={cn(
                            "absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ease-house",
                            active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                          )}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={siteConfig.phone.href}
                className="group hidden items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-colors hover:bg-surface md:flex"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-accent transition-colors group-hover:border-accent">
                  <Icon name="phone" size={16} />
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-muted">Call 24/7</span>
                  <span className="text-[0.98rem] font-semibold tabular-nums">{siteConfig.phone.display}</span>
                </span>
              </a>
              <div className="hidden sm:block">
                <Button href="/book" size="sm" glow className="lg:h-11 lg:px-5">
                  Book Service
                </Button>
              </div>
              <a
                href={siteConfig.phone.href}
                aria-label={`Call ${siteConfig.phone.display}`}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-accent md:hidden"
              >
                <Icon name="phone" size={18} />
              </a>
              <button
                type="button"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                onClick={() => ui.setMenu(!menuOpen)}
                className="relative flex h-11 w-11 items-center justify-center rounded-full border border-line xl:hidden"
              >
                <span className={cn("absolute h-[1.5px] w-[18px] bg-current transition-transform duration-500 ease-house", menuOpen ? "rotate-45" : "-translate-y-[4px]")} />
                <span className={cn("absolute h-[1.5px] w-[18px] bg-current transition-transform duration-500 ease-house", menuOpen ? "-rotate-45" : "translate-y-[4px]")} />
              </button>
            </div>
          </div>

          {/* Services mega menu */}
          <AnimatePresence>
            {servicesOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="hidden overflow-hidden xl:block"
                onMouseEnter={openServices}
                onMouseLeave={closeServices}
              >
                <div className="container-x grid grid-cols-[1fr_300px] gap-10 pb-10 pt-4">
                  <ul className="grid grid-cols-3 gap-x-4 gap-y-1">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${s.slug}`}
                          onFocus={openServices}
                          onBlur={closeServices}
                          className="group flex items-start gap-4 rounded-md p-3.5 transition-colors duration-300 hover:bg-surface"
                        >
                          <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
                            <Icon name={s.icon} size={19} />
                          </span>
                          <span>
                            <span className="block font-semibold">{s.name}</span>
                            <span className="mt-0.5 block text-[0.84rem] leading-snug text-muted line-clamp-2">{s.summary}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-lg border border-line p-6">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-70"
                      style={{ background: "radial-gradient(120% 100% at 100% 0%, color-mix(in srgb, var(--a) 28%, transparent), transparent 60%)" }}
                    />
                    <div className="relative">
                      <p className="eyebrow text-accent">Not sure what's wrong?</p>
                      <p className="font-display mt-3 text-[1.5rem] leading-[1.1]">Get a price range in 30 seconds.</p>
                    </div>
                    <Button onClick={() => { setServicesOpen(false); ui.openEstimate(); }} variant="outline" size="sm" className="relative mt-8 self-start">
                      Instant Estimate
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-navy-950 pt-28 xl:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            data-lenis-prevent
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(80% 50% at 0% 100%, color-mix(in srgb, var(--ice-500) 22%, transparent), transparent 70%), radial-gradient(80% 50% at 100% 100%, color-mix(in srgb, var(--ember-500) 26%, transparent), transparent 70%)",
              }}
            />
            <nav aria-label="Mobile" className="container-x relative flex-1">
              <ul>
                {[{ label: "Home", href: "/" }, ...siteConfig.nav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.15 + i * 0.045 }}
                    className="border-b border-line"
                  >
                    <Link href={item.href} className="flex items-center justify-between py-4 font-display text-[2rem] leading-none tracking-[-0.03em]">
                      {item.label}
                      <Icon name="arrowUpRight" size={22} className="text-accent" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="container-x relative grid grid-cols-2 gap-3 pb-10 pt-8"
            >
              <Button href={siteConfig.phone.href} variant="outline" iconLeft="phone" icon={null}>
                Call now
              </Button>
              <Button href="/book">Book Service</Button>
              <button type="button" onClick={() => ui.openEstimate()} className="col-span-2 py-3 text-center text-sm font-semibold text-muted underline underline-offset-4">
                Get an instant estimate
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
