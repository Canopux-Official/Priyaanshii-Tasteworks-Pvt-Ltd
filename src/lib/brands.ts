export type BrandId = "parent" | "sukoon" | "apna-adda" | "catering";

export type BrandLogoId = "sukoon" | "apna-adda" | "catering";

export interface Brand {
  id: BrandId;
  name: string;
  tagline: string;
  description: string;
}

export const brandLogos: Record<
  BrandLogoId,
  { src: string; alt: string; width: number; height: number }
> = {
  sukoon: {
    src: "/logos/sukoon-tea-point.png",
    alt: "Sukoon Tea Point by Apna Adda",
    width: 399,
    height: 385,
  },
  "apna-adda": {
    src: "/logos/apna-adda.png",
    alt: "Apna Adda Cafe and Restaurant",
    width: 1037,
    height: 863,
  },
  catering: {
    src: "/logos/Priyaanshii Caters & Event Management logo.png",
    alt: "Priyaanshii Caters and Event Management",
    width: 1029,
    height: 1024,
  },
};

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
    name: "Priyaanshii Caters & Events",
    tagline: "Celebrations, thoughtfully served",
    description:
      "Premium catering and event management for occasions that matter.",
  },
};
