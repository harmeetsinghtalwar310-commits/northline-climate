import type { ReactNode } from "react";
import { SplitText } from "@/components/motion/SplitText";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3 text-accent", className)}>
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

type Line = string | { text: string; className?: string };

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "left",
  size = "lg",
  as = "h2",
  className,
  children,
}: {
  eyebrow?: string;
  title: Line[];
  lead?: ReactNode;
  align?: "left" | "center";
  size?: "md" | "lg" | "xl";
  as?: "h1" | "h2" | "h3";
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("max-w-4xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && (
        <Reveal y={12}>
          <Eyebrow className={cn("mb-6", align === "center" && "justify-center")}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <SplitText
        as={as}
        lines={title}
        className={cn(size === "xl" ? "display-xl" : size === "lg" ? "display-lg" : "display-md")}
      />
      {lead && (
        <Reveal delay={0.15}>
          <p className={cn("lead mt-7 max-w-2xl", align === "center" && "mx-auto")}>{lead}</p>
        </Reveal>
      )}
      {children}
    </div>
  );
}
