"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/siteConfig";
import { DemoResult, SendError } from "@/components/forms/FormNotices";
import { Honeypot } from "@/components/forms/Honeypot";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { useUi } from "@/lib/ui-store";
import { formatPhone, isPhone, submitLead } from "@/lib/lead";

const KEY = "nl-exit-offer";

// Browsers can block storage. The offer may then show again, which is harmless.
function wasShown() {
  try {
    return sessionStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

function rememberShown() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch (err) {
    console.warn("Could not remember that the offer was shown", err);
  }
}

/** Desktop exit-intent offer. Shows once per session when the pointer leaves through the top of the window. */
export function ExitIntent() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const pathname = usePathname();
  const { estimateOpen, menuOpen } = useUi();
  const blocked = estimateOpen || menuOpen || pathname === "/book";

  const blockedRef = useRef(blocked);
  blockedRef.current = blocked;

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (wasShown()) return;
    const armedAt = Date.now() + 6000;
    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0 || e.relatedTarget || Date.now() < armedAt || blockedRef.current) return;
      rememberShown();
      setOpen(true);
      document.removeEventListener("mouseout", onLeave);
    };
    document.addEventListener("mouseout", onLeave);
    return () => document.removeEventListener("mouseout", onLeave);
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPhone(phone)) return setError("Please enter a 10-digit phone number.");
    setError("");
    setStatus("sending");
    const ok = await submitLead({ source: "exit-offer", phone, offer: siteConfig.offer.code, marketingConsent: consent, company_website: trap });
    setStatus(ok ? "done" : "error");
  };

  const { offer } = siteConfig;

  return (
    <Modal open={open} onClose={() => setOpen(false)} label={offer.headline} className="sm:max-w-[880px]">
      <div className="grid sm:grid-cols-[0.9fr_1.1fr]">
        <div className="relative flex min-h-[200px] items-center justify-center overflow-hidden bg-navy-950 p-8">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 70% at 20% 20%, color-mix(in srgb, var(--ice-500) 45%, transparent), transparent 60%), radial-gradient(90% 70% at 80% 85%, color-mix(in srgb, var(--ember-500) 60%, transparent), transparent 60%)",
            }}
          />
          <p className="font-display relative text-[clamp(5rem,13vw,9rem)] leading-none tracking-[-0.06em]">
            <span className="align-top text-[0.4em]">$</span>
            {offer.amount}
            <span className="ml-2 text-[0.22em] font-sans font-semibold uppercase tracking-[0.2em]">off</span>
          </p>
        </div>
        <div className="p-7 sm:p-10">
          {status === "done" ? (
            <div>
              <p className="eyebrow text-accent">You're set</p>
              <h2 className="display-md mt-4">Your code: {offer.code}</h2>
              <p className="lead mt-4">Mention it when you book and we'll take {`$${offer.amount}`} off.</p>
              <DemoResult className="mt-4" />
              <Button href="/book" className="mt-8" onClick={() => setOpen(false)}>
                Book now
              </Button>
            </div>
          ) : (
            <>
              <p className="eyebrow text-accent">Before you go</p>
              <h2 className="display-md mt-4">Take {`$${offer.amount}`} off your first service.</h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-muted">
                Repairs, tune-ups, anything. Leave your number and we'll show you a code you can use any time in the next 90 days.
              </p>
              <form onSubmit={submit} className="mt-6 space-y-4" noValidate>
                <Field
                  label="Mobile number"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatPhone(e.target.value))}
                  placeholder="(303) 555-0100"
                  error={error}
                />
                <Honeypot value={trap} onChange={setTrap} />
                <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
                  <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--a)]" />
                  <span>
                    Optional: {siteConfig.name} may send me marketing texts at this number. Not needed to get the code or to buy anything.
                    Message and data rates may apply. Reply STOP to opt out.
                  </span>
                </label>
                <Button type="submit" size="lg" className="w-full" disabled={status === "sending"}>
                  {status === "sending" ? "Sending…" : "Show me the code"}
                </Button>
                {status === "error" && <SendError />}
              </form>
              <p className="mt-4 text-xs leading-relaxed text-muted">{offer.terms}</p>
            </>
          )}
        </div>
      </div>
    </Modal>
  );
}
