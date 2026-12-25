"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig } from "@/siteConfig";
import { bookingServices, homeTypes, systemAges, timeWindows, urgencyOptions } from "@/content/site-content";
import { DemoResult, SendError } from "@/components/forms/FormNotices";
import { Honeypot } from "@/components/forms/Honeypot";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Icon } from "@/components/ui/Icon";
import { EASE_OUT } from "@/design-tokens";
import { formatPhone, isEmail, isPhone, submitLead } from "@/lib/lead";
import { cn } from "@/lib/utils";

const STEPS = ["Service", "Urgency", "Your home", "Time", "Contact"] as const;

// Deep links like /book?service=ac-repair preselect the first step.
const slugToService: Record<string, string> = {
  "ac-repair": "cooling-repair",
  "cooling-repair": "cooling-repair",
  "furnace-repair": "heating-repair",
  "heating-repair": "heating-repair",
  maintenance: "tune-up",
  "ac-installation": "new-system",
  "heat-pumps": "new-system",
  "ductless-mini-splits": "new-system",
  "new-system": "new-system",
  "indoor-air-quality": "air-quality",
  "duct-cleaning": "air-quality",
  "commercial-hvac": "other",
};

type Data = {
  service: string;
  urgency: string;
  homeType: string;
  systemAge: string;
  zip: string;
  notes: string;
  day: string;
  window: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  company_website: string; // honeypot
};

const empty: Data = {
  service: "", urgency: "", homeType: "", systemAge: "", zip: "", notes: "",
  day: "", window: "", name: "", phone: "", email: "", address: "", company_website: "",
};

export function BookingForm() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Data, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [days, setDays] = useState<{ id: string; dow: string; date: string }[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    setData((d) => ({ ...d, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  // Preselect from the URL.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = params.get("service");
    const plan = params.get("plan");
    if (s && slugToService[s]) setData((d) => ({ ...d, service: slugToService[s] }));
    if (plan) setData((d) => ({ ...d, service: "tune-up", notes: `Interested in the ${plan.replace("-", " ")} maintenance plan.` }));
  }, []);

  // Build the next six bookable days on the client (avoids server/client date mismatch).
  useEffect(() => {
    const out: { id: string; dow: string; date: string }[] = [];
    const d = new Date();
    while (out.length < 6) {
      if (d.getDay() !== 0) {
        out.push({
          id: d.toISOString().slice(0, 10),
          dow: out.length === 0 && d.toDateString() === new Date().toDateString() ? "Today" : d.toLocaleDateString("en-US", { weekday: "short" }),
          date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        });
      }
      d.setDate(d.getDate() + 1);
    }
    setDays(out);
  }, []);

  const emergency = data.urgency === "emergency";

  const validate = (s: number) => {
    const e: Partial<Record<keyof Data, string>> = {};
    if (s === 0 && !data.service) e.service = "Pick the option that fits best.";
    if (s === 1 && !data.urgency) e.urgency = "Let us know how soon you need us.";
    if (s === 2) {
      if (!data.homeType) e.homeType = "Choose a property type.";
      if (!/^\d{5}$/.test(data.zip)) e.zip = "Enter a 5-digit ZIP code.";
    }
    if (s === 3 && !emergency) {
      if (!data.day) e.day = "Choose a day.";
      if (!data.window) e.window = "Choose an arrival window.";
    }
    if (s === 4) {
      if (data.name.trim().length < 2) e.name = "Please enter your name.";
      if (!isPhone(data.phone)) e.phone = "Enter a 10-digit phone number.";
      if (data.email && !isEmail(data.email)) e.email = "That email doesn't look right.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const go = (next: number) => {
    setDir(next > step ? 1 : -1);
    setStep(next);
    window.setTimeout(() => heading.current?.focus(), 50);
  };

  const next = () => validate(step) && go(step + 1);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) return next();
    if (!validate(4)) return;
    setStatus("sending");
    const ok = await submitLead({ source: "booking-form", ...data });
    setStatus(ok ? "done" : "error");
  };

  const summary = useMemo(() => {
    const svc = bookingServices.find((s) => s.id === data.service)?.label;
    const urg = urgencyOptions.find((u) => u.id === data.urgency)?.label;
    const day = days.find((d) => d.id === data.day);
    return [
      { label: "Service", value: svc },
      { label: "Urgency", value: urg },
      { label: "Home", value: [data.homeType, data.zip].filter(Boolean).join(" · ") || undefined },
      { label: "Arrival", value: emergency ? "As soon as possible" : day && data.window ? `${day.dow} ${day.date}, ${data.window}` : undefined },
    ];
  }, [data, days, emergency]);

  const titles = [
    "What can we help with?",
    "How soon do you need us?",
    "Tell us about your home.",
    emergency ? "We're on it." : "Pick a time that works.",
    "Where should we confirm?",
  ];

  if (status === "done") return <Success name={data.name} emergency={emergency} summary={summary} />;

  return (
    <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      {/* Summary rail */}
      <aside className="order-2 lg:order-1">
        <div className="lg:sticky lg:top-32">
          <h2 className="eyebrow text-accent" style={{ fontFamily: "var(--font-sans)", lineHeight: 1.4 }}>Your visit</h2>
          <dl className="mt-5 border-t border-line">
            {summary.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="text-sm text-muted">{s.label}</dt>
                <dd className={cn("text-right text-[0.98rem] font-semibold", !s.value && "font-normal text-muted/60")}>{s.value ?? "Not set yet"}</dd>
              </div>
            ))}
          </dl>
          <ul className="mt-8 space-y-3.5 text-[0.95rem] text-muted">
            {[
              ["dollar", "$89 diagnostic, waived when we do the repair"],
              ["shieldCheck", "Upfront price. No overtime charges. 100% satisfaction."],
              ["message", "Text alert with your tech's photo before arrival"],
            ].map(([icon, text]) => (
              <li key={text} className="flex items-start gap-3">
                <Icon name={icon as "dollar"} size={18} className="mt-0.5 shrink-0 text-accent" />
                {text}
              </li>
            ))}
          </ul>
          <a href={siteConfig.phone.href} className="group mt-9 flex items-center gap-4 rounded-xl border border-line p-5 transition-colors hover:border-accent">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-contrast">
              <Icon name="phone" size={20} />
            </span>
            <span className="leading-tight">
              <span className="block text-sm text-muted">Rather talk to a person?</span>
              <span className="font-display mt-1 block text-[1.5rem] tracking-[-0.03em]">{siteConfig.phone.display}</span>
            </span>
          </a>
        </div>
      </aside>

      {/* Form card */}
      <form onSubmit={submit} noValidate className="on-light order-1 rounded-xl bg-paper-50 p-6 shadow-[0_50px_120px_-40px_rgb(0_0_0/0.7)] sm:p-10 lg:order-2">
        {/* Progress */}
        <div aria-hidden="true" className="flex gap-1.5">
          {STEPS.map((s, i) => (
            <div key={s} className="h-1 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
              <motion.div className="h-full origin-left bg-accent" initial={false} animate={{ scaleX: i <= step ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE_OUT }} />
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-muted" role="status">
          <span className="uppercase tracking-[0.16em]">Step {step + 1} of {STEPS.length} · {STEPS[step]}</span>
          <span>{step < 4 ? `About ${Math.max(1, 2 - Math.floor(step / 2))} min left` : "Last step"}</span>
        </div>

        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 36 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -36 }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            className="mt-8 min-h-[360px]"
          >
            <h2 ref={heading} tabIndex={-1} className="display-md outline-none">{titles[step]}</h2>

            {step === 0 && (
              <fieldset className="mt-8">
                <legend className="sr-only">Service type</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {bookingServices.map((o) => (
                    <Option key={o.id} name="service" selected={data.service === o.id} onSelect={() => set("service", o.id)} onPick={() => window.setTimeout(() => go(1), 220)}>
                      <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors duration-300", data.service === o.id ? "bg-accent text-accent-contrast" : "bg-navy-900/[0.06] text-accent")}>
                        <Icon name={o.icon} size={20} />
                      </span>
                      <span className="leading-tight">
                        <span className="block font-semibold">{o.label}</span>
                        <span className="mt-0.5 block text-sm text-muted">{o.hint}</span>
                      </span>
                    </Option>
                  ))}
                </div>
                <Err msg={errors.service} />
              </fieldset>
            )}

            {step === 1 && (
              <fieldset className="mt-8">
                <legend className="sr-only">Urgency</legend>
                <div className="grid gap-3">
                  {urgencyOptions.map((o) => (
                    <Option key={o.id} name="urgency" selected={data.urgency === o.id} onSelect={() => set("urgency", o.id)} onPick={() => window.setTimeout(() => go(2), 220)}>
                      <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: o.tone === "hot" ? "var(--ember-500)" : o.tone === "warm" ? "var(--ember-300)" : "var(--ice-500)" }} />
                      <span className="leading-tight">
                        <span className="block font-semibold">{o.label}</span>
                        <span className="mt-1 block text-sm text-muted">{o.body}</span>
                      </span>
                    </Option>
                  ))}
                </div>
                <Err msg={errors.urgency} />
              </fieldset>
            )}

            {step === 2 && (
              <div className="mt-8 space-y-7">
                <Pills label="Property type" options={homeTypes} value={data.homeType} onChange={(v) => set("homeType", v)} error={errors.homeType} />
                <Pills label="System age" hint="Optional" options={systemAges} value={data.systemAge} onChange={(v) => set("systemAge", v)} />
                <div className="grid gap-5 sm:grid-cols-[160px_1fr]">
                  <Field label="ZIP code" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="80211" value={data.zip} onChange={(e) => set("zip", e.target.value.replace(/\D/g, ""))} error={errors.zip} />
                  <Field label="Anything we should know?" hint="Optional" placeholder="Gate code, pets, what you're hearing…" value={data.notes} onChange={(e) => set("notes", e.target.value)} maxLength={1000} />
                </div>
              </div>
            )}

            {step === 3 &&
              (emergency ? (
                <div className="mt-8 rounded-xl bg-navy-900 p-7 text-paper-100">
                  <p className="flex items-center gap-3 text-sm font-semibold text-ember-400">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-ember-400" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-ember-400" />
                    </span>
                    Emergency dispatch
                  </p>
                  <p className="font-display mt-4 text-[1.7rem] leading-[1.12] tracking-[-0.03em]">No need to pick a time. A dispatcher will call you within 10 minutes of your request.</p>
                  <p className="mt-4 text-[0.98rem] leading-relaxed text-paper-100/70">
                    Even faster: call <a href={siteConfig.phone.href} className="font-semibold text-paper-50 underline underline-offset-4">{siteConfig.phone.display}</a> now. Same price, day or night.
                  </p>
                </div>
              ) : (
                <div className="mt-8 space-y-7">
                  <fieldset>
                    <legend className="mb-3 text-[0.82rem] font-semibold">Day</legend>
                    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                      {days.map((d) => (
                        <label key={d.id} className={cn("flex cursor-pointer flex-col items-center rounded-lg border py-3.5 transition-all duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--a)]", data.day === d.id ? "border-navy-900 bg-navy-900 text-paper-50" : "hairline bg-white hover:border-navy-900")}>
                          <input type="radio" name="day" className="sr-only" checked={data.day === d.id} onChange={() => set("day", d.id)} />
                          <span className="text-xs font-semibold uppercase tracking-[0.1em] opacity-70">{d.dow}</span>
                          <span className="font-display mt-1 text-[1.2rem] leading-none tracking-[-0.02em]">{d.date}</span>
                        </label>
                      ))}
                    </div>
                    <Err msg={errors.day} />
                  </fieldset>
                  <Pills label="Arrival window" options={timeWindows} value={data.window} onChange={(v) => set("window", v)} error={errors.window} />
                </div>
              ))}

            {step === 4 && (
              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <Field label="Full name" autoComplete="name" placeholder="Alex Johnson" value={data.name} onChange={(e) => set("name", e.target.value)} error={errors.name} maxLength={100} required />
                <Field label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" placeholder="(303) 555-0100" value={data.phone} onChange={(e) => set("phone", formatPhone(e.target.value))} error={errors.phone} required />
                <Field label="Email" hint="Optional" type="email" autoComplete="email" placeholder="you@example.com" value={data.email} onChange={(e) => set("email", e.target.value)} error={errors.email} maxLength={254} />
                <Field label="Street address" hint="Optional" autoComplete="street-address" placeholder="123 Maple St" value={data.address} onChange={(e) => set("address", e.target.value)} maxLength={200} />
                <Honeypot value={data.company_website} onChange={(v) => set("company_website", v)} />
                <p className="text-xs leading-relaxed text-muted sm:col-span-2">
                  By requesting service you agree to receive calls and texts about your appointment. We never sell your information.
                </p>
                {status === "error" && <SendError className="sm:col-span-2" />}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-4 border-t hairline pt-6">
          {step > 0 ? (
            <button type="button" onClick={() => go(step - 1)} className="inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-muted transition-colors hover:text-fg">
              <Icon name="chevronLeft" size={16} /> Back
            </button>
          ) : (
            <span className="flex items-center gap-2 text-xs text-muted"><Icon name="lock" size={14} /> Secure and private</span>
          )}
          <Button type="submit" size="lg" disabled={status === "sending"} icon={step === 4 ? "check" : "arrowRight"}>
            {step === 4 ? (status === "sending" ? "Sending…" : "Request my visit") : "Continue"}
          </Button>
        </div>
      </form>
    </div>
  );
}

function Err({ msg }: { msg?: string }) {
  if (!msg) return null;
  return <p role="alert" className="mt-3 text-sm font-medium text-accent">{msg}</p>;
}

/** A big radio card. Pointer clicks auto-advance; keyboard users move on with Continue. */
function Option({ children, selected, onSelect, onPick, name }: { children: React.ReactNode; selected: boolean; onSelect: () => void; onPick?: () => void; name: string }) {
  // A tap lands on the label. The click it passes on to the hidden radio looks the
  // same as a keyboard change in Safari, so only the label's own click counts.
  const onLabelClick = (e: React.MouseEvent) => {
    if (!(e.target instanceof HTMLInputElement)) onPick?.();
  };

  return (
    <label
      onClick={onLabelClick}
      className={cn(
        "flex cursor-pointer items-center gap-4 rounded-xl border p-4 transition-all duration-300 ease-house hover:-translate-y-0.5 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--a)]",
        selected ? "border-accent bg-white shadow-[0_14px_40px_-20px_var(--a)]" : "hairline bg-white hover:border-navy-900/40",
      )}
    >
      <input type="radio" name={name} className="sr-only" checked={selected} onChange={onSelect} />
      {children}
      <span className={cn("ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors duration-300", selected ? "border-accent bg-accent text-accent-contrast" : "hairline text-transparent")}>
        <Icon name="check" size={12} strokeWidth={2.8} />
      </span>
    </label>
  );
}

function Pills({ label, hint, options, value, onChange, error }: { label: string; hint?: string; options: string[]; value: string; onChange: (v: string) => void; error?: string }) {
  return (
    <fieldset>
      <legend className="mb-3 text-[0.82rem] font-semibold">
        {label}
        {hint && <span className="ml-2 font-normal text-muted">{hint}</span>}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((o) => (
          <label key={o} className={cn("cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--a)]", value === o ? "border-navy-900 bg-navy-900 text-paper-50" : "hairline bg-white hover:border-navy-900")}>
            <input type="radio" name={label} className="sr-only" checked={value === o} onChange={() => onChange(o)} />
            {o}
          </label>
        ))}
      </div>
      <Err msg={error} />
    </fieldset>
  );
}

function Success({ name, emergency, summary }: { name: string; emergency: boolean; summary: { label: string; value?: string }[] }) {
  const first = name.trim().split(" ")[0];
  return (
    <div className="mx-auto max-w-2xl py-6 text-center" role="status" aria-live="polite">
      <div className="relative mx-auto h-36 w-36">
        {/* Temperature ring sweeps, then the check draws in. */}
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id="ok-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--ice-500)" />
              <stop offset="0.5" stopColor="var(--pearl)" />
              <stop offset="1" stopColor="var(--ember-500)" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="54" fill="none" stroke="rgb(246 243 236 / 0.1)" strokeWidth="3" />
          <motion.circle cx="60" cy="60" r="54" fill="none" stroke="url(#ok-ring)" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: EASE_OUT }} />
        </svg>
        <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full">
          <motion.path d="M40 62 l14 14 l28 -32" fill="none" stroke="var(--paper-50)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.75 }} />
        </svg>
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
            style={{ background: i % 2 ? "var(--ice-400)" : "var(--ember-400)" }}
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ x: Math.cos((i / 10) * Math.PI * 2) * 105, y: Math.sin((i / 10) * Math.PI * 2) * 105, opacity: [0, 1, 0] }}
            transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.85 }}
          />
        ))}
      </div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.9 }}>
        <h2 className="display-lg mt-10">Request received{first ? `, ${first}` : ""}.</h2>
        <p className="lead mx-auto mt-5 max-w-lg">
          {emergency
            ? "A dispatcher will call you within 10 minutes to send a technician your way."
            : "We'll call or text to confirm your time."}
        </p>
        <DemoResult className="mx-auto mt-4 max-w-lg" />
        <dl className="mx-auto mt-10 max-w-md rounded-xl border border-line text-left">
          {summary.filter((s) => s.value).map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-6 border-b border-line px-5 py-4 last:border-0">
              <dt className="text-sm text-muted">{s.label}</dt>
              <dd className="text-right font-semibold">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="outline" icon={null}>Back to home</Button>
          <Button href={siteConfig.phone.href} iconLeft="phone" icon={null}>{siteConfig.phone.display}</Button>
        </div>
      </motion.div>
    </div>
  );
}
