import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { StatsBar } from "@/components/homepage/StatsBar";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";
import { PremiumShowcase } from "@/components/homepage/PremiumShowcase";
import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";
import { BlogPreview } from "@/components/homepage/BlogPreview";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <SkillAssessmentQuiz />
      <FeaturesGrid />
      <BlogPreview />
      <PremiumShowcase />
      <StudentActivityWall />
      <Footer />
    </div>
  );
};

export default Index;
