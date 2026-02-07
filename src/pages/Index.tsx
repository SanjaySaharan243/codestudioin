import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { NotificationBanner } from "@/components/NotificationBanner";
import { HeroSection } from "@/components/homepage/HeroSection";
import { StatsBar } from "@/components/homepage/StatsBar";
import { FeaturesGrid } from "@/components/homepage/FeaturesGrid";
import { TestimonialsCarousel } from "@/components/homepage/TestimonialsCarousel";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NotificationBanner />
      <Navbar />
      <HeroSection />
      <StatsBar />
      <FeaturesGrid />
      <TestimonialsCarousel />
      <Footer />
    </div>
  );
};

export default Index;
