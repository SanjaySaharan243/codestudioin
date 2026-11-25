import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";

import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { AIToolsBand } from "@/components/homepage/AIToolsBand";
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
      <AIToolsBand />
      <RadarSpotlightSection />
      <ItemsSection />
      <StatsSection />
      <FeaturesGrid />
      <PricingSection />
      <CompanyPrep />
      <StudentActivityWall />
      <TestimonialsSection />
      <FaqSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;

