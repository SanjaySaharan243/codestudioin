import { useState, useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { PRICING, formatPrice } from "@/config/pricing";
import { 
  Bot, User, Clock, Zap, Star, ArrowRight, 
  Brain, Code, MessageSquare, Calendar 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const interviewTypes = [
  { 
    id: "ai", 
    title: "AI Mock Interview", 
    price: PRICING.mockInterview.single,
    icon: Bot,
    badge: "Instant Start",
    description: "AI-powered technical interview with real-time feedback. Get scored on problem-solving, code quality, and communication.",
    features: ["Instant start, no scheduling", "DSA, System Design, or Full Simulation", "Real-time AI feedback", "Structured feedback report", "Code editor included"],
    color: "from-primary to-blue-500",
  },
  {
    id: "human",
    title: "Human Expert Interview",
    price: PRICING.mockInterview.single,
    icon: User,
    badge: "Book a Slot",
    description: "Practice with a real software engineer from top Indian tech companies. Get personalized tips and industry insights.",
    features: ["1-on-1 with real engineer", "Personalized feedback", "Industry insights & tips", "Resume discussion included", "Follow-up session available"],
    color: "from-purple-500 to-pink-500",
  },
];

export default function MockInterviews() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleStart = (type: string) => {
    if (!user) {
      toast.error("Please sign in to start an interview");
      navigate("/auth");
      return;
    }
    if (type === "ai") {
      navigate("/ai-tools");
    } else {
      toast.info("Human expert interviews coming soon! Use AI interviews for now.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Bot className="w-3 h-3 mr-1" /> Mock Interviews
          </Badge>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Practice <span className="gradient-text-neon">Mock Interviews</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Prepare for your dream job with AI-powered or human expert interviews. All interview types at a flat {formatPrice(PRICING.mockInterview.single)}.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {interviewTypes.map((type) => (
            <Card key={type.id} className="relative overflow-hidden border-border hover:border-primary/40 transition-all hover:-translate-y-1">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${type.color}`} />
              <CardHeader>
                <div className="flex items-center justify-between mb-2">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${type.color} text-primary-foreground`}>
                    <type.icon className="w-6 h-6" />
                  </div>
                  <Badge variant="outline">{type.badge}</Badge>
                </div>
                <CardTitle className="text-2xl">{type.title}</CardTitle>
                <CardDescription>{type.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-3xl font-bold text-foreground">{formatPrice(type.price)}</span>
                  <span className="text-muted-foreground">/ session</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {type.features.map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Zap className="w-4 h-4 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button 
                  onClick={() => handleStart(type.id)} 
                  className={`w-full bg-gradient-to-r ${type.color} text-primary-foreground hover:opacity-90`}
                >
                  {type.id === "ai" ? "Start AI Interview" : "Book a Slot"} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bundles */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-2">Interview Bundles</h2>
          <p className="text-muted-foreground">Save more with bundles</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "3 Sessions", price: PRICING.mockInterview.bundle3, sessions: 3 },
            { name: "5 Sessions", price: PRICING.mockInterview.bundle5, sessions: 5 },
            { name: "Prep Pack", price: PRICING.mockInterview.prepPack, sessions: "5 + Resume Review" },
          ].map((bundle, i) => (
            <Card key={i} className="text-center border-border">
              <CardContent className="pt-6">
                <h3 className="font-bold text-lg mb-2">{bundle.name}</h3>
                <p className="text-3xl font-bold text-primary mb-2">{formatPrice(bundle.price)}</p>
                <p className="text-sm text-muted-foreground mb-4">{bundle.sessions} sessions</p>
                <Button variant="outline" className="w-full" onClick={() => toast.info("Bundle purchase coming soon!")}>
                  Get Bundle
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
