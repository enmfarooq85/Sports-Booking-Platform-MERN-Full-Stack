import NavbarSection from "@/components/navbar";
import HeroSection from "@/components/hero";
import CategoriesSection from "@/components/categories";
import HowItWorksSection from "@/components/how-it-works";
import TestimonialsSection from "@/components/testimonials";
import FooterSection from "@/components/footer";
import VenuesSection from "@/components/home-venues";

export default function HomePage() {
  return (
    <>
      <NavbarSection />
      <HeroSection />
      <CategoriesSection />
      <VenuesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <FooterSection />
    </>
  );
}
