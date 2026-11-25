import { siteConfig } from "@/siteConfig";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

/** The three promises that sit beside every call to action. */
export function TrustLine({ className, items = siteConfig.guarantees }: { className?: string; items?: readonly string[] }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.86rem] font-medium text-muted", className)}>
      {items.map((g) => (
        <li key={g} className="flex items-center gap-2">
          <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent/15 text-accent">
            <Icon name="check" size={11} strokeWidth={2.6} />
          </span>
          {g}
        </li>
      ))}
    </ul>
  );
}
