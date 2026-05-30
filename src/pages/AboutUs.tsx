import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FounderQuote } from "@/components/FounderQuote";
import { Target, Users, Rocket, BookOpen, Code, Award } from "lucide-react";


const AboutUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="font-display text-4xl font-bold text-foreground mb-8">
          About <span className="text-primary">CodeStudio</span>
        </h1>

        <div className="mb-10">
          <FounderQuote />
        </div>


        
        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
          {/* Introduction */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Code className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">What is CodeStudio?</h2>
                <p>
                  CodeStudio is a comprehensive placement preparation platform designed specifically for 
                  B.Tech Computer Science Engineering (CSE) students. We provide curated resources, 
                  structured learning paths, and practical tools to help students crack their dream 
                  tech interviews at top product-based companies.
                </p>
              </div>
            </div>
          </section>

          {/* Target Audience */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Who is it for?</h2>
                <p>
                  CodeStudio is built for B.Tech CSE students and aspiring software engineers who are 
                  preparing for:
                </p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Campus placements at top tech companies</li>
                  <li>Off-campus hiring and internship opportunities</li>
                  <li>Technical interviews at FAANG and product-based companies</li>
                  <li>Competitive programming and coding assessments</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Mission */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Our Mission</h2>
                <p>
                  Our mission is to democratize access to quality placement preparation resources. 
                  We believe every student deserves access to structured guidance that was previously 
                  available only to a few. CodeStudio aims to:
                </p>
                <ul className="list-disc pl-6 mt-3 space-y-2">
                  <li>Provide structured DSA (Data Structures and Algorithms) learning paths</li>
                  <li>Offer comprehensive interview preparation resources</li>
                  <li>Share real-world project ideas and implementation guides</li>
                  <li>Keep students updated with the latest hiring opportunities</li>
                  <li>Build a supportive community of aspiring engineers</li>
                </ul>
              </div>
            </div>
          </section>

          {/* What We Offer */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">What We Offer</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>DSA Practice Sheets:</strong> Curated problem sets including NeetCode 75, Blind 75, and more</li>
                  <li><strong>Core CS Notes:</strong> Operating Systems, DBMS, Computer Networks, and OOP concepts</li>
                  <li><strong>System Design:</strong> Comprehensive guides for low-level and high-level design</li>
                  <li><strong>Interview Kits:</strong> Company-specific preparation materials and HR questions</li>
                  <li><strong>Projects:</strong> Ready-to-use project ideas with code and GitHub repositories</li>
                  <li><strong>AI Tools:</strong> AI-powered interview practice and resume review</li>
                  <li><strong>Hiring Alerts:</strong> Latest internship and job opportunities from top companies</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Vision */}
          <section className="p-6 rounded-2xl bg-card border border-border">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Rocket className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Our Vision</h2>
                <p>
                  We envision a future where every engineering student in India has access to 
                  world-class placement preparation resources. We're building CodeStudio to be 
                  the one-stop destination for all placement-related needs, helping students 
                  transform their careers and land their dream jobs in the tech industry.
                </p>
              </div>
            </div>
          </section>

          {/* Founded By */}
          <section className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-blue-600/10 border border-primary/30">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground mb-2">Founded By</h2>
                <p>
                  CodeStudio is founded by passionate engineers committed to 
                  helping students achieve their career goals. With a deep understanding of the 
                  challenges faced by engineering students during placement preparation, CodeStudio 
                  was created to provide practical, actionable resources that make a real difference.
                </p>
                <p className="mt-4 text-sm">
                  <strong>Location:</strong> Haryana, India
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AboutUs;
