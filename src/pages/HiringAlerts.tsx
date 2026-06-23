import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Bell, ExternalLink, Briefcase, MapPin, Clock, Building2 } from "lucide-react";
import { HiringCalendar } from "@/components/homepage/HiringCalendar";

const hiringAlerts = [
  { company: "Amazon", role: "SDE Intern", location: "India", time: "10m ago", type: "Internship", url: "https://amazon.jobs" },
  { company: "Google", role: "Early Career Engineer", location: "Bangalore", time: "1h ago", type: "Full-time", url: "https://careers.google.com" },
  { company: "Microsoft", role: "Software Engineer", location: "Hyderabad", time: "2h ago", type: "Full-time", url: "https://careers.microsoft.com" },
  { company: "Meta", role: "SWE Intern", location: "Remote", time: "3h ago", type: "Internship", url: "https://metacareers.com" },
  { company: "Flipkart", role: "SDE-1", location: "Bangalore", time: "5h ago", type: "Full-time", url: "https://flipkart.com/careers" },
  { company: "Razorpay", role: "Backend Engineer", location: "Bangalore", time: "6h ago", type: "Full-time", url: "https://razorpay.com/jobs" },
  { company: "Swiggy", role: "SDE Intern", location: "Bangalore", time: "8h ago", type: "Internship", url: "https://swiggy.com/careers" },
  { company: "Zomato", role: "Full Stack Developer", location: "Gurgaon", time: "10h ago", type: "Full-time", url: "https://zomato.com/careers" },
  { company: "PhonePe", role: "Android Developer", location: "Bangalore", time: "12h ago", type: "Full-time", url: "https://phonepe.com/careers" },
  { company: "Ola", role: "SDE-2", location: "Bangalore", time: "1d ago", type: "Full-time", url: "https://ola.com/careers" },
  { company: "TCS", role: "System Engineer", location: "Multiple", time: "1d ago", type: "Full-time", url: "https://tcs.com/careers" },
  { company: "Infosys", role: "Software Engineer", location: "Multiple", time: "1d ago", type: "Full-time", url: "https://infosys.com/careers" },
];

const HiringAlerts = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute top-40 left-1/4 w-96 h-96 bg-green-500/20 blur-[120px] rounded-full animate-pulse-glow" />

        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
          <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Bell className="w-8 h-8 text-green-400" />
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Hiring <span className="gradient-text">Alerts</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Real-time internship & off-campus job alerts — no spam, no fake drives.
          </p>
        </div>
      </section>

      {/* Hiring Calendar */}
      <HiringCalendar />

      {/* Alerts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid gap-4">
            {hiringAlerts.map((alert, idx) => (
              <a
                key={idx}
                href={alert.url}
                target="_blank" rel="noopener noreferrer"
                rel="noopener noreferrer"
                className="group flex flex-col md:flex-row md:items-center justify-between p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all card-hover gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-display font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {alert.company}
                      </h3>
                      <span className={`px-2 py-0.5 text-xs rounded-full ${
                        alert.type === "Internship" 
                          ? "bg-green-500/20 text-green-400" 
                          : "bg-blue-500/20 text-blue-400"
                      }`}>
                        {alert.type}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{alert.role}</p>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {alert.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    {alert.time}
                  </div>
                  <ExternalLink className="w-4 h-4 group-hover:text-primary transition-colors" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary/30 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-display font-bold text-foreground mb-4">
            Get Alerts in Your Inbox
          </h2>
          <p className="text-muted-foreground mb-6">
            Join our Telegram community for instant job notifications.
          </p>
          <a
            href="https://cosmofeed.com/vig/686f9aa61f8ef80013f08e66"
            target="_blank" rel="noopener noreferrer"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold hover:bg-foreground transition-all btn-neon"
          >
            Join Premium for Alerts
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HiringAlerts;
