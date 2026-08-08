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
  /** Optional Q&A pairs rendered as FAQPage JSON-LD for search + AI answers. */
  faqs?: { q: string; a: string }[];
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

export const blogPosts: BlogPost[] = placementBlogPosts;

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
