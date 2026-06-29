import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { SukoonHero } from "@/components/sukoon/sukoon-hero";
import { SukoonExperience } from "@/components/sukoon/sukoon-experience";
import { SukoonDrinks } from "@/components/sukoon/sukoon-drinks";
import { SukoonBites } from "@/components/sukoon/sukoon-bites";
import { SukoonAmbience } from "@/components/sukoon/sukoon-ambience";
import { SukoonReturns } from "@/components/sukoon/sukoon-returns";
import { SukoonTestimonials } from "@/components/sukoon/sukoon-testimonials";
import { SukoonVisit } from "@/components/sukoon/sukoon-visit";
import { SukoonFinalCta } from "@/components/sukoon/sukoon-final-cta";
import { sukoonNav } from "@/lib/sukoon";
import {
  LocalBusinessSchema,
  BreadcrumbSchema,
} from "@/components/seo/structured-data";

export const metadata: Metadata = {
  title: "Sukoon Tea Point — A place where conversations begin",
  description:
    "Sukoon Tea Point is a modern café and beverage house for slow mornings, easy afternoons, and unhurried evenings. Premium teas, slow coffee, and warm hospitality from Priyaanshii Tasteworks.",
  alternates: { canonical: "/sukoon" },
  openGraph: {
    title: "Sukoon Tea Point — A place where conversations begin",
    description:
      "A modern café and beverage house for slow mornings, easy afternoons, and unhurried evenings.",
    url: "/sukoon",
  },
};

export default function SukoonPage() {
  return (
    <>
      <Navbar links={sukoonNav.links} cta={sukoonNav.cta} />
      <main id="main" className="flex-1">
        <SukoonHero />
        <SukoonExperience />
        <SukoonDrinks />
        <SukoonBites />
        <SukoonAmbience />
        <SukoonReturns />
        <SukoonTestimonials />
        <SukoonVisit />
        <SukoonFinalCta />
      </main>
      <Footer />
      <LocalBusinessSchema
        type="CafeOrCoffeeShop"
        name="Sukoon Tea Point"
        description="A modern café and beverage house for premium teas, slow coffee, cold beverages, and café bites."
        path="/sukoon"
        servesCuisine={["Tea", "Coffee", "Beverages", "Café"]}
        priceRange="₹₹"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Sukoon Tea Point", path: "/sukoon" },
        ]}
      />
    </>
  );
}
