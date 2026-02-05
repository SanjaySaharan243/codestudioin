import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { StatsBar } from "@/components/homepage/StatsBar";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <FeaturesGrid />
      <Footer />
    </div>
  );
};

export default Index;