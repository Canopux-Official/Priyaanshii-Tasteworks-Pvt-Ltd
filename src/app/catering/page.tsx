import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { CateringHero } from "@/components/catering/catering-hero";
import { CateringApproach } from "@/components/catering/catering-approach";
import { CateringEvents } from "@/components/catering/catering-events";
import { CateringMenu } from "@/components/catering/catering-menu";
import { CateringCulinary } from "@/components/catering/catering-culinary";
import { CateringJourney } from "@/components/catering/catering-journey";
import { CateringPortfolio } from "@/components/catering/catering-portfolio";
import { CateringTrust } from "@/components/catering/catering-trust";
import { CateringTestimonials } from "@/components/catering/catering-testimonials";
import { CateringInquiry } from "@/components/catering/catering-inquiry";
import { CateringFinalCta } from "@/components/catering/catering-final-cta";
import { cateringNav } from "@/lib/catering";
import {
  LocalBusinessSchema,
  BreadcrumbSchema,
} from "@/components/seo/structured-data";

export const metadata: Metadata = {
  title: "Priyaanshii Caters & Event Management — Creating moments worth remembering",
  description:
    "Premium catering and complete event management for celebrations of every scale — weddings, receptions, corporate events, and private functions. Exceptional food and flawless execution from Priyaanshii Tasteworks.",
  alternates: { canonical: "/catering" },
  openGraph: {
    title: "Priyaanshii Caters & Event Management",
    description:
      "Premium catering and complete event management for celebrations of every scale.",
    url: "/catering",
  },
};

export default function CateringPage() {
  return (
    <>
      <Navbar links={cateringNav.links} cta={cateringNav.cta} />
      <main id="main" className="flex-1">
        <CateringHero />
        <CateringApproach />
        <CateringEvents />
        <CateringMenu />
        <CateringCulinary />
        <CateringJourney />
        <CateringPortfolio />
        <CateringTrust />
        <CateringTestimonials />
        <CateringInquiry />
        <CateringFinalCta />
      </main>
      <Footer />
      <LocalBusinessSchema
        type="FoodEstablishment"
        name="Priyaanshii Caters & Event Management"
        description="Premium catering and complete event management for weddings, receptions, corporate events, and private functions."
        path="/catering"
        servesCuisine={["Multi-cuisine", "Indian", "Chinese", "Continental"]}
        priceRange="₹₹₹"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Caters & Events", path: "/catering" },
        ]}
      />
    </>
  );
}
