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
import { OurApproach } from "@/components/homepage/OurApproach";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <HowItWorks />
      <PlacementRoadmap />
      <OurApproach />
      <SkillAssessmentQuiz />
      <FeaturesGrid />
      <CompanyPrep />
      <CSSubjects />
      <BlogPreview />
      <PremiumShowcase />
      <StudentActivityWall />
      <Footer />
    </div>
  );
};

export default Index;
