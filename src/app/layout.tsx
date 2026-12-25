import type { Metadata, Viewport } from "next";
import "@/styles/globals.css";
import { fontVariables } from "@/styles/fonts";
import { tokens, tokensToCss } from "@/design-tokens";
import { siteConfig } from "@/siteConfig";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBar } from "@/components/layout/MobileBar";
import { Preloader } from "@/components/layout/Preloader";
import { Overlays } from "@/components/layout/Overlays";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { JsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";
import { businessSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Heating & Cooling in ${siteConfig.region.short}, ${siteConfig.address.state}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "HVAC",
    "AC repair",
    "furnace repair",
    "heat pump installation",
    "air conditioning",
    `${siteConfig.region.short} HVAC`,
    "24/7 emergency HVAC",
  ],
  formatDetection: { telephone: true, address: true, email: true },
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: !siteConfig.demo, follow: !siteConfig.demo },
};

export const viewport: Viewport = {
  themeColor: tokens.color.navy[950],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Skips the preloader on later page loads in the same browser session.
const introScript = `try{if(sessionStorage.getItem("nl-intro")){document.documentElement.dataset.intro="skip"}else{sessionStorage.setItem("nl-intro","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <style dangerouslySetInnerHTML={{ __html: tokensToCss() }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className={cn("on-dark", siteConfig.demo && "is-demo")}>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Overlays />
        <JsonLd data={businessSchema()} />
      </body>
    </html>
  );
}
