import { siteConfig } from "@/siteConfig";
import { LegalPage } from "@/components/sections/LegalPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({ title: "Privacy Policy", description: `How ${siteConfig.name} collects, uses and protects your information.`, path: "/privacy" });

export default function PrivacyPage() {
  const n = siteConfig.name;
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="January 1, 2026"
      sections={[
        { h: "The short version", p: [`${n} collects only what we need to schedule and perform your service. We never sell your information, and we never share it with anyone who doesn't need it to do that job.`] },
        { h: "What we collect", p: ["When you book service, request an estimate or contact us, we collect your name, phone number, email, service address and details about your equipment. Our website also collects basic, anonymous usage data such as pages visited and device type."] },
        { h: "How we use it", p: ["We use your information to schedule appointments, send confirmations and reminders, provide estimates, process payments and follow up on our work. With your permission we may send occasional maintenance reminders and offers. You can opt out at any time."] },
        { h: "Texts and calls", p: ["By providing your mobile number you agree to receive calls and text messages about your appointment. Message and data rates may apply. Reply STOP to any text to unsubscribe."] },
        { h: "Who we share it with", p: ["We share information only with service providers who help us run our business, such as scheduling, payment and financing partners, and only as needed. We may disclose information when required by law."] },
        { h: "Your choices", p: [`You can ask us to access, correct or delete your personal information at any time by emailing ${siteConfig.email} or calling ${siteConfig.phone.display}.`] },
      ]}
    />
  );
}
