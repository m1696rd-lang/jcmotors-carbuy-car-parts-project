import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CategoriesSection from "@/components/CategoriesSection";
import HowItWorks from "@/components/HowItWorks";
import ValueProposition from "@/components/ValueProposition";
import TrustSection from "@/components/TrustSection";
import PartnersSection from "@/components/PartnersSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import FinalCTA from "@/components/FinalCTA";
import StickyWhatsApp from "@/components/StickyWhatsApp";
import ScrollToTop from "@/components/ScrollToTop";

// VehiclesSection, FinancingSection y TestimonialsSection (compra de carros) se conservan sin mostrarse.
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection />
        <CategoriesSection />
        <HowItWorks />
        <ValueProposition />
        <TrustSection />
        <PartnersSection />
        <FAQSection />
        <ContactSection />
        <FinalCTA />
      </main>
      <StickyWhatsApp />
      <ScrollToTop />
    </div>
  );
};

export default Index;
