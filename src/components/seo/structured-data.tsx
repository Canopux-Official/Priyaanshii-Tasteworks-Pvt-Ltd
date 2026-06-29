import { siteConfig } from "@/lib/site";

/**
 * JSON-LD structured data. Rendered once in the root layout so it applies
 * site-wide (Organization), with per-page schema injected where relevant.
 */

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Schema is static and trusted; safe to inline.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const { contact } = siteConfig;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.legalName,
        alternateName: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email: contact.email,
        telephone: contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${contact.address.line1}, ${contact.address.line2}`,
          addressRegion: contact.address.region,
          postalCode: contact.address.postalCode,
          addressCountry: "IN",
        },
        sameAs: siteConfig.social.map((s) => s.href),
      }}
    />
  );
}

interface LocalBusinessProps {
  type?: "CafeOrCoffeeShop" | "Restaurant" | "FoodEstablishment";
  name: string;
  description: string;
  path: string;
  servesCuisine?: string[];
  priceRange?: string;
  address?: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
  };
  telephone?: string;
  openingHours?: { days: string; opens: string; closes: string }[];
}

export function LocalBusinessSchema({
  type = "FoodEstablishment",
  name,
  description,
  path,
  servesCuisine,
  priceRange = "₹₹",
  address,
  telephone,
}: LocalBusinessProps) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": type,
        name,
        description,
        url: `${siteConfig.url}${path}`,
        priceRange,
        ...(servesCuisine ? { servesCuisine } : {}),
        ...(telephone ? { telephone } : {}),
        ...(address
          ? {
              address: {
                "@type": "PostalAddress",
                streetAddress: address.streetAddress,
                addressLocality: address.addressLocality,
                postalCode: address.postalCode,
                addressCountry: "IN",
              },
            }
          : {}),
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.legalName,
          url: siteConfig.url,
        },
      }}
    />
  );
}

interface BreadcrumbProps {
  items: { name: string; path: string }[];
}

export function BreadcrumbSchema({ items }: BreadcrumbProps) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${siteConfig.url}${item.path}`,
        })),
      }}
    />
  );
}
