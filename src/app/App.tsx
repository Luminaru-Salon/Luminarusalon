import { Hero } from "./components/Hero";
import { IntroSection } from "./components/IntroSection";
import { Navigation } from "./components/Navigation";
import { ConceptSection } from "./components/ConceptSection";
import { BenefitSection } from "./components/BenefitSection";
import { ProblemSection } from "./components/ProblemSection";
import { ServiceDetailSection } from "./components/ServiceDetailSection";
import { PricingSection } from "./components/PricingSection";
import { TestimonialSection } from "./components/TestimonialSection";
import { FAQSection } from "./components/FAQSection";
import { ApplicationSection } from "./components/ApplicationSection";
import { CTASection } from "./components/CTASection";
import { Footer } from "./components/Footer";
import { StickyFloatingCTA } from "./components/StickyFloatingCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f5f1e8]" style={{ fontFamily: "'tsukushi-a-round-gothic', 'Noto Serif JP', serif" }}>
      <Navigation />
      <Hero />
      <IntroSection />
      <ConceptSection />
      <BenefitSection />
      <ProblemSection />
      <ServiceDetailSection />
      <PricingSection />
      <TestimonialSection />
      <FAQSection />
      <ApplicationSection />
      <CTASection />
      <Footer />
      <StickyFloatingCTA />
    </div>
  );
}