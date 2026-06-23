import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/contexts/AuthContext";
import { CookieConsent } from "@/components/CookieConsent";
import { AITutorButton } from "@/components/AITutorButton";
import { useGlobalEffects } from "@/hooks/useGlobalEffects";
import { ScrollToTop } from "@/components/ScrollToTop";
import { lazy, Suspense } from "react";

const GlobalEffects = () => { useGlobalEffects(); return null; };

// Eager-load the homepage so first paint isn't blocked by an extra chunk fetch.
import Index from "./pages/Index";

// Everything else is route-split to keep the initial JS bundle small.
const DSA101Sheet = lazy(() => import("./pages/DSA101Sheet"));
const DSASheets = lazy(() => import("./pages/DSASheets"));
const Resources = lazy(() => import("./pages/Resources"));
const SystemDesign = lazy(() => import("./pages/SystemDesign"));
const CoreCS = lazy(() => import("./pages/CoreCS"));
const PremiumVault = lazy(() => import("./pages/PremiumVault"));
const HiringAlerts = lazy(() => import("./pages/HiringAlerts"));
const Projects = lazy(() => import("./pages/Projects"));
const InterviewKits = lazy(() => import("./pages/InterviewKits"));
const ATSResumes = lazy(() => import("./pages/ATSResumes"));
const PrivateQA = lazy(() => import("./pages/PrivateQA"));
const Roadmaps = lazy(() => import("./pages/Roadmaps"));
const Blog = lazy(() => import("./pages/Blog"));
const PremiumResources = lazy(() => import("./pages/PremiumResources"));
const Auth = lazy(() => import("./pages/Auth"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const WeeklyPlanner = lazy(() => import("./pages/WeeklyPlanner"));
const AITools = lazy(() => import("./pages/AITools"));
const TermsAndConditions = lazy(() => import("./pages/TermsAndConditions"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
const Disclaimer = lazy(() => import("./pages/Disclaimer"));
const ShippingPolicy = lazy(() => import("./pages/ShippingPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CourseTrack = lazy(() => import("./pages/CourseTrack"));
const DSASheetDetail = lazy(() => import("./pages/DSASheetDetail"));
const SkillQuiz = lazy(() => import("./pages/SkillQuiz"));
const Assessment = lazy(() => import("./pages/Assessment"));
const MockInterviews = lazy(() => import("./pages/MockInterviews"));
const ResumeReview = lazy(() => import("./pages/ResumeReview"));
const DailyChallenge = lazy(() => import("./pages/DailyChallenge"));
const InterviewReport = lazy(() => import("./pages/InterviewReport"));
const ResumeReviewResults = lazy(() => import("./pages/ResumeReviewResults"));
const SuccessStories = lazy(() => import("./pages/SuccessStories"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const LanguageCourse = lazy(() => import("./pages/LanguageCourse"));
const CompanyProblems = lazy(() => import("./pages/CompanyProblems"));
const RoadmapDetail = lazy(() => import("./pages/RoadmapDetail"));
const TrackRoadmapPage = lazy(() => import("./pages/TrackRoadmapPage"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <div className="w-10 h-10 rounded-full border-2 border-primary/30 border-t-primary animate-spin" aria-label="Loading" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <GlobalEffects />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/weekly-planner" element={<WeeklyPlanner />} />
                <Route path="/dsa-practice" element={<DSA101Sheet />} />
                <Route path="/dsa-101" element={<DSA101Sheet />} />
                <Route path="/dsa-sheets" element={<DSASheets />} />
                <Route path="/dsa-sheets/:sheetId" element={<DSASheetDetail />} />
                <Route path="/resources" element={<Resources />} />
                <Route path="/system-design" element={<SystemDesign />} />
                <Route path="/core-cs" element={<CoreCS />} />
                <Route path="/premium-vault" element={<PremiumVault />} />
                <Route path="/premium" element={<PremiumVault />} />
                <Route path="/vault/course/:courseId" element={<CourseTrack />} />
                <Route path="/hiring-alerts" element={<HiringAlerts />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/interview-kits" element={<InterviewKits />} />
                <Route path="/ats-resumes" element={<ATSResumes />} />
                <Route path="/private-qa" element={<PrivateQA />} />
                <Route path="/roadmaps" element={<Roadmaps />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogArticle />} />
                <Route path="/premium-resources" element={<PremiumResources />} />
                <Route path="/ai-tools" element={<AITools />} />
                <Route path="/mock-interviews" element={<MockInterviews />} />
                <Route path="/resume-review" element={<ResumeReview />} />
                <Route path="/daily-challenge" element={<DailyChallenge />} />
                <Route path="/mock-interviews/report/:sessionId" element={<InterviewReport />} />
                <Route path="/resume-review/results/:reviewId" element={<ResumeReviewResults />} />
                <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
                <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/contact-us" element={<ContactUs />} />
                <Route path="/refund-policy" element={<RefundPolicy />} />
                <Route path="/disclaimer" element={<Disclaimer />} />
                <Route path="/shipping-policy" element={<ShippingPolicy />} />
                <Route path="/skill-quiz" element={<SkillQuiz />} />
                <Route path="/assessment" element={<Assessment />} />
                <Route path="/success-stories" element={<SuccessStories />} />
                <Route path="/courses/:lang" element={<LanguageCourse />} />
                <Route path="/company-problems" element={<CompanyProblems />} />
                <Route path="/company-problems/:slug" element={<CompanyProblems />} />
                <Route path="/roadmaps/:slug" element={<RoadmapDetail />} />
                <Route path="/tracks/3-month" element={<TrackRoadmapPage trackId="3-month" />} />
                <Route path="/tracks/6-month" element={<TrackRoadmapPage trackId="6-month" />} />
                <Route path="/tracks/1-year" element={<TrackRoadmapPage trackId="1-year" />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <AITutorButton />
            <CookieConsent />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
