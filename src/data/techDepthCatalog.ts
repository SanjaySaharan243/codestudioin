export const techDepthCategories = [
  { name: "Programming languages", mark: "</>", technologies: ["C", "C++", "Java", "Python", "JavaScript", "TypeScript"] },
  { name: "Frontend development", mark: "{ }", technologies: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Web performance & accessibility"] },
  { name: "Backend development", mark: "API", technologies: ["Node.js", "Express.js", "REST API design", "Authentication & authorization", "Spring Boot", "Django", "Flask", "FastAPI", "WebSockets", "GraphQL"] },
  { name: "Databases", mark: "DB", technologies: ["SQL", "MongoDB", "Redis", "Database design"] },
  { name: "DevOps & cloud", mark: "~_", technologies: ["Git", "GitHub", "Linux", "Docker", "CI/CD", "AWS", "Vercel", "Netlify", "Render", "Kubernetes"] },
  { name: "AI, ML & GenAI", mark: "AI", technologies: ["Python for data science", "NumPy", "Pandas", "Matplotlib", "Data Science", "NLP", "Scikit-learn", "Machine learning", "PyTorch", "TensorFlow", "Generative AI", "Prompt engineering", "RAG", "AI agents"] },
  { name: "Core computer science", mark: "CS", technologies: ["OOP", "Operating Systems", "DBMS", "Computer Networks", "System Design", "Software engineering", "SDLC (Software development lifecycle)"] },
];

export const technologySlug = (name: string) => name.toLowerCase().replace(/\+\+/g, "pp").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const findTechnology = (slug: string) => techDepthCategories.flatMap(category => category.technologies.map(name => ({ name, category: category.name }))).find(technology => technologySlug(technology.name) === slug);