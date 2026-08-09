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
import { RouteSeo } from "@/components/RouteSeo";

const GlobalEffects = () => { useGlobalEffects(); return null; };

import Index from "./pages/Index";

import DSA101Sheet from "./pages/DSA101Sheet";
import DSASheets from "./pages/DSASheets";
import Resources from "./pages/Resources";
import SystemDesign from "./pages/SystemDesign";
import CoreCS from "./pages/CoreCS";
import PremiumVault from "./pages/PremiumVault";
import CardPreview from "./pages/CardPreview";

import HiringAlerts from "./pages/HiringAlerts";
import Projects from "./pages/Projects";
import InterviewKits from "./pages/InterviewKits";
import ATSResumes from "./pages/ATSResumes";
import PrivateQA from "./pages/PrivateQA";
import Roadmaps from "./pages/Roadmaps";
import Blog from "./pages/Blog";
import PremiumResources from "./pages/PremiumResources";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import WeeklyPlanner from "./pages/WeeklyPlanner";
import AITools from "./pages/AITools";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import RefundPolicy from "./pages/RefundPolicy";
import Disclaimer from "./pages/Disclaimer";
import ShippingPolicy from "./pages/ShippingPolicy";
import NotFound from "./pages/NotFound";
import CourseTrack from "./pages/CourseTrack";
import DSASheetDetail from "./pages/DSASheetDetail";
import SkillQuiz from "./pages/SkillQuiz";
import Assessment from "./pages/Assessment";
import MockInterviews from "./pages/MockInterviews";
import ResumeReview from "./pages/ResumeReview";
import ResumeInterviewKit from "./pages/ResumeInterviewKit";
import DailyChallenge from "./pages/DailyChallenge";
import InterviewReport from "./pages/InterviewReport";
import ResumeReviewResults from "./pages/ResumeReviewResults";
import SuccessStories from "./pages/SuccessStories";
import BlogArticle from "./pages/BlogArticle";
import LanguageCourse from "./pages/LanguageCourse";
import CompanyProblems from "./pages/CompanyProblems";
import CompanyExamPrep from "./pages/CompanyExamPrep";
import CompanySheetsIndex from "./pages/CompanySheetsIndex";
import CompanySheet from "./pages/CompanySheet";

import RoadmapDetail from "./pages/RoadmapDetail";
import RoadmapCardDetail from "./pages/RoadmapCardDetail";
import PathDetail from "./pages/PathDetail";
import TrackRoadmapPage from "./pages/TrackRoadmapPage";
import Admin from "./pages/Admin";
import AdminJobDebug from "./pages/AdminJobDebug";
import SQLPlacementCourse from "./pages/SQLPlacementCourse";
import DSAQuickRevisionPlacementCourse from "./pages/DSAQuickRevisionPlacementCourse";
import DSACondensedPlacementCourse from "./pages/DSACondensedPlacementCourse";
import OSPlacementCourse from "./pages/OSPlacementCourse";
import PythonCourse from "./pages/PythonCourse";
import CppCourse from "./pages/CppCourse";
import FreeDsaCourse from "./pages/FreeDsaCourse";
import FreeOopsCourse from "./pages/FreeOopsCourse";
import FreeOsCourse from "./pages/FreeOsCourse";
import FreeCnCourse from "./pages/FreeCnCourse";
import FreeDbmsCourse from "./pages/FreeDbmsCourse";
import FreeSqlCourse from "./pages/FreeSqlCourse";
import FreePseudocodeCourse from "./pages/FreePseudocodeCourse";
import FreeAptitudeCourse from "./pages/FreeAptitudeCourse";
import CCourse from "./pages/CCourse";
import JavaCourse from "./pages/JavaCourse";
import WebDevCourse from "./pages/WebDevCourse";
import CourseSyllabus from "./pages/CourseSyllabus";
import LLDPlacementCourse from "./pages/LLDPlacementCourse";
import HLDPlacementCourse from "./pages/HLDPlacementCourse";
import DBMSPlacementCourse from "./pages/DBMSPlacementCourse";
import CNPlacementCourse from "./pages/CNPlacementCourse";
import OOPPlacementCourse from "./pages/OOPPlacementCourse";
import LogicalReasoningPlacementCourse from "./pages/LogicalReasoningPlacementCourse";
import QAPlacementCourse from "./pages/QAPlacementCourse";
import VAPlacementCourse from "./pages/VAPlacementCourse";
import HRPlacementCourse from "./pages/HRPlacementCourse";
import CompanyTracksPlacementCourse from "./pages/CompanyTracksPlacementCourse";
import FullStackPlacementCourse from "./pages/FullStackPlacementCourse";
import MLPlacementCourse from "./pages/MLPlacementCourse";
import DSPlacementCourse from "./pages/DSPlacementCourse";
import IndiaJobsMap from "./pages/IndiaJobsMap";
import Announcements from "./pages/Announcements";
import { ProtectedRoute } from "./components/ProtectedRoute";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <RouteSeo />
            <GlobalEffects />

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
              <Route path="/__card-preview" element={<CardPreview />} />
              <Route path="/premium" element={<PremiumVault />} />
              <Route path="/syllabus/:courseId" element={<CourseSyllabus />} />
              <Route path="/premium/sql-course" element={<ProtectedRoute requirePremium><SQLPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/sql-placement" element={<ProtectedRoute requirePremium><SQLPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/sql" element={<ProtectedRoute requirePremium><SQLPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/os-course" element={<ProtectedRoute requirePremium><OSPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/os" element={<ProtectedRoute requirePremium><OSPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/dsa-quick-revision" element={<ProtectedRoute requirePremium><DSAQuickRevisionPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/dsa-course" element={<ProtectedRoute requirePremium><DSACondensedPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/dsa" element={<ProtectedRoute requirePremium><DSACondensedPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/dsa-quick-revision" element={<ProtectedRoute requirePremium><DSAQuickRevisionPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/lld-course" element={<ProtectedRoute requirePremium><LLDPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/lld" element={<ProtectedRoute requirePremium><LLDPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/hld-course" element={<ProtectedRoute requirePremium><HLDPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/hld" element={<ProtectedRoute requirePremium><HLDPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/dbms-course" element={<ProtectedRoute requirePremium><DBMSPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/dbms" element={<ProtectedRoute requirePremium><DBMSPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/cn-course" element={<ProtectedRoute requirePremium><CNPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/cn" element={<ProtectedRoute requirePremium><CNPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/computer-networks" element={<ProtectedRoute requirePremium><CNPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/oop-course" element={<ProtectedRoute requirePremium><OOPPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/oops" element={<ProtectedRoute requirePremium><OOPPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/oop" element={<ProtectedRoute requirePremium><OOPPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/logical-reasoning-course" element={<ProtectedRoute requirePremium><LogicalReasoningPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/logical-reasoning" element={<ProtectedRoute requirePremium><LogicalReasoningPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/quantitative-aptitude-course" element={<ProtectedRoute requirePremium><QAPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/quantitative-aptitude" element={<ProtectedRoute requirePremium><QAPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/verbal-ability-course" element={<ProtectedRoute requirePremium><VAPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/verbal-ability" element={<ProtectedRoute requirePremium><VAPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/hr-interview-course" element={<ProtectedRoute requirePremium><HRPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/hr-interview" element={<ProtectedRoute requirePremium><HRPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/company-tracks-course" element={<ProtectedRoute requirePremium><CompanyTracksPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/company-tracks" element={<ProtectedRoute requirePremium><CompanyTracksPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/full-stack-web-development-course" element={<ProtectedRoute requirePremium><FullStackPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/full-stack-web-development" element={<ProtectedRoute requirePremium><FullStackPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/ml-course" element={<ProtectedRoute requirePremium><MLPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/ml" element={<ProtectedRoute requirePremium><MLPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/machine-learning" element={<ProtectedRoute requirePremium><MLPlacementCourse /></ProtectedRoute>} />
              <Route path="/premium/data-science-course" element={<ProtectedRoute requirePremium><DSPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/data-science" element={<ProtectedRoute requirePremium><DSPlacementCourse /></ProtectedRoute>} />
              <Route path="/vault/course/:courseId" element={<CourseTrack />} />
              <Route path="/hiring-alerts" element={<HiringAlerts />} />
              <Route path="/india-jobs-map" element={<IndiaJobsMap />} />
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
              <Route path="/resume-interview-kit" element={<ResumeInterviewKit />} />
              <Route path="/daily-challenge" element={<DailyChallenge />} />
              <Route path="/mock-interviews/report/:sessionId" element={<InterviewReport />} />
              <Route path="/resume-review/results/:reviewId" element={<ResumeReviewResults />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/terms-of-service" element={<TermsAndConditions />} />
              <Route path="/terms" element={<TermsAndConditions />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/contact-us" element={<ContactUs />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/refund-policy" element={<RefundPolicy />} />
              <Route path="/refunds" element={<RefundPolicy />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              <Route path="/skill-quiz" element={<SkillQuiz />} />
              <Route path="/assessment" element={<Assessment />} />
              <Route path="/success-stories" element={<SuccessStories />} />
              <Route path="/courses/python" element={<PythonCourse />} />
              <Route path="/courses/dsa-essentials" element={<FreeDsaCourse />} />
              <Route path="/courses/oops-essentials" element={<FreeOopsCourse />} />
              <Route path="/courses/os-essentials" element={<FreeOsCourse />} />
              <Route path="/courses/computer-networks-essentials" element={<FreeCnCourse />} />
              <Route path="/courses/dbms-essentials" element={<FreeDbmsCourse />} />
              <Route path="/courses/sql-essentials" element={<FreeSqlCourse />} />
              <Route path="/courses/pseudocode-essentials" element={<FreePseudocodeCourse />} />
              <Route path="/courses/aptitude-essentials" element={<FreeAptitudeCourse />} />
              <Route path="/courses/cpp" element={<CppCourse />} />
              <Route path="/courses/c" element={<CCourse />} />
              <Route path="/courses/java" element={<JavaCourse />} />
              <Route path="/courses/html" element={<WebDevCourse />} />
              <Route path="/courses/webdev" element={<WebDevCourse />} />
              <Route path="/courses/:lang" element={<LanguageCourse />} />
              <Route path="/company-problems" element={<CompanyProblems />} />
              <Route path="/company-problems/:slug" element={<CompanyProblems />} />
              <Route path="/company-prep/:slug" element={<CompanyExamPrep />} />

              <Route path="/leetcode-premium-company-wise-sheet" element={<CompanySheetsIndex />} />
              <Route path="/leetcode-premium-company-wise-sheet/:company" element={<CompanySheet />} />

              <Route path="/roadmaps/:slug" element={<RoadmapDetail />} />
              <Route path="/roadmaps/card/:slug" element={<RoadmapCardDetail />} />
              <Route path="/paths/:slug" element={<PathDetail />} />
              <Route path="/tracks/3-month" element={<TrackRoadmapPage trackId="3-month" />} />
              <Route path="/tracks/6-month" element={<TrackRoadmapPage trackId="6-month" />} />
              <Route path="/tracks/1-year" element={<TrackRoadmapPage trackId="1-year" />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/job-debug" element={<AdminJobDebug />} />
              <Route path="/announcements" element={<Announcements />} />
              <Route path="/community-updates" element={<Announcements />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            <AITutorButton />
            <CookieConsent />
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
