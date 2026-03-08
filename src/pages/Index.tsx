import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { StatsBar } from "@/components/homepage/StatsBar";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";
import { PremiumShowcase } from "@/components/homepage/PremiumShowcase";
import { TestimonialsCarousel } from "@/components/homepage/TestimonialsCarousel";
import { DailyDSAChallenge } from "@/components/homepage/DailyDSAChallenge";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <DailyDSAChallenge />
      <SkillAssessmentQuiz />
      <FeaturesGrid />
      <PremiumShowcase />
      <TestimonialsCarousel />
      <Footer />
    </div>
  );
};

export default Index;
