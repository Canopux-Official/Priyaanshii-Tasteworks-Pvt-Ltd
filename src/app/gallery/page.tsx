import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { PageHero } from "@/components/site/page-hero";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { BreadcrumbSchema } from "@/components/seo/structured-data";
import { galleryHero } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A visual journey across Priyaanshii Tasteworks — our café, family restaurant, catering, weddings, food, events, and interiors.",
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "Gallery | Priyaanshii Tasteworks",
    description:
      "A visual journey across our café, restaurant, catering, weddings, food, events, and interiors.",
    url: "/gallery",
  },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <PageHero
          eyebrow={galleryHero.eyebrow}
          title={galleryHero.title}
          copy={galleryHero.copy}
          image={galleryHero.image}
        />
        <section className="section-gap-md">
          <div className="mx-auto max-w-[var(--container-max)] px-[var(--container-padding)]">
            <GalleryGrid />
          </div>
        </section>
      </main>
      <Footer />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />
    </>
  );
}
