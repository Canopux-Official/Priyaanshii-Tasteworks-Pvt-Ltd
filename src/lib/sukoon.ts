/**
 * Sukoon Tea Point — page content model.
 * Curated photography (Unsplash) as production stand-ins;
 * replace `src` values with the café's own shoot when available.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface ImageAsset {
  src: string;
  alt: string;
}

/** Fixed colors for text on light brand surfaces — immune to dark-mode token inversion */
export const sukoonOnLight = {
  text: "#2c2418",
  textSecondary: "#5c5248",
  textMuted: "#8a8078",
  border: "#d4cdc2",
} as const;

export const sukoonNav = {
  links: [
    { label: "Experience", href: "#experience" },
    { label: "Drinks", href: "#drinks" },
    { label: "Ambience", href: "#ambience" },
    { label: "Visit", href: "#visit" },
    { label: "All Brands", href: "/#brands" },
  ],
  cta: { label: "Visit Sukoon", href: "#visit" },
};

export const sukoonHero: {
  image: ImageAsset;
  eyebrow: string;
  headline: string[];
  copy: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
} = {
  image: {
    src: u("1559496417-e7f25cb247f3", 2000),
    alt: "A calm, sunlit café interior with soft seating and warm wood",
  },
  eyebrow: "Sukoon Tea Point · A Priyaanshii house",
  headline: ["A place where", "conversations", "begin."],
  copy: "Sukoon is the pause in your day — an unhurried corner for slow mornings, easy afternoons, and the kind of evenings that stretch a little longer than planned. Pull up a chair. Stay a while.",
  primaryCta: { label: "Visit Sukoon", href: "#visit" },
  secondaryCta: { label: "View Menu", href: "#drinks" },
};

export const sukoonExperience: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: ImageAsset;
  detailImage: ImageAsset;
} = {
  eyebrow: "The Sukoon experience",
  heading: "Everyday luxury, measured one cup at a time.",
  paragraphs: [
    "We built Sukoon around a simple idea: that a café should feel less like a transaction and more like a welcome. The light is soft, the seating is generous, and no one will ever rush you toward the door.",
    "Behind the counter, every drink is made with intention — leaves steeped to the minute, beans pulled with care, seasonal recipes we actually look forward to. It is craftsmanship without ceremony.",
    "Come to work, to meet, to read, or simply to do nothing at all. Whatever brings you in, you will leave a little lighter than you arrived.",
  ],
  image: {
    src: u("1453614512568-c4024d13c247", 1400),
    alt: "A barista carefully preparing a pour-over coffee",
  },
  detailImage: {
    src: u("1564890369478-c89ca6d9cde9", 900),
    alt: "A quiet café table with a cup and an open book",
  },
};

export interface DrinkCategory {
  name: string;
  note: string;
  image: ImageAsset;
}

export const sukoonDrinks: { eyebrow: string; heading: string; categories: DrinkCategory[] } = {
  eyebrow: "What we pour",
  heading: "Signature drinks, made to linger over.",
  categories: [
    {
      name: "Premium Teas",
      note: "Single-estate leaves, steeped to the minute",
      image: { src: u("1576092768241-dec231879fc3", 1000), alt: "A glass cup of amber tea on a saucer" },
    },
    {
      name: "Coffee",
      note: "Slow extractions, honest beans",
      image: { src: u("1495474472287-4d71bcdd2085", 1000), alt: "A freshly poured flat white with latte art" },
    },
    {
      name: "Cold Coffee",
      note: "Smooth, chilled, quietly indulgent",
      image: { src: u("1461023058943-07fcbe16d735", 1000), alt: "A tall glass of iced cold coffee" },
    },
    {
      name: "Mocktails",
      note: "Bright, botanical, alcohol-free",
      image: { src: u("1551024601-bec78aea704b", 1000), alt: "A refreshing citrus mocktail with garnish" },
    },
    {
      name: "Milkshakes",
      note: "Thick, generous, unapologetic",
      image: { src: u("1572490122747-3968b75cc699", 1000), alt: "A creamy milkshake topped in a tall glass" },
    },
    {
      name: "Seasonal Specials",
      note: "A rotating cast, here for a moment",
      image: { src: u("1517701550927-30cf4ba1dba5", 1000), alt: "A seasonal spiced beverage with warm tones" },
    },
  ],
};

export interface Bite {
  name: string;
  description: string;
}

export const sukoonBites: {
  eyebrow: string;
  heading: string;
  intro: string;
  image: ImageAsset;
  items: Bite[];
} = {
  eyebrow: "Something alongside",
  heading: "Quick bites for the in-between hours.",
  intro:
    "Not quite a meal, never an afterthought — a short, considered list of things to nibble while the conversation finds its rhythm.",
  image: {
    src: u("1509440159596-0249088772ff", 1200),
    alt: "A plate of freshly baked café pastries",
  },
  items: [
    { name: "Fresh-baked croissants", description: "Buttery, flaked, warm from the oven" },
    { name: "Grilled sandwiches", description: "Pressed to order, simple and generous" },
    { name: "Savoury puffs", description: "A flaky companion to your afternoon tea" },
    { name: "Cakes & slices", description: "A small, rotating selection of the day's bakes" },
    { name: "Cookies", description: "The kind you break in half to share" },
  ],
};

export interface GalleryImage extends ImageAsset {
  ratio: "portrait" | "landscape" | "square";
}

export const sukoonAmbience: {
  eyebrow: string;
  heading: string;
  copy: string;
  images: GalleryImage[];
} = {
  eyebrow: "The room itself",
  heading: "Made for slowing down.",
  copy: "Soft seating, warm light, and corners that invite you to stay — by day, a sunlit retreat; by evening, a gentle glow.",
  images: [
    { src: u("1521017432531-fbd92d768814", 1000), alt: "Comfortable café seating by a large window", ratio: "portrait" },
    { src: u("1554118811-1e0d58224f24", 1000), alt: "Warm café interior with people in conversation", ratio: "landscape" },
    { src: u("1442512595331-e89e73853f31", 800), alt: "A barista at the espresso machine", ratio: "square" },
    { src: u("1559305616-3f99cd43e353", 1000), alt: "Friends talking over coffee at a café table", ratio: "landscape" },
    { src: u("1481833761820-0509d3217039", 800), alt: "Café interior glowing in evening light", ratio: "portrait" },
    { src: u("1525610553991-2bede1a236e2", 1000), alt: "Detail of a coffee being poured", ratio: "square" },
  ],
};

export interface ReturnReason {
  title: string;
  body: string;
}

export const sukoonReturns: { eyebrow: string; heading: string; reasons: ReturnReason[] } = {
  eyebrow: "Why guests return",
  heading: "The small things, done consistently.",
  reasons: [
    {
      title: "Freshly brewed, always",
      body: "Nothing sits and waits. Every cup is made when you order it, the way it should be.",
    },
    {
      title: "Seating you settle into",
      body: "Room to spread out, soft places to sink into, and outlets where you need them.",
    },
    {
      title: "Hospitality that remembers",
      body: "Regulars are greeted by name and, more often than not, by their usual order.",
    },
    {
      title: "A calm that's hard to find",
      body: "An atmosphere tuned for quiet focus and easy company, never noise for its own sake.",
    },
    {
      title: "Ingredients we trust",
      body: "Good leaves, good beans, good milk. The basics, taken seriously.",
    },
  ],
};

export interface SukoonTestimonial {
  quote: string;
  author: string;
  role: string;
}

export const sukoonTestimonials: SukoonTestimonial[] = [
  {
    quote:
      "Sukoon has quietly become part of my mornings. The same warm welcome, the same perfect cup — every single day.",
    author: "Devika Nair",
    role: "Three years a regular",
  },
  {
    quote:
      "I've written half a book in that corner by the window. It's the only café where no one minds how long you stay.",
    author: "Arjun Sethi",
    role: "Writer & regular",
  },
  {
    quote:
      "We meet here every Sunday. It's become our family's little ritual — unhurried and always lovely.",
    author: "The Kapoor family",
    role: "Weekend guests",
  },
];

export const sukoonVisit: {
  eyebrow: string;
  heading: string;
  address: string[];
  hours: { days: string; time: string }[];
  phone: string;
  email: string;
  parking: string;
  image: ImageAsset;
} = {
  eyebrow: "Find us",
  heading: "Visit Sukoon.",
  address: ["Sukoon Tea Point", "12 Linden Lane, Civil Lines", "Near City Garden, Pune 411001"],
  hours: [
    { days: "Monday – Thursday", time: "8:00 — 22:30" },
    { days: "Friday – Saturday", time: "8:00 — 23:30" },
    { days: "Sunday", time: "9:00 — 22:00" },
  ],
  phone: "+91 98765 43210",
  email: "hello@sukoonteapoint.com",
  parking: "Complimentary valet after 6pm · Street parking along Linden Lane",
  image: {
    src: u("1554118811-1e0d58224f24", 1200),
    alt: "The welcoming entrance of Sukoon Tea Point",
  },
};

export const sukoonFinalCta: {
  heading: string;
  copy: string;
  cta: { label: string; href: string };
  image: ImageAsset;
} = {
  heading: "Your cup is waiting.",
  copy: "However your day is going, there's a seat here with your name on it. Come find your moment of sukoon.",
  cta: { label: "Plan your visit", href: "#visit" },
  image: {
    src: u("1481833761820-0509d3217039", 2000),
    alt: "Sukoon café glowing warmly in the evening",
  },
};
