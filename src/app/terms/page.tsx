import { siteConfig } from "@/siteConfig";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Terms of Service", description: `Terms for using the ${siteConfig.name} website and services.`, path: "/terms" });

export default function TermsPage() {
  const n = siteConfig.name;
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms"
      updated="January 1, 2026"
      sections={[
        { h: "Using this website", p: [`This website is operated by ${siteConfig.legalName}. By using it you agree to these terms. The content here is for general information and is not a substitute for an in-home evaluation by a licensed technician.`] },
        { h: "Estimates and pricing", p: ["Price ranges shown on this site, including results from the Instant Estimate tool, are typical figures for our area and are not binding quotes. Your exact price is provided in writing after a diagnosis or in-home assessment, and you approve it before any work begins."] },
        { h: "Appointments", p: ["Online requests are confirmed by phone, text or email. Arrival windows are estimates. If we miss your window, your diagnostic fee is waived."] },
        { h: "Guarantees and warranties", p: [`${n} backs repairs with a two-year warranty and new installations with a ten-year parts and labor warranty, subject to the terms on your invoice and the manufacturer's requirements, including regular maintenance.`] },
        { h: "Financing and offers", p: ["Financing is provided by third-party lenders and is subject to credit approval. Promotional offers cannot be combined, have no cash value and may change or end without notice."] },
        { h: "Contact", p: [`Questions about these terms? Email ${siteConfig.email} or call ${siteConfig.phone.display}.`] },
      ]}
    />
  );
}
