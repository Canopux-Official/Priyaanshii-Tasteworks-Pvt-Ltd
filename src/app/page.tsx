import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Brands } from "@/components/home/brands";
import { Services } from "@/components/home/services";
import { Experiences } from "@/components/home/experiences";
import { Philosophy } from "@/components/home/philosophy";
import { Gallery } from "@/components/home/gallery";
import { Testimonials } from "@/components/home/testimonials";
import { FinalCta } from "@/components/home/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <Intro />
        <Brands />
        <Services />
        <Experiences />
        <Philosophy />
        <Gallery />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
