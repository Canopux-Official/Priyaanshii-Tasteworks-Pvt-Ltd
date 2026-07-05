/**
 * About page content. Curated photography (Unsplash) as production
 * stand-ins; replace `src` values with the group's own photography.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface ImageAsset {
  src: string;
  alt: string;
}

export const aboutHero = {
  eyebrow: "About Priyaanshii Tasteworks",
  title: "One family. Three houses. A single standard of care.",
  copy: "We are a hospitality group built on a simple conviction — that the way we feed people is the way we care for them.",
  image: {
    src: u("1466637574441-749b8f19452f", 2000),
    alt: "A chef plating a dish with quiet precision",
  },
};

export const aboutStory: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  image: ImageAsset;
} = {
  eyebrow: "Our story",
  heading: "It started, as these things do, around a table.",
  paragraphs: [
    "Priyaanshii Tasteworks began with a single kitchen and an open invitation. Friends became regulars, regulars became family, and the table kept getting longer until one house could no longer hold it.",
    "Today we are three distinct brands — a tea house, a family restaurant, and a catering studio — each with its own character, each shaped by the same hands and the same uncompromising standards.",
    "What unites them is not a logo or a menu. It is a way of treating people: generously, attentively, and with genuine warmth.",
  ],
  image: {
    src: u("1414235077428-338989a2e8c0", 1400),
    alt: "A warm dining room with guests gathered around a long table",
  },
};

export const aboutVisionMission: {
  vision: { title: string; body: string };
  mission: { title: string; body: string };
} = {
  vision: {
    title: "Our vision",
    body: "To be the most trusted name in hospitality across every occasion we touch — from the first cup of the morning to the celebration of a lifetime.",
  },
  mission: {
    title: "Our mission",
    body: "To craft hospitality experiences that feel personal at any scale, sourcing carefully, cooking honestly, and hosting with a warmth that guests remember long after the meal.",
  },
};

export const aboutPhilosophy: {
  eyebrow: string;
  heading: string;
  values: { title: string; body: string }[];
} = {
  eyebrow: "Hospitality philosophy",
  heading: "The principles beneath everything we do.",
  values: [
    { title: "Care over scale", body: "Whether we serve four or four thousand, the attention to each guest stays the same." },
    { title: "Craft over shortcuts", body: "Fresh ingredients, honest cooking, and the discipline to do things properly." },
    { title: "Consistency over novelty", body: "Trust is built when the hundredth experience is as good as the first." },
    { title: "Warmth over formality", body: "Service is attention made visible — felt, never performed." },
  ],
};

export interface BrandSummary {
  index: string;
  name: string;
  category: string;
  description: string;
  href: string;
  image: ImageAsset;
}

export const aboutBrands: { eyebrow: string; heading: string; items: BrandSummary[] } = {
  eyebrow: "Our three brands",
  heading: "Distinct in character, united in care.",
  items: [
    {
      index: "01",
      name: "Sukoon Tea Point",
      category: "Café & Beverage House",
      description: "A quiet corner of the city for slow mornings and unhurried evenings.",
      href: "/sukoon",
      image: { src: u("1559496417-e7f25cb247f3", 1000), alt: "Sukoon Tea Point café interior" },
    },
    {
      index: "02",
      name: "Apna Adda",
      category: "Family Restaurant",
      description: "The table everyone returns to — generous plates and familiar flavours.",
      href: "/apna-adda",
      image: { src: u("1552566626-52f8b828add9", 1000), alt: "Apna Adda family restaurant dining room" },
    },
    {
      index: "03",
      name: "Priyaanshii Catering & Events",
      category: "Catering & Event Management",
      description: "Complete event experiences, planned and hosted with composure.",
      href: "/catering",
      image: { src: u("1519225421980-715cb0215aed", 1000), alt: "An elegantly set catering banquet" },
    },
  ],
};

export const aboutLeadership: {
  eyebrow: string;
  quote: string;
  author: string;
  role: string;
  image: ImageAsset;
} = {
  eyebrow: "A message from our founder",
  quote:
    "I have always believed that entrepreneurship is not about building businesses — it is about building trust. Every table we set, every cup we pour, and every celebration we host is a chance to prove that care, consistency, and courage can grow into something lasting. Priyaanshii Tasteworks began with that conviction, and it still guides every decision we make.",
  author: "Mr. Manoranjan Rout",
  role: "Founder, Priyaanshii Tasteworks",
  image: {
    src: "/about/manoranjan-rout-founder.png",
    alt: "Mr. Manoranjan Rout, Founder of Priyaanshii Tasteworks",
  },
};

export const aboutWhy = {
  eyebrow: "Why we exist",
  heading:
    "Because the moments that matter most are the ones spent around a table.",
  copy: "A birthday remembered for years. A wedding that ran without a single worry. An ordinary Tuesday made a little better by a good meal and a warm welcome. These are the moments we exist to create — and to protect.",
  image: {
    src: u("1530103862676-de8c9debad1d", 2000),
    alt: "A candlelit celebration table at dusk",
  },
};
