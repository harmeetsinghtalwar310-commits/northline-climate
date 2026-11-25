import type { IconName } from "@/components/ui/Icon";
import type { ImageKey } from "@/content/images";

export type Service = {
  slug: string;
  name: string;
  /** Short label for nav and cards. */
  short: string;
  icon: IconName;
  /** Which side of the brand this service leans toward. */
  mode: "cool" | "warm" | "both";
  image: ImageKey;
  /** One line for cards. */
  summary: string;
  /** Detail page headline, split into art-directed lines. */
  headline: string[];
  intro: string;
  benefits: { title: string; body: string }[];
  signs: string[];
  pricing: {
    from: string;
    range: string;
    note: string;
    factors: string[];
  };
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

export const services: Service[] = [
  {
    slug: "ac-repair",
    name: "AC Repair",
    short: "AC Repair",
    icon: "snowflake",
    mode: "cool",
    image: "acRepair",
    summary: "Cold air back on today. Most repairs done in one visit, with the price set before we start.",
    headline: ["Your AC quit.", "We won't."],
    intro:
      "When it's 98 outside and 84 in the hallway, you don't need a sales pitch. You need a tech who shows up, finds the real problem and fixes it. Our trucks carry over 400 parts so most repairs are finished on the first visit.",
    benefits: [
      { title: "Same-day service", body: "Call before noon and we'll be there today. After hours, a live person still picks up." },
      { title: "A price before the work", body: "You approve one flat number. It doesn't change if the job runs long." },
      { title: "Fixed right the first time", body: "NATE-certified techs find the cause, not just the symptom. Repairs are covered for two years." },
      { title: "All brands, all ages", body: "Carrier, Trane, Lennox, Goodman, Rheem and the one nobody's heard of. We work on it." },
    ],
    signs: [
      "Warm air coming from the vents",
      "The outdoor unit hums but the fan isn't spinning",
      "Ice on the copper lines or the indoor coil",
      "Water pooling around the furnace or air handler",
      "Short cycles: on for two minutes, off for five",
      "A power bill that jumped with no change in habits",
    ],
    pricing: {
      from: "$89",
      range: "$180 to $650",
      note: "Most AC repairs land in this range. The $89 diagnostic is waived when you go ahead with the repair.",
      factors: ["The part that failed (a capacitor is cheap, a compressor isn't)", "Refrigerant type and how much is needed", "System age and warranty status"],
    },
    faqs: [
      { q: "How fast can you get here?", a: "For no-cool calls we average under 60 minutes across the Denver metro, and same-day service is guaranteed when you call before noon. In a heat wave we add crews and run until every call is done." },
      { q: "Should I repair or replace my AC?", a: "A simple rule: multiply the repair cost by the age of the system. If the number is over $5,000, replacement usually makes more sense. We'll give you both numbers and let you decide. No pressure either way." },
      { q: "Do you charge more on nights and weekends?", a: "No. Our price book is the same at 2pm Tuesday and 2am Sunday. No overtime charges, ever." },
      { q: "My AC is frozen. What should I do before you arrive?", a: "Turn the thermostat to OFF and the fan to ON. That thaws the coil so we can diagnose it right away when we get there, and it saves you time on the clock." },
    ],
    metaTitle: "AC Repair in Denver | Same-Day Service",
    metaDescription:
      "Fast, honest AC repair across the Denver metro. Same-day service, upfront flat-rate pricing and a 2-year repair warranty. Call 24/7.",
  },
  {
    slug: "ac-installation",
    name: "AC Installation",
    short: "AC Installation",
    icon: "condenser",
    mode: "cool",
    image: "acInstall",
    summary: "A new system sized for your home, installed in a day and backed for ten years.",
    headline: ["A new AC,", "done right once."],
    intro:
      "A great air conditioner installed badly is a bad air conditioner. We measure your home room by room, size the system to fit and install it with the care the manufacturer wishes everyone used. Then we guarantee it for a decade.",
    benefits: [
      { title: "Sized by math, not by guess", body: "We run a full Manual J load calculation. Right-sized systems run quieter, last longer and cost less to own." },
      { title: "Installed in one day", body: "Most replacements are done in 6 to 8 hours. You'll sleep cool that night." },
      { title: "10-year parts and labor", body: "If anything we installed fails in ten years, we fix it. No fine print, no fees." },
      { title: "Lower bills from day one", body: "Homeowners replacing a 15-year-old unit typically cut cooling costs by 30 to 40 percent." },
    ],
    signs: [
      "Your system is 12 or more years old",
      "It still uses R-22 refrigerant",
      "Repairs are adding up every summer",
      "Some rooms never get comfortable",
      "It runs all day and can't keep up above 90°",
      "Your summer power bills keep climbing",
    ],
    pricing: {
      from: "$89/mo",
      range: "$6,800 to $14,500",
      note: "Installed price for a typical Denver home, including permit, haul-away and a smart thermostat. Financing from $89 a month.",
      factors: ["Home size and how well it's insulated", "Efficiency level (SEER2 rating)", "Single-stage, two-stage or variable-speed", "Ductwork condition and any electrical upgrades"],
    },
    faqs: [
      { q: "How long does installation take?", a: "One day for most homes. We arrive around 8am, protect your floors, remove the old equipment, install and commission the new system and walk you through it before dinner." },
      { q: "What size AC do I need?", a: "It depends on far more than square footage: windows, insulation, ceiling height, sun exposure and ductwork all matter. That's why we do a load calculation on every job instead of copying the size of the old unit." },
      { q: "Are there rebates or tax credits?", a: "Often, yes. High-efficiency systems and heat pumps can qualify for federal tax credits plus Xcel Energy rebates. We handle the paperwork and build the savings into your quote." },
      { q: "Which brand should I buy?", a: "The installer matters more than the nameplate. We carry Carrier, Trane and Lennox, and we'll recommend the model that fits your home and budget, not the one with the biggest margin." },
    ],
    metaTitle: "AC Installation & Replacement in Denver",
    metaDescription:
      "New air conditioner installed in one day with a 10-year parts and labor warranty. Free in-home estimates and financing from $89/mo.",
  },
  {
    slug: "furnace-repair",
    name: "Furnace Repair",
    short: "Furnace Repair",
    icon: "flame",
    mode: "warm",
    image: "furnace",
    summary: "No heat is an emergency. We answer around the clock and carry the parts to fix it tonight.",
    headline: ["Heat back on.", "Tonight."],
    intro:
      "A furnace never fails on a mild afternoon. It fails at 11pm in January when it's ten below. That's why a real person answers our phone every hour of the year, and why our trucks are stocked for the most common cold-weather failures.",
    benefits: [
      { title: "24/7, no overtime rates", body: "Midnight costs the same as midday. You'll never pay extra for bad timing." },
      { title: "Safety check on every visit", body: "We test for carbon monoxide and gas leaks before we leave. Every call, no charge." },
      { title: "Stocked for the first visit", body: "Igniters, flame sensors, inducer motors, control boards. The usual suspects ride with us." },
      { title: "2-year repair warranty", body: "If the same repair fails within two years, we make it right for free." },
    ],
    signs: [
      "Cold air blowing from the vents",
      "The furnace starts, then shuts off within a minute",
      "A burning smell that doesn't fade after the first run",
      "Banging, squealing or rumbling at startup",
      "A yellow or flickering burner flame instead of steady blue",
      "The carbon monoxide detector goes off (leave the house and call)",
    ],
    pricing: {
      from: "$89",
      range: "$160 to $780",
      note: "Covers the large majority of furnace repairs. The $89 diagnostic is waived with any repair.",
      factors: ["Which part failed", "Furnace type: standard or high-efficiency", "Age and warranty coverage"],
    },
    faqs: [
      { q: "My furnace is blowing cold air. What can I check first?", a: "Three things: make sure the thermostat is set to HEAT, replace the filter if it's dirty and check that the furnace switch (it looks like a light switch) is on. If it still blows cold, call us." },
      { q: "Is it safe to keep running a furnace that smells like gas?", a: "No. Leave the house, call your gas utility from outside, then call us. We'll find and fix the source once the utility clears the home." },
      { q: "How long should a furnace last?", a: "With yearly maintenance, 15 to 20 years in Colorado. Without it, closer to 12. Altitude is hard on furnaces that aren't tuned for it." },
      { q: "Do you repair boilers too?", a: "Yes. We service hot-water and steam boilers, including the older cast-iron units common in central Denver." },
    ],
    metaTitle: "Furnace Repair in Denver | 24/7 Emergency Heat",
    metaDescription:
      "No heat? Northline answers 24/7 with no overtime charges. Fast furnace repair across the Denver metro with a 2-year warranty.",
  },
  {
    slug: "heat-pumps",
    name: "Heat Pumps",
    short: "Heat Pumps",
    icon: "heatpump",
    mode: "both",
    image: "heatPump",
    summary: "One system that heats and cools. Modern cold-climate models work down to 15 below.",
    headline: ["One system.", "Both seasons."],
    intro:
      "A heat pump is an air conditioner that also runs in reverse. Today's cold-climate models keep a Colorado home warm well below zero and use a third of the energy of a standard furnace. We design, install and service them every week.",
    benefits: [
      { title: "Heating and cooling in one", body: "Replace your AC and take the load off your furnace with a single outdoor unit." },
      { title: "Cut energy use by up to half", body: "Heat pumps move heat instead of making it, so each dollar of power goes two to three times as far." },
      { title: "Big rebates right now", body: "Federal credits and Xcel rebates can take thousands off. We file everything for you." },
      { title: "Built for real winters", body: "We install cold-climate models rated to -15°F and pair them with backup heat where it makes sense." },
    ],
    signs: [
      "Your AC and furnace are both near the end of their life",
      "You want to lower your gas bill or go all-electric",
      "You have solar or plan to add it",
      "Upstairs and downstairs never match",
      "You want quieter, steadier comfort",
    ],
    pricing: {
      from: "$119/mo",
      range: "$9,500 to $19,000",
      note: "Installed, before rebates. Many homeowners see $2,000 to $4,500 back in credits and rebates.",
      factors: ["Home size and heat loss", "Cold-climate rating", "Whether you keep a furnace as backup (dual fuel)", "Electrical panel capacity"],
    },
    faqs: [
      { q: "Do heat pumps really work in Colorado winters?", a: "Yes. Cold-climate heat pumps hold full output at 5°F and keep working to -15°F. For the handful of colder nights each year, we add electric or gas backup so you're never short on heat." },
      { q: "Will my power bill go up?", a: "Your electric bill rises, your gas bill drops and for most homes the total goes down. We'll model it with your actual utility rates before you commit." },
      { q: "Can I keep my furnace?", a: "Absolutely. A dual-fuel setup uses the heat pump most of the year and switches to the furnace on the coldest nights. It's the most popular option we install." },
    ],
    metaTitle: "Heat Pump Installation & Repair in Denver",
    metaDescription:
      "Cold-climate heat pumps designed for Colorado winters. Lower energy bills, rebate paperwork handled and a 10-year warranty.",
  },
  {
    slug: "ductless-mini-splits",
    name: "Ductless Mini-Splits",
    short: "Mini-Splits",
    icon: "minisplit",
    mode: "both",
    image: "miniSplit",
    summary: "Whisper-quiet comfort for the room your ducts never reached. No ductwork, no mess.",
    headline: ["Comfort for", "the room that", "never had it."],
    intro:
      "The bonus room over the garage. The sunroom. The finished basement. The 1925 bungalow with no ducts at all. A ductless mini-split heats and cools any space on its own thermostat, and most installs are done in a single day.",
    benefits: [
      { title: "No ducts required", body: "A three-inch hole in the wall is all it takes. No soffits, no drywall work." },
      { title: "Room-by-room control", body: "Each indoor unit has its own setting, so nobody fights over the thermostat." },
      { title: "Quieter than a whisper", body: "Indoor units run around 20 decibels. You'll check to see if it's on." },
      { title: "Seriously efficient", body: "With no duct losses, mini-splits are among the most efficient systems you can buy." },
    ],
    signs: [
      "A room that's always too hot or too cold",
      "A home addition, garage or ADU with no ductwork",
      "An older home with radiators and no central air",
      "Window units you're tired of hauling in and out",
      "A home office that needs its own comfort",
    ],
    pricing: {
      from: "$59/mo",
      range: "$4,200 to $7,800 per zone",
      note: "Installed price for a single zone. Multi-zone systems cost less per room.",
      factors: ["Number of rooms (zones)", "Wall, ceiling-cassette or floor units", "Length of the line run to the outdoor unit", "Cold-climate rating"],
    },
    faqs: [
      { q: "Can a mini-split heat as well as cool?", a: "Yes. Nearly all mini-splits are heat pumps, so they do both. Cold-climate models heat reliably through a Denver winter." },
      { q: "How many rooms can one outdoor unit handle?", a: "Up to five indoor units on a single outdoor unit, each with its own temperature setting." },
      { q: "Will it look bulky on my wall?", a: "Modern units are slim and can sit high on a wall, recess into the ceiling or mount low like a radiator. We'll show you options that fit the room." },
    ],
    metaTitle: "Ductless Mini-Split Installation in Denver",
    metaDescription:
      "Quiet, efficient ductless heating and cooling for additions, basements and older homes. Installed in a day by certified techs.",
  },
  {
    slug: "indoor-air-quality",
    name: "Indoor Air Quality",
    short: "Air Quality",
    icon: "air",
    mode: "cool",
    image: "airQuality",
    summary: "Cleaner, healthier air. Filtration, humidity control and fresh-air systems for wildfire season and beyond.",
    headline: ["Breathe easy", "at home."],
    intro:
      "Colorado air is famously dry, and wildfire smoke now arrives most summers. The air inside your home can be two to five times more polluted than the air outside. We test first, then fix what the numbers show.",
    benefits: [
      { title: "Relief from smoke and allergies", body: "Hospital-grade media filters capture smoke, pollen, pet dander and fine dust." },
      { title: "Humidity that feels right", body: "Whole-home humidifiers end dry skin, nosebleeds and static shocks all winter." },
      { title: "Fresh air without the energy loss", body: "An ERV swaps stale air for fresh and keeps the heat or cool you paid for." },
      { title: "Tested, not guessed", body: "We measure particles, humidity, CO2 and VOCs before recommending anything." },
    ],
    signs: [
      "Allergies or asthma that are worse at home",
      "Dust that settles a day after cleaning",
      "Dry skin, cracked lips or static shocks in winter",
      "Lingering cooking or pet odors",
      "Smoke smell indoors during wildfire season",
      "Stuffy rooms, especially bedrooms in the morning",
    ],
    pricing: {
      from: "$0",
      range: "$350 to $3,800",
      note: "Air quality testing is free with any service visit. Solutions range from a better filter cabinet to a full fresh-air system.",
      factors: ["What the test finds", "Filtration, humidity, purification or ventilation", "Your existing ductwork"],
    },
    faqs: [
      { q: "Do I really need more than a furnace filter?", a: "A one-inch filter protects your equipment, not your lungs. A four-inch media filter catches far finer particles and lasts six to twelve months." },
      { q: "What humidity level should my home be?", a: "Between 35 and 45 percent in winter. Denver homes often sit below 20 percent without a humidifier, which is drier than the Sahara." },
      { q: "Do UV lights and air purifiers work?", a: "The right ones do, in the right application. We only install products with independent test data, and we'll tell you if you don't need one." },
    ],
    metaTitle: "Indoor Air Quality Services in Denver",
    metaDescription:
      "Whole-home air filtration, humidifiers and fresh-air systems for Denver homes. Free air quality testing with any service.",
  },
  {
    slug: "duct-cleaning",
    name: "Duct Cleaning",
    short: "Duct Cleaning",
    icon: "duct",
    mode: "both",
    image: "ducts",
    summary: "Years of dust, removed in an afternoon. Before and after photos of every run.",
    headline: ["Clean ducts.", "Clean air.", "Better airflow."],
    intro:
      "Every breath of conditioned air in your home travels through the ducts first. After a few years, and especially after a remodel, they collect dust, drywall grit and pet hair. We clean them properly with truck-mounted vacuum equipment, and we show you the proof.",
    benefits: [
      { title: "Done the right way", body: "Negative-pressure cleaning with rotary brushes, to NADCA standards. No blow-and-go." },
      { title: "See it for yourself", body: "We photograph inside your ducts before and after and send you the pictures." },
      { title: "Better airflow", body: "Clean ducts and a clean blower move more air, so rooms heat and cool more evenly." },
      { title: "Less dusting", body: "Most customers notice it on their furniture within the first week." },
    ],
    signs: [
      "You've just finished a remodel or new build",
      "Visible dust puffing from the vents at startup",
      "It's been more than five years, or never",
      "New home, unknown history",
      "Pets that shed heavily",
      "A musty smell when the system kicks on",
    ],
    pricing: {
      from: "$449",
      range: "$449 to $890",
      note: "Flat price by home size, including every supply and return, the trunk lines and the blower compartment. Dryer vent cleaning can be added for $99.",
      factors: ["Number of vents and returns", "Number of systems", "Accessibility of the ductwork"],
    },
    faqs: [
      { q: "How often should ducts be cleaned?", a: "Every five to seven years for most homes. Sooner after construction, if you have several pets or if someone in the home has allergies." },
      { q: "How long does it take?", a: "Three to four hours for an average home. You can stay home, and the system is back on when we leave." },
      { q: "I got a flyer for $99 whole-house duct cleaning. Why are you more?", a: "A real cleaning takes two techs, a truck-mounted vacuum and half a day. The $99 offers are bait for upsells. Our price is flat, in writing, before we start." },
    ],
    metaTitle: "Air Duct Cleaning in Denver | Flat-Rate Pricing",
    metaDescription:
      "Professional air duct cleaning with before and after photos. NADCA-standard methods and flat pricing from $449.",
  },
  {
    slug: "maintenance",
    name: "Maintenance Plans",
    short: "Maintenance",
    icon: "shieldCheck",
    mode: "both",
    image: "maintenance",
    summary: "Two tune-ups a year, priority service and repair discounts. Fewer breakdowns, lower bills.",
    headline: ["Small visits.", "No big surprises."],
    intro:
      "Most breakdowns we see could have been caught months earlier. A Northline maintenance plan puts a certified tech in front of your system every spring and fall, moves you to the front of the line when you need us and pays for itself in avoided repairs.",
    benefits: [
      { title: "Two precision tune-ups a year", body: "A 21-point cooling check in spring and a 24-point heating check in fall." },
      { title: "Front-of-the-line service", body: "Members are scheduled first, even during a heat wave or cold snap." },
      { title: "15 to 20 percent off repairs", body: "Plus no diagnostic fee, ever, for as long as you're a member." },
      { title: "Keeps your warranty valid", body: "Most manufacturers require yearly maintenance. We document every visit." },
    ],
    signs: [
      "You can't remember the last time it was serviced",
      "Your system is still under manufacturer warranty",
      "You'd rather budget a small monthly amount than a big repair",
      "You've had a breakdown at the worst possible time",
      "You own a rental and want it handled",
    ],
    pricing: {
      from: "$15/mo",
      range: "$15 to $39 per month",
      note: "Three plans to choose from. Cancel anytime. Pay annually and get two months free.",
      factors: ["Number of systems in the home", "Plan level", "Add-ons like humidifier or water heater service"],
    },
    faqs: [
      { q: "Is a maintenance plan worth it?", a: "For most homeowners, yes. Two tune-ups alone cost more than the Comfort plan, and maintained systems use 10 to 15 percent less energy and last years longer." },
      { q: "Can I cancel?", a: "Anytime, with no fee. If you've used more service than you've paid for, we simply bill the difference at member rates." },
      { q: "Does the plan transfer if I sell my home?", a: "Yes. It's a nice selling point, and the new owners inherit the full service history." },
    ],
    metaTitle: "HVAC Maintenance Plans in Denver",
    metaDescription:
      "Two tune-ups a year, priority scheduling and up to 20% off repairs. Northline maintenance plans from $15 a month.",
  },
  {
    slug: "commercial-hvac",
    name: "Commercial HVAC",
    short: "Commercial",
    icon: "building",
    mode: "both",
    image: "commercial",
    summary: "Rooftop units, VRF and controls for offices, restaurants and retail. Service that respects your hours.",
    headline: ["Keep the doors", "open and the", "air right."],
    intro:
      "When the air goes out, customers leave and staff slow down. We keep restaurants, offices, clinics and retail spaces comfortable with planned maintenance, fast repairs and replacements scheduled around your business, not ours.",
    benefits: [
      { title: "A dedicated account manager", body: "One person who knows your buildings, your equipment and your budget." },
      { title: "Work around your hours", body: "Before open, after close or overnight. We don't shut you down to do our job." },
      { title: "Planned maintenance that prevents downtime", body: "Quarterly service with a written report and photos for every unit." },
      { title: "Every system type", body: "Rooftop units, split systems, VRF, make-up air, walk-in coolers and building controls." },
    ],
    signs: [
      "Hot and cold complaints from staff or tenants",
      "Rooftop units older than 15 years",
      "Rising utility costs with no change in use",
      "A current vendor who's slow to respond",
      "A tenant build-out or change of use coming up",
    ],
    pricing: {
      from: "Custom",
      range: "Quoted per building",
      note: "Maintenance agreements are priced per unit, per visit. We'll walk your site and send a clear proposal within 48 hours.",
      factors: ["Number and type of units", "Visit frequency", "Roof access and building hours", "After-hours response needs"],
    },
    faqs: [
      { q: "What kinds of businesses do you serve?", a: "Restaurants, medical and dental offices, retail, light industrial, churches, schools and multi-tenant office buildings up to about 150,000 square feet." },
      { q: "Do you offer emergency service for businesses?", a: "Yes. Agreement customers get a guaranteed four-hour response, any hour, and a direct line that skips the queue." },
      { q: "Can you handle multiple locations?", a: "We manage portfolios across the Front Range with consolidated billing and one point of contact." },
    ],
    metaTitle: "Commercial HVAC Service in Denver",
    metaDescription:
      "Commercial heating, cooling and refrigeration for Denver businesses. Planned maintenance, 4-hour emergency response and after-hours scheduling.",
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
