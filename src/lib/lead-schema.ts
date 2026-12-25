import { z } from "zod";
import { bookingServices, estimateConfig, homeTypes, systemAges, timeWindows, urgencyOptions } from "@/content/site-content";
import { siteConfig } from "@/siteConfig";

/**
 * What /api/lead accepts, one shape per form. Anything not listed here is
 * dropped, and choice fields only accept the choices the forms offer.
 */

const CONTROL_CHARS = /[\u0000-\u001f\u007f]+/g;

const text = (max: number) =>
  z
    .string()
    .max(max)
    .transform((value) => value.replace(CONTROL_CHARS, " ").trim());

const oneOf = (values: readonly string[]) => z.string().refine((value) => values.includes(value), "Not one of the choices offered.");

const optional = <T extends z.ZodType>(schema: T) => z.union([z.literal(""), schema]).optional();

const phone = z
  .string()
  .max(30)
  .transform((value) => value.replace(/\D/g, ""))
  .refine((digits) => digits.length === 10, "Enter a 10-digit phone number.");

const common = { phone, page: text(200).optional() };

const ids = (items: readonly { id: string }[]) => items.map((item) => item.id);
const labels = (items: readonly { label: string }[]) => items.map((item) => item.label);

const booking = z
  .object({
    ...common,
    source: z.literal("booking-form"),
    service: oneOf(ids(bookingServices)),
    urgency: oneOf(ids(urgencyOptions)),
    homeType: oneOf(homeTypes),
    systemAge: optional(oneOf(systemAges)),
    zip: z.string().regex(/^\d{5}$/),
    notes: text(1000).optional(),
    day: optional(z.iso.date()),
    window: optional(oneOf(timeWindows)),
    name: text(100).refine((value) => value.length >= 2, "Please enter your name."),
    email: optional(z.email().max(254)),
    address: text(200).optional(),
  })
  .refine((lead) => lead.urgency === "emergency" || (lead.day && lead.window), "Choose a day and an arrival window.");

const estimate = z.object({
  ...common,
  source: z.literal("instant-estimate"),
  name: text(100).optional(),
  issue: oneOf(labels(estimateConfig.issues)),
  homeSize: oneOf(labels(estimateConfig.sizes)),
  systemAge: oneOf(labels(estimateConfig.ages)),
  estimate: text(60).optional(),
});

const exitOffer = z.object({
  ...common,
  source: z.literal("exit-offer"),
  offer: z.literal(siteConfig.offer.code),
  marketingConsent: z.boolean(),
});

export const leadSchema = z.discriminatedUnion("source", [booking, estimate, exitOffer]);
export type Lead = z.infer<typeof leadSchema>;
