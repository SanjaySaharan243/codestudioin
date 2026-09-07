import { useMemo, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { JobCard, JobCardSkeleton } from "@/components/jobs/JobCard";
import { JobFilters, EMPTY_FILTERS, activeFilterCount, type JobFilterState } from "@/components/jobs/JobFilters";
import { useJobsList, useSavedJobs } from "@/hooks/useJobs";
import { QUICK_CHIPS, SORT_OPTIONS, JOBS_DISCLAIMER, type JobRow } from "@/lib/jobs";
import { Briefcase, SlidersHorizontal, Search } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function HiringOpportunities() {
  const [filters, setFilters] = useState<JobFilterState>(EMPTY_FILTERS);
  const [searchDraft, setSearchDraft] = useState("");
  const { jobs, total, loading, error, hasMore, loadMore } = useJobsList(filters);
  const { savedIds, toggleSave, canSave } = useSavedJobs();

  const filterCount = useMemo(() => activeFilterCount(filters), [filters]);

  const onSave = async (job: JobRow) => {
    const result = await toggleSave(job.id);
    if (result === "unauthenticated") toast.error("Sign in to save opportunities");
    else if (result === "saved") toast.success("Saved to your list");
    else toast.success("Removed from your list");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHero
        eyebrow="Jobs & Internships"
        title="Fresher Jobs & Internships"
        highlight="in India"
        subtitle="Verified software, data and web openings for 2024–2027 batches, refreshed automatically every morning."
        chips={[{ icon: Briefcase, label: "Updated daily" }]}
      />

      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <form
          className="flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            setFilters((prev) => ({ ...prev, q: searchDraft }));
          }}
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchDraft}
              onChange={(e) => setSearchDraft(e.target.value)}
              placeholder="Search role, company or city"
              aria-label="Search opportunities"
              className="pl-9"
            />
          </div>
          <Button type="submit">Search</Button>
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button type="button" variant="outline" className="w-full">
                  <SlidersHorizontal className="mr-2 h-4 w-4" />
                  Filters{filterCount ? ` (${filterCount})` : ""}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[88vw] overflow-y-auto sm:max-w-sm">
                <div className="pt-8">
                  <JobFilters
                    value={filters}
                    onChange={setFilters}
                    onReset={() => {
                      setFilters(EMPTY_FILTERS);
                      setSearchDraft("");
                    }}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </form>

        <div className="mt-4 flex flex-wrap gap-2">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              onClick={() => setFilters((prev) => ({ ...prev, chip: prev.chip === chip.id ? "all" : chip.id }))}
              className={cn(
                "rounded-full border px-3 py-1.5 text-sm transition-colors",
                filters.chip === chip.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card hover:border-primary/40",
              )}
            >
              {chip.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-28">
              <JobFilters
                value={filters}
                onChange={setFilters}
                onReset={() => {
                  setFilters(EMPTY_FILTERS);
                  setSearchDraft("");
                }}
              />
            </div>
          </aside>

          <section>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                {loading && jobs.length === 0 ? "Loading opportunities…" : `${total} opportunit${total === 1 ? "y" : "ies"} found`}
              </p>
              <label className="flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Sort</span>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters((prev) => ({ ...prev, sort: e.target.value }))}
                  className="rounded-lg border border-border bg-card px-2 py-1.5 text-sm"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {error && (
              <div role="alert" className="cs-card border-destructive/40 p-5 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="space-y-4">
              {loading && jobs.length === 0
                ? Array.from({ length: 5 }).map((_, i) => <JobCardSkeleton key={i} />)
                : jobs.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      saved={savedIds.has(job.id)}
                      onToggleSave={canSave || true ? onSave : undefined}
                    />
                  ))}
            </div>

            {!loading && jobs.length === 0 && !error && (
              <div className="cs-card p-8 text-center">
                <h2 className="text-lg font-semibold">No openings match these filters yet</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  New listings are added every morning. Clear a few filters or check back tomorrow.
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setFilters(EMPTY_FILTERS);
                    setSearchDraft("");
                  }}
                >
                  Clear filters
                </Button>
              </div>
            )}

            {hasMore && (
              <div className="mt-8 text-center">
                <Button variant="outline" onClick={loadMore} disabled={loading}>
                  {loading ? "Loading…" : "Load more opportunities"}
                </Button>
              </div>
            )}

            <p className="mt-10 text-xs text-muted-foreground">{JOBS_DISCLAIMER}</p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
