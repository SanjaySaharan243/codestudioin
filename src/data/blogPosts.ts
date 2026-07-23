export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  author: {
    name: string;
    avatar?: string;
  };
  category: BlogCategory;
  tags: string[];
  publishedAt: string;
  readTime: string;
  featured: boolean;
  externalUrl?: string;
  metaDescription?: string;
  readNextSlug?: string;
}

export type BlogCategory = 
  | "DSA" 
  | "Interview Prep" 
  | "Career" 
  | "System Design" 
  | "Machine Learning" 
  | "Web Development"
  | "Core CS"
  | "Projects";

export const blogCategories: BlogCategory[] = [
  "DSA",
  "Interview Prep",
  "Career",
  "System Design",
  "Machine Learning",
  "Web Development",
  "Core CS",
  "Projects",
];

import { placementBlogPosts } from "./placementBlogPosts";

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "how-to-crack-dsa-interviews-in-3-months",
    title: "How to Crack DSA Interviews in 3 Months: Complete Roadmap",
    excerpt: "If you're preparing for tech interviews at companies like Google, Amazon, Microsoft, or any product-based company, you know that Data Structures and Algorithms are the key to success. This comprehensive guide breaks down exactly what you need to study.",
    author: {
      name: "Sanjay",
    },
    category: "DSA",
    tags: ["DSA", "Interview Prep", "Career", "LeetCode"],
    publishedAt: "2026-01-15",
    readTime: "12 min read",
    featured: true,
    externalUrl: "https://medium.com/@sanjaysaharan243/how-to-crack-dsa-interviews-in-3-months-complete-roadmap",
  },
  {
    id: "2",
    slug: "what-is-machine-learning-explained-for-beginners",
    title: "What Is Machine Learning? Explained for Absolute Beginners",
    excerpt: "If you've ever used Netflix recommendations, asked Siri a question, or unlocked your phone with your face, you've experienced Machine Learning in action. This beginner-friendly guide explains ML concepts without the jargon.",
    author: {
      name: "Sanjay",
    },
    category: "Machine Learning",
    tags: ["Machine Learning", "AI", "Beginners", "Python"],
    publishedAt: "2026-01-10",
    readTime: "8 min read",
    featured: true,
    externalUrl: "https://medium.com/@sanjaysaharan243/what-is-machine-learning-explained-for-absolute-beginners",
  },
  {
    id: "3",
    slug: "top-10-dsa-patterns-for-coding-interviews",
    title: "Top 10 DSA Patterns Every Developer Must Know",
    excerpt: "Master these essential problem-solving patterns to tackle any coding interview. From sliding window to dynamic programming, learn the techniques that top engineers use.",
    author: {
      name: "Sanjay",
    },
    category: "DSA",
    tags: ["DSA", "Patterns", "LeetCode", "Interview"],
    publishedAt: "2026-01-08",
    readTime: "15 min read",
    featured: false,
  },
  {
    id: "4",
    slug: "system-design-basics-for-beginners",
    title: "System Design Basics: A Complete Beginner's Guide",
    excerpt: "Learn the fundamentals of system design that will help you ace senior-level interviews. From load balancers to databases, understand how large-scale systems work.",
    author: {
      name: "Sanjay",
    },
    category: "System Design",
    tags: ["System Design", "Architecture", "Scalability"],
    publishedAt: "2026-01-05",
    readTime: "18 min read",
    featured: false,
  },
  {
    id: "5",
    slug: "operating-system-concepts-for-interviews",
    title: "OS Concepts You Must Know for Tech Interviews",
    excerpt: "A comprehensive guide to operating system concepts frequently asked in technical interviews. Process management, memory, threads, and more explained simply.",
    author: {
      name: "Sanjay",
    },
    category: "Core CS",
    tags: ["Operating Systems", "Core CS", "Interview Prep"],
    publishedAt: "2026-01-03",
    readTime: "14 min read",
    featured: false,
  },
  {
    id: "6",
    slug: "build-portfolio-projects-that-get-you-hired",
    title: "Build Portfolio Projects That Actually Get You Hired",
    excerpt: "Stop building todo apps. Learn what projects actually impress recruiters and how to showcase your skills effectively on your portfolio.",
    author: {
      name: "Sanjay",
    },
    category: "Projects",
    tags: ["Projects", "Portfolio", "Career", "GitHub"],
    publishedAt: "2025-12-28",
    readTime: "10 min read",
    featured: false,
  },
  {
    id: "7",
    slug: "how-to-prepare-for-tech-placements",
    title: "How to Prepare for Tech Placements as a B.Tech CSE Student",
    excerpt: "A complete guide to preparing for tech placements without wasting months on random resources. Learn the right approach to crack your dream company.",
    content: `Preparing for tech placements can be overwhelming, especially for B.Tech CSE students. Students often end up wasting months switching between random resources without any proper plan.

The first step is to understand what companies are actually looking for. A good understanding of fundamentals in Data Structures and Algorithms, a basic understanding of system design, and problem-solving skills are more important than knowing the solutions.

Consistency is more important than intensity. Being able to solve one or two problems a day is a confidence builder in the long run. In addition to DSA, students need to concentrate on core topics such as Operating Systems, DBMS, and Computer Networks, which are frequently asked in interviews.

Projects are also important. A few well-explained projects with clean code and documentation are more valuable than copying several small projects. Interviewers may ask questions about design choices, difficulties encountered, and areas for improvement.

Lastly, mock interviews and resume analysis are useful in pointing out areas of improvement early on. Smart preparation with the help of proper resources can ease the process of placement.`,
    author: {
      name: "CodeStudio Team",
    },
    category: "Interview Prep",
    tags: ["Placements", "Interview Prep", "Career", "B.Tech"],
    publishedAt: "2026-01-20",
    readTime: "6 min read",
    featured: true,
  },
  ...(require("./placementBlogPosts").placementBlogPosts as BlogPost[]),
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(post => post.slug === slug);
}

export function getBlogPostsByCategory(category: BlogCategory): BlogPost[] {
  return blogPosts.filter(post => post.category === category);
}

export function getFeaturedPosts(): BlogPost[] {
  return blogPosts.filter(post => post.featured);
}

export function getRecentPosts(limit: number = 5): BlogPost[] {
  return [...blogPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}
