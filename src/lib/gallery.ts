/**
 * Gallery page content. Curated photography (Unsplash) as production
 * stand-ins; replace `src` values with the group's own photography.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export type GalleryCategory =
  | "Café"
  | "Restaurant"
  | "Catering"
  | "Weddings"
  | "Food"
  | "Events"
  | "Interiors";

export const galleryCategories: GalleryCategory[] = [
  "Café",
  "Restaurant",
  "Catering",
  "Weddings",
  "Food",
  "Events",
  "Interiors",
];

export interface GalleryItem {
  src: string;
  alt: string;
  category: GalleryCategory;
  ratio: "portrait" | "landscape" | "square";
}

export const galleryItems: GalleryItem[] = [
  { src: u("1559496417-e7f25cb247f3"), alt: "Sunlit café interior with soft seating", category: "Café", ratio: "landscape" },
  { src: u("1495474472287-4d71bcdd2085"), alt: "A flat white with latte art on a café counter", category: "Café", ratio: "portrait" },
  { src: u("1521017432531-fbd92d768814"), alt: "Comfortable café seating by a window", category: "Café", ratio: "square" },
  { src: u("1552566626-52f8b828add9"), alt: "Warm family restaurant dining room", category: "Restaurant", ratio: "landscape" },
  { src: u("1517248135467-4c7edcad34c4"), alt: "Restaurant interior with warm lighting", category: "Restaurant", ratio: "portrait" },
  { src: u("1514933651103-005eec06c04b"), alt: "Evening ambience in the dining room", category: "Interiors", ratio: "square" },
  { src: u("1519225421980-715cb0215aed"), alt: "An elegantly set banquet table", category: "Catering", ratio: "landscape" },
  { src: u("1555244162-803834f70033"), alt: "A live food counter at an event", category: "Catering", ratio: "portrait" },
  { src: u("1530062845289-9109b2c9c868"), alt: "An elegantly presented buffet spread", category: "Catering", ratio: "landscape" },
  { src: u("1519741497674-611481863552"), alt: "An elegant wedding reception setup", category: "Weddings", ratio: "portrait" },
  { src: u("1464366400600-7168b8af9bc3"), alt: "A reception venue dressed for guests", category: "Weddings", ratio: "landscape" },
  { src: u("1583939003579-730e3918a45a"), alt: "Intimate engagement celebration table", category: "Weddings", ratio: "square" },
  { src: u("1504674900247-0877df9cc836"), alt: "A plated dish photographed from above", category: "Food", ratio: "portrait" },
  { src: u("1600891964092-4316c288032e"), alt: "A beautifully plated main course", category: "Food", ratio: "square" },
  { src: u("1585937421612-70a008356fbe"), alt: "A rich curry served in a bowl", category: "Food", ratio: "landscape" },
  { src: u("1606313564200-e75d5e30476c"), alt: "A plated dessert", category: "Food", ratio: "portrait" },
  { src: u("1511795409834-ef04bbd61622"), alt: "A corporate event in progress", category: "Events", ratio: "landscape" },
  { src: u("1530103862676-de8c9debad1d"), alt: "A styled birthday celebration table", category: "Events", ratio: "portrait" },
  { src: u("1517457373958-b7bdd4587205"), alt: "Guests enjoying a social gathering", category: "Events", ratio: "square" },
  { src: u("1481833761820-0509d3217039"), alt: "Café glowing in evening light", category: "Interiors", ratio: "landscape" },
  { src: u("1554118811-1e0d58224f24"), alt: "Warm interior with guests in conversation", category: "Interiors", ratio: "portrait" },
  { src: u("1466637574441-749b8f19452f"), alt: "Chef plating a dish with precision", category: "Food", ratio: "landscape" },
];

export const galleryHero = {
  eyebrow: "Gallery",
  title: "The work, in pictures.",
  copy: "A look across our three houses — the rooms we've built, the food we've cooked, and the occasions we've had the privilege to host.",
  image: {
    src: u("1519225421980-715cb0215aed", 2000),
    alt: "An elegantly styled event table",
  },
};
