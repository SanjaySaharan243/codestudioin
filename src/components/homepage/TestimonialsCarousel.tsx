import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    college: "NIT Raipur",
    company: "Amazon",
    package: "₹42 LPA",
    quote: "CodeStudio's company lists helped me focus. 30 days of prep, Amazon offer!",
    avatar: "RS",
    color: "bg-gradient-to-br from-primary to-accent-purple",
  },
  {
    id: 2,
    name: "Priya Patel",
    college: "IIIT Pune",
    company: "Microsoft",
    package: "₹38 LPA",
    quote: "Roadmaps changed my life. From confused to confident in 4 months.",
    avatar: "PP",
    color: "bg-gradient-to-br from-neon-cyan to-neon-teal",
  },
  {
    id: 3,
    name: "Amit Kumar",
    college: "VIT Vellore",
    company: "Google",
    package: "₹50 LPA",
    quote: "AI hints saved me. Best self-learning platform for DSA.",
    avatar: "AK",
    color: "bg-gradient-to-br from-neon-green to-neon-teal",
  },
  {
    id: 4,
    name: "Sneha Roy",
    college: "Manipal",
    company: "Flipkart",
    package: "₹28 LPA",
    quote: "Tier 3 college but CodeStudio leveled the playing field!",
    avatar: "SR",
    color: "bg-gradient-to-br from-accent-purple to-primary",
  },
  {
    id: 5,
    name: "Arjun Singh",
    college: "DTU",
    company: "Atlassian",
    package: "₹45 LPA",
    quote: "300+ problems later, interviews felt easy.",
    avatar: "AS",
    color: "bg-gradient-to-br from-primary to-neon-cyan",
  },
];

export function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [direction, setDirection] = useState(1);

  const slidesPerView = 3;
  const maxIndex = testimonials.length - slidesPerView;

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Students Like You Are{" "}
            <span className="gradient-text">Getting Placed</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real success stories from students who cracked their dream companies
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full bg-background border border-border shadow-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>

          {/* Cards Container */}
          <div className="overflow-hidden px-6">
            <motion.div
              className="flex gap-6"
              animate={{
                x: `calc(-${currentIndex * (100 / slidesPerView)}% - ${currentIndex * 24}px)`,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {testimonials.map((testimonial) => (
                <motion.div
                  key={testimonial.id}
                  className="flex-shrink-0 w-[calc(33.333%-16px)]"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="feature-card-glass rounded-2xl p-6 h-full relative overflow-hidden group">
                    {/* Quote Icon */}
                    <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/20 group-hover:text-primary/40 transition-colors" />

                    {/* Avatar & Info */}
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className={`w-14 h-14 rounded-full ${testimonial.color} flex items-center justify-center text-white font-bold text-lg shadow-lg`}
                      >
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-foreground">
                          {testimonial.name}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.college}
                        </p>
                      </div>
                    </div>

                    {/* Company Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 mb-4">
                      <span className="text-sm font-medium text-primary">
                        💼 {testimonial.company}
                      </span>
                      <span className="text-xs font-bold text-neon-green">
                        {testimonial.package}
                      </span>
                    </div>

                    {/* Quote */}
                    <p className="text-muted-foreground leading-relaxed">
                      "{testimonial.quote}"
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentIndex
                    ? "w-8 bg-primary"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
