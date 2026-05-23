import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";
import { PremiumShowcase } from "@/components/homepage/PremiumShowcase";
import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";
import { BlogPreview } from "@/components/homepage/BlogPreview";
import { HowItWorks } from "@/components/homepage/HowItWorks";
import { PlacementRoadmap } from "@/components/homepage/PlacementRoadmap";
import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { CSSubjects } from "@/components/homepage/CSSubjects";
import { FreeVsPremium } from "@/components/homepage/FreeVsPremium";
import { FounderSection } from "@/components/homepage/FounderSection";
import { PlacementReadiness } from "@/components/homepage/PlacementReadiness";
import { ProblemOfTheWeek } from "@/components/homepage/ProblemOfTheWeek";
import { Newsletter } from "@/components/homepage/Newsletter";
import { PlacementCountdownBanner } from "@/components/PlacementCountdownBanner";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <PlacementCountdownBanner />
      <Navbar />
      <HeroSection />
      <PlacementReadiness />
      <HowItWorks />
      <PlacementRoadmap />
      <SkillAssessmentQuiz />
      <FeaturesGrid />
      <CompanyPrep />
      <ProblemOfTheWeek />
      <CSSubjects />
      <BlogPreview />
      <FreeVsPremium />
      <PremiumShowcase />
      <StudentActivityWall />
      <FounderSection />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
