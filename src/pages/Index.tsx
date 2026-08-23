import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";

import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";
import { HowItWorks } from "@/components/homepage/HowItWorks";
import { PlacementRoadmap } from "@/components/homepage/PlacementRoadmap";
import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { CSSubjects } from "@/components/homepage/CSSubjects";
import { AIToolsBand } from "@/components/homepage/AIToolsBand";
import { StatsBar } from "@/components/homepage/StatsBar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <PlacementRoadmap />
      <SkillAssessmentQuiz />
      <AIToolsBand />
      <FeaturesGrid />
      <CompanyPrep />
      <CSSubjects />
      <StatsBar />
      <StudentActivityWall />
      <Footer />
    </div>
  );
};

export default Index;

