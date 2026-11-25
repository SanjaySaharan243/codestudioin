import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";

import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { PricingSection } from "@/components/PricingSection";
import { HomeBento } from "@/components/launch/HomeBento";
import { RadarSpotlightSection, ItemsSection } from "@/components/launch/FeatureSpotlights";
import { StatsSection } from "@/components/launch/InteractiveShowcase";
import { LogosSection, TestimonialsSection, FaqSection, CtaSection } from "@/components/launch/SocialProof";

const Index = () => {
  return (
    <div className="launch-home min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <LogosSection />
      <HomeBento />
      <RadarSpotlightSection />
      <ItemsSection />
      <StatsSection />
      <PricingSection showTrust={false} />
      <CompanyPrep />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;

