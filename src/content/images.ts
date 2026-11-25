/**
 * IMAGE LIBRARY — every photo on the site, in one place.
 *
 * These are free Unsplash placeholders. To use a client's own photography,
 * drop files in /public/images and change `src` to "/images/your-file.jpg".
 * All photos get the same color grade in CSS (.photo-grade / .photo-tint)
 * so mixed sources still look like one shoot.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=75`;

export const images = {
  // Services
  acRepair: { src: u("1625148230889-8195e85aae6b"), alt: "Technician with a tool belt ready to start a repair" },
  acInstall: { src: u("1776860155275-eee24bfb1dee"), alt: "New outdoor unit installed beside a modern home" },
  furnace: { src: u("1761319914911-71b059a655d8"), alt: "Warm living room with a fire going on a winter day" },
  heatPump: { src: u("1776860150305-108ed577d7d4"), alt: "Heat pump outdoor unit next to a brick home" },
  miniSplit: { src: u("1654880821975-681bd2ff42ae"), alt: "Bright room cooled by a wall-mounted ductless unit" },
  airQuality: { src: u("1631510390389-c1e4fb20ff31"), alt: "Sunlit living room with clean, fresh air" },
  ducts: { src: u("1574334292321-4844f63aefef"), alt: "Clean white ductwork" },
  maintenance: { src: u("1770625467384-304e461ef1be"), alt: "Hand adjusting a modern wall thermostat" },
  commercial: { src: u("1705579605238-24a90c8799c5"), alt: "Technician inspecting rooftop units on a commercial building" },

  // Home page + general
  techAtWork: { src: u("1660330589827-da8ab7dd3c02"), alt: "Northline technician working on an outdoor panel" },
  techRoof: { src: u("1642749776312-aa42ce20c9f5"), alt: "Two technicians servicing equipment" },
  homeDusk: { src: u("1748063578185-3d68121b11ff"), alt: "Modern home glowing at dusk" },
  homeEvening: { src: u("1494526585095-c41746248156"), alt: "House with a lit doorway under an evening sky" },
  homeSnow: { src: u("1771680968896-cfd9b8f7244e"), alt: "Modern home in a snowy landscape" },
  homeWinter: { src: u("1765728141777-dc576c7aa261"), alt: "White house covered in snow" },
  family: { src: u("1758598737810-7489fde716af"), alt: "Mother and son relaxing on the couch at home" },
  familyOutside: { src: u("1609220136736-443140cffec6"), alt: "Family together outside their home" },
  livingRoom: { src: u("1770736158887-9a0f3702416e"), alt: "Comfortable living room with a sectional sofa" },
  cabinRoom: { src: u("1777895868494-4e01af8487b6"), alt: "Cozy living room with a fireplace" },
  thermostat: { src: u("1545259741-2ea3ebf61fa3"), alt: "Smart thermostat on a wall" },
  city: { src: u("1648441095877-90406e6ba04d"), alt: "Denver skyline with the Rocky Mountains behind it" },
  citySunset: { src: u("1709689702529-6fa1f343e108"), alt: "Sun setting over the city" },
  rooftops: { src: u("1768677432858-b9a8608dd849"), alt: "Rooftop mechanical equipment on city buildings" },
  ductwork: { src: u("1786840671711-bdabee8634cf"), alt: "Flexible ventilation ducts" },

  // Before / after
  before: { src: u("1566917064245-1c6bff30dbf1"), alt: "Old, worn outdoor AC unit before replacement" },
  after: { src: u("1710829558360-6f8f5e49fedd"), alt: "New high-efficiency outdoor unit after installation" },

  // Team
  team1: { src: u("1772082177514-9c4470efe984"), alt: "Portrait of Mike Brennan" },
  team2: { src: u("1573497019236-17f8177b81e8"), alt: "Portrait of Sarah Brennan-Cole" },
  team3: { src: u("1551825687-f9de1603ed8b"), alt: "Portrait of Marcus Reed beside a service truck" },
  team4: { src: u("1621905252507-b35492cc74b4"), alt: "Portrait of Luis Ortega" },
  team5: { src: u("1573496527892-904f897eb744"), alt: "Portrait of Jenna Park" },
  team6: { src: u("1607990283143-e81e7a2c9349"), alt: "Portrait of Devon Walsh" },
} as const;

export type ImageKey = keyof typeof images;

/** Adds a width so next/image and OG renderers request a sensible size. */
export const sized = (key: ImageKey, w = 1600) => `${images[key].src}&w=${w}`;
