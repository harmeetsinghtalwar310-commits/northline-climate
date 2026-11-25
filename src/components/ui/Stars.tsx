import { cn } from "@/lib/utils";

export function Stars({ rating = 5, size = 16, className }: { rating?: number; size?: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-ember-400", className)} role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" opacity={i < Math.round(rating) ? 1 : 0.25}>
          <path d="m12 2.6 2.9 6 6.5.9-4.800 4.600 1.200 6.500L12 17.500l-5.800 3.100 1.200-6.500L2.600 9.500l6.500-.9L12 2.600Z" />
        </svg>
      ))}
    </span>
  );
}
