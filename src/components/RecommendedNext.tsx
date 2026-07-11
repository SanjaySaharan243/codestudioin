import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { allCourses } from "@/data/courseData";

// Map course id -> in-app route for its syllabus/course page
const ROUTE_BY_ID: Record<string, string> = {
  dsa: "/premium/dsa-course",
  "dsa-quick-revision": "/premium/dsa-quick-revision",
  sql: "/premium/sql-course",
  lld: "/premium/lld-course",
  hld: "/premium/hld-course",
  os: "/premium/os-course",
  dbms: "/premium/dbms-course",
  cn: "/premium/cn-course",
  oops: "/premium/oop-course",
  "logical-reasoning": "/premium/logical-reasoning-course",
  "quantitative-aptitude": "/premium/quantitative-aptitude-course",
  "verbal-ability": "/premium/verbal-ability-course",
  "hr-interview": "/premium/hr-interview-course",
  "company-tracks": "/premium/company-tracks-course",
  ml: "/premium/ml-course",
  "data-science": "/premium/data-science-course",
  "full-stack-web-development": "/premium/full-stack-web-development-course",
};

function routeFor(id: string) {
  return ROUTE_BY_ID[id] || `/course-syllabus/${id}`;
}

interface RecommendedNextProps {
  currentId: string;
  count?: number;
}

export function RecommendedNext({ currentId, count = 3 }: RecommendedNextProps) {
  const current = allCourses.find((c) => c.id === currentId);
  const currentCat = current?.category;

  // Prefer same-category first, then fill with others.
  const sameCat = allCourses.filter(
    (c) => c.id !== currentId && c.category === currentCat
  );
  const others = allCourses.filter(
    (c) => c.id !== currentId && c.category !== currentCat
  );
  const picks = [...sameCat, ...others].slice(0, count);

  if (picks.length === 0) return null;

  return (
    <section className="mt-10 mb-2">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-primary" />
        <h2 className="text-lg md:text-xl font-display font-bold text-foreground">
          Recommended Next
        </h2>
        <span className="text-xs text-muted-foreground">
          Keep the momentum going — pick your next course
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {picks.map((c) => (
          <Link key={c.id} to={routeFor(c.id)} className="group">
            <Card className="h-full border-border hover:border-primary/40 hover:shadow-lg transition-all">
              <CardContent className="p-5">
                <div className="text-xs text-primary font-semibold mb-1 uppercase tracking-wide">
                  {c.category}
                </div>
                <h3 className="font-display font-bold text-foreground text-base mb-2 group-hover:text-primary transition-colors">
                  {c.title}
                </h3>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {c.stats.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                  Open course <ArrowRight className="w-3 h-3" />
                </span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
