export type BrandId = "parent" | "sukoon" | "apna-adda" | "catering";

export interface Brand {
  id: BrandId;
  name: string;
  tagline: string;
  description: string;
}

export const brands: Record<BrandId, Brand> = {
  parent: {
    id: "parent",
    name: "Priyaanshii Tasteworks",
    tagline: "Crafted hospitality experiences",
    description:
      "A family of hospitality brands united by warmth, quality, and care.",
  },
  sukoon: {
    id: "sukoon",
    name: "Sukoon Tea Point",
    tagline: "Where every cup is a pause",
    description:
      "A cafe and beverage house devoted to the ritual of tea and quiet moments.",
  },
  "apna-adda": {
    id: "apna-adda",
    name: "Apna Adda",
    tagline: "Your table, your stories",
    description:
      "A family restaurant where generations gather over honest, flavourful food.",
  },
  catering: {
    id: "catering",
    name: "Priyaanshii Catering & Events",
    tagline: "Celebrations, thoughtfully served",
    description:
      "Premium catering and event management for occasions that matter.",
  },
};
