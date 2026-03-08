import { useState, useEffect, useRef } from "react";
import { Quote, Briefcase } from "lucide-react";

const testimonials = [
  { id: 1, name: "Rahul Sharma", college: "NIT Raipur", company: "Amazon", package: "₹42 LPA", quote: "CodeStudio's company lists helped me focus. 30 days of prep, Amazon offer!", avatar: "RS", color: "bg-primary" },
  { id: 2, name: "Priya Patel", college: "IIIT Pune", company: "Microsoft", package: "₹38 LPA", quote: "Roadmaps changed my life. From confused to confident in 4 months.", avatar: "PP", color: "bg-cyan-500" },
  { id: 3, name: "Amit Kumar", college: "VIT Vellore", company: "Google", package: "₹50 LPA", quote: "AI hints saved me. Best self-learning platform for DSA.", avatar: "AK", color: "bg-green-500" },
  { id: 4, name: "Sneha Roy", college: "Manipal", company: "Flipkart", package: "₹28 LPA", quote: "Tier 3 college but CodeStudio leveled the playing field!", avatar: "SR", color: "bg-purple-500" },
  { id: 5, name: "Arjun Singh", college: "DTU", company: "Atlassian", package: "₹45 LPA", quote: "300+ problems later, interviews felt easy.", avatar: "AS", color: "bg-indigo-500" },
  { id: 6, name: "Neha Gupta", college: "BITS Pilani", company: "Goldman Sachs", package: "₹32 LPA", quote: "The structured roadmap made system design feel achievable.", avatar: "NG", color: "bg-rose-500" },
  { id: 7, name: "Vikram Reddy", college: "IIIT Hyderabad", company: "Uber", package: "₹40 LPA", quote: "Daily challenges kept me consistent. Got Uber in my first attempt!", avatar: "VR", color: "bg-amber-500" },
  { id: 8, name: "Ananya Das", college: "NIT Trichy", company: "Samsung", package: "₹18 LPA", quote: "From zero DSA knowledge to Samsung SDE — all thanks to CodeStudio.", avatar: "AD", color: "bg-teal-500" },
  { id: 9, name: "Karthik Nair", college: "COEP Pune", company: "Infosys", package: "₹8 LPA", quote: "Perfect for campus placements. Aptitude + DSA combo helped a lot.", avatar: "KN", color: "bg-orange-500" },
  { id: 10, name: "Ritika Jain", college: "SRM Chennai", company: "TCS Digital", package: "₹7 LPA", quote: "Even from a Tier 3 college, I cracked TCS Digital with this platform.", avatar: "RJ", color: "bg-pink-500" },
  { id: 11, name: "Mohit Verma", college: "NSUT Delhi", company: "Adobe", package: "₹44 LPA", quote: "The mock interviews gave me real confidence for Adobe rounds.", avatar: "MV", color: "bg-violet-500" },
  { id: 12, name: "Divya Menon", college: "NIT Calicut", company: "Walmart", package: "₹35 LPA", quote: "Company-specific sheets are gold. Walmart prep done in 2 weeks!", avatar: "DM", color: "bg-emerald-500" },
  { id: 13, name: "Sahil Mehta", college: "PEC Chandigarh", company: "Paytm", package: "₹20 LPA", quote: "Affordable and effective. Best investment for placement prep.", avatar: "SM", color: "bg-sky-500" },
  { id: 14, name: "Pooja Yadav", college: "LNMIIT Jaipur", company: "Wipro Elite", package: "₹6.5 LPA", quote: "Core CS subjects section was exactly what I needed for Wipro.", avatar: "PY", color: "bg-lime-500" },
  { id: 15, name: "Rohan Desai", college: "VJTI Mumbai", company: "Oracle", package: "₹19 LPA", quote: "SQL + DBMS section helped me crack Oracle's DB-heavy interview.", avatar: "RD", color: "bg-fuchsia-500" },
  { id: 16, name: "Ishita Banerjee", college: "Jadavpur University", company: "Deloitte", package: "₹12 LPA", quote: "Aptitude practice + coding combo — Deloitte offer in one shot!", avatar: "IB", color: "bg-red-500" },
  { id: 17, name: "Aditya Pandey", college: "IIT BHU", company: "DE Shaw", package: "₹48 LPA", quote: "Competitive programming section pushed me to expert level on CF.", avatar: "AP", color: "bg-blue-500" },
  { id: 18, name: "Meera Krishnan", college: "PSG Tech", company: "Zoho", package: "₹14 LPA", quote: "Zoho-specific prep was spot on. Every topic they asked was covered.", avatar: "MK", color: "bg-yellow-500" },
];

export function TestimonialsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Duplicate for seamless infinite scroll
  const duplicated = [...testimonials, ...testimonials];

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId: number;
    let speed = 0.8; // px per frame

    const scroll = () => {
      if (!isPaused && container) {
        container.scrollLeft += speed;
        // Reset seamlessly when first set is fully scrolled
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section className="py-20 bg-secondary/30 dark:bg-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Students Like You Are{" "}
            <span className="gradient-text">Getting Placed</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Real success stories from students who cracked their dream companies
          </p>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-hidden cursor-grab"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
        >
          {duplicated.map((testimonial, idx) => (
            <div
              key={`${testimonial.id}-${idx}`}
              className="flex-shrink-0 w-[280px] sm:w-[320px] md:w-[350px]"
            >
              <div className="feature-card-glass rounded-2xl p-5 sm:p-6 h-full relative overflow-hidden group">
                <Quote className="absolute top-4 right-4 w-7 h-7 text-primary/20 group-hover:text-primary/40 transition-colors" />

                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold text-sm sm:text-lg shadow-lg flex-shrink-0`}
                  >
                    {testimonial.avatar}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-bold text-foreground text-sm sm:text-base truncate">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground truncate">
                      {testimonial.college}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-3">
                  <span className="text-xs sm:text-sm font-medium text-primary flex items-center gap-1">
                    <Briefcase className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> {testimonial.company}
                  </span>
                  <span className="text-xs font-bold text-neon-green">
                    {testimonial.package}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  "{testimonial.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
