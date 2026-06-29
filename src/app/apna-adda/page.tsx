import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ApnaHero } from "@/components/apna/apna-hero";
import { ApnaStory } from "@/components/apna/apna-story";
import { ApnaCuisine } from "@/components/apna/apna-cuisine";
import { ApnaDining } from "@/components/apna/apna-dining";
import { ApnaChef } from "@/components/apna/apna-chef";
import { ApnaGallery } from "@/components/apna/apna-gallery";
import { ApnaReviews } from "@/components/apna/apna-reviews";
import { ApnaReserve } from "@/components/apna/apna-reserve";
import { ApnaFinalCta } from "@/components/apna/apna-final-cta";
import { apnaNav } from "@/lib/apna";
import {
  LocalBusinessSchema,
  BreadcrumbSchema,
} from "@/components/seo/structured-data";

export const metadata: Metadata = {
  title: "Apna Adda — Every meal brings people together",
  description:
    "Apna Adda is a modern family restaurant for gatherings big and small — generous plates, familiar flavours, and a warm welcome. Reserve a table, part of Priyaanshii Tasteworks.",
  alternates: { canonical: "/apna-adda" },
  openGraph: {
    title: "Apna Adda — Every meal brings people together",
    description:
      "A modern family restaurant for gatherings big and small — generous plates, familiar flavours, and a warm welcome.",
    url: "/apna-adda",
  },
};

export default function ApnaAddaPage() {
  return (
    <>
      <Navbar links={apnaNav.links} cta={apnaNav.cta} />
      <main id="main" className="flex-1">
        <ApnaHero />
        <ApnaStory />
        <ApnaCuisine />
        <ApnaDining />
        <ApnaChef />
        <ApnaGallery />
        <ApnaReviews />
        <ApnaReserve />
        <ApnaFinalCta />
      </main>
      <Footer />
      <LocalBusinessSchema
        type="Restaurant"
        name="Apna Adda"
        description="A modern family restaurant serving North Indian, Chinese, Tandoor, South Indian, and Biryani in a warm, welcoming setting."
        path="/apna-adda"
        servesCuisine={[
          "North Indian",
          "Chinese",
          "Tandoor",
          "South Indian",
          "Biryani",
        ]}
        priceRange="₹₹"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Apna Adda", path: "/apna-adda" },
        ]}
      />
    </>
  );
}
