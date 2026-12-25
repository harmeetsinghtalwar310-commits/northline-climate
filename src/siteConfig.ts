/**
 * SITE CONFIG — every business detail lives here.
 *
 * To reuse this site for another client, edit this file (and the copy in
 * src/content/*). Nothing else hard-codes the company name, phone number,
 * address, hours, cities or prices.
 */

export type ServiceCity = {
  slug: string;
  name: string;
  state: string;
  lat: number;
  lng: number;
  /** Typical arrival time for an emergency call, in minutes. */
  responseMins: number;
  /** One line that makes the city page feel local. */
  blurb: string;
  neighborhoods: string[];
  zips: string[];
};

export const siteConfig = {
  /**
   * True while the business is fictional. Shows the demo strip, keeps the site
   * out of search engines, leaves ratings out of structured data and discards
   * form entries. Set to false only once every detail below is real and verified.
   */
  demo: true as boolean,

  name: "Northline Climate Co.",
  shortName: "Northline",
  legalName: "Northline Climate Company, LLC",
  trade: "HVAC",
  tagline: "Perfect comfort. Every season. Guaranteed.",
  description:
    "Family-owned heating and cooling for Denver-area homes and businesses. Licensed, insured, and on call 24/7 with upfront pricing and a 100% satisfaction guarantee.",
  url: "https://northline-climate-henna.vercel.app",
  founded: 1998,

  phone: {
    display: "(303) 555-0142",
    href: "tel:+13035550142",
    e164: "+13035550142",
  },
  sms: {
    display: "Text us",
    href: "sms:+13035550142",
  },
  email: "hello@northline.example",

  /** Shown in the privacy policy once `demo` is off. Confirm it with the client. */
  leadRetention: "24 months",

  address: {
    street: "2150 W 29th Avenue",
    city: "Denver",
    state: "CO",
    zip: "80211",
    country: "US",
    lat: 39.7585,
    lng: -105.0133,
  },

  /** Shown to people. `schema` feeds the structured data. */
  hours: {
    office: "Mon to Sat, 7am to 7pm",
    emergency: "Emergency service 24/7, 365 days a year",
    schema: [
      {
        days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  },

  license: "Colorado Mechanical Contractor Lic. #MC-204418",

  /** Trust signals. Used in the trust bar, hero and schema. */
  rating: {
    value: 4.9,
    count: 2184,
    source: "Google",
  },
  stats: {
    yearsInBusiness: new Date().getFullYear() - 1998,
    homesServed: 18400,
    responseMins: 60,
    techs: 34,
  },
  trustBar: [
    { label: "Licensed & insured", detail: "Colorado MC-204418" },
    { label: "4.9 on Google", detail: "2,184 reviews" },
    { label: "BBB A+ rated", detail: "Accredited since 2004" },
    { label: "24/7 emergency", detail: "Live answer, every hour" },
    { label: "NATE-certified techs", detail: "Background checked" },
  ],
  guarantees: [
    "Upfront pricing",
    "No overtime charges",
    "100% satisfaction",
  ],

  offer: {
    amount: 50,
    headline: "$50 off your first service",
    code: "NORTHLINE50",
    terms: "New customers only. One per household. Not valid with other offers.",
  },

  financing: {
    partner: "GreenSky and Wells Fargo Home Projects",
    aprs: [0, 6.99, 9.99],
    terms: [36, 60, 84, 120],
    minAmount: 1500,
    maxAmount: 25000,
    defaultAmount: 9500,
    defaultTerm: 84,
    defaultApr: 6.99,
  },

  social: {
    google: "https://www.google.com/maps",
    facebook: "https://www.facebook.com",
    instagram: "https://www.instagram.com",
    nextdoor: "https://nextdoor.com",
  },

  region: {
    name: "the Denver metro",
    short: "Denver",
    state: "Colorado",
    /** Local color used in copy. */
    summer: "a 98° July afternoon",
    winter: "a ten-below January night",
  },

  /** Rough highway lines for the stylized service-area map (lat, lng pairs). */
  mapRoads: [
    {
      name: "I-25",
      points: [
        [40.02, -104.985],
        [39.9, -104.988],
        [39.78, -104.995],
        [39.74, -105.012],
        [39.68, -104.99],
        [39.6, -104.9],
        [39.52, -104.87],
        [39.44, -104.87],
      ],
    },
    {
      name: "I-70",
      points: [
        [39.705, -105.3],
        [39.74, -105.2],
        [39.785, -105.08],
        [39.78, -104.99],
        [39.775, -104.85],
        [39.74, -104.66],
      ],
    },
    {
      name: "C-470",
      points: [
        [39.705, -105.2],
        [39.62, -105.16],
        [39.565, -105.08],
        [39.565, -104.98],
        [39.565, -104.87],
        [39.6, -104.78],
        [39.72, -104.72],
        [39.85, -104.72],
      ],
    },
    {
      name: "US-36",
      points: [
        [39.82, -105.02],
        [39.88, -105.07],
        [39.93, -105.11],
        [39.99, -105.2],
      ],
    },
  ] as { name: string; points: [number, number][] }[],

  cities: [
    {
      slug: "denver",
      name: "Denver",
      state: "CO",
      lat: 39.7392,
      lng: -104.9903,
      responseMins: 35,
      blurb:
        "From 1920s bungalows in Wash Park to new builds in Central Park, we know how Denver homes are put together and what their systems need.",
      neighborhoods: ["Washington Park", "Highlands", "Capitol Hill", "Central Park", "Sloan's Lake"],
      zips: ["80202", "80205", "80209", "80211", "80220"],
    },
    {
      slug: "aurora",
      name: "Aurora",
      state: "CO",
      lat: 39.7294,
      lng: -104.8319,
      responseMins: 45,
      blurb:
        "Aurora's open plains mean more wind, more dust and bigger temperature swings. We size and seal systems to handle all three.",
      neighborhoods: ["Southlands", "Tallyn's Reach", "Saddle Rock", "Del Mar", "Mission Viejo"],
      zips: ["80010", "80013", "80015", "80016", "80017"],
    },
    {
      slug: "lakewood",
      name: "Lakewood",
      state: "CO",
      lat: 39.7047,
      lng: -105.0814,
      responseMins: 40,
      blurb:
        "Many Lakewood homes still run their original 1970s furnaces. We keep the good ones going and replace the rest without the hard sell.",
      neighborhoods: ["Belmar", "Green Mountain", "Applewood", "Bear Creek", "Eiber"],
      zips: ["80214", "80215", "80226", "80227", "80228"],
    },
    {
      slug: "arvada",
      name: "Arvada",
      state: "CO",
      lat: 39.8028,
      lng: -105.0875,
      responseMins: 40,
      blurb:
        "Arvada sits a little higher and runs a little colder. We tune every furnace for altitude so it burns clean and lasts.",
      neighborhoods: ["Olde Town", "Candelas", "Leyden Rock", "Lake Arbor", "Ralston Valley"],
      zips: ["80002", "80003", "80004", "80005", "80007"],
    },
    {
      slug: "westminster",
      name: "Westminster",
      state: "CO",
      lat: 39.8367,
      lng: -105.0372,
      responseMins: 45,
      blurb:
        "Halfway between Denver and Boulder, Westminster gets weather from both. Our crews are there most days of the week.",
      neighborhoods: ["Legacy Ridge", "Bradburn", "The Ranch", "Hyland Greens", "Standley Lake"],
      zips: ["80020", "80021", "80030", "80031", "80234"],
    },
    {
      slug: "thornton",
      name: "Thornton",
      state: "CO",
      lat: 39.868,
      lng: -104.9719,
      responseMins: 50,
      blurb:
        "Thornton's newer neighborhoods are full of builder-grade equipment hitting the 12-year mark. We help you plan the upgrade before it fails.",
      neighborhoods: ["Eastlake", "Hunters Glen", "Trailside", "Fallbrook Farms", "North Creek Farms"],
      zips: ["80229", "80233", "80241", "80260", "80602"],
    },
    {
      slug: "centennial",
      name: "Centennial",
      state: "CO",
      lat: 39.5807,
      lng: -104.8772,
      responseMins: 45,
      blurb:
        "Two-story Centennial homes are famous for a hot upstairs. Zoning, duct fixes and right-sized equipment solve it for good.",
      neighborhoods: ["Willow Creek", "Homestead", "Piney Creek", "The Knolls", "Heritage Greens"],
      zips: ["80015", "80111", "80112", "80121", "80122"],
    },
    {
      slug: "littleton",
      name: "Littleton",
      state: "CO",
      lat: 39.6133,
      lng: -105.0166,
      responseMins: 45,
      blurb:
        "From historic downtown to Ken Caryl, Littleton homes range from 1900 to last year. We service every era of equipment.",
      neighborhoods: ["Downtown Littleton", "Ken Caryl", "Columbine", "Roxborough", "SouthPark"],
      zips: ["80120", "80123", "80125", "80127", "80128"],
    },
    {
      slug: "highlands-ranch",
      name: "Highlands Ranch",
      state: "CO",
      lat: 39.5539,
      lng: -104.9689,
      responseMins: 50,
      blurb:
        "Most Highlands Ranch systems were installed within a few years of each other, so they age out together. We are ready for it.",
      neighborhoods: ["BackCountry", "Firelight", "Westridge", "Eastridge", "Northridge"],
      zips: ["80126", "80129", "80130", "80163"],
    },
    {
      slug: "golden",
      name: "Golden",
      state: "CO",
      lat: 39.7555,
      lng: -105.2211,
      responseMins: 55,
      blurb:
        "Foothills living means cold canyon air and big sun. Heat pumps and smart zoning shine in Golden.",
      neighborhoods: ["Downtown Golden", "Mesa Meadows", "Genesee", "Table Mountain", "Golden Hills"],
      zips: ["80401", "80403", "80419"],
    },
    {
      slug: "broomfield",
      name: "Broomfield",
      state: "CO",
      lat: 39.9205,
      lng: -105.0867,
      responseMins: 55,
      blurb:
        "Broomfield homeowners care about efficiency, and so do we. Ask us about rebates on heat pumps and high-efficiency furnaces.",
      neighborhoods: ["Anthem", "Broadlands", "Wildgrass", "Interlocken", "McKay Landing"],
      zips: ["80020", "80021", "80023", "80038"],
    },
    {
      slug: "parker",
      name: "Parker",
      state: "CO",
      lat: 39.5186,
      lng: -104.7614,
      responseMins: 60,
      blurb:
        "Parker's larger lots and larger homes often need two systems working in step. We balance them so every room feels the same.",
      neighborhoods: ["Stonegate", "Stroh Ranch", "Canterberry Crossing", "The Pinery", "Idyllwilde"],
      zips: ["80134", "80138"],
    },
  ] as ServiceCity[],

  nav: [
    { label: "Services", href: "/services" },
    { label: "Maintenance Plans", href: "/maintenance-plans" },
    { label: "Financing", href: "/financing" },
    { label: "About", href: "/about" },
    { label: "Reviews", href: "/reviews" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "Resources", href: "/blog" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
