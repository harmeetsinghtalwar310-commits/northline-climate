import { siteConfig } from "@/siteConfig";
import { cn } from "@/lib/utils";

/** Shown when a lead could not be sent, so the visitor knows to try another way. */
export function SendError({ className }: { className?: string }) {
  return (
    <p role="alert" className={cn("rounded-lg bg-ember-500/10 p-4 text-sm font-medium text-accent", className)}>
      Something went wrong sending your request. Please try again or call {siteConfig.phone.display}.
    </p>
  );
}

/** Follows every success message while the site is a demo. */
export function DemoResult({ className }: { className?: string }) {
  if (!siteConfig.demo) return null;
  return (
    <p className={cn("text-sm text-muted", className)}>
      This is a demo, so your details were checked and then discarded. Nobody will contact you.
    </p>
  );
}
