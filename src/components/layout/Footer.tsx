import Link from "next/link";
import { siteConfig } from "@/siteConfig";
import { services } from "@/content/services";
import { Logo } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/Icon";
import { Stars } from "@/components/ui/Stars";

export function Footer() {
  const { address, phone, hours } = siteConfig;
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark grain relative overflow-hidden bg-navy-950 pb-28 md:pb-0">
      <div className="container-x relative border-t border-line pt-16 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block">
              <Logo size={42} />
            </Link>
            <p className="mt-6 max-w-sm text-[0.98rem] leading-relaxed text-muted">{siteConfig.description}</p>
            <div className="mt-8 flex items-center gap-3">
              <Stars />
              <span className="text-sm text-muted">
                <strong className="font-semibold text-fg">{siteConfig.rating.value}</strong> from {siteConfig.rating.count.toLocaleString("en-US")} {siteConfig.rating.source} reviews
              </span>
            </div>
            <a href={phone.href} className="group mt-10 inline-block">
              <span className="eyebrow text-accent">Call or text, 24/7</span>
              <span className="font-display mt-2 block text-[clamp(2.2rem,4vw,3.4rem)] leading-none tracking-[-0.03em] transition-colors duration-300 group-hover:text-accent">
                {phone.display}
              </span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <FooterCol title="Services">
              {services.map((s) => (
                <FooterLink key={s.slug} href={`/services/${s.slug}`}>{s.name}</FooterLink>
              ))}
            </FooterCol>
            <FooterCol title="Company">
              <FooterLink href="/about">About us</FooterLink>
              <FooterLink href="/reviews">Reviews</FooterLink>
              <FooterLink href="/maintenance-plans">Maintenance plans</FooterLink>
              <FooterLink href="/financing">Financing</FooterLink>
              <FooterLink href="/blog">Resources</FooterLink>
              <FooterLink href="/book">Book service</FooterLink>
              <FooterLink href="/service-areas">Service areas</FooterLink>
            </FooterCol>
            <FooterCol title="Visit" className="col-span-2 sm:col-span-1">
              <li className="flex gap-3 text-[0.94rem] leading-relaxed text-muted">
                <Icon name="pin" size={17} className="mt-1 shrink-0 text-accent" />
                <address className="not-italic">
                  {address.street}
                  <br />
                  {address.city}, {address.state} {address.zip}
                </address>
              </li>
              <li className="flex gap-3 text-[0.94rem] leading-relaxed text-muted">
                <Icon name="clock" size={17} className="mt-1 shrink-0 text-accent" />
                <span>
                  {hours.office}
                  <br />
                  {hours.emergency}
                </span>
              </li>
              <li className="flex gap-3 text-[0.94rem] text-muted">
                <Icon name="mail" size={17} className="mt-0.5 shrink-0 text-accent" />
                <a href={`mailto:${siteConfig.email}`} className="link-underline break-all hover:text-fg">{siteConfig.email}</a>
              </li>
            </FooterCol>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="eyebrow mb-4 text-muted">Proudly serving</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.92rem] text-muted">
            {siteConfig.cities.map((c) => (
              <li key={c.slug}>
                <Link href={`/service-areas/${c.slug}`} className="link-underline hover:text-fg">{c.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="font-display text-duality pointer-events-none mt-14 select-none whitespace-nowrap text-center text-[clamp(4.5rem,21vw,23rem)] leading-[0.8] tracking-[-0.06em] opacity-90"
        >
          {siteConfig.shortName}
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-7 text-[0.82rem] text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.legalName}. {siteConfig.license}.
          </p>
          <ul className="flex gap-6">
            <li><Link href="/privacy" className="link-underline hover:text-fg">Privacy</Link></li>
            <li><Link href="/terms" className="link-underline hover:text-fg">Terms</Link></li>
            <li><Link href="/sitemap.xml" className="link-underline hover:text-fg">Sitemap</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="eyebrow mb-5 text-fg" style={{ fontFamily: "var(--font-sans)", lineHeight: 1.4 }}>{title}</h2>
      <ul className="space-y-3">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="link-underline text-[0.94rem] text-muted transition-colors hover:text-fg">{children}</Link>
    </li>
  );
}
