import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { PremiumNotification } from "@/components/PremiumNotification";
import Index from "./pages/Index";
import DSAPractice from "./pages/DSAPractice";
import DSASheets from "./pages/DSASheets";
import Resources from "./pages/Resources";
import SystemDesign from "./pages/SystemDesign";
import CoreCS from "./pages/CoreCS";
import PremiumVault from "./pages/PremiumVault";
import HiringAlerts from "./pages/HiringAlerts";
import Projects from "./pages/Projects";
import InterviewKits from "./pages/InterviewKits";
import ATSResumes from "./pages/ATSResumes";
import PrivateQA from "./pages/PrivateQA";
import Roadmaps from "./pages/Roadmaps";
import Blog from "./pages/Blog";
import PremiumResources from "./pages/PremiumResources";
import Auth from "./pages/Auth";
import Pricing from "./pages/Pricing";
import Dashboard from "./pages/Dashboard";
import PaymentSuccess from "./pages/PaymentSuccess";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/premium-vault" element={<PremiumVault />} />
            
            {/* Semi-Public Routes (accessible but show limited content) */}
            <Route path="/dsa-practice" element={<DSAPractice />} />
            <Route path="/dsa-sheets" element={<DSASheets />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/system-design" element={<SystemDesign />} />
            <Route path="/core-cs" element={<CoreCS />} />
            <Route path="/hiring-alerts" element={<HiringAlerts />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/interview-kits" element={<InterviewKits />} />
            <Route path="/ats-resumes" element={<ATSResumes />} />
            <Route path="/private-qa" element={<PrivateQA />} />
            <Route path="/roadmaps" element={<Roadmaps />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/premium-resources" element={<PremiumResources />} />
            
            {/* Protected Routes (require auth + premium) */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute requirePremium>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
          <PremiumNotification />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
