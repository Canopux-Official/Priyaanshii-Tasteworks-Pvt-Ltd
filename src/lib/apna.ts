/**
 * Apna Adda — page content model.
 * Curated photography (Unsplash) as production stand-ins;
 * replace `src` values with the restaurant's own shoot when available.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface ImageAsset {
  src: string;
  alt: string;
}

/** Fixed colors for text on light brand surfaces — immune to dark-mode token inversion */
export const apnaOnLight = {
  text: "#2c2418",
  textSecondary: "#5c5248",
  textMuted: "#8a8078",
  border: "#d4cdc2",
} as const;

export const apnaNav = {
  links: [
    { label: "Our Story", href: "#story" },
    { label: "Cuisine", href: "#cuisine" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reserve", href: "#reserve" },
    { label: "All Brands", href: "/#brands" },
  ],
  cta: { label: "Reserve a Table", href: "#reserve" },
};

export const apnaHero: {
  image: ImageAsset;
  eyebrow: string;
  headline: string[];
  copy: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
} = {
  image: {
    src: u("1552566626-52f8b828add9", 2000),
    alt: "A warm, busy family restaurant dining room in the evening",
  },
  eyebrow: "Apna Adda · A Priyaanshii house",
  headline: ["Every meal", "brings people", "together."],
  copy: "A family restaurant in the truest sense — generous plates, familiar flavours, and rooms made for long lunches and louder dinners. Whoever you bring, there's always a place at the table.",
  primaryCta: { label: "Reserve a Table", href: "#reserve" },
  secondaryCta: { label: "Explore the Menu", href: "#cuisine" },
};

export const apnaStory: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: ImageAsset;
  detailImage: ImageAsset;
} = {
  eyebrow: "Our story",
  heading: "An adda is a place you belong. Ours just happens to serve dinner.",
  paragraphs: [
    "Apna Adda began as a family kitchen that never quite knew when to stop cooking. Neighbours became regulars, regulars became friends, and the table kept getting longer.",
    "We cook the food we grew up on — recipes passed down, tasted countless times, and made fresh every single day. Nothing fussy, nothing pretending to be what it isn't. Just honest cooking, served generously.",
    "Birthdays, anniversaries, ordinary Tuesdays — the occasions change, the welcome doesn't. This is where your people gather, and we wouldn't have it any other way.",
  ],
  image: {
    src: u("1504674900247-0877df9cc836", 1400),
    alt: "A generous spread of home-style dishes shared across a table",
  },
  detailImage: {
    src: u("1467003909585-2f8a72700288", 900),
    alt: "Friends laughing together over a shared meal",
  },
};

export interface Cuisine {
  name: string;
  note: string;
  image: ImageAsset;
}

export const apnaCuisine: { eyebrow: string; heading: string; intro: string; categories: Cuisine[] } = {
  eyebrow: "Signature cuisine",
  heading: "Eight kitchens, one table.",
  intro:
    "From the tandoor's char to the wok's smoke, our menu travels widely and lands generously. A few of the families we cook from:",
  categories: [
    { name: "North Indian", note: "Slow gravies, warm breads", image: { src: u("1585937421612-70a008356fbe", 1000), alt: "A rich North Indian curry served in a bowl" } },
    { name: "Chinese", note: "Wok-tossed, smoky, fast", image: { src: u("1525755662778-989d0524087e", 1000), alt: "A plate of Indo-Chinese noodles" } },
    { name: "Tandoor", note: "Charred over open flame", image: { src: u("1599487488170-d11ec9c172f0", 1000), alt: "Assorted tandoori kebabs on a platter" } },
    { name: "South Indian", note: "Crisp, light, comforting", image: { src: u("1630383249896-424e482df921", 1000), alt: "A crisp dosa with chutneys" } },
    { name: "Biryani", note: "Layered, fragrant, unhurried", image: { src: u("1563379091339-03b21ab4a4f8", 1000), alt: "A pot of fragrant biryani" } },
    { name: "Snacks", note: "The in-between favourites", image: { src: u("1601050690597-df0568f70950", 1000), alt: "A plate of Indian street-style snacks" } },
    { name: "Desserts", note: "A sweet last word", image: { src: u("1606313564200-e75d5e30476c", 1000), alt: "A plated Indian dessert" } },
    { name: "Beverages", note: "Cooling, classic, fresh", image: { src: u("1544145945-f90425340c7e", 1000), alt: "Refreshing house beverages" } },
  ],
};

export interface DiningWay {
  title: string;
  body: string;
  image: ImageAsset;
}

export const apnaDining: { eyebrow: string; heading: string; ways: DiningWay[] } = {
  eyebrow: "Dining experience",
  heading: "However you gather, we set the table.",
  ways: [
    {
      title: "Family Gatherings",
      body: "Long tables, shared platters, and room for three generations to argue happily over the last piece.",
      image: { src: u("1414235077428-338989a2e8c0", 1200), alt: "A large family gathered around a dining table" },
    },
    {
      title: "Birthday Celebrations",
      body: "We'll handle the cake, the candles, and the quiet word with the kitchen. You handle the wish.",
      image: { src: u("1530103862676-de8c9debad1d", 1000), alt: "A birthday celebration table" },
    },
    {
      title: "Weekend Dining",
      body: "The unhurried meal the week was building toward. Come early, stay late.",
      image: { src: u("1559339352-11d035aa65de", 1000), alt: "A relaxed weekend dinner setting" },
    },
    {
      title: "Lunch Meetings",
      body: "Good food makes for good conversation. A calmer corner when the talk turns to business.",
      image: { src: u("1517248135467-4c7edcad34c4", 1000), alt: "A bright restaurant interior suited to lunch meetings" },
    },
    {
      title: "Group Dining",
      body: "Bring the whole crew. We're at our best when the room is full and the plates keep coming.",
      image: { src: u("1555396273-367ea4eb4db5", 1000), alt: "A lively group dining together" },
    },
  ],
};

export interface Dish {
  name: string;
  description: string;
  image: ImageAsset;
}

export const apnaChef: { eyebrow: string; heading: string; dishes: Dish[] } = {
  eyebrow: "From the pass",
  heading: "The chef's recommendations.",
  dishes: [
    {
      name: "Dum Gosht Biryani",
      description: "Sealed and slow-cooked, layered with saffron rice and tender lamb.",
      image: { src: u("1563379091339-03b21ab4a4f8", 1200), alt: "A serving of dum gosht biryani" },
    },
    {
      name: "Tandoori Platter",
      description: "A selection from the clay oven — charred, smoky, and meant for sharing.",
      image: { src: u("1599487488170-d11ec9c172f0", 1200), alt: "A mixed tandoori platter" },
    },
    {
      name: "Butter Chicken & Naan",
      description: "The one everyone orders, made the way it ought to be — rich, balanced, generous.",
      image: { src: u("1588166524941-3bf61a9c41db", 1200), alt: "Butter chicken served with naan" },
    },
  ],
};

export interface GalleryImage extends ImageAsset {
  ratio: "portrait" | "landscape" | "square";
}

export const apnaGallery: { eyebrow: string; heading: string; images: GalleryImage[] } = {
  eyebrow: "Inside Apna Adda",
  heading: "The room, the food, the people.",
  images: [
    { src: u("1517248135467-4c7edcad34c4", 1000), alt: "Warm restaurant interior", ratio: "portrait" },
    { src: u("1555396273-367ea4eb4db5", 1000), alt: "Guests dining together", ratio: "landscape" },
    { src: u("1600891964092-4316c288032e", 800), alt: "A beautifully plated main course", ratio: "square" },
    { src: u("1552566626-52f8b828add9", 1000), alt: "Set dining tables awaiting guests", ratio: "landscape" },
    { src: u("1514933651103-005eec06c04b", 800), alt: "Evening ambience in the dining room", ratio: "portrait" },
    { src: u("1585937421612-70a008356fbe", 1000), alt: "A signature curry dish", ratio: "square" },
    { src: u("1559339352-11d035aa65de", 1000), alt: "A relaxed dinner table", ratio: "portrait" },
    { src: u("1467003909585-2f8a72700288", 1000), alt: "Friends sharing a meal", ratio: "landscape" },
  ],
};

export interface Review {
  quote: string;
  author: string;
  role: string;
}

export const apnaReviews: { eyebrow: string; heading: string; items: Review[] } = {
  eyebrow: "Guest reviews",
  heading: "Three generations, one table.",
  items: [
    {
      quote:
        "Apna Adda is where three generations of my family eat together. That tells you everything you need to know.",
      author: "Suresh Kulkarni",
      role: "Guest of nine years",
    },
    {
      quote:
        "We've had every birthday here for as long as the kids can remember. They make the whole evening feel effortless.",
      author: "Meera & Sandeep Rao",
      role: "Regulars",
    },
    {
      quote:
        "The biryani is the best in the city — but it's the warmth of the place that keeps bringing us back.",
      author: "Farhan Qureshi",
      role: "Weekend guest",
    },
  ],
};

export const apnaReserve: {
  eyebrow: string;
  heading: string;
  copy: string;
  address: string[];
  hours: { days: string; time: string }[];
  phone: string;
  email: string;
} = {
  eyebrow: "Reserve your table",
  heading: "Join us for your next meal.",
  copy: "Tell us when you're coming and how many we're setting for. We'll take care of the rest — and we'll be in touch shortly to confirm.",
  address: ["Apna Adda Cafe and Restaurant", "Randia, Barapada", "Opp. BP Petrol Pump, 756113"],
  hours: [
    { days: "Monday – Friday", time: "12:00 — 23:00" },
    { days: "Saturday – Sunday", time: "11:30 — 23:30" },
  ],
  phone: "+91 9699821829",
  email: "table@apnaadda.com",
};

export const apnaFinalCta: {
  heading: string;
  copy: string;
  cta: { label: string; href: string };
  image: ImageAsset;
} = {
  heading: "Bring your people.",
  copy: "The table is long, the kitchen is ready, and there's always room for one more. Come share a meal with us.",
  cta: { label: "Reserve a Table", href: "#reserve" },
  image: {
    src: u("1514933651103-005eec06c04b", 2000),
    alt: "Apna Adda's dining room glowing warmly in the evening",
  },
};
