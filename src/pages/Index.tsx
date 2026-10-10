import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { PreparationExplorer } from "@/components/homepage/PreparationExplorer";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";

import { StudentActivityWall } from "@/components/homepage/StudentActivityWall";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";
import { HowItWorks } from "@/components/homepage/HowItWorks";
import { PlacementRoadmap } from "@/components/homepage/PlacementRoadmap";
import { CompanyPrep } from "@/components/homepage/CompanyPrep";
import { CSSubjects } from "@/components/homepage/CSSubjects";
import { AIToolsBand } from "@/components/homepage/AIToolsBand";

const Index = () => {
  return (
    <div className="launch-home min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <PreparationExplorer />
      <HowItWorks />
      <PlacementRoadmap />
      <SkillAssessmentQuiz />
      <AIToolsBand />
      <FeaturesGrid />
      <CompanyPrep />
      <CSSubjects />
      <StudentActivityWall />
      <Footer />
    </div>
  );
};

export default Index;

