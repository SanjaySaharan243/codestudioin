import { createFileRoute } from "@tanstack/react-router";
import { MessageSquareText } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { InterviewExperiences } from "@/components/interview/InterviewExperiences";
import { routeHead } from "@/lib/route-head";

export const Route = createFileRoute("/interview-experience")({
  head: () => routeHead("/interview-experience"),
  component: InterviewExperiencePage,
});

function InterviewExperiencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        eyebrow="From the community"
        title="Company"
        highlight="Interview Experiences"
        subtitle="Real interview rounds, questions and tips shared by students. Post yours to help the next batch prepare."
        accent="amber"
        chips={[{ icon: MessageSquareText, label: "Shared by students" }]}
      />
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4">
          <InterviewExperiences companyName="company" />
        </div>
      </section>
      <Footer />
    </div>
  );
}
