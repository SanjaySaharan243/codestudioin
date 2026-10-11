import { describe, expect, it } from "vitest";
import { techDepthCategories } from "./techDepthCatalog";

describe("TechDepth catalog exclusions", () => {
  const technologies = techDepthCategories.flatMap(category => category.technologies);
  it.each(["Terraform", "GitHub Actions", "ORM & ODM", "JavaScript ES6+", "Redux Toolkit", "Vector databases", "Embeddings"])("excludes %s", technology => {
    expect(technologies).not.toContain(technology);
  });
});