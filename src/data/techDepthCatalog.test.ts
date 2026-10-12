import { describe, expect, it } from "vitest";
import { techDepthCategories, technologySlug } from "./techDepthCatalog";

describe("TechDepth catalog exclusions", () => {
  const technologies = techDepthCategories.flatMap(category => category.technologies);
  it.each(["Terraform", "GitHub Actions", "ORM & ODM", "JavaScript ES6+", "Redux Toolkit", "Vector databases", "Embeddings", "MySQL", "PostgreSQL", "Statistics for ML", "Low-Level Design"])("excludes %s", technology => {
    expect(technologies).not.toContain(technology);
  });
  it.each(["Data Science", "NLP"])("includes %s in AI, ML & GenAI", name => {
    expect(techDepthCategories.find(c => c.name === "AI, ML & GenAI")?.technologies).toContain(name);
  });
  it("includes SDLC in Core computer science", () => {
    expect(techDepthCategories.find(c => c.name === "Core computer science")?.technologies).toContain("SDLC (Software development lifecycle)");
  });
  it("has unique course destinations", () => {
    const slugs = technologies.map(technologySlug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});