import type { ImageKey } from "@/content/images";

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "quote"; text: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: "Cooling" | "Heating" | "Savings" | "Air Quality" | "Buying Guide";
  date: string; // ISO
  readMins: number;
  author: string;
  image: ImageKey;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "repair-or-replace-your-ac",
    title: "Repair or replace? The $5,000 rule for your air conditioner",
    excerpt: "A simple bit of math that tells you when a repair stops making sense, plus the three questions we ask before recommending either.",
    category: "Buying Guide",
    date: "2026-06-12",
    readMins: 5,
    author: "Jenna Park",
    image: "acInstall",
    body: [
      { type: "p", text: "Your AC is down, the tech has a number and now you're standing in the hallway doing math. Is it worth putting $900 into a 13-year-old system? Here's how we think about it, and how you can too." },
      { type: "h2", text: "Start with the $5,000 rule" },
      { type: "p", text: "Multiply the repair quote by the age of the system in years. If the result is more than $5,000, replacement deserves a serious look. A $400 repair on an 8-year-old unit is $3,200: fix it. A $900 repair on a 13-year-old unit is $11,700: you're likely throwing good money after bad." },
      { type: "h2", text: "Three questions that matter more than the rule" },
      { type: "ul", items: [
        "**What refrigerant does it use?** Systems built before 2010 often use R-22, which is no longer made. A leak repair can cost more than the unit is worth.",
        "**How have the last two summers gone?** One repair is a repair. Three is a pattern.",
        "**Is the house comfortable when it works?** If the upstairs is always hot, a new, properly sized system fixes a problem a repair never will.",
      ] },
      { type: "h2", text: "What a new system really saves" },
      { type: "p", text: "A 15-year-old air conditioner typically runs around 10 SEER. A modern mid-range system is 15 to 17 SEER2. For an average Denver home that's roughly $250 to $400 less in cooling costs each summer, before any rebates." },
      { type: "quote", text: "Our techs are paid a salary, not commission. If a repair is the right call, that's what we'll tell you." },
      { type: "p", text: "Still not sure? Ask for both numbers. A good contractor will price the repair and the replacement side by side and let you decide without pressure." },
    ],
  },
  {
    slug: "furnace-tune-up-checklist",
    title: "What actually happens in a furnace tune-up (all 24 points)",
    excerpt: "A real tune-up takes about an hour and a combustion analyzer. Here's the full checklist so you know what you're paying for.",
    category: "Heating",
    date: "2026-10-03",
    readMins: 6,
    author: "Marcus Reed",
    image: "furnace",
    body: [
      { type: "p", text: "Some tune-ups are a flashlight, a filter and a sales pitch. A proper one takes 60 to 75 minutes and ends with measurements you can read. This is what our techs do on every heating visit." },
      { type: "h2", text: "Safety first" },
      { type: "ul", items: [
        "Inspect the heat exchanger for cracks with a camera",
        "Test for carbon monoxide in the flue and in the home",
        "Check all gas connections for leaks",
        "Verify the flame sensor, rollout switches and high-limit switch",
      ] },
      { type: "h2", text: "Performance" },
      { type: "ul", items: [
        "Measure gas pressure and adjust for altitude",
        "Run a combustion analysis and record the numbers",
        "Measure temperature rise across the furnace",
        "Clean the burners and the flame sensor",
        "Test the igniter's resistance (they fail predictably)",
        "Check blower motor amperage and capacitor",
      ] },
      { type: "h2", text: "Why altitude matters here" },
      { type: "p", text: "At 5,280 feet there's about 17 percent less oxygen than at sea level. A furnace set up for sea level burns rich in Denver, which wastes gas and creates soot and carbon monoxide. Every furnace we touch is tuned for the elevation it lives at." },
      { type: "quote", text: "About 80 percent of the no-heat calls we run in January trace back to something a fall tune-up would have caught." },
      { type: "p", text: "The best time to schedule is September or October, before the first cold snap fills the calendar." },
    ],
  },
  {
    slug: "cut-summer-cooling-bill",
    title: "9 ways to cut your summer cooling bill without being miserable",
    excerpt: "Small changes that add up to 20 or 30 percent, ranked by how much they save and how little effort they take.",
    category: "Savings",
    date: "2026-05-20",
    readMins: 4,
    author: "Sarah Brennan-Cole",
    image: "livingRoom",
    body: [
      { type: "p", text: "Nobody wants to sweat through July to save forty dollars. These are the changes that lower your bill without lowering your comfort, in order of bang for the buck." },
      { type: "h2", text: "Free, and takes five minutes" },
      { type: "ul", items: [
        "**Change the filter.** A clogged filter can add 15 percent to your cooling cost. Check it monthly in summer.",
        "**Close blinds on south and west windows** from noon to sunset.",
        "**Set the fan to AUTO, not ON.** Running the fan constantly re-evaporates moisture off the coil.",
        "**Open every vent.** Closing vents in unused rooms raises duct pressure and wastes energy.",
      ] },
      { type: "h2", text: "Cheap and worth it" },
      { type: "ul", items: [
        "**Use a smart thermostat schedule.** Let the house drift up 4 degrees while you're out. Xcel offers rebates on most models.",
        "**Rinse the outdoor unit.** A garden hose, gentle pressure, top to bottom. Cottonwood season is brutal on coils.",
        "**Run ceiling fans counter-clockwise** and only in rooms you're in. Fans cool people, not rooms.",
      ] },
      { type: "h2", text: "Bigger wins" },
      { type: "ul", items: [
        "**Seal and insulate the attic.** In a typical Denver home this is the single best return on investment.",
        "**Get a spring tune-up.** A clean, correctly charged system uses 10 to 15 percent less power.",
      ] },
      { type: "p", text: "Colorado's cool nights are a gift. On most summer evenings you can open the windows after 9pm, flush the house and give your AC the night off." },
    ],
  },
  {
    slug: "heat-pumps-in-colorado-winters",
    title: "Do heat pumps really work in a Colorado winter?",
    excerpt: "Short answer: yes, the right ones do. Here's how cold-climate models perform at 5°F, -5°F and -15°F, and when to keep a furnace.",
    category: "Heating",
    date: "2026-01-18",
    readMins: 6,
    author: "Jenna Park",
    image: "homeSnow",
    body: [
      { type: "p", text: "Ten years ago the honest answer was 'sort of.' Today cold-climate heat pumps keep homes warm in Minnesota, Maine and Norway. Denver, with its sunny winter days, is an easy case by comparison." },
      { type: "h2", text: "What the numbers say" },
      { type: "ul", items: [
        "**At 5°F:** a cold-climate heat pump still delivers 100 percent of its rated heat.",
        "**At -5°F:** around 80 percent, still two times more efficient than electric resistance heat.",
        "**At -15°F:** still running, with backup heat filling the gap.",
      ] },
      { type: "p", text: "Denver sees single digits or lower on about 10 to 15 nights a year. That's the only window where backup heat matters." },
      { type: "h2", text: "All-electric or dual fuel?" },
      { type: "p", text: "If your furnace has years left in it, keep it. A dual-fuel system uses the heat pump down to a set temperature, usually around 20°F, then hands off to the furnace. You get most of the savings with none of the worry." },
      { type: "quote", text: "The most common thing we hear in February: 'I can't believe how even the house feels.'" },
      { type: "h2", text: "The money" },
      { type: "p", text: "Federal tax credits and Xcel Energy rebates currently take thousands off a qualifying system. We file the paperwork for you and show the net price up front." },
    ],
  },
  {
    slug: "wildfire-smoke-indoor-air",
    title: "Wildfire smoke season: how to keep the air inside your home clean",
    excerpt: "What MERV rating you really need, when to run the fan and the one setting that makes your system pull smoke in.",
    category: "Air Quality",
    date: "2026-07-29",
    readMins: 5,
    author: "Marcus Reed",
    image: "airQuality",
    body: [
      { type: "p", text: "When the Front Range disappears behind a brown haze, the particles you can't see are the ones that matter. PM2.5 from wildfire smoke is small enough to pass straight through a basic furnace filter." },
      { type: "h2", text: "On a smoky day" },
      { type: "ul", items: [
        "Close windows and the fireplace damper",
        "Set your thermostat fan to ON so air keeps passing through the filter",
        "Turn off any fresh-air intake or set your ERV to recirculate",
        "Skip the swamp cooler. It pulls outside air directly into the house.",
      ] },
      { type: "h2", text: "The filter that makes the difference" },
      { type: "p", text: "A one-inch fiberglass filter is rated around MERV 4. Smoke particles need MERV 13 or better. Most systems can't breathe through a one-inch MERV 13, which is why we install four-inch media cabinets: more surface area, same airflow, far cleaner air." },
      { type: "quote", text: "With a MERV 13 media filter and the fan on, indoor PM2.5 typically drops by 80 percent within an hour." },
      { type: "h2", text: "For sensitive lungs" },
      { type: "p", text: "If someone at home has asthma, add a portable HEPA unit in the bedroom and ask us about whole-home air purification. And if you want to know what you're breathing right now, air quality testing is free with any Northline visit." },
    ],
  },
  {
    slug: "what-size-ac-do-i-need",
    title: "What size AC do I need? Why bigger is not better",
    excerpt: "An oversized air conditioner costs more, breaks sooner and leaves you clammy. Here's how proper sizing works.",
    category: "Cooling",
    date: "2026-04-08",
    readMins: 4,
    author: "Luis Ortega",
    image: "homeDusk",
    body: [
      { type: "p", text: "The most common mistake in our industry is replacing a three-ton unit with a three-ton unit because that's what was there. The second most common is going up a size 'just to be safe.'" },
      { type: "h2", text: "Why oversizing hurts" },
      { type: "ul", items: [
        "**Short cycling.** The system blasts cold air, satisfies the thermostat in five minutes and shuts off. Starts and stops are what wear out compressors.",
        "**Uneven rooms.** The hallway by the thermostat is cold. The bedrooms never catch up.",
        "**Higher bills.** Startup is the least efficient part of every cycle.",
        "**More noise.** Bigger equipment pushes more air through the same ducts.",
      ] },
      { type: "h2", text: "How sizing should be done" },
      { type: "p", text: "A Manual J load calculation measures your home room by room: square footage, window size and direction, insulation, ceiling height, air leakage and even how many people live there. It takes about an hour and it's the only way to know." },
      { type: "quote", text: "In about one of every three homes we measure, the existing system is at least a half-ton too large." },
      { type: "p", text: "Every Northline estimate includes a full load calculation at no charge. If a contractor sizes your system from the driveway, get another quote." },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
