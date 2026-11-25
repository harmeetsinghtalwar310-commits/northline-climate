import { createElement } from "react";
import { cn } from "@/lib/utils";

type Line = string | { text: string; className?: string };

/**
 * Above-the-fold headline reveal. Same look as <SplitText>, but pure CSS and
 * server-rendered, so the page's largest text never waits for JavaScript.
 * Timed to start as the preloader lifts.
 */
export function RiseTitle({
  lines,
  as = "h1",
  className,
}: {
  lines: Line[];
  as?: "h1" | "h2" | "p";
  className?: string;
}) {
  let i = 0;
  const normalized = lines.map((l) => (typeof l === "string" ? { text: l, className: undefined } : l));
  return createElement(
    as,
    { className, "aria-label": normalized.map((l) => l.text).join(" ") },
    normalized.map((line, li) => (
      <span key={li} className="rise-line" aria-hidden="true">
        {line.text.split(" ").map((word, wi, arr) => (
          <span key={wi} className="inline-block whitespace-pre">
            <span className={cn("rise-word", line.className)} style={{ "--i": i++ } as React.CSSProperties}>
              {word}
            </span>
            {wi < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    )),
  );
}
