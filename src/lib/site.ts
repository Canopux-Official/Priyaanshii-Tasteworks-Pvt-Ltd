/**
 * Global site configuration — single source of truth for company
 * details, navigation, footer, and social links across all pages.
 */

export const siteConfig = {
  name: "Priyaanshii Tasteworks",
  legalName: "Priyaanshii Tasteworks Pvt. Ltd.",
  logoCaption: "Priyaanshii Tasteworks",
  shortDescription:
    "A family of hospitality experiences — crafted with warmth, served with care.",
  description:
    "Priyaanshii Tasteworks is a premium hospitality group home to three brands — Sukoon Tea Point, Apna Adda, and Priyaanshii Caters & Event Management.",
  // Used for canonical URLs, sitemap, Open Graph. Override via NEXT_PUBLIC_SITE_URL.
  url:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
    "https://priyaanshiitasteworks.com",
  ogImage: "/opengraph-image",
  logo: {
    src: "/logos/priyaanshii-tasteworks.png",
    alt: "Priyaanshii Tasteworks",
    width: 1136,
    height: 1124,
  },
  contact: {
    email: "hello@priyaanshiitasteworks.com",
    eventsEmail: "events@priyaanshiitasteworks.com",
    phone: "+91 9699821829",
    phoneHref: "+919699821829",
    address: {
      line1: "SH 53, Opposite of Bharat Petroleum",
      line2: "Barapada, Randia, Bhadrak",
      region: "Odisha",
      postalCode: "756113",
      country: "India",
    },
    /** Google Maps search / Plus Code for embed and directions */
    mapsQuery: "3CJP+W7 Barapada, Odisha",
  },
  hours: [
    { days: "Monday – Friday", time: "9:30 — 18:30" },
    { days: "Saturday", time: "10:00 — 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" as const },
    { label: "Facebook", href: "https://facebook.com", icon: "facebook" as const },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" as const },
  ],
} as const;

export interface NavLink {
  label: string;
  href: string;
}

/** Primary navigation used on the homepage and supporting pages. */
export const primaryNav: { links: NavLink[]; cta: NavLink } = {
  links: [
    { label: "About", href: "/about" },
    { label: "Our Brands", href: "/#brands" },
    { label: "Services", href: "/#services" },
    { label: "Experiences", href: "/#experiences" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Plan an Event", href: "/contact" },
};

export const footerNav: {
  company: { title: string; links: NavLink[] };
  brands: { title: string; links: NavLink[] };
  quickLinks: { title: string; links: NavLink[] };
} = {
  company: {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
      { label: "Plan an Event", href: "/catering#inquiry" },
    ],
  },
  brands: {
    title: "Our Brands",
    links: [
      { label: "Sukoon Tea Point", href: "/sukoon" },
      { label: "Apna Adda", href: "/apna-adda" },
      { label: "Priyaanshii Caters & Events", href: "/catering" },
    ],
  },
  quickLinks: {
    title: "Quick Links",
    links: [
      { label: "Our Brands", href: "/#brands" },
      { label: "Experiences", href: "/#experiences" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
};

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];
