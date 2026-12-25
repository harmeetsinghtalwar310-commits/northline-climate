"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { estimateConfig } from "@/content/site-content";
import { siteConfig } from "@/siteConfig";
import { DemoResult, SendError } from "@/components/forms/FormNotices";
import { Honeypot } from "@/components/forms/Honeypot";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { TrustLine } from "@/components/ui/TrustLine";
import { EASE_OUT } from "@/design-tokens";
import { ui, useUi } from "@/lib/ui-store";
import { formatMoney, cn } from "@/lib/utils";
import { formatPhone, isPhone, submitLead } from "@/lib/lead";

const round = (n: number) => (n >= 1000 ? Math.round(n / 100) * 100 : Math.round(n / 10) * 10);

/** "Instant Estimate" quiz: issue, home size, system age, then a price range and lead capture. */
export function EstimateModal() {
  const { estimateOpen } = useUi();
  const [step, setStep] = useState(0);
  const [issue, setIssue] = useState<string | null>(null);
  const [size, setSize] = useState<string | null>(null);
  const [age, setAge] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [trap, setTrap] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");

  useEffect(() => {
    if (!estimateOpen) return;
    setStep(0);
    setStatus("idle");
    setError("");
  }, [estimateOpen]);

  const result = useMemo(() => {
    const i = estimateConfig.issues.find((x) => x.id === issue);
    const s = estimateConfig.sizes.find((x) => x.id === size);
    const a = estimateConfig.ages.find((x) => x.id === age);
    if (!i || !s || !a) return null;
    const low = round(i.scales ? i.low * s.factor : i.low);
    const high = round(i.scales ? i.high * s.factor : i.high * a.factor);
    const monthly = i.kind === "install" ? Math.round(((low + high) / 2) * 0.0125) : null;
    return { i, s, a, low, high, monthly, suggestReplace: i.kind === "repair" && a.replaceHint };
  }, [issue, size, age]);

  const steps = ["What's going on?", "How big is your home?", "How old is your system?", "Your estimate"];

  const pick = (setter: (v: string) => void, v: string) => {
    setter(v);
    window.setTimeout(() => setStep((s) => s + 1), 180);
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhone(phone)) return setError("Please enter a 10-digit phone number.");
    setError("");
    setStatus("sending");
    const ok = await submitLead({
      source: "instant-estimate",
      name,
      phone,
      company_website: trap,
      issue: result?.i.label,
      homeSize: result?.s.label,
      systemAge: result?.a.label,
      estimate: result ? `${formatMoney(result.low)} to ${formatMoney(result.high)}` : undefined,
    });
    setStatus(ok ? "done" : "error");
  };

  return (
    <Modal open={estimateOpen} onClose={ui.closeEstimate} label="Instant estimate" className="sm:max-w-[640px]">
      <div className="p-6 sm:p-10">
        <div className="flex items-center gap-3 pr-12">
          <span className="eyebrow text-accent">Instant estimate</span>
          <span className="text-xs tabular-nums text-muted">
            {Math.min(step + 1, 4)} / 4
          </span>
        </div>
        <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label="Estimate progress">
          <motion.div
            className="h-full rounded-full"
            style={{ background: "linear-gradient(90deg, var(--ice-500), var(--pearl), var(--ember-500))", transformOrigin: "left" }}
            animate={{ scaleX: (step + 1) / 4 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={status === "done" ? "done" : step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="mt-8"
          >
            {status === "done" ? (
              <div className="py-6 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent text-accent-contrast">
                  <Icon name="check" size={28} strokeWidth={2.2} />
                </span>
                <h2 className="display-md mt-6">Got it{name ? `, ${name.split(" ")[0]}` : ""}.</h2>
                <p className="lead mx-auto mt-4 max-w-sm">
                  A comfort advisor will call you within 15 minutes during office hours to confirm your price.
                </p>
                <DemoResult className="mx-auto mt-4 max-w-sm" />
                <Button onClick={ui.closeEstimate} variant="outline" icon={null} className="mt-8">
                  Close
                </Button>
              </div>
            ) : (
              <>
                <h2 className="display-md">{steps[step]}</h2>

                {step === 0 && (
                  <div className="mt-7 grid grid-cols-2 gap-3">
                    {estimateConfig.issues.map((o) => (
                      <Choice key={o.id} selected={issue === o.id} onClick={() => pick(setIssue, o.id)}>
                        <Icon name={o.icon} size={24} className="text-accent" />
                        <span className="mt-3 block font-semibold leading-snug">{o.label}</span>
                      </Choice>
                    ))}
                  </div>
                )}
                {step === 1 && (
                  <div className="mt-7 grid gap-3">
                    {estimateConfig.sizes.map((o) => (
                      <Choice key={o.id} row selected={size === o.id} onClick={() => pick(setSize, o.id)}>
                        <span className="font-semibold">{o.label}</span>
                      </Choice>
                    ))}
                  </div>
                )}
                {step === 2 && (
                  <div className="mt-7 grid gap-3">
                    {estimateConfig.ages.map((o) => (
                      <Choice key={o.id} row selected={age === o.id} onClick={() => pick(setAge, o.id)}>
                        <span className="font-semibold">{o.label}</span>
                      </Choice>
                    ))}
                  </div>
                )}
                {step === 3 && result && (
                  <div className="mt-6">
                    <div className="relative overflow-hidden rounded-lg border border-line p-6">
                      <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(120% 120% at 100% 0%, color-mix(in srgb, var(--a) 22%, transparent), transparent 60%)" }} />
                      <p className="relative text-sm text-muted">
                        {result.i.label} · {result.s.label}
                      </p>
                      <p className="font-display relative mt-2 text-[clamp(2.2rem,7vw,3.4rem)] leading-none tracking-[-0.04em]">
                        {formatMoney(result.low)} <span className="text-muted">to</span> {formatMoney(result.high)}
                      </p>
                      {result.monthly && (
                        <p className="relative mt-3 text-sm text-muted">
                          Or about <strong className="font-semibold text-fg">{formatMoney(result.monthly)}/mo</strong> with financing.
                        </p>
                      )}
                      {result.suggestReplace && (
                        <p className="relative mt-3 text-sm text-muted">
                          At this age it's worth pricing a replacement too. We'll bring both numbers.
                        </p>
                      )}
                    </div>
                    <form onSubmit={send} className="mt-6 grid gap-4 sm:grid-cols-2" noValidate>
                      <Field label="First name" autoComplete="given-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex" maxLength={100} />
                      <Honeypot value={trap} onChange={setTrap} />
                      <Field
                        label="Mobile number"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value))}
                        placeholder="(303) 555-0100"
                        error={error}
                        required
                      />
                      <Button type="submit" size="lg" className="sm:col-span-2" disabled={status === "sending"}>
                        {status === "sending" ? "Sending…" : "Lock in my exact price"}
                      </Button>
                      {status === "error" && <SendError className="sm:col-span-2" />}
                    </form>
                    <TrustLine className="mt-5 justify-center" />
                    <p className="mt-4 text-center text-xs text-muted">
                      Ranges are typical for {siteConfig.region.name}. Your exact price is confirmed before any work begins. By sending your number you agree to a call about this estimate.
                    </p>
                  </div>
                )}

                {step > 0 && (
                  <button type="button" onClick={() => setStep((s) => s - 1)} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-fg">
                    <Icon name="chevronLeft" size={15} /> Back
                  </button>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </Modal>
  );
}

function Choice({
  children,
  selected,
  onClick,
  row,
}: {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
  row?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "group rounded-md border p-4 text-left transition-all duration-300 ease-house hover:-translate-y-0.5 hover:border-accent",
        row && "flex items-center justify-between",
        selected ? "border-accent bg-accent/10" : "border-line bg-surface",
      )}
    >
      <span>{children}</span>
      {row && (
        <span className={cn("flex h-6 w-6 items-center justify-center rounded-full border transition-colors", selected ? "border-accent bg-accent text-accent-contrast" : "border-line text-transparent")}>
          <Icon name="check" size={12} strokeWidth={2.6} />
        </span>
      )}
    </button>
  );
}
