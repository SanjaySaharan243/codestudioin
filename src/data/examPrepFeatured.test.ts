import { describe, expect, it } from "vitest";
import { examPrepCompanies } from "./examPrepCompanies";
import { examPrepCompanyCount, featuredCompanySummaries } from "./examPrepFeatured";

describe("homepage featured company summaries", () => {
  it("counts every company prep page", () => {
    expect(examPrepCompanyCount).toBe(examPrepCompanies.length);
  });

  it("matches each featured company's full prep page", () => {
    for (const summary of featuredCompanySummaries) {
      const full = examPrepCompanies.find((c) => c.slug === summary.slug);
      expect(full, summary.slug).toBeDefined();
      if (!full) continue;
      expect(summary).toEqual({
        slug: full.slug,
        name: full.name,
        domain: full.domain,
        brandColor: full.brandColor,
        category: full.category,
        intro: full.intro,
        roundCount: full.examStructure.length,
        rounds: full.examStructure.slice(0, 3).map((s) => s.name),
      });
    }
  });
});
