"use client";

import { Button, type ButtonProps } from "@/components/ui/Button";
import { ui } from "@/lib/ui-store";

/** Opens the Instant Estimate quiz from anywhere (usable inside server components). */
export function EstimateButton({ children = "Instant Estimate", ...props }: Partial<ButtonProps>) {
  return (
    <Button variant="outline" icon="sparkle" {...props} onClick={() => ui.openEstimate()}>
      {children}
    </Button>
  );
}
