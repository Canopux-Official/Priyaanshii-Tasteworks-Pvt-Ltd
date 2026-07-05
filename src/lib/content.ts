/**
 * Homepage content model.
 * Imagery references curated photography (Unsplash) as production stand-ins;
 * replace `src` values with the brand's own shoot when available.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface ImageAsset {
  src: string;
  alt: string;
}

export const hero: {
  image: ImageAsset;
  eyebrow: string;
  headline: string[];
  copy: string;
} = {
  image: {
    src: u("1414235077428-338989a2e8c0", 2000),
    alt: "A happy family gathered around a table, enjoying a meal together",
  },
  eyebrow: "Priyaanshii Tasteworks",
  headline: ["One Passion.", "Many Experiences.", "for Great Food."],
  copy: "A family of hospitality experiences — a tea house, a family table, and a catering studio — bound together by a single belief: that the way we feed people is the way we care for them.",
};

export const intro: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: ImageAsset;
  signature: string;
} = {
  eyebrow: "Who we are",
  heading: "Hospitality is not a service we provide. It is the way we live.",
  paragraphs: [
    "Priyaanshii Tasteworks began with a simple table and an open kitchen. Over the years it grew into three distinct houses, each with its own rhythm, yet each shaped by the same hands and the same standards.",
    "We source carefully, cook honestly, and host generously. Whether it is the first cup of the morning or a celebration that gathers a thousand guests, the intention never changes — to make people feel genuinely looked after.",
  ],
  image: {
    src: u("1466637574441-749b8f19452f", 1400),
    alt: "A chef's hands plating a dish with quiet precision",
  },
  signature: "The Priyaanshii family",
};

export interface BrandFeature {
  index: string;
  id: string;
  name: string;
  category: string;
  description: string;
  cta: { label: string; href: string };
  image: ImageAsset;
  secondaryImage?: ImageAsset;
}

export const brandFeatures: BrandFeature[] = [
  {
    index: "01",
    id: "sukoon",
    name: "Sukoon Tea Point",
    category: "Café & Beverage House",
    description:
      "A quiet corner of the city where the kettle never really stops. Single-estate teas, slow coffee, and the kind of unhurried mornings that have become rare. Sukoon is built for the pause between things.",
    cta: { label: "Visit Sukoon", href: "/sukoon" },
    image: {
      src: u("1495474472287-4d71bcdd2085", 1400),
      alt: "Steam rising from a freshly poured cup on a café counter",
    },
    secondaryImage: {
      src: u("1559496417-e7f25cb247f3", 900),
      alt: "A calm café interior bathed in soft daylight",
    },
  },
  {
    index: "02",
    id: "apna-adda",
    name: "Apna Adda",
    category: "Family Restaurant",
    description:
      "The table everyone returns to. Generous plates, familiar flavours, and rooms made for long lunches and louder dinners. Apna Adda is where families measure the years in shared meals.",
    cta: { label: "Discover Apna Adda", href: "/apna-adda" },
    image: {
      src: u("1552566626-52f8b828add9", 1400),
      alt: "A warm family restaurant interior with set tables",
    },
    secondaryImage: {
      src: u("1504674900247-0877df9cc836", 900),
      alt: "A spread of home-style dishes shared across a table",
    },
  },
  {
    index: "03",
    id: "catering",
    name: "Priyaanshii Catering & Events",
    category: "Catering & Event Management",
    description:
      "From an intimate gathering to a wedding of a thousand, we plan, cook, and host with the same composure. Catering is where our kitchen meets your occasion — and nothing is left to chance.",
    cta: { label: "Plan Your Event", href: "/catering" },
    image: {
      src: u("1519225421980-715cb0215aed", 1600),
      alt: "An elegantly set banquet table at a celebration",
    },
  },
];

export interface Experience {
  title: string;
  caption: string;
  image: ImageAsset;
}

export const experiences: Experience[] = [
  {
    title: "Wedding Banquet",
    caption: "Tables set with care",
    image: {
      src: u("1519225421980-715cb0215aed", 1000),
      alt: "An elegantly styled wedding banquet with refined table settings",
    },
  },
  {
    title: "Buffet Service",
    caption: "Crafted at scale",
    image: {
      src: u("1530062845289-9109b2c9c868", 1000),
      alt: "A beautifully presented catering buffet spread at an event",
    },
  },
  {
    title: "Live Counters",
    caption: "Food in motion",
    image: {
      src: u("1556910103-1c02745aae4d", 1000),
      alt: "A live food counter with chefs serving guests at an event",
    },
  },
  {
    title: "Birthday Celebration",
    caption: "A reason to gather",
    image: { src: u("1530103862676-de8c9debad1d", 1000), alt: "A celebratory table set for a party" },
  },
  {
    title: "Wedding Reception",
    caption: "The day of days",
    image: { src: u("1464366400600-7168b8af9bc3", 1000), alt: "A wedding reception venue dressed for guests" },
  },
  {
    title: "Corporate Event",
    caption: "Hospitality, at scale",
    image: { src: u("1511795409834-ef04bbd61622", 1000), alt: "A well-organised corporate gathering" },
  },
];

export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceGroup {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  ctaLabel: string;
  items: ServiceItem[];
}

export const services: {
  eyebrow: string;
  heading: string;
  intro: string;
  groups: ServiceGroup[];
} = {
  eyebrow: "Our Services",
  heading: "Everything we do, under one roof.",
  intro:
    "From a quiet morning cup to a thousand-guest celebration — Priyaanshii Tasteworks brings together event management and two beloved dining houses.",
  groups: [
    {
      id: "events",
      title: "Event Management",
      subtitle: "Priyaanshii Catering & Events",
      href: "/catering",
      ctaLabel: "Plan your event",
      items: [
        { name: "Weddings", description: "Full-day orchestration from ceremony to farewell" },
        { name: "Receptions", description: "Grand arrivals, toasts, and seamless flow" },
        { name: "Engagement Ceremonies", description: "Intimate celebrations, thoughtfully staged" },
        { name: "Birthday Celebrations", description: "Milestones made memorable at any scale" },
        { name: "Corporate Events", description: "Polished, punctual, and professionally hosted" },
        { name: "Social Gatherings", description: "Anniversaries, reunions, and good company" },
        { name: "Outdoor Events", description: "Open-air celebrations with full coordination" },
        { name: "Private Functions", description: "Discreet, bespoke occasions at home or venue" },
      ],
    },
    {
      id: "sukoon",
      title: "Sukoon Tea Point",
      subtitle: "Café & Beverage House",
      href: "/sukoon",
      ctaLabel: "Visit Sukoon",
      items: [
        { name: "Premium Teas", description: "Single-estate brews, poured with care" },
        { name: "Specialty Coffee", description: "Slow espresso and filter, made to order" },
        { name: "Cold Coffee & Shakes", description: "Cool, creamy companions for warm afternoons" },
        { name: "Mocktails", description: "Refreshing, layered, alcohol-free" },
        { name: "Fresh Bakery", description: "Croissants, cakes, cookies, and daily bakes" },
        { name: "Light Bites", description: "Sandwiches, puffs, and savoury snacks" },
        { name: "Seasonal Specials", description: "A rotating menu that follows the calendar" },
        { name: "Café Dining", description: "A calm space for unhurried mornings and pauses" },
      ],
    },
    {
      id: "apna-adda",
      title: "Apna Adda",
      subtitle: "Family Restaurant",
      href: "/apna-adda",
      ctaLabel: "Discover Apna Adda",
      items: [
        { name: "North Indian", description: "Slow gravies, warm breads, familiar comfort" },
        { name: "South Indian", description: "Crisp dosas, idlis, and light classics" },
        { name: "Tandoor & Kebabs", description: "Charred over open flame, served hot" },
        { name: "Chinese & Indo-Chinese", description: "Wok-tossed favourites for the table" },
        { name: "Biryani", description: "Layered, fragrant, and generously portioned" },
        { name: "Family Gatherings", description: "Tables built for generations eating together" },
        { name: "Group & Party Dining", description: "Birthdays, weekends, and celebrations" },
        { name: "Desserts & Beverages", description: "A sweet close and cooling drinks" },
      ],
    },
  ],
};

export interface Value {
  title: string;
  body: string;
}

export const philosophy: { heading: string; values: Value[] } = {
  heading: "What stays the same across everything we do.",
  values: [
    {
      title: "Fresh ingredients",
      body: "We buy close to the source and cook close to the order. Freshness is not a claim on our menus — it is a discipline in our kitchens.",
    },
    {
      title: "Thoughtful hospitality",
      body: "Service is attention made visible. We notice the empty glass, the waiting guest, the small preference — and we act before being asked.",
    },
    {
      title: "Consistency",
      body: "The hundredth plate must taste like the first. Our recipes, training, and standards exist so that trust is never a gamble.",
    },
    {
      title: "Memorable experiences",
      body: "People rarely remember a menu. They remember how an evening felt. We design for the feeling, then let the food carry it.",
    },
    {
      title: "Reliable execution",
      body: "From a single table to a thousand guests, the plan holds. Calm logistics are the quiet foundation beneath every celebration.",
    },
  ],
};

export interface GalleryImage extends ImageAsset {
  ratio: "portrait" | "landscape" | "square";
  span?: "tall" | "wide";
}

export const gallery: GalleryImage[] = [
  { src: u("1504674900247-0877df9cc836", 1000), alt: "A plated dish photographed from above", ratio: "portrait", span: "tall" },
  { src: u("1517248135467-4c7edcad34c4", 1000), alt: "A restaurant interior with warm lighting", ratio: "landscape" },
  { src: u("1556679343-c7306c1976bc", 800), alt: "A cup of tea on a wooden table", ratio: "square" },
  { src: u("1519225421980-715cb0215aed", 1000), alt: "An outdoor event table set for guests", ratio: "landscape", span: "wide" },
  { src: u("1466978913421-dad2ebd01d17", 800), alt: "A barista preparing coffee", ratio: "portrait" },
  { src: u("1555244162-803834f70033", 1000), alt: "An elegantly plated catering dish", ratio: "square" },
  { src: u("1464366400600-7168b8af9bc3", 1000), alt: "A wedding catering setup", ratio: "portrait", span: "tall" },
  { src: u("1414235077428-338989a2e8c0", 1000), alt: "Guests dining together", ratio: "landscape" },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "They catered our daughter's wedding for six hundred guests and it ran like a single, calm afternoon. Not one detail slipped. Our families are still talking about the food.",
    author: "Anjali & Rohit Mehra",
    role: "Wedding, 600 guests",
  },
  {
    quote:
      "Sukoon has quietly become part of my mornings. The same warm welcome, the same perfect cup — every single day.",
    author: "Devika Nair",
    role: "Regular, Sukoon Tea Point",
  },
  {
    quote:
      "Apna Adda is where three generations of my family eat together. That tells you everything you need to know.",
    author: "Suresh Kulkarni",
    role: "Guest, Apna Adda",
  },
];

export const finalCta: {
  eyebrow: string;
  heading: string;
  copy: string;
  cta: { label: string; href: string };
  image: ImageAsset;
} = {
  eyebrow: "Let's begin",
  heading: "Planning something special?",
  copy: "Tell us about the occasion. Whether it is an intimate dinner or a celebration of a thousand, our team will help you shape it from the first idea to the final toast.",
  cta: { label: "Contact our team", href: "/contact" },
  image: {
    src: u("1530103862676-de8c9debad1d", 2000),
    alt: "A candlelit celebration table at dusk",
  },
};
