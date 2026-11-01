import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";

import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { AIToolsBand } from "@/components/homepage/AIToolsBand";
import { PricingSection } from "@/components/PricingSection";
import { DiwaliOfferPopup } from "@/components/DiwaliOffer";

const Index = () => {
  return (
    <div className="launch-home min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AIToolsBand />
      <FeaturesGrid />
      <PricingSection />
      <CompanyPrep />
      <StudentActivityWall />
      <Footer />
      <DiwaliOfferPopup />
    </div>
  );
};

export default Index;

