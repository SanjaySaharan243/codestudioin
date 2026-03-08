import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/homepage/HeroSection";
import { StatsBar } from "@/components/homepage/StatsBar";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";
import { PremiumShowcase } from "@/components/homepage/PremiumShowcase";
import { TestimonialsCarousel } from "@/components/homepage/TestimonialsCarousel";
import { DailyDSAChallenge } from "@/components/homepage/DailyDSAChallenge";
import { CompanyInterviews } from "@/components/homepage/CompanyInterviews";
import { SkillAssessmentQuiz } from "@/components/homepage/SkillAssessmentQuiz";
import { HiringCalendar } from "@/components/homepage/HiringCalendar";
import { RoadmapPreview } from "@/components/homepage/RoadmapPreview";
import { Leaderboard } from "@/components/homepage/Leaderboard";
import { ATSResumeTeaser } from "@/components/homepage/ATSResumeTeaser";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <DailyDSAChallenge />
      <SkillAssessmentQuiz />
      <CompanyInterviews />
      <RoadmapPreview />
      <HiringCalendar />
      <Leaderboard />
      <ATSResumeTeaser />
      <FeaturesGrid />
      <PremiumShowcase />
      <TestimonialsCarousel />
      <Footer />
    </div>
  );
};

export default Index;
