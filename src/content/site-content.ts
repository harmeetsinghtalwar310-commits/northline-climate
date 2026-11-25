import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/content/images";

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export type Testimonial = {
  name: string;
  city: string;
  service: string;
  rating: number;
  date: string;
  quote: string;
  /** Short pull-quote for the home carousel. */
  highlight: string;
  video?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rachel M.",
    city: "Highlands Ranch, CO",
    service: "AC Repair",
    rating: 5,
    date: "July 2025",
    highlight: "Cold air in 40 minutes. For less than the quote.",
    quote:
      "Our AC died on a 99-degree Saturday with a newborn in the house. Marcus was at our door in 40 minutes, found a failed capacitor and had cold air running before I finished feeding the baby. The bill was less than he quoted. I didn't know that was allowed.",
    video: true,
  },
  {
    name: "Dan & Priya K.",
    city: "Arvada, CO",
    service: "Furnace Replacement",
    rating: 5,
    date: "January 2025",
    highlight: "The only company that measured anything.",
    quote:
      "We got three quotes for a new furnace. Northline was the only company that measured anything. They found our old unit was twice the size it should've been. The new one is quieter, the house is finally even and our gas bill dropped by a third.",
  },
  {
    name: "Tom H.",
    city: "Lakewood, CO",
    service: "Emergency Furnace Repair",
    rating: 5,
    date: "December 2024",
    highlight: "2am, ten below, and no overtime charge.",
    quote:
      "Furnace quit at 2am when it was ten below. A real person answered the phone. Luis showed up at 2:50, had heat on by 3:30 and charged exactly what the price sheet said. No overtime, no 'emergency fee.' These folks have a customer for life.",
  },
  {
    name: "Angela R.",
    city: "Denver, CO",
    service: "Ductless Mini-Split",
    rating: 5,
    date: "May 2025",
    highlight: "My 1926 bungalow finally has air conditioning.",
    quote:
      "My 1926 bungalow has radiators and no ducts, so I'd given up on central air. They put in a three-zone mini-split in one day, and you can barely see the lines outside. I slept under a blanket in July. Unreal.",
    video: true,
  },
  {
    name: "Steve W.",
    city: "Centennial, CO",
    service: "Heat Pump Installation",
    rating: 5,
    date: "October 2024",
    highlight: "They did the rebate paperwork. All of it.",
    quote:
      "I was skeptical a heat pump could handle a Colorado winter. They walked me through real numbers, set up dual fuel with my existing furnace and filed every rebate form themselves. I got $3,400 back and my upstairs is finally the same temperature as my downstairs.",
  },
  {
    name: "Maria G.",
    city: "Aurora, CO",
    service: "Maintenance Plan",
    rating: 5,
    date: "April 2025",
    highlight: "Caught a cracked heat exchanger before winter.",
    quote:
      "During our fall tune-up the tech found a crack in the heat exchanger and showed it to me on his camera. That's a carbon monoxide risk I never would've known about. Because we're members, the repair discount more than paid for the plan.",
  },
  {
    name: "Ben T.",
    city: "Littleton, CO",
    service: "AC Installation",
    rating: 5,
    date: "June 2025",
    highlight: "In at 8, done by 3, floors spotless.",
    quote:
      "Crew showed up at 8 on the dot, put down floor runners, wore boot covers and had the new system running by 3. They even vacuumed the mechanical room. The lead tech stayed to set up the thermostat app on both our phones.",
  },
  {
    name: "Kelly S.",
    city: "Westminster, CO",
    service: "Indoor Air Quality",
    rating: 5,
    date: "August 2024",
    highlight: "First wildfire season my son hasn't needed his inhaler indoors.",
    quote:
      "They tested our air before recommending anything, which I appreciated. We added a media filter and an ERV. It's the first wildfire season my son hasn't needed his inhaler indoors. Worth every penny.",
    video: true,
  },
  {
    name: "James O.",
    city: "Thornton, CO",
    service: "AC Repair",
    rating: 5,
    date: "July 2024",
    highlight: "Told me not to replace it. Fixed it for $210.",
    quote:
      "Another company told me I needed a whole new system for $13,000. Northline found a clogged drain line and a weak capacitor. $210, and it's been running perfectly for a year. Honest people.",
  },
  {
    name: "Linda P.",
    city: "Golden, CO",
    service: "Duct Cleaning",
    rating: 5,
    date: "March 2025",
    highlight: "The before and after photos were shocking.",
    quote:
      "We'd just finished a kitchen remodel and the dust would not quit. They sent before and after photos of every duct run. Shocking is the word. The house smells cleaner and I'm dusting half as often.",
  },
  {
    name: "Chris D.",
    city: "Broomfield, CO",
    service: "Commercial HVAC",
    rating: 5,
    date: "February 2025",
    highlight: "Swapped our rooftop unit overnight. We never closed.",
    quote:
      "We run a restaurant, and losing air on a Friday is a disaster. Northline replaced our rooftop unit overnight with a crane at 4am and we opened for brunch like nothing happened. Their quarterly maintenance has kept us running since.",
  },
  {
    name: "Naomi F.",
    city: "Parker, CO",
    service: "Furnace Repair",
    rating: 5,
    date: "November 2024",
    highlight: "Explained everything without talking down to me.",
    quote:
      "As a single homeowner I'm used to being upsold. This was the opposite. The tech showed me the failed igniter, explained my options in plain English and let me decide. It was fixed in under an hour.",
  },
];

/* ------------------------------------------------------------------ */
/* FAQs (home page + FAQ schema)                                       */
/* ------------------------------------------------------------------ */

export const faqs = [
  {
    q: "Do you really answer the phone 24/7?",
    a: "Yes. A real Northline team member picks up every hour of every day, including holidays. For no-heat and no-cool emergencies we dispatch right away, and our average arrival time across the metro is under 60 minutes.",
  },
  {
    q: "Do you charge extra for nights, weekends or holidays?",
    a: "Never. We use one flat-rate price book around the clock. A repair costs the same at 3am on Christmas as it does on a Tuesday afternoon.",
  },
  {
    q: "How does upfront pricing work?",
    a: "After a full diagnosis, your tech shows you the exact price for the repair before any work starts. You approve it, and that's what you pay, even if the job takes longer than expected.",
  },
  {
    q: "How much does a new HVAC system cost?",
    a: "Most Denver-area homeowners invest between $6,800 and $14,500 for a new air conditioner, and $5,200 to $9,800 for a furnace, installed. Your price depends on home size, efficiency level and ductwork. In-home estimates are free and come in writing.",
  },
  {
    q: "Should I repair or replace my system?",
    a: "If your system is under 10 years old and the repair is modest, repair it. If it's over 12 to 15 years old, uses R-22 refrigerant or needs a major part, replacement usually costs less over the next five years. We'll show you both options with real numbers.",
  },
  {
    q: "What does your satisfaction guarantee cover?",
    a: "Everything. If you're not completely happy with our work, we'll come back and make it right at no charge. If we still can't, we'll refund your money. It's that simple.",
  },
  {
    q: "Are your technicians licensed and background checked?",
    a: "Every Northline tech is NATE-certified, EPA-certified, drug tested and background checked. We're a licensed Colorado mechanical contractor and carry full liability and workers' compensation insurance.",
  },
  {
    q: "How often should my system be serviced?",
    a: "Twice a year: cooling in spring, heating in fall. Regular maintenance prevents about 80 percent of the breakdowns we see, keeps your manufacturer warranty valid and lowers energy use by 10 to 15 percent.",
  },
  {
    q: "Do you offer financing?",
    a: "Yes. Qualified homeowners can choose 0% APR for 36 months or low fixed monthly payments for up to 10 years. Applying takes about two minutes and won't affect your credit score to check your rate.",
  },
  {
    q: "What brands do you install and service?",
    a: "We install Carrier, Trane and Lennox and service every major brand, including Goodman, Rheem, Bryant, American Standard, York, Mitsubishi and Daikin.",
  },
  {
    q: "How long does a new installation take?",
    a: "Most furnace or AC replacements are finished in one day. Full systems, heat pumps with electrical work or multi-zone mini-splits can take two. We'll give you a firm schedule before we start.",
  },
  {
    q: "What areas do you serve?",
    a: "The whole Denver metro, from Broomfield and Thornton in the north to Parker and Highlands Ranch in the south, and from Golden east to Aurora. If you're close to the line, call us. We probably come to you.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Why us + Process                                                    */
/* ------------------------------------------------------------------ */

export const reasons: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "dollar",
    title: "The price is the price.",
    body: "You see one flat number before we touch a tool. It never grows because the job ran long or the clock struck five.",
  },
  {
    icon: "award",
    title: "Techs, not salespeople.",
    body: "Our technicians are NATE-certified and paid a salary, not commission. Their only job is to fix your problem.",
  },
  {
    icon: "clock",
    title: "On time, or it's on us.",
    body: "You get a two-hour arrival window and a text when we're on the way. If we're late, the diagnostic is free.",
  },
  {
    icon: "home",
    title: "We treat your home like ours.",
    body: "Boot covers, floor runners, drop cloths. We leave every workspace cleaner than we found it.",
  },
];

export const processSteps: { title: string; body: string; detail: string; icon: IconName }[] = [
  {
    icon: "phone",
    title: "Call or book online",
    body: "A real person answers day or night. Pick a two-hour window that works for you, often the same day.",
    detail: "Takes about 2 minutes",
  },
  {
    icon: "gauge",
    title: "We diagnose it properly",
    body: "Your tech texts a photo before arriving, then runs a full diagnostic to find the cause, not just the symptom.",
    detail: "$89, waived with repair",
  },
  {
    icon: "dollar",
    title: "You approve one price",
    body: "We explain what we found in plain English and show you the flat price. Nothing starts until you say go.",
    detail: "No surprises, ever",
  },
  {
    icon: "shieldCheck",
    title: "Fixed and guaranteed",
    body: "Most repairs are done on the spot from our stocked trucks. We clean up, test everything and back it for two years.",
    detail: "2-year repair warranty",
  },
];

/* ------------------------------------------------------------------ */
/* Maintenance plans                                                   */
/* ------------------------------------------------------------------ */

export type Plan = {
  id: string;
  name: string;
  tagline: string;
  monthly: number;
  /** Annual price (two months free). */
  annual: number;
  featured?: boolean;
  features: string[];
  cta: string;
};

export const plans: Plan[] = [
  {
    id: "comfort",
    name: "Comfort",
    tagline: "The essentials, covered.",
    monthly: 15,
    annual: 150,
    features: [
      "2 precision tune-ups per year",
      "10% off all repairs",
      "No diagnostic fees",
      "Priority scheduling",
      "Standard filter replacement at each visit",
    ],
    cta: "Choose Comfort",
  },
  {
    id: "comfort-plus",
    name: "Comfort+",
    tagline: "Our most popular plan.",
    monthly: 24,
    annual: 240,
    featured: true,
    features: [
      "Everything in Comfort",
      "15% off all repairs",
      "Same-day service guarantee",
      "No overtime or after-hours fees",
      "Free media filters, delivered",
      "Indoor air quality test each year",
      "$250 loyalty credit toward a new system, every year",
    ],
    cta: "Choose Comfort+",
  },
  {
    id: "total-care",
    name: "Total Care",
    tagline: "Never think about it again.",
    monthly: 39,
    annual: 390,
    features: [
      "Everything in Comfort+",
      "20% off all repairs",
      "Front-of-the-line emergency response",
      "All repair parts under $250 included",
      "Water heater flush and humidifier service",
      "Duct inspection with camera every other year",
      "$500 loyalty credit toward a new system, every year",
      "Transferable to a new owner",
    ],
    cta: "Choose Total Care",
  },
];

export const planComparison: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: "Precision tune-ups per year", values: ["2", "2", "2"] },
  { label: "Repair discount", values: ["10%", "15%", "20%"] },
  { label: "Diagnostic fee", values: ["Waived", "Waived", "Waived"] },
  { label: "Priority scheduling", values: [true, true, true] },
  { label: "Same-day service guarantee", values: [false, true, true] },
  { label: "Filters included", values: ["Standard", "Media, delivered", "Media, delivered"] },
  { label: "Annual air quality test", values: [false, true, true] },
  { label: "Parts under $250 included", values: [false, false, true] },
  { label: "Water heater and humidifier service", values: [false, false, true] },
  { label: "New-system loyalty credit, per year", values: [false, "$250", "$500"] },
];

/* ------------------------------------------------------------------ */
/* Team, values, certifications                                        */
/* ------------------------------------------------------------------ */

export type TeamMember = { name: string; role: string; years: number; bio: string; image: ImageKey; fact: string };

export const team: TeamMember[] = [
  {
    name: "Mike Brennan",
    role: "Founder & Master Technician",
    years: 34,
    image: "team1",
    bio: "Mike started Northline in 1998 with one van and a rule: never sell a customer something you wouldn't sell your mother. He still rides along on tough calls.",
    fact: "Has rebuilt the same 1978 Ford pickup twice.",
  },
  {
    name: "Sarah Brennan-Cole",
    role: "President",
    years: 16,
    image: "team2",
    bio: "Mike's daughter grew up answering the shop phone. She runs the company today and built our training program from scratch.",
    fact: "Coaches her daughter's U-10 soccer team.",
  },
  {
    name: "Marcus Reed",
    role: "Service Manager",
    years: 14,
    image: "team3",
    bio: "A NATE-certified senior tech who can diagnose most systems by sound. Marcus leads our 24/7 service team.",
    fact: "Smokes a brisket that's won two county ribbons.",
  },
  {
    name: "Luis Ortega",
    role: "Lead Install Technician",
    years: 11,
    image: "team4",
    bio: "Luis has led more than 2,000 installations. He's the reason our sheet-metal work looks like it belongs in a showroom.",
    fact: "Has climbed 41 of Colorado's fourteeners.",
  },
  {
    name: "Jenna Park",
    role: "Comfort Advisor",
    years: 8,
    image: "team5",
    bio: "A mechanical engineer by training, Jenna designs systems with load calculations, not rules of thumb. She'll never recommend more than you need.",
    fact: "Fosters retired greyhounds.",
  },
  {
    name: "Devon Walsh",
    role: "Customer Care Lead",
    years: 9,
    image: "team6",
    bio: "If you've called us at 2am, you've probably met Devon. Calm, quick and genuinely kind when your day is going wrong.",
    fact: "Knows every Broncos stat since 1997.",
  },
];

export const values: { title: string; body: string }[] = [
  { title: "Do it right the first time.", body: "A callback costs you a day and costs us our name. We slow down, test twice and get it right." },
  { title: "Tell the truth, even when it costs us.", body: "If a $200 repair will do, we won't quote a $12,000 replacement. Ever." },
  { title: "Respect the home.", body: "Someone lives here. We act like guests, because we are." },
  { title: "Keep learning.", body: "Every tech completes 80 hours of paid training a year in our own lab." },
];

export const certifications: { name: string; detail: string }[] = [
  { name: "NATE", detail: "Certified technicians" },
  { name: "EPA 608", detail: "Universal certification" },
  { name: "BBB A+", detail: "Accredited since 2004" },
  { name: "ACCA", detail: "Quality-assured contractor" },
];

export const partners = ["Carrier", "Trane", "Lennox", "Mitsubishi Electric", "Daikin", "Honeywell Home", "Aprilaire", "Ecobee"];

export const timeline: { year: string; title: string; body: string }[] = [
  { year: "1998", title: "One van, one rule", body: "Mike Brennan leaves a big-box contractor to start Northline out of his garage in northwest Denver." },
  { year: "2004", title: "A real shop", body: "We move into the building on 29th Avenue and earn our BBB accreditation. Crew of six." },
  { year: "2012", title: "The training lab", body: "We build a hands-on lab with live equipment so every tech can practice before working in a home." },
  { year: "2019", title: "Second generation", body: "Sarah Brennan-Cole takes over as president. Mike keeps his truck." },
  { year: "Today", title: "Still family, still local", body: "34 technicians, 18,400 homes and the same rule we started with." },
];

/* ------------------------------------------------------------------ */
/* Booking + estimate options                                          */
/* ------------------------------------------------------------------ */

export const bookingServices: { id: string; label: string; icon: IconName; hint: string }[] = [
  { id: "cooling-repair", label: "AC isn't working", icon: "snowflake", hint: "Repair" },
  { id: "heating-repair", label: "Heat isn't working", icon: "flame", hint: "Repair" },
  { id: "tune-up", label: "Tune-up or maintenance", icon: "shieldCheck", hint: "Maintenance" },
  { id: "new-system", label: "New system estimate", icon: "condenser", hint: "Free estimate" },
  { id: "air-quality", label: "Air quality or ducts", icon: "air", hint: "Testing and cleaning" },
  { id: "other", label: "Something else", icon: "wrench", hint: "We'll figure it out" },
];

export const urgencyOptions: { id: string; label: string; body: string; tone: "hot" | "warm" | "cool" }[] = [
  { id: "emergency", label: "It's an emergency", body: "No heat, no cooling or a safety concern. We'll call you within minutes.", tone: "hot" },
  { id: "soon", label: "Today or tomorrow", body: "It's working, but not well. Get me in as soon as you can.", tone: "warm" },
  { id: "flexible", label: "I'm flexible", body: "Any time in the next week or two is fine.", tone: "cool" },
];

export const homeTypes = ["Single-family home", "Townhome or duplex", "Condo or apartment", "Business or commercial"];
export const systemAges = ["Under 5 years", "5 to 10 years", "10 to 15 years", "15+ years", "Not sure"];
export const timeWindows = ["8am to 10am", "10am to 12pm", "12pm to 2pm", "2pm to 4pm", "4pm to 6pm"];

/**
 * Instant Estimate pricing. Each issue has a base range; home size and
 * system age scale it. Tune these numbers per client.
 */
export const estimateConfig = {
  sizes: [
    { id: "s", label: "Under 1,500 sq ft", factor: 0.85 },
    { id: "m", label: "1,500 to 2,500 sq ft", factor: 1 },
    { id: "l", label: "2,500 to 3,500 sq ft", factor: 1.2 },
    { id: "xl", label: "Over 3,500 sq ft", factor: 1.45 },
  ],
  ages: [
    { id: "new", label: "Under 5 years", factor: 0.9, replaceHint: false },
    { id: "mid", label: "5 to 10 years", factor: 1, replaceHint: false },
    { id: "old", label: "10 to 15 years", factor: 1.1, replaceHint: true },
    { id: "ancient", label: "Over 15 years", factor: 1.2, replaceHint: true },
  ],
  issues: [
    { id: "no-cool", label: "AC not cooling", icon: "snowflake" as IconName, low: 180, high: 650, scales: false, kind: "repair" },
    { id: "no-heat", label: "Furnace not heating", icon: "flame" as IconName, low: 160, high: 780, scales: false, kind: "repair" },
    { id: "tune-up", label: "Tune-up", icon: "shieldCheck" as IconName, low: 89, high: 149, scales: false, kind: "maintenance" },
    { id: "new-ac", label: "New air conditioner", icon: "condenser" as IconName, low: 6800, high: 12000, scales: true, kind: "install" },
    { id: "new-furnace", label: "New furnace", icon: "thermometer" as IconName, low: 5200, high: 8600, scales: true, kind: "install" },
    { id: "heat-pump", label: "Heat pump system", icon: "heatpump" as IconName, low: 9500, high: 16000, scales: true, kind: "install" },
  ],
};
