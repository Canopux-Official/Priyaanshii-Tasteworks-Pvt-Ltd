/**
 * Priyaanshii Caters & Event Management — page content model.
 * Curated photography (Unsplash) as production stand-ins;
 * replace `src` values with the team's own event photography when available.
 */

const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export interface ImageAsset {
  src: string;
  alt: string;
}

/** Fixed colors for text on light brand surfaces — immune to dark-mode token inversion */
export const cateringOnLight = {
  text: "#2c2418",
  textSecondary: "#5c5248",
  textMuted: "#8a8078",
  border: "#d4cdc2",
  borderSubtle: "#e8e2d9",
} as const;

export const cateringNav = {
  links: [
    { label: "Approach", href: "#approach" },
    { label: "Events", href: "#events" },
    { label: "Menu", href: "#menu" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Inquiry", href: "#inquiry" },
    { label: "All Brands", href: "/#brands" },
  ],
  cta: { label: "Plan Your Event", href: "#inquiry" },
};

export const cateringHero: {
  image: ImageAsset;
  eyebrow: string;
  headline: string[];
  copy: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
} = {
  image: {
    src: u("1519225421980-715cb0215aed", 2000),
    alt: "An elegantly styled event table set with refined detail",
  },
  eyebrow: "Priyaanshii Caters & Event Management",
  headline: ["Creating moments", "worth", "remembering."],
  copy: "Challenge us with your biggest celebration. We'll meet it with exceptional cuisine, meticulous planning, and service that exceeds every expectation.",
  primaryCta: { label: "Plan Your Event", href: "#inquiry" },
  secondaryCta: { label: "Request a Proposal", href: "#inquiry" },
};

export const cateringApproach: {
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  pillars: { title: string; body: string }[];
  image: ImageAsset;
} = {
  eyebrow: "Our approach",
  heading: "Great events are not improvised. They are composed.",
  paragraphs: [
    "Behind every effortless celebration is a plan built with precision. We begin by understanding the occasion — its people, its mood, its scale — and work backward from the moment you want your guests to remember.",
    "Our role is to carry the weight so you can be present. From the first consultation to the final farewell, we coordinate every detail with the calm of a team that has done this many times before.",
  ],
  pillars: [
    { title: "Planning", body: "Considered timelines, contingencies, and logistics mapped well in advance." },
    { title: "Hospitality", body: "Warmth in every interaction — with you and with every guest." },
    { title: "Coordination", body: "Vendors, venue, and service moving as one, invisibly." },
    { title: "Attention to detail", body: "The small things, noticed and resolved before they're seen." },
    { title: "Guest experience", body: "Designed end to end, from arrival to the last goodbye." },
  ],
  image: {
    src: u("1511795409834-ef04bbd61622", 1400),
    alt: "An event coordinator reviewing details at a beautifully set venue",
  },
};

export interface EventCategory {
  name: string;
  note: string;
  image: ImageAsset;
}

export const cateringEvents: { eyebrow: string; heading: string; intro: string; categories: EventCategory[] } = {
  eyebrow: "Events we create",
  heading: "Occasions of every scale, hosted with the same care.",
  intro:
    "Whatever the gathering, our work is to make it feel inevitable — as though it could only ever have happened this way.",
  categories: [
    { name: "Weddings", note: "The day of days, orchestrated", image: { src: "/logos/Indian-Wedding.jpg", alt: "An Indian wedding celebration" } },
    { name: "Receptions", note: "Arrivals, toasts, and grandeur", image: { src: "/logos/Indian-Catering-2.jpg", alt: "A refined reception catering spread" } },
    { name: "Engagement Ceremonies", note: "Where it all begins", image: { src: u("1665960213508-48f07086d49c", 1000), alt: "A couple in traditional Indian attire at an engagement ceremony" } },
    { name: "Birthday Celebrations", note: "Milestones made memorable", image: { src: u("1530103862676-de8c9debad1d", 1000), alt: "A styled birthday celebration" } },
    { name: "Corporate Events", note: "Polished, punctual, professional", image: { src: u("1511795409834-ef04bbd61622", 1000), alt: "A corporate event in progress" } },
    { name: "Social Gatherings", note: "Good company, well fed", image: { src: u("1517457373958-b7bdd4587205", 1000), alt: "Guests enjoying a social gathering" } },
    { name: "Outdoor Catering", note: "Open skies, full tables", image: { src: u("1555244162-803834f70033", 1000), alt: "An outdoor catering arrangement" } },
    { name: "Private Functions", note: "Discreet and bespoke", image: { src: u("1492684223066-81342ee5ff30", 1000), alt: "An intimate private function setting" } },
  ],
};

export interface CulinaryFeature {
  title: string;
  body: string;
  image: ImageAsset;
}

export const cateringCulinary: { eyebrow: string; heading: string; features: CulinaryFeature[] } = {
  eyebrow: "Culinary experience",
  heading: "The food is the memory.",
  features: [
    {
      title: "Multi-cuisine expertise",
      body: "Kitchens fluent in regional Indian, pan-Asian, continental, and beyond — composed into one coherent menu.",
      image: { src: u("1555244162-803834f70033", 1200), alt: "An array of multi-cuisine dishes elegantly plated" },
    },
    {
      title: "Live counters",
      body: "Theatre and freshness in equal measure — dishes finished in front of your guests.",
      image: { src: "/logos/live-counter.jpg", alt: "An elegant live food counter at an outdoor catering event" },
    },
    {
      title: "Buffet presentation",
      body: "Abundance, styled with restraint. Generous spreads that still feel considered.",
      image: { src: u("1530062845289-9109b2c9c868", 1000), alt: "An elegantly presented buffet spread" },
    },
    {
      title: "Dessert stations",
      body: "A sweet finale, designed as a centrepiece in its own right.",
      image: { src: u("1464349095431-e9a21285b5f3", 1000), alt: "A beautifully arranged dessert station" },
    },
  ],
};

export interface JourneyStep {
  step: string;
  title: string;
  body: string;
}

export const cateringJourney: { eyebrow: string; heading: string; steps: JourneyStep[] } = {
  eyebrow: "The event journey",
  heading: "From first conversation to fond farewell.",
  steps: [
    { step: "01", title: "Inquiry", body: "Tell us about your occasion. We listen first." },
    { step: "02", title: "Consultation", body: "We meet, taste, and shape the vision together." },
    { step: "03", title: "Planning", body: "Timelines, menus, and logistics, mapped in detail." },
    { step: "04", title: "Execution", body: "On the day, our team runs everything — quietly." },
    { step: "05", title: "Celebration", body: "You're present with your guests. We handle the rest." },
    { step: "06", title: "Post-event support", body: "We close every loop, long after the last guest leaves." },
  ],
};

export interface GalleryImage extends ImageAsset {
  ratio: "portrait" | "landscape" | "square";
}

export const cateringPortfolio: { eyebrow: string; heading: string; images: GalleryImage[] } = {
  eyebrow: "Selected work",
  heading: "A portfolio of occasions.",
  images: [
    { src: "/logos/Indian-Catering-1.jpg", alt: "Indian catering spread at a celebration", ratio: "landscape" },
    { src: "/logos/Indian-Catering-2.jpg", alt: "Traditional Indian dishes served at an event", ratio: "portrait" },
    { src: "/logos/Indian-Catering-3.jpg", alt: "Elegant Indian catering presentation", ratio: "landscape" },
    { src: u("1519225421980-715cb0215aed", 1000), alt: "A wedding setup with refined table settings", ratio: "landscape" },
    { src: u("1555244162-803834f70033", 800), alt: "A live food counter at an event", ratio: "square" },
    { src: u("1530062845289-9109b2c9c868", 1000), alt: "An elegant buffet arrangement", ratio: "landscape" },
    { src: u("1492684223066-81342ee5ff30", 800), alt: "A detailed table setting", ratio: "portrait" },
    { src: u("1511795409834-ef04bbd61622", 800), alt: "A corporate gathering in progress", ratio: "square" },
    { src: u("1517457373958-b7bdd4587205", 800), alt: "Guests enjoying the experience", ratio: "portrait" },
  ],
};

export interface TrustReason {
  title: string;
  body: string;
}

export const cateringTrust: { eyebrow: string; heading: string; reasons: TrustReason[] } = {
  eyebrow: "Why clients trust us",
  heading: "Confidence, earned one event at a time.",
  reasons: [
    { title: "Reliable execution", body: "We've run events of every size, and we run them the same way each time — calmly, on schedule, without surprises." },
    { title: "Professional staff", body: "Trained, attentive service teams who understand that hospitality is in the details guests never have to ask for." },
    { title: "Personalized planning", body: "No two occasions are alike. Every plan is built around your people, your taste, and your priorities." },
    { title: "Timely delivery", body: "Setup, service, and breakdown happen precisely when they should. The schedule is sacred." },
    { title: "Quality cuisine", body: "Fresh ingredients, skilled kitchens, and menus tasted and refined before they ever reach your guests." },
    { title: "Attention to detail", body: "The linen, the lighting, the timing of each course — composed so the whole feels effortless." },
  ],
};

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
}

export const cateringTestimonials: { eyebrow: string; heading: string; items: Testimonial[] } = {
  eyebrow: "In their words",
  heading: "Trusted with the occasions that matter most.",
  items: [
    {
      quote:
        "They catered our daughter's wedding for 2500 guests and it ran like a single, calm afternoon. Not one detail slipped.",
      author: "Sasmita & Pradeep Rout",
      role: "Wedding · 2500 guests",
    },
    {
      quote:
        "Our annual conference has never run so smoothly. Professional, punctual, and genuinely warm with every delegate.",
      author: "Swagatika Mishra",
      role: "Head of Events, Meridian Group",
    },
    {
      quote:
        "From the first meeting we felt in safe hands. They thought of things we hadn't, and handled everything with grace.",
      author: "The Swain Family",
      role: "Anniversary celebration",
    },
  ],
};

export const cateringMenu: {
  eyebrow: string;
  heading: string;
  message: string;
} = {
  eyebrow: "Our menus",
  heading: "Composed for every occasion.",
  message: "Will update soon.",
};

export const cateringInquiry: {
  eyebrow: string;
  heading: string;
  copy: string;
  phone: string;
  email: string;
} = {
  eyebrow: "Event inquiry",
  heading: "Let's begin with the details.",
  copy: "Share a little about your occasion and our events team will be in touch within one business day to start the conversation.",
  phone: "+91 9699821829",
  email: "events@priyaanshiitasteworks.com",
};

export const cateringFinalCta: {
  eyebrow: string;
  heading: string;
  copy: string;
  cta: { label: string; href: string };
  image: ImageAsset;
} = {
  eyebrow: "Let's begin",
  heading: "Let's create something unforgettable.",
  copy: "Every great occasion starts with a single conversation. Tell us what you're imagining, and we'll help you bring it to life.",
  cta: { label: "Start Planning", href: "#inquiry" },
  image: {
    src: "/logos/Indian-Catering-3.jpg",
    alt: "An elegant Indian catering celebration",
  },
};
