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
  | "Events";

export const galleryCategories: GalleryCategory[] = [
  "Café",
  "Restaurant",
  "Catering",
  "Weddings",
  "Food",
  "Events",
];

export interface GalleryItem {
  src: string;
  alt: string;
  category: GalleryCategory;
  ratio: "portrait" | "landscape" | "square";
}

export const galleryItems: GalleryItem[] = [
  { src: u("1495474472287-4d71bcdd2085"), alt: "A flat white with latte art on a café counter", category: "Café", ratio: "portrait" },
  { src: "/logos/Indian-Catering-1.jpg", alt: "Indian catering spread at a celebration", category: "Catering", ratio: "landscape" },
  { src: "/logos/Indian-Catering-2.jpg", alt: "Traditional Indian dishes served at an event", category: "Catering", ratio: "portrait" },
  { src: "/logos/Indian-Catering-3.jpg", alt: "Elegant Indian catering presentation", category: "Catering", ratio: "landscape" },
  { src: "/logos/live-counter.jpg", alt: "An elegant live food counter at an outdoor catering event", category: "Catering", ratio: "landscape" },
  { src: u("1519225421980-715cb0215aed"), alt: "An elegantly set banquet table", category: "Catering", ratio: "landscape" },
  { src: u("1530062845289-9109b2c9c868"), alt: "An elegantly presented buffet spread", category: "Catering", ratio: "landscape" },
  { src: "/logos/Indian-Wedding.jpg", alt: "An Indian wedding celebration", category: "Weddings", ratio: "portrait" },
  { src: u("1665960213508-48f07086d49c"), alt: "A couple in traditional Indian attire at an engagement ceremony", category: "Weddings", ratio: "portrait" },
  { src: u("1504674900247-0877df9cc836"), alt: "A plated dish photographed from above", category: "Food", ratio: "portrait" },
  { src: u("1600891964092-4316c288032e"), alt: "A beautifully plated main course", category: "Food", ratio: "square" },
  { src: u("1585937421612-70a008356fbe"), alt: "A rich curry served in a bowl", category: "Food", ratio: "landscape" },
  { src: u("1511795409834-ef04bbd61622"), alt: "A corporate event in progress", category: "Events", ratio: "landscape" },
  { src: u("1530103862676-de8c9debad1d"), alt: "A styled birthday celebration table", category: "Events", ratio: "portrait" },
  { src: u("1517457373958-b7bdd4587205"), alt: "Guests enjoying a social gathering", category: "Events", ratio: "square" },
  { src: u("1466637574441-749b8f19452f"), alt: "Chef plating a dish with precision", category: "Food", ratio: "landscape" },
  { src: "/logos/Apna-Adda-Image-1.jpg", alt: "Apna Adda dining space", category: "Restaurant", ratio: "landscape" },
  { src: "/logos/Apna-Adda-Image-2.jpg", alt: "Apna Adda food and hospitality", category: "Restaurant", ratio: "portrait" },
];

export const galleryHero = {
  eyebrow: "Gallery",
  title: "The work, in pictures.",
  copy: "A look across our three houses — the rooms we've built, the food we've cooked, and the occasions we've had the privilege to host.",
  image: {
    src: "/logos/Indian-Catering-1.jpg",
    alt: "Indian catering spread at a celebration",
  },
};
