"use client";

import { useState } from "react";
import { siteConfig } from "@/siteConfig";
import { formatMoney, cn } from "@/lib/utils";

/** Standard amortized monthly payment. */
export function monthlyPayment(principal: number, aprPercent: number, months: number) {
  if (aprPercent === 0) return principal / months;
  const r = aprPercent / 100 / 12;
  return (principal * r) / (1 - Math.pow(1 + r, -months));
}

export function PaymentEstimator({ compact = false, className }: { compact?: boolean; className?: string }) {
  const f = siteConfig.financing;
  const [amount, setAmount] = useState<number>(f.defaultAmount);
  const [term, setTerm] = useState<number>(f.defaultTerm);
  const [apr, setApr] = useState<number>(f.defaultApr);

  // 0% promo only runs on the shortest term.
  const effectiveTerm = apr === 0 ? f.terms[0] : term;
  const pay = monthlyPayment(amount, apr, effectiveTerm);
  const total = pay * effectiveTerm;
  const fill = ((amount - f.minAmount) / (f.maxAmount - f.minAmount)) * 100;

  return (
    <div className={cn("on-dark grain relative overflow-hidden rounded-xl bg-navy-900 p-7 sm:p-10", className)}>
      <div aria-hidden="true" className="grain-under absolute inset-0" style={{ background: "radial-gradient(70% 80% at 100% 0%, color-mix(in srgb, var(--accent) 20%, transparent), transparent 65%)" }} />

      <p className="eyebrow text-muted">Estimated monthly payment</p>
      <p className="font-display mt-3 text-[clamp(3.6rem,9vw,6.5rem)] leading-none tracking-[-0.05em]" aria-live="polite">
        {formatMoney(pay)}
        <span className="ml-1 text-[0.25em] font-sans font-semibold tracking-normal text-muted">/mo</span>
      </p>
      <p className="mt-3 text-sm text-muted">
        {effectiveTerm} months at {apr}% APR · {formatMoney(total)} total
      </p>

      <div className="mt-9">
        <div className="flex items-baseline justify-between">
          <label htmlFor="fin-amount" className="text-sm font-semibold">Project cost</label>
          <output htmlFor="fin-amount" className="font-display text-[1.6rem] leading-none tracking-[-0.03em] tabular-nums">{formatMoney(amount)}</output>
        </div>
        <input
          id="fin-amount"
          type="range"
          className="range mt-3"
          min={f.minAmount}
          max={f.maxAmount}
          step={250}
          value={amount}
          onChange={(e) => setAmount(Number(e.target.value))}
          style={{ "--fill": `${fill}%`, "--thumb-ring": "var(--navy-900)" } as React.CSSProperties}
          aria-valuetext={formatMoney(amount)}
        />
        <div className="mt-1 flex justify-between text-xs text-muted">
          <span>{formatMoney(f.minAmount)}</span>
          <span>{formatMoney(f.maxAmount)}</span>
        </div>
      </div>

      <div className={cn("mt-8 grid gap-6", !compact && "sm:grid-cols-2")}>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Term</legend>
          <div className="flex flex-wrap gap-2">
            {f.terms.map((t) => (
              <Pill key={t} on={effectiveTerm === t} disabled={apr === 0 && t !== f.terms[0]} onClick={() => setTerm(t)}>
                {t} mo
              </Pill>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold">Rate</legend>
          <div className="flex flex-wrap gap-2">
            {f.aprs.map((a) => (
              <Pill key={a} on={apr === a} onClick={() => setApr(a)}>
                {a}% APR
              </Pill>
            ))}
          </div>
        </fieldset>
      </div>

      <p className="mt-7 text-xs leading-relaxed text-muted">
        For illustration only. 0% APR is available for {f.terms[0]} months. Subject to credit approval through {f.partner}.
      </p>
    </div>
  );
}

function Pill({ children, on, onClick, disabled }: { children: React.ReactNode; on: boolean; onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-300 disabled:opacity-30",
        on ? "border-accent bg-accent text-accent-contrast" : "border-line text-muted hover:border-accent hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}
