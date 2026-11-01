/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { TechDepthCourseData } from "./types";

interface NextJSQuizQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

interface NextJSDrillItem {
  task: string;
  solution: string;
  hint: string;
}

interface NextJSModule {
  id: string;
  number: number;
  title: string;
  emoji: string;
  summary: string;
  content: string;
  quiz: NextJSQuizQuestion[];
  drill: NextJSDrillItem[];
}

interface InterviewQuestionItem {
  id: number;
  number: number;
  question: string;
  answer: string;
  category: string;
}

/**
 * Next.js Full-Stack Mastery Course Data
 * Complete 19-module syllabus with comprehensive technical documentation,
 * 50 interview Q&As, quizzes, drills, common traps, and production project blueprints.
 */

export const nextjsCourseModules: NextJSModule[] = [
  {
    id: "nextjs-m1",
    number: 1,
    title: "Next.js Fundamentals & Mental Model",
    emoji: "🚀",
    summary:
      "Understand what Next.js adds over standard React, the mental shift toward Server Components, and the foundational architecture of full-stack web applications.",
    content: `## Module 1: Next.js fundamentals


### What is Next.js?

Next.js is a React framework for building full-stack web applications.
Plain React is mainly responsible for building UI. Next.js adds:

\`\`\`text
React
  + File-based routing
  + Server rendering
  + Static generation
  + API routes
  + Image optimization
  + Font optimization
  + Caching
  + Streaming
  + SEO support
  + Deployment tooling
= Next.js
\`\`\`


### Why use Next.js?


| Need | Plain React | Next.js |
| :--- | :--- | :--- |
| Routing | Requires React Router | Built-in file-based routing |
| SEO | Usually client-rendered | SSR/SSG/ISR support |
| API backend | Separate backend needed | Route Handlers / Server Actions |
| Image optimization | Manual | next/image |
| Font optimization | Manual | next/font |
| Caching | Manual | Built-in caching layers |
| Deployment | Manual configuration | First-class Vercel support |


React versus Next.js

\`\`\`text
React
└── UI library
    ├── Components
    ├── State
    ├── Hooks
    └── Client-side rendering

Next.js
└── React framework
    ├── Everything React provides
    ├── App Router
    ├── Server Components
    ├── Data fetching
    ├── Caching
    ├── Route Handlers
    ├── Server Actions
    ├── SEO and metadata
    └── Deployment optimizations
Rendering flow: plain React SPA
\`\`\`


\`\`\`text
Browser requests page
        ↓
Server sends empty HTML + JS bundle
        ↓
Browser downloads JavaScript
        ↓
React renders UI
        ↓
User sees page
Rendering flow: Next.js Server Component
\`\`\`


\`\`\`text
Browser requests page
        ↓
Next.js server renders React components
        ↓
Server sends ready HTML + RSC payload
        ↓
User sees content faster
        ↓
React hydrates interactive parts
Server Components run on the server, allowing expensive data fetching and logic to remain server-side while sending only the result to the client.nextjs

\`\`\``,
    quiz: [
      {
        question: "What is the primary difference between vanilla React and Next.js?",
        options: [
          "React is a library for UI; Next.js is a full-stack framework with routing, SSR, and API capabilities",
          "React only works on mobile, while Next.js only works on desktop browsers",
          "Next.js replaces JSX with HTML templates",
          "Next.js removes the need for JavaScript entirely",
        ],
        answer: 0,
        explanation:
          "React is a UI component library, while Next.js is an opinionated full-stack framework providing file-based routing, rendering strategies, bundling, image optimization, and server capabilities.",
      },
      {
        question: "Which of the following is NOT an out-of-the-box feature in Next.js?",
        options: [
          "Built-in file-system based routing",
          "Automatic code splitting and prefetching",
          "A built-in relational SQL database engine",
          "Server-side rendering and static site generation",
        ],
        answer: 2,
        explanation:
          "Next.js provides server execution and API route capabilities, but it does not bundle a database engine like Postgres or MySQL; developers connect external databases.",
      },
      {
        question:
          "Why does Next.js offer better SEO out of the box compared to a standard Client-Side Single Page Application (SPA)?",
        options: [
          "It forces all search crawlers to pay a fee",
          "Initial HTML is generated on the server so search engine bots can read complete content immediately",
          "It automatically ranks first on Google by default",
          "It disables client-side JavaScript execution",
        ],
        answer: 1,
        explanation:
          "In standard SPAs, search engines initially receive a nearly blank HTML shell (<div id='root'></div>). Next.js pre-renders HTML on the server, making all page text instantly visible to crawlers.",
      },
      {
        question: "What does the App Router use as its foundational architectural paradigm?",
        options: [
          "Redux Sagas",
          "React Server Components (RSC)",
          "Angular Directives",
          "Class-based React Lifecycle Methods",
        ],
        answer: 1,
        explanation:
          "The Next.js App Router is built directly on top of React Server Components, making components server-rendered by default.",
      },
      {
        question: "What happens when a user navigates to a new route in a Next.js App Router application?",
        options: [
          "The entire page reloads from scratch with a hard browser refresh",
          "Next.js performs soft client-side navigation, fetching only the required RSC payload without reloading common layouts",
          "The browser restarts the operating system",
          "All cached memory is wiped clean",
        ],
        answer: 1,
        explanation:
          "Next.js uses client-side transitions where shared layouts preserve their state and only the changing segment payload is requested and swapped in.",
      },
    ],
    drill: [
      {
        task: "Identify whether an e-commerce product page should be built with pure React SPA or Next.js, and explain why in a 1-sentence comment.",
        solution:
          "// E-commerce product pages require Next.js because search engine SEO and fast initial HTML load directly impact discoverability and conversion rates.",
        hint: "Consider SEO indexing and initial content paint.",
      },
      {
        task: "Write a short summary comparing the bundle size delivered to the browser in Server Components vs traditional React components.",
        solution:
          "// Server Components run solely on the server and send zero JavaScript to the browser bundle, unlike traditional React components whose code and dependencies must be downloaded.",
        hint: "Think about dependencies like date formatting or markdown parsers.",
      },
      {
        task: "Explain why Next.js is referred to as a 'hybrid' framework.",
        solution:
          "// It is hybrid because it seamlessly combines static generation (SSG), dynamic server rendering (SSR), incremental revalidation (ISR), and client-side interactivity within the same project.",
        hint: "Consider the different rendering options available per route.",
      },
      {
        task: "State which folder structure represents the modern Next.js paradigm: `pages` or `app`.",
        solution:
          "const modernRouter = 'app'; // The App Router introduced in Next.js 13+ replaces the legacy Pages Router.",
        hint: "App Router is standard in Next.js 13, 14, 15.",
      },
      {
        task: "Write an answer explaining how prefetching works in Next.js Link components.",
        solution:
          "// Next.js automatically prefetches route payloads for any <Link> component currently visible in the user viewport, ensuring near-instant navigation upon clicking.",
        hint: "Intersection Observer detects links on screen.",
      },
    ],
  },

  {
    id: "nextjs-m2",
    number: 2,
    title: "Project Setup & App Router Structure",
    emoji: "📁",
    summary:
      "Initialize a modern Next.js project with create-next-app, understand the directory layout, tsconfig path aliases, and configuration files.",
    content: `## Module 2: Project setup and structure

Create a Next.js app

\`\`\`bash
npx create-next-app@latest codestudio-app
cd codestudio-app
npm run dev
Recommended options:
\`\`\`


\`\`\`text
TypeScript: Yes
ESLint: Yes
Tailwind CSS: Yes
App Router: Yes
Import alias: Yes
Open:
\`\`\`


\`\`\`text
http://localhost:3000
App Router project structure
\`\`\`


\`\`\`text
codestudio-app/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── about/
│   │   └── page.tsx
│   ├── courses/
│   │   ├── page.tsx
│   │   └── [courseId]/
│   │       └── page.tsx
│   └── api/
│       └── users/
│           └── route.ts
├── components/
├── lib/
├── public/
├── next.config.ts
├── package.json
└── tsconfig.json
Important folders
Folder/File
Purpose
app/
App Router pages, layouts, APIs
components/
Reusable UI components
lib/
Database clients, utilities, API helpers
public/
Static files such as images and fonts
next.config.ts
Next.js configuration
package.json
Dependencies and scripts
tsconfig.json
TypeScript configuration

Scripts
\`\`\`


\`\`\`json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  }
}
\`\`\`


\`\`\`bash
npm run dev
npm run build
npm run start

\`\`\``,
    quiz: [
      {
        question: "Which official command is used to bootstrap a modern Next.js application?",
        options: [
          "npm create-react-app my-app --next",
          "npx create-next-app@latest my-app",
          "npx install-nextjs-app",
          "npm run init:next",
        ],
        answer: 1,
        explanation:
          "npx create-next-app@latest is the official command recommended by Vercel to scaffold a new Next.js project.",
      },
      {
        question: "What is the purpose of the `next.config.ts` (or `next.config.js`) file?",
        options: [
          "It defines database schemas",
          "It provides custom Next.js framework configuration such as image remote domains, redirects, and compiler options",
          "It contains user login passwords",
          "It compiles CSS into HTML",
        ],
        answer: 1,
        explanation:
          "next.config is the configuration file for configuring framework behaviors like allowed image domains, redirects, environment flags, and experimental features.",
      },
      {
        question: "In the App Router, what file is mandatory at the root of the `app/` directory?",
        options: ["index.html", "layout.tsx defining <html> and <body> tags", "App.vue", "server.config.json"],
        answer: 1,
        explanation:
          "The root layout (`app/layout.tsx`) is required and must define the <html> and <body> tags because Next.js does not use a static index.html.",
      },
      {
        question: "What does the `@/*` import alias configured in `tsconfig.json` typically refer to?",
        options: [
          "The node_modules folder",
          "The root or src directory of the project, avoiding messy relative paths like `../../components`",
          "The user's home directory",
          "External npm CDN URLs",
        ],
        answer: 1,
        explanation:
          "Path aliases allow importing from the root (e.g. `@/components/Navbar`) without fragile relative parent paths (`../../`).",
      },
      {
        question: "Where should static assets such as logos, favicons, and robot.txt be stored in a Next.js project?",
        options: [
          "Inside `src/assets/private/`",
          "Inside the root `public/` folder, served directly from `/`",
          "Inside `app/static-files/`",
          "Inside `.next/cache/`",
        ],
        answer: 1,
        explanation:
          "Files in the `public/` directory can be referenced directly from the base URL (e.g., `public/logo.png` is accessible at `/logo.png`).",
      },
    ],
    drill: [
      {
        task: "Write the terminal command to create a new TypeScript Next.js app with Tailwind CSS and App Router.",
        solution:
          "npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir --import-alias '@/*'",
        hint: "Specify CLI flags for typescript, tailwind, and app.",
      },
      {
        task: "Write a minimal valid root `app/layout.tsx` file.",
        solution:
          'export default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang="en">\n      <body>{children}</body>\n    </html>\n  );\n}',
        hint: "Must return <html> and <body> enclosing children.",
      },
      {
        task: "Add remote image domain configuration to `next.config.ts` for 'images.unsplash.com'.",
        solution:
          "import type { NextConfig } from 'next';\nconst nextConfig: NextConfig = {\n  images: {\n    remotePatterns: [\n      { protocol: 'https', hostname: 'images.unsplash.com' }\n    ]\n  }\n};\nexport default nextConfig;",
        hint: "Use images.remotePatterns with protocol and hostname.",
      },
      {
        task: "Configure path alias `@/*` inside `tsconfig.json` under compilerOptions.",
        solution: '// tsconfig.json compilerOptions snippet:\n"paths": {\n  "@/*": ["./src/*"]\n}',
        hint: "Map alias key to relative path array.",
      },
      {
        task: "Demonstrate how an image saved in `public/banner.jpg` is referenced in JSX.",
        solution: '<img src="/banner.jpg" alt="Course Banner" />',
        hint: "Do not prefix with '/public'.",
      },
    ],
  },

  {
    id: "nextjs-m3",
    number: 3,
    title: "App Router & File Conventions",
    emoji: "🔀",
    summary:
      "Master special files (page, layout, loading, error, not-found), route segments, dynamic routes, catch-all routes, and route groups.",
    content: `## Module 3: App Router and file conventions

File-based routing
In Next.js App Router, folders become route segments and page.tsx files become public pages.

\`\`\`text
app/
├── page.tsx                 → /
├── about/
│   └── page.tsx             → /about
├── courses/
│   └── page.tsx             → /courses
└── dashboard/
    └── page.tsx             → /dashboard
Dynamic routes
\`\`\`


\`\`\`text
app/courses/[courseId]/page.tsx
\`\`\`


\`\`\`tsx
export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  return <h1>Course ID: {courseId}</h1>;
}
Catch-all routes
\`\`\`


\`\`\`text
app/docs/[...slug]/page.tsx
Matches:
\`\`\`


\`\`\`text
/docs/react
/docs/react/hooks
/docs/react/hooks/use-effect
Optional catch-all route
\`\`\`


\`\`\`text
app/docs/[[...slug]]/page.tsx
Matches:
\`\`\`


\`\`\`text
/docs
/docs/react
/docs/react/hooks
Route groups
Route groups organize routes without affecting the URL.
\`\`\`


\`\`\`text
app/
├── (marketing)/
│   ├── layout.tsx
│   ├── page.tsx
│   └── about/page.tsx
└── (dashboard)/
    ├── layout.tsx
    └── dashboard/page.tsx
URLs:
\`\`\`


\`\`\`text
/
/about
/dashboard
The (marketing) and (dashboard) folder names do not appear in the URL.
Special files
File
Purpose
page.tsx
Public route UI
layout.tsx
Shared UI wrapper
loading.tsx
Loading UI
error.tsx
Error UI
not-found.tsx
404 UI
route.ts
API endpoint
template.tsx
Re-created layout on navigation
default.tsx
Fallback for parallel routes


\`\`\``,
    quiz: [
      {
        question: "Which file inside a folder turns that folder into a publicly accessible route segment?",
        options: ["index.ts", "page.tsx", "route.js", "view.tsx"],
        answer: 1,
        explanation:
          "In Next.js App Router, a route only becomes publicly accessible when a `page.tsx` file exists in that folder directory.",
      },
      {
        question: "How do you create a dynamic route segment that captures a variable parameter like an ID?",
        options: [
          "Wrap the folder name in brackets: `app/courses/[courseId]/page.tsx`",
          "Prefix the folder name with a colon: `app/courses/:courseId/page.tsx`",
          "Create a file named `params.ts`",
          "Use query parameters in the filename: `page?id.tsx`",
        ],
        answer: 0,
        explanation:
          "Bracket syntax `[param]` defines dynamic segments. For example, `/courses/nextjs` sets `params.courseId` to `'nextjs'`.",
      },
      {
        question: "What is a catch-all route syntax in the App Router?",
        options: [
          "`app/docs/*slug/page.tsx`",
          "`app/docs/[...slug]/page.tsx`",
          "`app/docs/(all)/page.tsx`",
          "`app/docs/<slug>/page.tsx`",
        ],
        answer: 1,
        explanation: "`[...slug]` captures all subsequent URL segments into an array of strings.",
      },
      {
        question: "What is the purpose of route groups with parentheses like `app/(marketing)/about/page.tsx`?",
        options: [
          "It adds `(marketing)` into the public URL path: `/marketing/about`",
          "It organizes routes and allows distinct layouts without affecting the public URL path (`/about`)",
          "It makes the page password-protected automatically",
          "It limits access only to mobile devices",
        ],
        answer: 1,
        explanation:
          "Parentheses `(group)` are ignored by the router when generating URL paths, letting you structure code and share layouts cleanly.",
      },
      {
        question: "Which file handles unexpected runtime errors within a route segment?",
        options: [
          "catch.tsx",
          "error.tsx (which must be a Client Component with 'use client')",
          "500.html",
          "debug.log",
        ],
        answer: 1,
        explanation:
          "`error.tsx` creates a React error boundary for that segment and its children, and must be marked with `'use client'`.",
      },
    ],
    drill: [
      {
        task: "Define the folder path for a blog post route matching `/blog/2026/my-post` using a catch-all segment.",
        solution: "app/blog/[...slug]/page.tsx",
        hint: "Use [...slug] inside the blog folder.",
      },
      {
        task: "Write a dynamic page component that reads `params.id` in Next.js 15 (as an async Promise).",
        solution:
          "interface PageProps {\n  params: Promise<{ id: string }>;\n}\n\nexport default async function CourseDetailPage({ params }: PageProps) {\n  const { id } = await params;\n  return <h1>Course ID: {id}</h1>;\n}",
        hint: "In modern Next.js, route params are resolved asynchronously.",
      },
      {
        task: "Create a route group structure where `login` and `register` share an `AuthLayout` without `/auth/` in the URL.",
        solution:
          "// File structure:\n// app/(auth)/layout.tsx\n// app/(auth)/login/page.tsx     -> /login\n// app/(auth)/register/page.tsx  -> /register",
        hint: "Wrap the grouping folder in parentheses.",
      },
      {
        task: "Write a minimal `not-found.tsx` component.",
        solution:
          'import Link from \'next/link\';\n\nexport default function NotFound() {\n  return (\n    <div className="p-8 text-center">\n      <h2>404 - Page Not Found</h2>\n      <Link href="/">Return Home</Link>\n    </div>\n  );\n}',
        hint: "Default export returning a clean message and link.",
      },
      {
        task: "Explain the difference between `[...slug]` and `[[...slug]]`.",
        solution:
          "// [...slug] is a catch-all route requiring at least one segment (e.g., /docs/a).\n// [[...slug]] is an optional catch-all route that also matches the root path itself (/docs without any slug).",
        hint: "Double brackets make the slug segment optional.",
      },
    ],
  },

  {
    id: "nextjs-m4",
    number: 4,
    title: "Layouts, Pages, & Navigation",
    emoji: "🧭",
    summary:
      "Construct shared layouts, nested layouts, client-side navigation with Link, useRouter, and active link indicators with usePathname.",
    content: `## Module 4: Layouts, pages, and navigation

Root layout

\`\`\`tsx
// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeStudio | Placement Preparation",
  description:
    "Learn DSA, web development, core CS, projects, and interview preparation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>CodeStudio</header>

        {children}

        <footer>© 2026 CodeStudio</footer>
      </body>
    </html>
  );
}
Page
\`\`\`


\`\`\`tsx
// app/page.tsx
export default function HomePage() {
  return (
    <main>
      <h1>Welcome to CodeStudio</h1>
      <p>Crack your next tech interview with structured preparation.</p>
    </main>
  );
}
Nested layout
\`\`\`


\`\`\`text
app/dashboard/
├── layout.tsx
└── page.tsx
\`\`\`


\`\`\`tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      <aside>Sidebar</aside>

      <section>{children}</section>
    </div>
  );
}
Layout rendering diagram
\`\`\`


\`\`\`text
Root layout
└── Dashboard layout
    └── Dashboard page
        └── Course details page
Layouts preserve state and do not re-render when navigating between child pages.
Navigation with Link
\`\`\`


\`\`\`tsx
import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/courses">Courses</Link>
      <Link href="/dashboard">Dashboard</Link>
    </nav>
  );
}
Use <Link> instead of <a> for internal navigation because it enables client-side navigation and prefetching.
Programmatic navigation
\`\`\`


\`\`\`tsx
"use client";

import { useRouter } from "next/navigation";

export default function LoginButton() {
  const router = useRouter();

  return (
    <button onClick={() => router.push("/dashboard")}>
      Go to Dashboard
    </button>
  );
}
usePathname
\`\`\`


\`\`\`tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav>
      <Link
        href="/courses"
        className={pathname === "/courses" ? "active" : ""}
      >
        Courses
      </Link>
    </nav>
  );
}

\`\`\``,
    quiz: [
      {
        question: "When navigating between pages that share a layout, what happens to the layout component?",
        options: [
          "The layout is completely unmounted, re-rendered, and loses its state",
          "The layout preserves its state, does not re-render, and only the nested page changes",
          "The browser opens a new tab",
          "The layout is converted into a Client Component",
        ],
        answer: 1,
        explanation:
          "Next.js layouts are persistent across route transitions. They preserve their state, avoid re-rendering, and do not cause scroll jumps.",
      },
      {
        question: "Why should you use `<Link href='/courses'>` instead of `<a href='/courses'>` for internal links?",
        options: [
          "Anchor tags are banned in modern HTML5",
          "Link enables instant client-side transitions and viewport prefetching without a full-page reload",
          "Link components encrypt the URL",
          "Anchor tags cannot have CSS classes applied",
        ],
        answer: 1,
        explanation:
          "<Link> provides single-page application navigation, viewport prefetching, and state preservation.",
      },
      {
        question:
          "Which hook is used to determine the current URL pathname in a Client Component to style active navigation links?",
        options: ["useLocation()", "usePathname() from 'next/navigation'", "useRouter().pathname", "useURL()"],
        answer: 1,
        explanation: "`usePathname()` from `next/navigation` returns the current pathname string in Client Components.",
      },
      {
        question: "What is the key difference between a `layout.tsx` and a `template.tsx` file?",
        options: [
          "Templates do not support CSS",
          "Layouts persist state on navigation; Templates create a fresh instance and reset state on each navigation",
          "Templates can only be written in Python",
          "Layouts cannot have children",
        ],
        answer: 1,
        explanation:
          "Unlike layouts which persist state, templates create a new instance for each child on navigation, useful for entry/exit animations or resetting form state.",
      },
      {
        question:
          "Which function should be used for programmatic navigation inside a Server Component or Server Action?",
        options: ["window.location.href", "redirect() from 'next/navigation'", "useRouter().push()", "navigate()"],
        answer: 1,
        explanation:
          "`redirect()` from `next/navigation` works in Server Components, Server Actions, and Route Handlers by throwing a Next.js redirect exception.",
      },
    ],
    drill: [
      {
        task: "Write an `ActiveNavLink` client component using `usePathname` that adds `text-blue-600 font-bold` when active.",
        solution:
          "'use client';\nimport Link from 'next/link';\nimport { usePathname } from 'next/navigation';\n\nexport function ActiveNavLink({ href, label }: { href: string; label: string }) {\n  const pathname = usePathname();\n  const isActive = pathname === href;\n  return (\n    <Link href={href} className={isActive ? 'text-blue-600 font-bold' : 'text-gray-600'}>\n      {label}\n    </Link>\n  );\n}",
        hint: "Mark as 'use client' and compare usePathname() with href.",
      },
      {
        task: "Write a programmatic navigation button in a Client Component using `useRouter`.",
        solution:
          "'use client';\nimport { useRouter } from 'next/navigation';\n\nexport function DashboardButton() {\n  const router = useRouter();\n  return <button onClick={() => router.push('/dashboard')}>Go to Dashboard</button>;\n}",
        hint: "Import useRouter from 'next/navigation', not 'next/router'.",
      },
      {
        task: "Demonstrate a nested layout for a `/dashboard` section with a sidebar.",
        solution:
          'export default function DashboardLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <div className="flex min-h-screen">\n      <aside className="w-64 bg-slate-900 text-white p-4">Dashboard Nav</aside>\n      <main className="flex-1 p-6">{children}</main>\n    </div>\n  );\n}',
        hint: "Render a sidebar next to the children prop.",
      },
      {
        task: "Use `redirect` in a Server Component to protect a route when a user is not authenticated.",
        solution:
          "import { redirect } from 'next/navigation';\n\nexport default async function SecretPage() {\n  const isAuthenticated = false; // simulated auth check\n  if (!isAuthenticated) {\n    redirect('/login');\n  }\n  return <h1>Confidential Data</h1>;\n}",
        hint: "Call redirect('/login') conditionally.",
      },
      {
        task: "How do you disable prefetching on a specific Next.js `<Link>` component?",
        solution: '<Link href="/heavy-page" prefetch={false}>Heavy Page</Link>',
        hint: "Pass the prefetch={false} prop.",
      },
    ],
  },

  {
    id: "nextjs-m5",
    number: 5,
    title: "Server Components (RSC)",
    emoji: "🖥️",
    summary:
      "Deep dive into React Server Components architecture: executing on the server, zero client bundle weight, and direct database access.",
    content: `## Module 5: Server Components


### What is a Server Component?

A Server Component runs only on the server. It can directly access databases, file systems, environment variables, and server-only APIs.

\`\`\`tsx
// app/courses/page.tsx

async function getCourses() {
  const response = await fetch("https://api.codestudio.pro/courses");

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main>
      <h1>Courses</h1>

      <ul>
        {courses.map((course) => (
          <li key={course.id}>{course.title}</li>
        ))}
      </ul>
    </main>
  );
}
Server Component capabilities
Can do
Cannot do
Fetch data directly
Use useState
Access database
Use useEffect
Access environment variables
Use browser events
Use async/await
Use browser-only APIs
Keep secrets on server
Access window, localStorage
Render static/dynamic HTML
Add interactive event handlers directly

Server Component flow
\`\`\`


\`\`\`text
User requests /courses
        ↓
Next.js server executes Server Component
        ↓
Fetch database/API data
        ↓
Render HTML/RSC payload
        ↓
Send result to browser
        ↓
Browser displays content
Why Server Components matter
Reduce JavaScript sent to the browser.
Keep API keys and secrets on the server.
Enable direct database access.
Improve initial page performance.
Simplify data fetching with async/await.

\`\`\``,
    quiz: [
      {
        question: "By default, what type of component is a file inside the Next.js App Router?",
        options: ["Client Component", "React Server Component (RSC)", "Web Worker", "Service Worker"],
        answer: 1,
        explanation:
          "All components in the App Router default to React Server Components unless explicitly marked with 'use client'.",
      },
      {
        question: "Which of the following operations is permitted inside a React Server Component?",
        options: [
          "Calling useState() and useEffect()",
          "Adding onClick event handlers",
          "Directly querying a database using Prisma, Drizzle, or raw SQL queries with async/await",
          "Reading window.localStorage",
        ],
        answer: 2,
        explanation:
          "Server Components execute exclusively on the server, making direct database queries, file system access, and private API secret usage completely safe.",
      },
      {
        question: "How much JavaScript code from a Server Component is sent to the client browser bundle?",
        options: [
          "The entire component code and all imported libraries",
          "Zero bytes; only the rendered HTML and RSC JSON payload are sent",
          "Half of the bundle size",
          "It depends on whether TypeScript is enabled",
        ],
        answer: 1,
        explanation:
          "Server Components never get downloaded or parsed by the client's browser, eliminating dependencies from the client bundle.",
      },
      {
        question: "Can a React Server Component be an async function?",
        options: [
          "No, React components can never be async",
          "Yes, Server Components natively support async/await for data fetching",
          "Only in development mode",
          "Only if wrapped in a useEffect hook",
        ],
        answer: 1,
        explanation:
          "RSCs support async/await directly: `export default async function Page() { const data = await fetchData(); ... }`.",
      },
      {
        question:
          "What happens if you accidentally try to use `useState` inside a Server Component without 'use client'?",
        options: [
          "It works normally",
          "Next.js build/runtime throws an error stating useState is only available in Client Components",
          "It converts the server into a database",
          "It silences the error and returns null",
        ],
        answer: 1,
        explanation:
          "Next.js will throw a descriptive compilation error instructing you to mark the component with 'use client' if client state hooks are needed.",
      },
    ],
    drill: [
      {
        task: "Write an async Server Component that fetches data directly and renders a list.",
        solution:
          "async function getArticles() {\n  return [{ id: '1', title: 'Next.js 15 Guide' }];\n}\n\nexport default async function ArticlesPage() {\n  const articles = await getArticles();\n  return (\n    <ul>\n      {articles.map(a => <li key={a.id}>{a.title}</li>)}\n    </ul>\n  );\n}",
        hint: "Define an async component and await the data.",
      },
      {
        task: "Explain why sensitive database connection strings can be safely used inside a Server Component.",
        solution:
          "// Server Components code never executes in or ships to the browser; all code stays on the server, so credentials like process.env.DATABASE_URL are never exposed.",
        hint: "No client bundle presence.",
      },
      {
        task: "Show how to pass data fetched in a Server Component down to an interactive Client Component as props.",
        solution:
          "// Server Component:\nimport { InteractiveHeart } from './InteractiveHeart';\n\nexport default async function PostPage() {\n  const post = await db.post.findUnique({ where: { id: '1' } });\n  return (\n    <article>\n      <h1>{post.title}</h1>\n      <InteractiveHeart initialLikes={post.likes} postId={post.id} />\n    </article>\n  );\n}",
        hint: "Render the Client Component and pass serializable props.",
      },
      {
        task: "List three things that are NOT allowed in Server Components.",
        solution:
          "// 1. React lifecycle & state hooks (useState, useEffect, useReducer)\n// 2. DOM events (onClick, onChange, onSubmit)\n// 3. Browser-only APIs (window, document, localStorage)",
        hint: "Hooks, event handlers, browser globals.",
      },
      {
        task: "Demonstrate how to import and use a heavy npm package (e.g. Markdown parser) in a Server Component without bloating client bundle.",
        solution:
          "import { marked } from 'marked'; // 0kb client bundle cost!\n\nexport default async function DocPage({ content }: { content: string }) {\n  const html = marked.parse(content);\n  return <div dangerouslySetInnerHTML={{ __html: html }} />;\n}",
        hint: "Marked executes on server only.",
      },
    ],
  },

  {
    id: "nextjs-m6",
    number: 6,
    title: "Client Components & Boundaries",
    emoji: "💻",
    summary:
      "Understand the 'use client' directive, client-server boundaries, interleaving patterns, and optimizing client bundle size.",
    content: `## Module 6: Client Components


### What is a Client Component?

A Client Component runs in the browser and supports interactivity.

\`\`\`tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
The "use client" directive marks the boundary where the component and its children become client-side interactive code.
Client Component capabilities
Can do
Cannot do directly
Use useState
Access database directly
Use useEffect
Use server-only environment secrets
Handle events
Read file system
Use browser APIs
Use server-only APIs
Use localStorage
Keep secrets safe
Use window
Use async Server Component data fetching directly

Server and Client Component boundary
\`\`\`


\`\`\`text
Server Component
└── CourseList (Server)
    └── CourseCard (Server)
        └── EnrollButton ("use client")
\`\`\`


\`\`\`tsx
// components/EnrollButton.tsx
"use client";

export default function EnrollButton({ courseId }: { courseId: string }) {
  return (
    <button onClick={() => console.log(\`Enrolling in \${courseId}\`)}>
      Enroll Now
    </button>
  );
}
\`\`\`


\`\`\`tsx
// app/courses/page.tsx
import EnrollButton from "@/components/EnrollButton";

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <main>
      {courses.map((course) => (
        <article key={course.id}>
          <h2>{course.title}</h2>

          <EnrollButton courseId={course.id} />
        </article>
      ))}
    </main>
  );
}
Decision guide
Requirement
Component type
Fetch database/API data
Server Component
Access secret keys
Server Component
Static content and SEO
Server Component
Button click
Client Component
Form input
Client Component
useState / useEffect
Client Component
Browser APIs
Client Component
Interactive UI
Client Component


\`\`\``,
    quiz: [
      {
        question: "What does placing 'use client' at the top of a file signify?",
        options: [
          "That the component is only rendered on the client and never on the server",
          "It marks the boundary between server-only code and code that can run on both server (for SSR) and client (for interactivity)",
          "It disables TypeScript checking for that file",
          "It makes the page offline-only",
        ],
        answer: 1,
        explanation:
          "'use client' defines the client boundary. Client Components still pre-render HTML on the server during SSR, but they also bundle their JavaScript to hydrate in the browser.",
      },
      {
        question: "When should you mark a component with 'use client'?",
        options: [
          "On every single component in your application",
          "Only when you need state (useState), effects (useEffect), event handlers (onClick), or browser APIs",
          "Whenever you want to fetch data from a database",
          "Never in Next.js",
        ],
        answer: 1,
        explanation:
          "Keep 'use client' at the leaves of your component tree to minimize client JavaScript bundle size and maximize server benefits.",
      },
      {
        question: "Can a Client Component directly import and render a Server Component via standard ES import?",
        options: [
          "Yes, freely without any restriction",
          "No; importing a Server Component into a Client file automatically turns it into a Client Component",
          "Only in development mode",
          "Only if the Server Component has no async logic",
        ],
        answer: 1,
        explanation:
          "If imported directly into a 'use client' file, the component is treated as part of the client bundle. To retain server execution, pass the Server Component as `children`.",
      },
      {
        question: "What is the recommended pattern to nest a Server Component inside a Client Component?",
        options: [
          "Using iframe",
          "Passing the Server Component as a `children` prop to the Client Component wrapper",
          "Using window.postMessage",
          "Rewriting it in C++",
        ],
        answer: 1,
        explanation:
          "Pass the Server Component as children from a Server parent: `<ClientWrapper><ServerComponent /></ClientWrapper>`.",
      },
      {
        question: "Where does the initial HTML rendering of a Client Component occur on initial page load?",
        options: [
          "Only in the browser after downloading JS",
          "On the server during Server-Side Rendering (SSR), then hydrated on the client",
          "In a web worker",
          "Inside the database",
        ],
        answer: 1,
        explanation:
          "Client Components are still pre-rendered on the server into HTML for fast initial paint and SEO, then hydrated in the browser.",
      },
    ],
    drill: [
      {
        task: "Create a simple interactive Counter client component.",
        solution:
          "'use client';\nimport { useState } from 'react';\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount(c => c + 1)} className=\"px-4 py-2 bg-blue-500 text-white rounded\">\n      Count: {count}\n    </button>\n  );\n}",
        hint: "Start file with 'use client' directive.",
      },
      {
        task: "Write a Client Modal component that accepts a Server Component as `children`.",
        solution:
          '\'use client\';\nimport { useState } from \'react\';\n\nexport function Modal({ children }: { children: React.ReactNode }) {\n  const [isOpen, setIsOpen] = useState(false);\n  return (\n    <>\n      <button onClick={() => setIsOpen(true)}>Open</button>\n      {isOpen && (\n        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">\n          <div className="bg-white p-6 rounded shadow-lg">\n            {children}\n            <button onClick={() => setIsOpen(false)} className="mt-4">Close</button>\n          </div>\n        </div>\n      )}\n    </>\n  );\n}',
        hint: "Client component manages open state while children can be server rendered.",
      },
      {
        task: "Identify why `import db from '@/lib/db'` inside a `'use client'` component causes a security and build failure.",
        solution:
          "// Database libraries require Node.js runtime and contain private connection credentials that must never be exposed to the client bundle.",
        hint: "Client code runs in the browser.",
      },
      {
        task: "Convert a monolithic interactive page by pushing 'use client' down to an isolated button leaf component.",
        solution:
          "// SearchBar.tsx ('use client')\n'use client';\nexport function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {\n  return <input onChange={e => onSearch(e.target.value)} placeholder=\"Search...\" />;\n}\n\n// Page.tsx (Server Component - no 'use client')\nimport { SearchBar } from './SearchBar';\nexport default async function Page() {\n  return (\n    <div>\n      <h1>Server rendered heading</h1>\n      <SearchBar />\n    </div>\n  );\n}",
        hint: "Keep the page a server component and only make the search input client.",
      },
      {
        task: "Demonstrate safe access to `window.innerWidth` in a Client Component to avoid hydration mismatch.",
        solution:
          "'use client';\nimport { useState, useEffect } from 'react';\n\nexport function WindowWidth() {\n  const [width, setWidth] = useState<number | null>(null);\n  useEffect(() => {\n    setWidth(window.innerWidth);\n  }, []);\n  if (width === null) return <span>Loading...</span>;\n  return <span>Width: {width}px</span>;\n}",
        hint: "Initialize state to null and access window inside useEffect.",
      },
    ],
  },

  {
    id: "nextjs-m7",
    number: 7,
    title: "Rendering Strategies: SSG, SSR, ISR & Streaming",
    emoji: "⚡",
    summary:
      "Master Static Site Generation, Server-Side Rendering, Incremental Static Regeneration, and React 18+ Streaming with Suspense and loading.tsx.",
    content: `## Module 7: Rendering strategies

Rendering types

| Strategy | Full form | When rendered | Best for |
| :--- | :--- | :--- | :--- |
| **SSG** | Static Site Generation | Build time | Blogs, docs, marketing pages |
| **SSR** | Server-Side Rendering | Every request | Personalized/dynamic pages |
| **ISR** | Incremental Static Regeneration | Build + revalidation | Product pages, course pages |
| **CSR** | Client-Side Rendering | Browser | Highly interactive/private dashboards |
| **Streaming** | Progressive rendering | Request time | Pages with slow data sections |


Static rendering

\`\`\`tsx
// app/about/page.tsx

export default function AboutPage() {
  return <h1>About CodeStudio</h1>;
}
This page can be prerendered at build time.
Dynamic rendering
\`\`\`


\`\`\`tsx
// app/dashboard/page.tsx
import { cookies } from "next/headers";

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session")?.value;

  return <h1>Dashboard</h1>;
}
Using cookies, headers, search params, or uncached data can make a route dynamic.
Streaming with loading.tsx
\`\`\`


\`\`\`text
app/courses/
├── page.tsx
└── loading.tsx
\`\`\`


\`\`\`tsx
// app/courses/loading.tsx
export default function Loading() {
  return <p>Loading courses...</p>;
}
Next.js automatically wraps the page in a Suspense boundary and shows loading.tsx while the page streams in.nextjs+1
Streaming diagram
\`\`\`


\`\`\`text
User requests /courses
        ↓
Layout renders immediately
        ↓
Loading UI appears
        ↓
Server fetches data
        ↓
Page content streams in
        ↓
Loading UI replaced by real content
Granular streaming with Suspense
\`\`\`


\`\`\`tsx
import { Suspense } from "react";

async function CourseList() {
  const courses = await getCourses();

  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}

export default function CoursesPage() {
  return (
    <main>
      <h1>Courses</h1>

      <Suspense fallback={<p>Loading courses...</p>}>
        <CourseList />
      </Suspense>
    </main>
  );
}
Next.js recommends using loading.js for whole-page streaming and <Suspense> for granular streaming of individual async sections.nextjs+1

\`\`\``,
    quiz: [
      {
        question: "What is Incremental Static Regeneration (ISR)?",
        options: [
          "A tool to generate CSS animations",
          "A strategy where pages are pre-rendered at build time and regenerated in the background after a time interval without rebuilding the whole site",
          "A method that converts all pages to client-side only",
          "A database migration system",
        ],
        answer: 1,
        explanation:
          "ISR allows you to update static pages in the background as traffic comes in by setting `export const revalidate = 60;` or tagging fetch requests.",
      },
      {
        question: "How do you stream a slow component in Next.js without blocking the rest of the page?",
        options: [
          "Wrap the slow component inside `<Suspense fallback={<LoadingSkeleton />}>`",
          "Convert the whole app into a WebSocket",
          "Use setTimeout() on the server",
          "Disable HTTP/2",
        ],
        answer: 0,
        explanation:
          "React `<Suspense>` allows Next.js to stream initial HTML immediately and stream the slower component chunks over the connection as they resolve.",
      },
      {
        question: "What is the purpose of the `loading.tsx` file in an App Router directory?",
        options: [
          "It tests internet download speed",
          "It automatically wraps the sibling `page.tsx` in a React Suspense boundary with the exported loading UI as the fallback",
          "It displays an error message",
          "It reloads the browser tab",
        ],
        answer: 1,
        explanation:
          "Next.js automatically creates a Suspense boundary around the route's `page.tsx` using `loading.tsx` as its fallback.",
      },
      {
        question: "How can you force an entire route segment to always render dynamically on every request?",
        options: [
          "`export const dynamic = 'force-dynamic';`",
          "`export const cache = false;`",
          "`export const ssr = true;`",
          "`process.env.DYNAMIC = 'true'`",
        ],
        answer: 0,
        explanation:
          "`export const dynamic = 'force-dynamic';` instructs Next.js to skip static generation and render the route on demand for every request.",
      },
      {
        question:
          "Which rendering strategy is best for a high-traffic e-commerce product catalog with 50,000 items that update occasionally?",
        options: [
          "Pure CSR (Client-Side Rendering)",
          "ISR (Incremental Static Regeneration)",
          "Manual HTML writing",
          "Local storage caching",
        ],
        answer: 1,
        explanation:
          "ISR serves cached static HTML for ultra-fast CDN delivery and low database load, while revalidating stale items in the background.",
      },
    ],
    drill: [
      {
        task: "Configure a route to revalidate every 120 seconds using the route segment config option.",
        solution:
          "// app/courses/page.tsx\nexport const revalidate = 120; // revalidate at most every 2 minutes\n\nexport default async function CoursesPage() {\n  const data = await fetch('https://api.example.com/courses');\n  return <div>...</div>;\n}",
        hint: "Export const revalidate = seconds.",
      },
      {
        task: "Create a `loading.tsx` component displaying a skeleton loader.",
        solution:
          'export default function Loading() {\n  return (\n    <div className="animate-pulse space-y-4 p-6">\n      <div className="h-8 bg-gray-200 rounded w-1/3"></div>\n      <div className="h-32 bg-gray-200 rounded"></div>\n    </div>\n  );\n}',
        hint: "Return a clean animated skeleton component.",
      },
      {
        task: "Stream a slow reviews component on a product page using React Suspense.",
        solution:
          "import { Suspense } from 'react';\nimport { SlowReviews } from './SlowReviews';\n\nexport default function ProductPage({ params }: { params: { id: string } }) {\n  return (\n    <div>\n      <h1>Product Details</h1>\n      <Suspense fallback={<p>Loading customer reviews...</p>}>\n        <SlowReviews productId={params.id} />\n      </Suspense>\n    </div>\n  );\n}",
        hint: "Wrap SlowReviews in <Suspense fallback={...}>.",
      },
      {
        task: "Write the export to force a route to dynamic rendering.",
        solution: "export const dynamic = 'force-dynamic';",
        hint: "Set dynamic segment config.",
      },
      {
        task: "Explain why reading `cookies()` or `headers()` inside a Server Component automatically switches the route from static to dynamic rendering.",
        solution:
          "// Cookies and incoming headers depend on request-time user context, which cannot be known at build time, forcing Next.js to evaluate the page dynamically on each request.",
        hint: "Build-time static rendering has no request headers.",
      },
    ],
  },

  {
    id: "nextjs-m8",
    number: 8,
    title: "Data Fetching Patterns",
    emoji: "📡",
    summary:
      "Modern data fetching in Server Components, avoiding waterfalls with parallel Promise.all, and client fetching with SWR / TanStack Query.",
    content: `## Module 8: Data fetching

Server-side fetch

\`\`\`tsx
// app/courses/page.tsx

async function getCourses() {
  const response = await fetch("https://api.codestudio.pro/courses");

  if (!response.ok) {
    throw new Error("Failed to fetch courses");
  }

  return response.json();
}

export default async function CoursesPage() {
  const courses = await getCourses();

  return <CourseList courses={courses} />;
}
Server Components can use fetch, ORMs, databases, and other asynchronous server-side operations directly.nextjs+1
Fetching from database
\`\`\`


\`\`\`tsx
import { db } from "@/lib/db";

export default async function CoursesPage() {
  const courses = await db.course.findMany();

  return (
    <ul>
      {courses.map((course) => (
        <li key={course.id}>{course.title}</li>
      ))}
    </ul>
  );
}
Parallel data fetching
\`\`\`


\`\`\`tsx
export default async function DashboardPage() {
  const [user, courses, notifications] = await Promise.all([
    getUser(),
    getCourses(),
    getNotifications(),
  ]);

  return (
    <main>
      <h1>Welcome, {user.name}</h1>

      <CourseList courses={courses} />
      <NotificationList notifications={notifications} />
    </main>
  );
}
Parallel fetching starts requests together instead of waiting for each one sequentially.nextjs
Sequential data fetching
Use sequential fetching when one request depends on another.
\`\`\`


\`\`\`tsx
export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;

  const course = await getCourse(courseId);
  const lessons = await getLessons(course.id);

  return (
    <main>
      <h1>{course.title}</h1>

      <ul>
        {lessons.map((lesson) => (
          <li key={lesson.id}>{lesson.title}</li>
        ))}
      </ul>
    </main>
  );
}
Client-side fetching
Use client-side fetching when:
Data changes frequently.
User-specific data must refresh in the browser.
SEO is not important.
You need client-side caching and revalidation.
Next.js recommends client data-fetching libraries such as SWR or TanStack Query for Client Components that need shared browser caching.nextjs+1
\`\`\`


\`\`\`tsx
"use client";

import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then((response) => response.json());

export default function Notifications() {
  const { data, error, isLoading } = useSWR("/api/notifications", fetcher);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load notifications</p>;

  return (
    <ul>
      {data.map((notification) => (
        <li key={notification.id}>{notification.message}</li>
      ))}
    </ul>
  );
}

\`\`\``,
    quiz: [
      {
        question: "How should you fetch data from an external REST API inside an App Router Server Component?",
        options: [
          "Inside a useEffect() hook",
          "Directly using async/await and native fetch() at the component level",
          "By creating an XMLHttpRequest object",
          "By installing jQuery ajax",
        ],
        answer: 1,
        explanation:
          "Server Components are async functions; you simply `await fetch(...)` directly inside the component body.",
      },
      {
        question: "What is a major performance hazard of sequential data fetching (waterfalls)?",
        options: [
          "It uses too much memory",
          "Each request waits for the previous one to complete before starting, multiplying total latency",
          "It causes compile errors",
          "It resets cookies",
        ],
        answer: 1,
        explanation:
          "Sequential fetching (`await a(); await b();`) causes waterfalls. Independent requests should be initiated in parallel using `Promise.all`.",
      },
      {
        question: "How do you fetch two independent resources (e.g. user profile and user courses) in parallel?",
        options: [
          "`const [user, courses] = await Promise.all([getUser(), getCourses()]);`",
          "`await getUser(); await getCourses();`",
          "`Promise.race([getUser(), getCourses()])`",
          "`const data = getUser() + getCourses()`",
        ],
        answer: 0,
        explanation: "`Promise.all` runs both asynchronous promises concurrently on the server.",
      },
      {
        question:
          "What library is commonly recommended for client-side data fetching with caching, automatic revalidation, and mutation?",
        options: ["SWR or TanStack Query (React Query)", "Lodash", "Moment.js", "Babel"],
        answer: 0,
        explanation:
          "SWR (by Vercel) and TanStack Query are the standard client-side data management libraries for caching and polling.",
      },
      {
        question:
          "In Next.js, how does the extended `fetch()` API optimize repeated identical requests across components in a single render pass?",
        options: [
          "It throws an error",
          "Through automatic Request Memoization, deduplicating identical GET fetches",
          "It charges the user's credit card",
          "It forces the browser to refresh",
        ],
        answer: 1,
        explanation:
          "Next.js automatically memoizes identical fetch requests with the same URL and options within the same render pass.",
      },
    ],
    drill: [
      {
        task: "Write a parallel data fetching function for course details and instructor bio.",
        solution:
          "async function getCoursePageData(id: string) {\n  const coursePromise = fetchCourse(id);\n  const instructorPromise = fetchInstructor(id);\n  const [course, instructor] = await Promise.all([coursePromise, instructorPromise]);\n  return { course, instructor };\n}",
        hint: "Initialize promises before awaiting Promise.all.",
      },
      {
        task: "Fetch data in a Client Component using the `use` hook (React 19) or SWR.",
        solution:
          "'use client';\nimport useSWR from 'swr';\n\nconst fetcher = (url: string) => fetch(url).then(r => r.json());\n\nexport function UserProfile() {\n  const { data, error, isLoading } = useSWR('/api/user', fetcher);\n  if (isLoading) return <div>Loading...</div>;\n  if (error) return <div>Failed to load</div>;\n  return <div>Welcome {data.name}</div>;\n}",
        hint: "Define fetcher and call useSWR.",
      },
      {
        task: "Demonstrate database query directly inside a Server Component without calling an internal API route.",
        solution:
          "import { db } from '@/lib/db';\n\nexport default async function EnrolledCourses({ userId }: { userId: string }) {\n  // Direct DB access without fetch() overhead:\n  const courses = await db.enrollments.findMany({ where: { userId } });\n  return <div>{courses.length} courses enrolled</div>;\n}",
        hint: "Call db method directly; do not fetch('/api/...').",
      },
      {
        task: "Explain why calling `fetch('/api/data')` from a Server Component to an internal Route Handler on the same server is considered an anti-pattern.",
        solution:
          "// It introduces unnecessary HTTP network round-trips, socket overhead, and serialization when the Server Component could simply call the underlying database or service function directly.",
        hint: "Server code can call services directly.",
      },
      {
        task: "Write a function demonstrating error handling with try/catch in an async Server Component.",
        solution:
          'export default async function SafeDataPage() {\n  try {\n    const data = await getCriticalData();\n    return <main>{data.title}</main>;\n  } catch (error) {\n    return <div className="text-red-500">Failed to load content. Please try again.</div>;\n  }\n}',
        hint: "Wrap async call in try/catch and render a fallback UI.",
      },
    ],
  },

  {
    id: "nextjs-m9",
    number: 9,
    title: "Caching & Revalidation",
    emoji: "💾",
    summary:
      "Deep dive into the 4 Next.js caching layers: Request Memoization, Data Cache, Full Route Cache, and Router Cache, plus on-demand revalidation.",
    content: `## Module 9: Caching and revalidation

Caching concept
Caching stores rendered output or fetched data so it does not need to be recreated on every request.

\`\`\`text
User request
     ↓
Check cache
     ↓
Cache hit → return cached result
Cache miss → fetch/render → store in cache → return result
Next.js provides multiple caching layers, including server-side data/render caching and a client-side Router Cache that stores RSC payloads for visited and prefetched routes.nextjs
Fetch caching options
\`\`\`


\`\`\`tsx
const response = await fetch(url, {
  cache: "force-cache",
});
\`\`\`


\`\`\`tsx
const response = await fetch(url, {
  cache: "no-store",
});
\`\`\`


| Option | Meaning |
| :--- | :--- |
| \`force-cache\` | Prefer cached data |
| \`no-store\` | Fetch fresh data every request |
| \`next.revalidate\` | Revalidate cached data after N seconds |
| \`next.tags\` | Tag cached data for targeted invalidation |


Time-based revalidation

\`\`\`tsx
const response = await fetch("https://api.codestudio.pro/courses", {
  next: {
    revalidate: 60,
  },
});
The cached data can be reused for 60 seconds; after that, the next request can trigger revalidation.
Tag-based revalidation
\`\`\`


\`\`\`tsx
const response = await fetch("https://api.codestudio.pro/courses", {
  next: {
    tags: ["courses"],
  },
});
\`\`\`


\`\`\`ts
// app/api/revalidate/route.ts
import { revalidateTag } from "next/cache";

export async function POST() {
  revalidateTag("courses");

  return Response.json({ revalidated: true });
}
Route segment config
\`\`\`


\`\`\`tsx
export const dynamic = "force-dynamic";
\`\`\`


\`\`\`tsx
export const revalidate = 3600;
Config
Meaning
force-static
Force static rendering
force-dynamic
Force dynamic rendering
revalidate
Set revalidation interval
dynamic
Control rendering behavior

Caching behavior has evolved across Next.js versions, so always verify the behavior for the specific Next.js version used in the project.nextjs+1

\`\`\``,
    quiz: [
      {
        question: "What is the behavior of `fetch(url, { cache: 'no-store' })`?",
        options: [
          "It caches the response permanently in localStorage",
          "It skips the Data Cache and fetches fresh data on every single request",
          "It deletes the database records",
          "It saves the response to disk",
        ],
        answer: 1,
        explanation:
          "`cache: 'no-store'` tells Next.js to bypass the server-side Data Cache and fetch fresh data from the origin every time.",
      },
      {
        question: "How do you revalidate cached data on a time-based schedule using fetch options?",
        options: [
          "`fetch(url, { next: { revalidate: 60 } })`",
          "`fetch(url, { timer: 60 })`",
          "`fetch(url, { expireAfter: '1m' })`",
          "`fetch(url, { ttl: 60 })`",
        ],
        answer: 0,
        explanation:
          "The `next: { revalidate: seconds }` option enables time-based ISR for that specific fetch request.",
      },
      {
        question:
          "Which function allows you to instantly purge cached data associated with a specific tag after a mutation?",
        options: ["clearCache()", "revalidateTag('tag-name')", "purgeCache()", "reload()"],
        answer: 1,
        explanation:
          "`revalidateTag('tag-name')` purges all cached fetch requests tagged with that identifier across the entire application.",
      },
      {
        question: "What is the Next.js Router Cache?",
        options: [
          "A hardware chip in Vercel's datacenter",
          "An in-memory client-side cache in the user's browser storing visited and prefetched RSC payloads during the session",
          "A Redis server instance",
          "A browser cookie storing user credentials",
        ],
        answer: 1,
        explanation:
          "The Router Cache is an in-memory client-side cache that makes backward and forward navigation instant without re-requesting server payloads.",
      },
      {
        question: "When should you call `revalidatePath('/courses')`?",
        options: [
          "Inside every component render loop",
          "Inside a Server Action or Route Handler after mutating data displayed on that route",
          "Only in CSS files",
          "In index.html",
        ],
        answer: 1,
        explanation:
          "`revalidatePath` should be invoked after mutations (e.g. creating or updating an item) to refresh the cached page layout and data.",
      },
    ],
    drill: [
      {
        task: "Tag a fetch request with 'courses' and set time-based revalidation of 300 seconds.",
        solution:
          "const res = await fetch('https://api.example.com/courses', {\n  next: {\n    tags: ['courses'],\n    revalidate: 300,\n  },\n});",
        hint: "Combine tags array and revalidate number inside next object.",
      },
      {
        task: "Write a Server Action that adds a course and purges the 'courses' cache tag.",
        solution:
          "'use server';\nimport { revalidateTag } from 'next/cache';\n\nexport async function addCourseAction(formData: FormData) {\n  // 1. insert to DB\n  await db.course.create({ data: { title: formData.get('title') as string } });\n  // 2. on-demand cache purge\n  revalidateTag('courses');\n}",
        hint: "Import revalidateTag from 'next/cache'.",
      },
      {
        task: "Purge the entire cache for the `/dashboard` route path.",
        solution: "import { revalidatePath } from 'next/cache';\nrevalidatePath('/dashboard');",
        hint: "Call revalidatePath('/dashboard').",
      },
      {
        task: "Configure fetch to ensure it is ALWAYS fetched fresh on every request.",
        solution: "const res = await fetch('https://api.example.com/realtime-stock', {\n  cache: 'no-store'\n});",
        hint: "Use cache: 'no-store'.",
      },
      {
        task: "List the 4 caching layers in Next.js from client to server.",
        solution:
          "// 1. Router Cache (Client in-memory)\n// 2. Full Route Cache (Server rendered HTML & RSC)\n// 3. Request Memoization (Server render-pass deduplication)\n// 4. Data Cache (Server persistent across requests)",
        hint: "Client router, Full route, Memoization, Data cache.",
      },
    ],
  },

  {
    id: "nextjs-m10",
    number: 10,
    title: "Route Handlers & APIs",
    emoji: "🔌",
    summary:
      "Build RESTful API endpoints using route.ts, handle GET/POST/PUT/DELETE, manage request headers, query parameters, and NextResponse.",
    content: `## Module 10: Route Handlers and APIs


### What is a Route Handler?

A Route Handler creates an API endpoint inside a Next.js app.

\`\`\`text
app/api/users/route.ts
URL:
\`\`\`


\`\`\`text
/api/users
GET request
\`\`\`


\`\`\`ts
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  const users = [
    { id: 1, name: "Sanjay" },
    { id: 2, name: "Aman" },
  ];

  return NextResponse.json({
    success: true,
    data: users,
  });
}
POST request
\`\`\`


\`\`\`ts
// app/api/users/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();

  const { name, email } = body;

  if (!name || !email) {
    return NextResponse.json(
      {
        success: false,
        message: "Name and email are required",
      },
      {
        status: 400,
      }
    );
  }

  return NextResponse.json(
    {
      success: true,
      data: { name, email },
    },
    {
      status: 201,
    }
  );
}
Dynamic API route
\`\`\`


\`\`\`ts
// app/api/courses/[courseId]/route.ts
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ courseId: string }> }
) {
  const { courseId } = await params;

  return NextResponse.json({
    success: true,
    data: {
      id: courseId,
      title: "JavaScript Interview Preparation",
    },
  });
}
API route diagram
\`\`\`


\`\`\`text
Client Component
      ↓
fetch("/api/users")
      ↓
Route Handler executes on server
      ↓
Database / external API
      ↓
JSON response
      ↓
Client updates UI
API response structure
Use a consistent response format:
\`\`\`


\`\`\`ts
type ApiSuccess<T> = {
  success: true;
  data: T;
};

type ApiError = {
  success: false;
  message: string;
};

type ApiResponse<T> = ApiSuccess<T> | ApiError;

\`\`\``,
    quiz: [
      {
        question: "Which file convention creates an API endpoint in the App Router?",
        options: ["api.ts", "route.ts (or route.js)", "handler.ts", "server.ts"],
        answer: 1,
        explanation:
          "`route.ts` creates a Route Handler endpoint. For example, `app/api/courses/route.ts` responds to `/api/courses`.",
      },
      {
        question: "Can a `page.tsx` and a `route.ts` file coexist at the same directory level (e.g. `app/dashboard/`)?",
        options: [
          "Yes, they merge together",
          "No, they conflict because both attempt to handle requests for the same URL path",
          "Only in development mode",
          "Only if one is written in JavaScript",
        ],
        answer: 1,
        explanation:
          "A folder route segment cannot have both a `page.tsx` and a `route.ts` because a route cannot simultaneously be a UI page and an API endpoint.",
      },
      {
        question: "How do you handle a POST request in a Route Handler?",
        options: [
          "Write an `onPost()` event listener",
          "Export an async function named `POST(request: Request)`",
          "Use `app.post('/api', handler)`",
          "Export a default class",
        ],
        answer: 1,
        explanation:
          "Next.js Route Handlers export functions matching HTTP verbs: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, and `OPTIONS`.",
      },
      {
        question: "How do you return a JSON response with a custom 201 status code using `NextResponse`?",
        options: [
          "return NextResponse.json({ success: true }, { status: 201 });",
          "return res.send(201, { success: true });",
          "return JSON.stringify({ success: true }) + 201;",
          "res.json({ success: true });",
        ],
        answer: 0,
        explanation:
          "`NextResponse.json(data, { status: 201 })` is the standard Web API Response constructor in Next.js.",
      },
      {
        question: "How do you read URL search parameters in a `GET` Route Handler?",
        options: [
          "request.query.param",
          "const { searchParams } = new URL(request.url); const param = searchParams.get('param');",
          "params.get()",
          "request.body.search",
        ],
        answer: 1,
        explanation:
          "Standard Web Request URL methods are used: `new URL(request.url).searchParams.get('key')` or `request.nextUrl.searchParams.get('key')`.",
      },
    ],
    drill: [
      {
        task: "Write a minimal GET Route Handler that returns `{ status: 'ok' }`.",
        solution:
          "import { NextResponse } from 'next/server';\n\nexport async function GET() {\n  return NextResponse.json({ status: 'ok' });\n}",
        hint: "Export async function GET returning NextResponse.json.",
      },
      {
        task: "Write a POST Route Handler reading a JSON body and returning a 201 response.",
        solution:
          "import { NextRequest, NextResponse } from 'next/server';\n\nexport async function POST(request: NextRequest) {\n  const body = await request.json();\n  return NextResponse.json({ received: body }, { status: 201 });\n}",
        hint: "Await request.json() and pass status: 201.",
      },
      {
        task: "Read a dynamic route parameter inside a route handler: `app/api/users/[id]/route.ts`.",
        solution:
          "import { NextResponse } from 'next/server';\n\nexport async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {\n  const { id } = await params;\n  return NextResponse.json({ userId: id });\n}",
        hint: "Route handlers receive params as the second argument.",
      },
      {
        task: "Extract an authorization Bearer token from incoming request headers.",
        solution:
          "export async function GET(request: Request) {\n  const authHeader = request.headers.get('authorization');\n  const token = authHeader?.startsWith('Bearer ') ? authHeader.substring(7) : null;\n  return NextResponse.json({ authorized: !!token });\n}",
        hint: "Use request.headers.get('authorization').",
      },
      {
        task: "Handle a DELETE request returning a 204 No Content response.",
        solution:
          "export async function DELETE() {\n  // perform delete operation\n  return new Response(null, { status: 204 });\n}",
        hint: "Return new Response(null, { status: 204 }).",
      },
    ],
  },

  {
    id: "nextjs-m11",
    number: 11,
    title: "Server Actions & Mutations",
    emoji: "⚡",
    summary:
      "Execute secure asynchronous functions directly on the server without manual REST boilerplate, using the 'use server' directive and form actions.",
    content: `## Module 11: Server Actions and mutations


### What is a Server Action?

A Server Action is an asynchronous function that runs on the server and can be called from a Client Component or form.

\`\`\`tsx
// app/actions/create-course.ts
"use server";

export async function createCourse(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;

  if (!title || !description) {
    return {
      success: false,
      message: "Title and description are required",
    };
  }

  // Save to database

  return {
    success: true,
    message: "Course created successfully",
  };
}
Using Server Action in a form
\`\`\`


\`\`\`tsx
// app/courses/new/page.tsx
import { createCourse } from "@/app/actions/create-course";

export default function CreateCoursePage() {
  return (
    <form action={createCourse}>
      <label htmlFor="title">Title</label>

      <input id="title" name="title" required />

      <label htmlFor="description">Description</label>

      <textarea id="description" name="description" required />

      <button type="submit">Create Course</button>
    </form>
  );
}
Server Action flow
\`\`\`


\`\`\`text
User submits form
      ↓
Server Action executes on server
      ↓
Validate input
      ↓
Database mutation
      ↓
Revalidate cache / redirect
      ↓
Updated UI
Revalidation after mutation
\`\`\`


\`\`\`tsx
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCourse(formData: FormData) {
  const title = formData.get("title") as string;

  await db.course.create({
    data: { title },
  });

  revalidatePath("/courses");

  redirect("/courses");
}

\`\`\``,
    quiz: [
      {
        question:
          "What directive is placed at the top of an async function (or file) to designate it as a Server Action?",
        options: ["'use client'", "'use server'", "'use mutation'", "'use backend'"],
        answer: 1,
        explanation:
          "`'use server'` marks an asynchronous function as a callable Server Action that runs on the server.",
      },
      {
        question: "What is the primary advantage of Server Actions over traditional API routes for form submissions?",
        options: [
          "They can only run on mobile phones",
          "They eliminate the need to manually build, configure, and maintain separate API endpoint routes for mutations",
          "They make the database free",
          "They run in the browser's web worker",
        ],
        answer: 1,
        explanation:
          "Server Actions allow calling server functions directly from forms or buttons with end-to-end type safety without creating boilerplate route.ts files.",
      },
      {
        question: "Can a Server Action work even before JavaScript has loaded in the browser?",
        options: [
          "No, all React apps require JavaScript to be loaded first",
          "Yes, when attached to a `<form action={serverAction}>`, standard HTML form submission works via progressive enhancement",
          "Only in Internet Explorer",
          "Only if the database is in the cloud",
        ],
        answer: 1,
        explanation:
          "When invoked through `<form action={action}>`, standard progressive enhancement allows the form to submit even if JS hasn't finished hydrating.",
      },
      {
        question:
          "Which React hook is commonly paired with Server Actions to track pending state and return action results?",
        options: [
          "useReducer",
          "useActionState (formerly useFormState) and useFormStatus",
          "useLayoutEffect",
          "useImperativeHandle",
        ],
        answer: 1,
        explanation:
          "`useActionState` manages action results and pending states, while `useFormStatus` tracks submission status within nested inputs.",
      },
      {
        question: "What must you do after mutating data in a Server Action to ensure the UI updates with fresh data?",
        options: [
          "Restart the dev server",
          "Call `revalidatePath()` or `revalidateTag()`",
          "Force a browser reload with window.location.reload()",
          "Clear the browser history",
        ],
        answer: 1,
        explanation:
          "`revalidatePath` or `revalidateTag` purges the server cache and tells the client to re-render the segment with fresh data.",
      },
    ],
    drill: [
      {
        task: "Write a Server Action inside a standalone `actions.ts` file.",
        solution:
          "'use server';\n\nexport async function subscribeNewsletter(formData: FormData) {\n  const email = formData.get('email');\n  // insert to DB\n  return { success: true, message: `Subscribed ${email}` };\n}",
        hint: "Put 'use server' at file top.",
      },
      {
        task: "Connect a Server Action to an HTML `<form>` element.",
        solution:
          'import { subscribeNewsletter } from \'./actions\';\n\nexport default function NewsletterForm() {\n  return (\n    <form action={subscribeNewsletter} className="flex gap-2">\n      <input type="email" name="email" required placeholder="Enter email" className="border p-2 rounded" />\n      <button type="submit" className="bg-black text-white px-4 py-2 rounded">Subscribe</button>\n    </form>\n  );\n}',
        hint: "Pass the server action to the form action prop.",
      },
      {
        task: "Use `useActionState` to capture validation errors returned from a Server Action.",
        solution:
          "'use client';\nimport { useActionState } from 'react';\nimport { createUserAction } from './actions';\n\nexport function RegisterForm() {\n  const [state, formAction, isPending] = useActionState(createUserAction, null);\n  return (\n    <form action={formAction}>\n      <input name=\"username\" />\n      {state?.error && <p className=\"text-red-500\">{state.error}</p>}\n      <button disabled={isPending}>{isPending ? 'Saving...' : 'Register'}</button>\n    </form>\n  );\n}",
        hint: "Import useActionState from react.",
      },
      {
        task: "Show how to access `useFormStatus` in a child submit button component.",
        solution:
          "'use client';\nimport { useFormStatus } from 'react-dom';\n\nexport function SubmitButton() {\n  const { pending } = useFormStatus();\n  return (\n    <button type=\"submit\" disabled={pending} className=\"bg-blue-600 text-white p-2\">\n      {pending ? 'Submitting...' : 'Submit'}\n    </button>\n  );\n}",
        hint: "Import useFormStatus from 'react-dom'.",
      },
      {
        task: "Trigger a programmatic Server Action from an `onClick` event in a Client Component with `useTransition`.",
        solution:
          "'use client';\nimport { useTransition } from 'react';\nimport { deleteItemAction } from './actions';\n\nexport function DeleteButton({ id }: { id: string }) {\n  const [isPending, startTransition] = useTransition();\n  return (\n    <button onClick={() => startTransition(async () => { await deleteItemAction(id); })} disabled={isPending}>\n      {isPending ? 'Deleting...' : 'Delete'}\n    </button>\n  );\n}",
        hint: "Wrap call inside startTransition.",
      },
    ],
  },

  {
    id: "nextjs-m12",
    number: 12,
    title: "Forms & Validation",
    emoji: "📝",
    summary:
      "Robust form handling, client vs server validation, schema validation with Zod, and presenting accessible error messages.",
    content: `## Module 12: Forms and validation

Client-side validation

\`\`\`tsx
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }

    setError("");
    console.log("Submitted:", email);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="email">Email</label>

      <input
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby="email-error"
      />

      {error && (
        <p id="email-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit">Submit</button>
    </form>
  );
}
Server-side validation with Zod
\`\`\`


\`\`\`bash
npm install zod
\`\`\`


\`\`\`ts
// lib/validation.ts
import { z } from "zod";

export const CourseSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.number().nonnegative(),
});

export type CourseInput = z.infer<typeof CourseSchema>;
\`\`\`


\`\`\`tsx
"use server";

import { CourseSchema } from "@/lib/validation";

export async function createCourse(formData: FormData) {
  const parsed = CourseSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    price: Number(formData.get("price")),
  });

  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  // Save parsed.data to database

  return {
    success: true,
    message: "Course created successfully",
  };
}
Validation rule
\`\`\`


\`\`\`text
Client validation → better user experience
Server validation → real security and data integrity
Never trust client-side validation alone.

\`\`\``,
    quiz: [
      {
        question: "Why is client-side form validation alone NOT sufficient for web applications?",
        options: [
          "It makes the page render slower",
          "Malicious actors can easily bypass client-side validation using curl, Postman, or disabled JS",
          "Browsers do not support validation",
          "Zod only runs on the client",
        ],
        answer: 1,
        explanation:
          "Client validation is for user experience; server-side validation is mandatory for security and data integrity because requests can be spoofed.",
      },
      {
        question: "Which popular TypeScript-first schema library is standard for validating form data in Next.js?",
        options: ["Zod", "jQuery Validate", "Moment", "Chai"],
        answer: 0,
        explanation:
          "Zod is the industry standard schema declaration and validation library in the Next.js and TypeScript ecosystem.",
      },
      {
        question: "How do you extract a text input value named 'username' from a `FormData` object?",
        options: [
          "formData.username",
          "formData.get('username') as string",
          "formData[0]",
          "formData.find('username')",
        ],
        answer: 1,
        explanation: "The Web standard FormData API uses `formData.get('field_name')`.",
      },
      {
        question: "What does `schema.safeParse(data)` return when validation fails in Zod?",
        options: [
          "It crashes the server with an uncaught exception",
          "An object with `{ success: false, error: ZodError }` without throwing an exception",
          "A string saying 'Invalid'",
          "null",
        ],
        answer: 1,
        explanation:
          "`safeParse` returns a result object with `success: false` and the structured validation errors, preventing unexpected server crashes.",
      },
      {
        question: "How should validation errors be returned to the client from a Server Action?",
        options: [
          "By writing errors to a text file on the server disk",
          "As a structured JSON object `{ success: false, errors: { ... } }` returned to the form state hook",
          "By alerting the user's IP address",
          "By redirecting to 404",
        ],
        answer: 1,
        explanation:
          "Return structured error dictionaries so client forms or useActionState can map errors directly to the corresponding input fields.",
      },
    ],
    drill: [
      {
        task: "Define a Zod schema for a course registration form requiring title (min 3 chars) and price (positive number).",
        solution:
          "import { z } from 'zod';\n\nexport const CourseSchema = z.object({\n  title: z.string().min(3, 'Title must be at least 3 characters'),\n  price: z.coerce.number().positive('Price must be greater than 0'),\n});",
        hint: "Use z.object with z.string().min() and z.coerce.number().",
      },
      {
        task: "Validate FormData using the Zod schema in a Server Action.",
        solution:
          "export async function createCourse(formData: FormData) {\n  const result = CourseSchema.safeParse({\n    title: formData.get('title'),\n    price: formData.get('price'),\n  });\n\n  if (!result.success) {\n    return { success: false, errors: result.error.flatten().fieldErrors };\n  }\n  // proceed with DB insertion\n  return { success: true };\n}",
        hint: "Call schema.safeParse and return error.flatten().fieldErrors if failed.",
      },
      {
        task: "Extract all entries from a FormData object into a plain JavaScript object.",
        solution: "const rawFormData = Object.fromEntries(formData.entries());",
        hint: "Use Object.fromEntries(formData.entries()).",
      },
      {
        task: "Display field-specific validation errors below an input element.",
        solution:
          'function FormField({ label, name, error }: { label: string; name: string; error?: string[] }) {\n  return (\n    <div className="mb-4">\n      <label className="block text-sm font-medium">{label}</label>\n      <input name={name} className="border p-2 rounded w-full" />\n      {error && <p className="text-red-500 text-xs mt-1">{error[0]}</p>}\n    </div>\n  );\n}',
        hint: "Render error message if error exists.",
      },
      {
        task: "Reset form input fields automatically after a successful submission.",
        solution:
          "// In a Client Component form:\nconst formRef = useRef<HTMLFormElement>(null);\n// after successful response:\nformRef.current?.reset();",
        hint: "Use HTMLFormElement.reset() via ref.",
      },
    ],
  },

  {
    id: "nextjs-m13",
    number: 13,
    title: "Authentication & Protected Routes",
    emoji: "🔒",
    summary:
      "Implement secure authentication, session management with HTTP-only cookies, protecting dashboard routes, and role-based access control.",
    content: `## Module 13: Authentication and protected routes

Authentication flow

\`\`\`text
User submits login form
        ↓
Server validates credentials
        ↓
Create session/JWT
        ↓
Set secure HTTP-only cookie
        ↓
Redirect to dashboard
        ↓
Middleware/server checks session
Login Server Action
\`\`\`


\`\`\`tsx
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Validate user using database and password hashing library

  const isValidUser = email === "student@codestudio.pro";

  if (!isValidUser) {
    return {
      success: false,
      message: "Invalid credentials",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("session", "secure-session-token", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 24,
  });

  redirect("/dashboard");
}
Protected route layout
\`\`\`


\`\`\`tsx
// app/dashboard/layout.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="dashboard-layout">
      <aside>Dashboard Sidebar</aside>

      <main>{children}</main>
    </div>
  );
}
Middleware protection
\`\`\`


\`\`\`ts
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const session = request.cookies.get("session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/profile/:path*"],
};
Middleware runs before a request completes and is useful for authentication checks, redirects, headers, and basic routing rules.
Auth best practices
Store session tokens in secure, HTTP-only cookies.
Hash passwords using bcrypt or argon2.
Never expose secret keys to the client.
Validate all inputs on the server.
Use HTTPS in production.
Add CSRF protection where applicable.
Do not store sensitive tokens in localStorage when avoidable.

\`\`\``,
    quiz: [
      {
        question:
          "Why should session tokens (JWT or session IDs) be stored in HTTP-only cookies rather than localStorage?",
        options: [
          "localStorage takes up too much hard drive space",
          "HTTP-only cookies cannot be read or stolen by malicious JavaScript (mitigating XSS attacks)",
          "localStorage is deprecated in modern browsers",
          "Cookies make websites look more professional",
        ],
        answer: 1,
        explanation:
          "HTTP-only cookies are inaccessible to `document.cookie` in client scripts, preventing malicious cross-site scripting (XSS) from exfiltrating authentication tokens.",
      },
      {
        question: "How do you read a cookie inside a Next.js Server Component or Server Action?",
        options: [
          "document.cookie",
          "import { cookies } from 'next/headers'; const token = (await cookies()).get('session')?.value;",
          "window.cookies.get('session')",
          "req.headers.cookie",
        ],
        answer: 1,
        explanation: "`cookies()` from `next/headers` provides safe access to read and write cookies on the server.",
      },
      {
        question: "What is the primary role of Next.js Middleware in authentication?",
        options: [
          "Encrypting user passwords with bcrypt",
          "Intercepting requests before they reach route handlers or pages to verify sessions and redirect unauthenticated users",
          "Rendering the login page UI",
          "Storing user images",
        ],
        answer: 1,
        explanation:
          "Middleware runs on the Edge/Node before a route renders, making it ideal for checking authentication cookies and redirecting to `/login`.",
      },
      {
        question: "Which of the following cookie flags is critical for preventing cross-site request forgery (CSRF)?",
        options: ["SameSite: 'strict' or 'lax'", "Path: '/'", "Domain: 'localhost'", "Expires: null"],
        answer: 0,
        explanation:
          "The `SameSite` attribute ('lax' or 'strict') prevents the browser from sending the cookie in cross-site browsing contexts, safeguarding against CSRF.",
      },
      {
        question: "How do you log a user out in a Next.js Server Action?",
        options: [
          "Tell the user to close their browser tab",
          "Delete or expire the session cookie using `(await cookies()).delete('session')`",
          "Delete their computer's cache",
          "Set the cookie value to 'admin'",
        ],
        answer: 1,
        explanation: "Deleting the session cookie on the server revokes the user's authenticated session.",
      },
    ],
    drill: [
      {
        task: "Set an HTTP-only secure cookie named 'session' inside a Server Action.",
        solution:
          "import { cookies } from 'next/headers';\n\nexport async function setSessionCookie(token: string) {\n  const cookieStore = await cookies();\n  cookieStore.set('session', token, {\n    httpOnly: true,\n    secure: process.env.NODE_ENV === 'production',\n    sameSite: 'lax',\n    path: '/',\n    maxAge: 60 * 60 * 24 * 7, // 1 week\n  });\n}",
        hint: "Use cookieStore.set with httpOnly: true.",
      },
      {
        task: "Protect a Server Component dashboard page by redirecting unauthenticated users.",
        solution:
          "import { cookies } from 'next/headers';\nimport { redirect } from 'next/navigation';\n\nexport default async function DashboardPage() {\n  const cookieStore = await cookies();\n  const session = cookieStore.get('session')?.value;\n  if (!session) {\n    redirect('/login');\n  }\n  return <h1>Protected Dashboard</h1>;\n}",
        hint: "Check cookie and call redirect('/login') if missing.",
      },
      {
        task: "Write a logout Server Action that removes the session cookie and redirects to `/`.",
        solution:
          "'use server';\nimport { cookies } from 'next/headers';\nimport { redirect } from 'next/navigation';\n\nexport async function logoutAction() {\n  const cookieStore = await cookies();\n  cookieStore.delete('session');\n  redirect('/');\n}",
        hint: "Call cookieStore.delete('session') and redirect.",
      },
      {
        task: "Explain why client-side route protection (e.g. checking auth in useEffect) can flash protected content.",
        solution:
          "// The server renders and sends HTML to the client before useEffect runs in the browser, allowing unauthenticated users to briefly view the UI shell or private data before the redirect triggers.",
        hint: "SSR sends HTML before client hooks execute.",
      },
      {
        task: "Inspect user role inside a Server Component to implement Role-Based Access Control (RBAC).",
        solution:
          "export default async function AdminPage() {\n  const user = await getCurrentUser();\n  if (!user || user.role !== 'ADMIN') {\n    redirect('/unauthorized');\n  }\n  return <h1>Admin Control Center</h1>;\n}",
        hint: "Verify user.role === 'ADMIN'.",
      },
    ],
  },

  {
    id: "nextjs-m14",
    number: 14,
    title: "Middleware & Edge Routing",
    emoji: "🛡️",
    summary:
      "Write Next.js middleware to intercept requests, inspect cookies and headers, perform redirects, rewrites, and configure route matchers.",
    content: `## Module 14: Middleware


### What is middleware?

Middleware is code that runs before a request reaches a route.
Use cases:
Authentication.
Authorization.
Redirects.
Rewrites.
Adding security headers.
A/B testing.
Logging.

\`\`\`ts
// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
Middleware execution diagram
\`\`\`


\`\`\`text
Browser request
      ↓
Middleware
      ↓
Allow / redirect / rewrite
      ↓
Route Handler or Page
      ↓
Response

\`\`\``,
    quiz: [
      {
        question: "Where must the `middleware.ts` file be placed in a Next.js project?",
        options: [
          "Inside `app/api/middleware.ts`",
          "At the root of the project or directly inside `src/` (alongside `app/` or `pages/`)",
          "Inside `public/`",
          "Inside `.next/`",
        ],
        answer: 1,
        explanation:
          "Next.js recognizes a single `middleware.ts` located at the root of the project or directly inside the `src/` directory.",
      },
      {
        question:
          "How do you specify which routes the middleware should execute on to avoid running on static assets like images?",
        options: [
          "In `package.json`",
          "By exporting a `config` object with a `matcher` array: `export const config = { matcher: ['/dashboard/:path*'] }`",
          "Inside `index.html`",
          "With CSS media queries",
        ],
        answer: 1,
        explanation:
          "The `matcher` configuration filters which paths invoke the middleware function, excluding static files like `_next/static` or `favicon.ico`.",
      },
      {
        question: "What is the difference between `NextResponse.redirect()` and `NextResponse.rewrite()`?",
        options: [
          "They are identical",
          "Redirect updates the URL in the browser address bar; Rewrite serves a different page internally while keeping the original URL in the address bar",
          "Rewrite is only for CSS files",
          "Redirect only works on desktop",
        ],
        answer: 1,
        explanation:
          "A redirect instructs the browser to change URLs (307/308). A rewrite changes the destination route internally without changing the URL shown to the user (proxying/masking).",
      },
      {
        question: "Which runtime environment does Next.js middleware typically run on by default?",
        options: [
          "Full Python runtime",
          "The lightweight Edge runtime (or Node.js in newer Next.js versions)",
          "Client-side V8 only",
          "In the user's browser",
        ],
        answer: 1,
        explanation:
          "Middleware runs before a request is completed on a lightweight server/Edge runtime for low latency.",
      },
      {
        question:
          "How do you pass custom request headers to downstream Route Handlers or Server Components from middleware?",
        options: [
          "request.body.header = 'value'",
          "const res = NextResponse.next(); res.headers.set('x-user-id', id); return res;",
          "headers.write('key', 'value')",
          "document.title = 'value'",
        ],
        answer: 1,
        explanation:
          "You can modify request headers using `NextResponse.next({ request: { headers } })` to inject data for downstream components.",
      },
    ],
    drill: [
      {
        task: "Write a minimal `middleware.ts` redirecting unauthenticated visitors of `/dashboard` to `/login`.",
        solution:
          "import { NextResponse } from 'next/server';\nimport type { NextRequest } from 'next/server';\n\nexport function middleware(request: NextRequest) {\n  const token = request.cookies.get('session')?.value;\n  if (!token && request.nextUrl.pathname.startsWith('/dashboard')) {\n    return NextResponse.redirect(new URL('/login', request.url));\n  }\n  return NextResponse.next();\n}\n\nexport const config = {\n  matcher: ['/dashboard/:path*'],\n};",
        hint: "Check session cookie and return NextResponse.redirect.",
      },
      {
        task: "Configure middleware matcher to exclude static images, favicon, and Next.js internal files.",
        solution:
          "export const config = {\n  matcher: [\n    '/((?!_next/static|_next/image|favicon.ico|.*\\\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',\n  ],\n};",
        hint: "Use regex negative lookahead.",
      },
      {
        task: "Demonstrate a route rewrite in middleware to route `/blog` to an external documentation service.",
        solution:
          "export function middleware(request: NextRequest) {\n  if (request.nextUrl.pathname === '/blog') {\n    return NextResponse.rewrite(new URL('/internal-blog', request.url));\n  }\n}",
        hint: "Use NextResponse.rewrite.",
      },
      {
        task: "Inject a custom header `x-request-start` with the current timestamp in middleware.",
        solution:
          "export function middleware(request: NextRequest) {\n  const requestHeaders = new Headers(request.headers);\n  requestHeaders.set('x-request-start', Date.now().toString());\n  return NextResponse.next({\n    request: { headers: requestHeaders }\n  });\n}",
        hint: "Create new Headers and pass to NextResponse.next.",
      },
      {
        task: "Explain why you should not connect heavy ORMs (like native Prisma C bindings) inside Edge middleware.",
        solution:
          "// The Edge runtime does not include the full Node.js standard library (e.g. process, native C++ bindings, fs), so heavy ORM drivers will fail; prefer lightweight JWT checks or HTTP APIs.",
        hint: "Edge runtime has restricted native APIs.",
      },
    ],
  },

  {
    id: "nextjs-m15",
    number: 15,
    title: "SEO, Metadata & Performance",
    emoji: "🔍",
    summary:
      "Static and dynamic metadata, Open Graph social cards, next/image optimization, next/font with zero layout shift, and Core Web Vitals.",
    content: `## Module 15: SEO, metadata, and performance

Static metadata

\`\`\`tsx
// app/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CodeStudio | Crack Your Next Tech Interview",
  description:
    "Prepare for placements with DSA, web development, core CS, projects, and AI interview tools.",
  keywords: ["DSA", "React", "Next.js", "placement preparation"],
};
Next.js supports a static metadata object or a dynamic generateMetadata function in Server Component layouts and pages.nextjs+1
Dynamic metadata
\`\`\`


\`\`\`tsx
// app/courses/[courseId]/page.tsx
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string }>;
}): Promise<Metadata> {
  const { courseId } = await params;

  const course = await getCourse(courseId);

  return {
    title: \`\${course.title} | CodeStudio\`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.thumbnail],
    },
  };
}
Open Graph image
\`\`\`


\`\`\`text
app/
└── opengraph-image.jpg
Or generate dynamic OG images using Next.js metadata APIs.
Image optimization
\`\`\`


\`\`\`tsx
import Image from "next/image";

<Image
  src="/images/course.png"
  alt="JavaScript interview preparation course"
  width={800}
  height={450}
  priority
/>
Use priority only for above-the-fold critical images.
Font optimization
\`\`\`


\`\`\`tsx
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
Next.js optimizes fonts, self-hosts them, reduces layout shift, and applies performance best practices.nextjs
Performance checklist
\`\`\`


\`\`\`text
✓ Use Server Components by default
✓ Use Client Components only for interactivity
✓ Use next/image for images
✓ Use next/font for fonts
✓ Use loading.tsx and Suspense
✓ Cache safe data appropriately
✓ Avoid large client bundles
✓ Code-split heavy pages
✓ Use metadata for SEO
✓ Monitor Core Web Vitals

\`\`\``,
    quiz: [
      {
        question: "How do you define static page metadata (title, description) in an App Router page?",
        options: [
          "Exporting a `<Head>` component",
          "Exporting a `metadata: Metadata` object from the `page.tsx` or `layout.tsx`",
          "Using document.title inside useEffect",
          "Writing a meta.json file",
        ],
        answer: 1,
        explanation:
          "Exporting `export const metadata: Metadata = { title: '...', description: '...' };` generates complete SEO tags in the HTML head.",
      },
      {
        question: "Which function generates dynamic metadata based on route parameters or async data?",
        options: ["getStaticProps", "generateMetadata({ params, searchParams })", "setMetadata()", "useEffect()"],
        answer: 1,
        explanation:
          "`export async function generateMetadata({ params })` fetches necessary data and returns the dynamic metadata object.",
      },
      {
        question: "What are the core benefits of using `next/image` over a standard HTML `<img>` tag?",
        options: [
          "It makes images 3D",
          "Automatic format conversion (WebP/AVIF), responsive resizing, lazy loading, and prevention of Cumulative Layout Shift (CLS)",
          "It uploads images to Instagram",
          "It removes colors from images",
        ],
        answer: 1,
        explanation:
          "next/image optimizes assets automatically for format, dimensions, lazy loading, and layout shift prevention.",
      },
      {
        question: "How does `next/font` prevent Layout Shift and external font downloading delays?",
        options: [
          "It deletes all fonts",
          "It automatically self-hosts Google Fonts at build time with zero external network requests to Google servers during page load",
          "It forces the browser to use Times New Roman",
          "It requires users to install fonts on their machines",
        ],
        answer: 1,
        explanation:
          "next/font downloads and embeds font files at build time, self-hosting them alongside static assets and applying size-adjust fallbacks to eliminate CLS.",
      },
      {
        question: "Where can you define Open Graph (OG) image metadata for rich social sharing cards?",
        options: [
          "In the metadata object under `openGraph.images` or by placing an `opengraph-image.png` file directly in the route folder",
          "Inside `next.config.js`",
          "In `.env.local`",
          "Inside `package.json`",
        ],
        answer: 0,
        explanation:
          "Next.js supports file-based OG images (`opengraph-image.png`) as well as programmatic configuration via `openGraph.images` in metadata.",
      },
    ],
    drill: [
      {
        task: "Export static metadata for a CodeStudio course catalog page.",
        solution:
          "import type { Metadata } from 'next';\n\nexport const metadata: Metadata = {\n  title: 'All Courses | CodeStudio',\n  description: 'Explore full-stack web development and placement preparation courses.',\n  openGraph: {\n    title: 'CodeStudio Courses',\n    description: 'Master Next.js, React, and Full-Stack Architecture.',\n  },\n};",
        hint: "Export const metadata of type Metadata.",
      },
      {
        task: "Write a `generateMetadata` function for a dynamic course page `app/courses/[id]/page.tsx`.",
        solution:
          "import type { Metadata } from 'next';\n\nexport async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {\n  const { id } = await params;\n  const course = await getCourse(id);\n  return {\n    title: `${course.title} | CodeStudio`,\n    description: course.summary,\n  };\n}",
        hint: "Async function returning Promise<Metadata>.",
      },
      {
        task: "Render an optimized hero banner image using `next/image` with priority loading.",
        solution:
          'import Image from \'next/image\';\n\nexport function HeroBanner() {\n  return (\n    <Image\n      src="/hero.png"\n      alt="CodeStudio Hero"\n      width={1200}\n      height={630}\n      priority\n      className="rounded-lg object-cover"\n    />\n  );\n}',
        hint: "Add priority prop to disable lazy loading for LCP images.",
      },
      {
        task: "Import and configure the 'Inter' Google font with `next/font/google`.",
        solution:
          "import { Inter } from 'next/font/google';\n\nconst inter = Inter({\n  subsets: ['latin'],\n  display: 'swap',\n});\n\nexport default function RootLayout({ children }: { children: React.ReactNode }) {\n  return (\n    <html lang=\"en\" className={inter.className}>\n      <body>{children}</body>\n    </html>\n  );\n}",
        hint: "Import Inter from 'next/font/google' and apply className to <html>.",
      },
      {
        task: "Define a dynamic sitemap using `app/sitemap.ts`.",
        solution:
          "import { MetadataRoute } from 'next';\n\nexport default async function sitemap(): Promise<MetadataRoute.Sitemap> {\n  return [\n    {\n      url: 'https://codestudio.pro',\n      lastModified: new Date(),\n      changeFrequency: 'daily',\n      priority: 1,\n    },\n  ];\n}",
        hint: "Export default function sitemap returning MetadataRoute.Sitemap.",
      },
    ],
  },

  {
    id: "nextjs-m16",
    number: 16,
    title: "Deployment & Production",
    emoji: "🚢",
    summary:
      "Production builds, environment variable security, deploying to Vercel, Docker containers, VPS hosting, and production readiness checklist.",
    content: `## Module 16: Deployment and production

Environment variables
Create .env.local:

\`\`\`text
DATABASE_URL=your_database_url
JWT_SECRET=your_secret
NEXT_PUBLIC_API_URL=https://api.codestudio.pro
Use NEXT_PUBLIC_ only for values safe to expose in the browser.
\`\`\`


\`\`\`tsx
const apiUrl = process.env.NEXT_PUBLIC_API_URL;
Server-only secrets:
\`\`\`


\`\`\`tsx
const databaseUrl = process.env.DATABASE_URL;
Build and run
\`\`\`


\`\`\`bash
npm run build
npm run start
Vercel deployment
\`\`\`


\`\`\`bash
npm install -g vercel
vercel
Steps:
Push project to GitHub.
Import repository in Vercel.
Add environment variables.
Deploy.
Connect custom domain.
Deployment options
\`\`\`


| Platform | Best for |
| :--- | :--- |
| **Vercel** | Easiest Next.js deployment |
| **Netlify** | Next.js support and static/serverless workflows |
| **Render** | Full-stack apps with backend services |
| **Railway** | Databases and backend services |
| **AWS** | Enterprise and custom infrastructure |
| **VPS** | Full control and cost optimization |



### Production checklist


\`\`\`text
✓ Environment variables configured
✓ HTTPS enabled
✓ Database connected securely
✓ Error monitoring added
✓ Analytics added
✓ SEO metadata verified
✓ Images optimized
✓ API rate limiting considered
✓ Authentication secured
✓ Custom domain connected

\`\`\``,
    quiz: [
      {
        question:
          "Which prefix MUST an environment variable have in order to be accessible in client-side browser code?",
        options: ["REACT_APP_", "NEXT_PUBLIC_", "CLIENT_", "VITE_"],
        answer: 1,
        explanation:
          "Next.js restricts client-side access strictly to environment variables prefixed with `NEXT_PUBLIC_` to prevent accidental secret leakage.",
      },
      {
        question: "What command creates the optimized production build artifact of a Next.js application?",
        options: ["npm run dev", "npm run build", "npm run compile", "next test"],
        answer: 1,
        explanation:
          "`npm run build` (invoking `next build`) compiles, type-checks, minifies, and statically pre-renders all eligible pages.",
      },
      {
        question: "What is the standalone output mode in `next.config.ts` used for?",
        options: [
          "Running Next.js on mobile phones",
          "Creating a minimal standalone folder containing only necessary node_modules, ideal for lightweight Docker container deployments",
          "Disabling CSS",
          "Exporting pure markdown files",
        ],
        answer: 1,
        explanation:
          "`output: 'standalone'` copies only the necessary production dependencies into `.next/standalone`, reducing Docker image sizes from ~1GB to ~80MB.",
      },
      {
        question:
          "Which platform provides zero-configuration, first-class support for Next.js features like Edge middleware and ISR?",
        options: ["Vercel (the creators of Next.js)", "Wordpress.com", "Apache on shared cPanel", "FTP server"],
        answer: 0,
        explanation:
          "Vercel is built specifically to optimize and deploy Next.js with global CDN caching, automated edge routing, and serverless functions.",
      },
      {
        question:
          "When self-hosting Next.js on a VPS (like Ubuntu with Node.js and PM2), which command starts the production server?",
        options: ["npm run dev", "npm run start (after running npm run build)", "next init", "node index.html"],
        answer: 1,
        explanation: "After running `npm run build`, `npm run start` launches the production HTTP server on port 3000.",
      },
    ],
    drill: [
      {
        task: "Configure standalone output in `next.config.ts` for Dockerization.",
        solution:
          "import type { NextConfig } from 'next';\n\nconst nextConfig: NextConfig = {\n  output: 'standalone',\n};\n\nexport default nextConfig;",
        hint: "Set output: 'standalone'.",
      },
      {
        task: "Write a minimal Dockerfile for a Next.js standalone application.",
        solution:
          'FROM node:20-alpine AS runner\nWORKDIR /app\nENV NODE_ENV=production\nCOPY .next/standalone ./\nCOPY .next/static ./.next/static\nCOPY public ./public\nEXPOSE 3000\nCMD ["node", "server.js"]',
        hint: "Copy standalone and static folders into node runner image.",
      },
      {
        task: "Access a public API URL and a private database secret safely in their respective environments.",
        solution:
          "// In browser Client Component:\nconst apiUrl = process.env.NEXT_PUBLIC_API_URL;\n\n// In Server Component or Route Handler:\nconst dbSecret = process.env.DATABASE_SECRET_KEY; // Never exposed to client",
        hint: "Use NEXT_PUBLIC_ for client; plain name for server.",
      },
      {
        task: "Set up a healthcheck API route at `app/api/health/route.ts`.",
        solution:
          "import { NextResponse } from 'next/server';\n\nexport async function GET() {\n  return NextResponse.json({ status: 'healthy', uptime: process.uptime() });\n}",
        hint: "Return 200 OK with uptime.",
      },
      {
        task: "List 5 items from the production deployment checklist.",
        solution:
          "// 1. Environment variables set in hosting dashboard\n// 2. HTTPS & custom SSL domain configured\n// 3. Database connection pooling active\n// 4. Next.js production build passes with 0 type errors\n// 5. Image domains whitelisted in next.config",
        hint: "Env vars, SSL, database, build verification, images.",
      },
    ],
  },

  {
    id: "nextjs-m17",
    number: 17,
    title: "Next.js Interview Questions – Part 1 (Q1 to Q25)",
    emoji: "🎯",
    summary:
      "Part 1 of the 50-question interview series covering Next.js fundamentals, React differences, App Router architecture, Server/Client components, rendering strategies, and route handlers.",
    content: `Next.js interview questions and answers

### Q1. What is Next.js and why is it used?

Next.js is a React framework that adds routing, rendering strategies, data fetching, caching, API routes, image/font optimization, SEO support, and deployment tooling to React.

### Interview-ready answer:

Next.js is a full-stack React framework. It adds file-based routing, Server Components, server-side rendering, static generation, API routes, caching, image/font optimization, and SEO support. It helps build production-ready web applications faster than plain React.


### Q2. What is the difference between React and Next.js?


| React | Next.js |
| :--- | :--- |
| UI library | Full-stack React framework |
| Focuses on components and UI | Adds routing, rendering, caching, APIs |
| Needs external routing library | Built-in App Router |
| Usually client-rendered | Supports SSR, SSG, ISR, streaming |
| Separate backend often needed | Route Handlers and Server Actions |




### Q3. What is the App Router?

The App Router is Next.js’s modern routing system built on React Server Components. It uses folders and special files such as page.tsx, layout.tsx, loading.tsx, and error.tsx.

\`\`\`text
app/
├── layout.tsx
├── page.tsx
└── courses/
    └── page.tsx

\`\`\`


### Q4. What is the difference between page.tsx and layout.tsx?

page.tsx defines the UI for a route.
layout.tsx wraps pages and preserves shared UI across navigation.

\`\`\`text
app/dashboard/
├── layout.tsx  → Sidebar/header wrapper
└── page.tsx    → Dashboard content
Layouts do not re-render when navigating between their child pages.

\`\`\`


### Q5. What is a Server Component?

A Server Component runs on the server. It can fetch data, access databases, and use server-only environment variables.

\`\`\`tsx
export default async function CoursesPage() {
  const courses = await getCourses();

  return <CourseList courses={courses} />;
}
Server Components cannot use useState, useEffect, or browser event handlers.

\`\`\`


### Q6. What is a Client Component?

A Client Component runs in the browser and supports interactivity.

\`\`\`tsx
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}
Use "use client" at the top of the file.

\`\`\`


### Q7. When should you use Server Components versus Client Components?


| Requirement | Recommended Component |
| :--- | :--- |
| Fetch database/API data | **Server Component** |
| Access secrets | **Server Component** |
| SEO-friendly content | **Server Component** |
| Button click | **Client Component** |
| Form input | **Client Component** |
| Browser storage | **Client Component** |
| Animations and interactivity | **Client Component** |


Use Server Components by default and Client Components only where interactivity is required.


### Q8. What is "use client"?

"use client" marks the boundary where a component and its imported children become Client Components.

\`\`\`tsx
"use client";

import { useState } from "react";
It does not mean the entire application becomes client-side; only that module and its imports become client code.

\`\`\`


### Q9. What is SSR?

SSR stands for Server-Side Rendering. The server renders HTML for each request.
Use SSR for:
Personalized dashboards.
User-specific data.
Frequently changing content.
Pages requiring cookies/session data.


### Q10. What is SSG?

SSG stands for Static Site Generation. The page is generated at build time.
Use SSG for:
Blogs.
Documentation.
Marketing pages.
Landing pages.
SEO-focused content.


### Q11. What is ISR?

ISR stands for Incremental Static Regeneration. A page is initially statically generated and later revalidated after a configured interval.

\`\`\`tsx
export const revalidate = 60;
Use ISR for course pages, product pages, blogs, and content that changes periodically.

\`\`\`


### Q12. What is streaming?

Streaming sends parts of a page as they become ready instead of waiting for the entire page to render.

\`\`\`tsx
<Suspense fallback={<p>Loading courses...</p>}>
  <CourseList />
</Suspense>
Next.js can use loading.tsx to stream an entire route and <Suspense> to stream individual sections.nextjs+1

\`\`\`


### Q13. What is loading.tsx?

loading.tsx creates an instant loading UI for a route segment.

\`\`\`tsx
export default function Loading() {
  return <p>Loading...</p>;
}
Next.js wraps the page in a Suspense boundary and shows this fallback while content loads.nextjs

\`\`\`


### Q14. What is error.tsx?

error.tsx handles runtime errors in a route segment.

\`\`\`tsx
"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div>
      <h2>Something went wrong</h2>

      <button onClick={() => reset()}>Try Again</button>
    </div>
  );
}

\`\`\`


### Q15. What is not-found.tsx?

not-found.tsx renders a custom 404 page.

\`\`\`tsx
export default function NotFound() {
  return <h1>Page Not Found</h1>;
}

\`\`\`


### Q16. How does data fetching work in Next.js?

In Server Components, use async/await directly:

\`\`\`tsx
const courses = await getCourses();
In Client Components, use:
fetch in useEffect.
SWR.
TanStack Query.
React’s use API where appropriate.
Next.js recommends Server Components for server data fetching and client libraries such as SWR or React Query for client-side shared caching.nextjs+1

\`\`\`


### Q17. What is the difference between sequential and parallel data fetching?

Sequential:

\`\`\`tsx
const course = await getCourse(id);
const lessons = await getLessons(course.id);
Parallel:
\`\`\`


\`\`\`tsx
const [user, courses] = await Promise.all([
  getUser(),
  getCourses(),
]);
Use parallel fetching when requests do not depend on each other.nextjs

\`\`\`


### Q18. What is caching in Next.js?

Caching stores rendered output or fetched data so it can be reused instead of recreated for every request.
Next.js has server-side caching for data/render output and a client-side Router Cache for RSC payloads.nextjs


### Q19. What is revalidation?

Revalidation refreshes cached data after a defined time or when explicitly invalidated.

\`\`\`tsx
fetch(url, {
  next: {
    revalidate: 60,
  },
});
\`\`\`


\`\`\`tsx
revalidateTag("courses");

\`\`\`


### Q20. What is the difference between cache: "force-cache" and cache: "no-store"?


| Option | Behavior |
| :--- | :--- |
| \`force-cache\` | Prefer cached response |
| \`no-store\` | Fetch fresh response every time |


Use no-store for highly sensitive or frequently changing data.


### Q21. What is a Route Handler?

A Route Handler creates an API endpoint in Next.js.

\`\`\`text
app/api/users/route.ts
\`\`\`


\`\`\`ts
export async function GET() {
  return Response.json({ success: true });
}

\`\`\`


### Q22. What is the difference between page.tsx and route.ts?


| \`page.tsx\` | \`route.ts\` |
| :--- | :--- |
| Renders UI | Returns API response |
| Used for pages | Used for REST endpoints |
| Returns JSX | Returns Response / NextResponse |




### Q23. What is a Server Action?

A Server Action is a server-side function used for mutations such as creating, updating, or deleting data.

\`\`\`tsx
"use server";

export async function createCourse(formData: FormData) {
  // Database operation
}
\`\`\`


\`\`\`tsx
<form action={createCourse}>
  <input name="title" />
  <button type="submit">Create</button>
</form>

\`\`\`


### Q24. How do you handle forms in Next.js?

Use a Server Action for simple mutations:

\`\`\`tsx
<form action={createCourse}>
  <input name="title" />
  <button type="submit">Create</button>
</form>
Use Client Components with useState when you need real-time validation, complex UI feedback, or client-side state.

\`\`\`


### Q25. How do you validate form data?

Validate on both client and server.

\`\`\`ts
const parsed = CourseSchema.safeParse(formData);
Use Zod, Yup, or manual validation. Client validation improves UX; server validation protects data integrity.

\`\`\`

### 17.2 Next.js Fundamentals Recap
Review all 25 fundamental questions before proceeding to advanced patterns in Part 2. Make sure you can comfortably write code for route handlers, server actions, and layout hierarchies.`,
    quiz: [
      {
        question: "According to Q2, what is the primary difference between React and Next.js?",
        options: [
          "React is a UI library; Next.js is a full-stack framework with routing, rendering strategies, and server capabilities",
          "React has a built-in database",
          "Next.js does not support JSX",
          "React is deprecated",
        ],
        answer: 0,
        explanation:
          "As detailed in Q2, React is a view library while Next.js provides full-stack architecture, file-based routing, rendering optimizations, and server execution.",
      },
      {
        question: "According to Q7, when should you choose a Server Component over a Client Component?",
        options: [
          "Whenever you need onClick event handlers",
          "For data fetching, accessing databases, keeping secrets secure, and reducing client bundle size",
          "Only for form buttons",
          "Never",
        ],
        answer: 1,
        explanation:
          "Server Components should be used whenever direct database access, secure credentials, or zero client bundle overhead is desired.",
      },
      {
        question: "According to Q11, what does ISR stand for and what is its main feature?",
        options: [
          "Internal Server Routing; it routes IP packets",
          "Incremental Static Regeneration; statically pre-rendering pages and revalidating them in the background after an interval",
          "Instant Server Restart",
          "Isolated Service Request",
        ],
        answer: 1,
        explanation:
          "ISR allows static pages to update periodically in the background without needing a full application rebuild.",
      },
      {
        question:
          "According to Q17, what is the recommended way to fetch independent data on the server without waterfalls?",
        options: [
          "Sequential await calls",
          "Parallel fetching using `Promise.all([getUser(), getCourses()])`",
          "Calling fetch inside setTimeout",
          "Making the user click twice",
        ],
        answer: 1,
        explanation:
          "Parallel fetching executes concurrent asynchronous requests simultaneously to minimize response latency.",
      },
      {
        question: "According to Q23, what is a Server Action?",
        options: [
          "A CSS transition",
          "A server-side function used for data mutations (create, update, delete) invoked from forms or buttons",
          "A database backup tool",
          "A browser extension",
        ],
        answer: 1,
        explanation:
          "Server Actions are async server functions executed to handle data mutations, often tied directly to form submissions.",
      },
    ],
    drill: [
      {
        task: "Give an interview-ready definition of the App Router (Q3).",
        solution:
          "// The App Router is Next.js's modern routing architecture introduced in version 13. Built on React Server Components, it uses folder-based routing inside the `app/` directory with native support for shared layouts, nested routes, streaming with Suspense, error boundaries, and server actions.",
        hint: "Mention React Server Components, app/ directory, layouts, and streaming.",
      },
      {
        task: "Write out the code for an ISR page revalidating every 60 seconds (Q11).",
        solution:
          "export const revalidate = 60;\n\nexport default async function CourseCatalog() {\n  const courses = await fetch('https://api.example.com/courses').then(r => r.json());\n  return <div>{courses.length} courses</div>;\n}",
        hint: "Export const revalidate = 60.",
      },
      {
        task: "Demonstrate streaming a component using React Suspense (Q12).",
        solution:
          "import { Suspense } from 'react';\nimport { CourseList } from './CourseList';\n\nexport default function Page() {\n  return (\n    <Suspense fallback={<p>Loading courses...</p>}>\n      <CourseList />\n    </Suspense>\n  );\n}",
        hint: "Use Suspense with a fallback paragraph.",
      },
      {
        task: "Write a standard error boundary component for `error.tsx` (Q14).",
        solution:
          "'use client';\n\nexport default function ErrorBoundary({\n  error,\n  reset,\n}: {\n  error: Error;\n  reset: () => void;\n}) {\n  return (\n    <div>\n      <h2>Something went wrong</h2>\n      <button onClick={() => reset()}>Try Again</button>\n    </div>\n  );\n}",
        hint: "Mark with 'use client' and accept error and reset props.",
      },
      {
        task: "Write a Route Handler responding to GET requests at `app/api/users/route.ts` (Q21).",
        solution: "export async function GET() {\n  return Response.json({ success: true, users: [] });\n}",
        hint: "Export async function GET returning Response.json.",
      },
    ],
  },

  {
    id: "nextjs-m18",
    number: 18,
    title: "Next.js Interview Questions – Part 2 (Q26 to Q50)",
    emoji: "💼",
    summary:
      "Part 2 of the 50-question interview series covering authentication flows, HTTP-only cookies, middleware, image/font optimization, hydration mismatches, catch-all routes, and production deployment.",
    content: `### Q26. How does authentication work in Next.js?

Typical flow:

\`\`\`text
Login form
   ↓
Server Action / API Route
   ↓
Verify credentials
   ↓
Create session/JWT
   ↓
Set HTTP-only cookie
   ↓
Protect dashboard routes
Use secure HTTP-only cookies for session data.

\`\`\`


### Q27. What is middleware in Next.js?

Middleware runs before a request reaches a route.

\`\`\`ts
export function middleware(request: NextRequest) {
  const session = request.cookies.get("session")?.value;

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
}
Use it for authentication, redirects, headers, and routing rules.

\`\`\`


### Q28. What is next/image?

next/image optimizes images automatically through resizing, modern formats, lazy loading, and layout-shift prevention.

\`\`\`tsx
<Image
  src="/course.png"
  alt="Course preview"
  width={800}
  height={450}
/>

\`\`\`


### Q29. What is next/font?

next/font optimizes fonts by self-hosting them and reducing layout shift.

\`\`\`tsx
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

\`\`\`


### Q30. How does Next.js improve SEO?

Next.js improves SEO through:
Server rendering.
Metadata APIs.
Semantic HTML.
Dynamic metadata.
Open Graph support.
Sitemap and robots support.
Fast page performance.

\`\`\`tsx
export const metadata: Metadata = {
  title: "CodeStudio",
  description: "Placement preparation platform",
};

\`\`\`


### Q31. What is generateMetadata?

generateMetadata creates dynamic metadata based on route params or fetched data.

\`\`\`tsx
export async function generateMetadata({ params }) {
  const course = await getCourse(params.courseId);

  return {
    title: course.title,
    description: course.description,
  };
}

\`\`\`


### Q32. What is the difference between Link and <a>?

Use <Link> for internal navigation.

\`\`\`tsx
<Link href="/courses">Courses</Link>
Use <a> for external URLs.
\`\`\`


\`\`\`tsx
<a href="https://developer.mozilla.org">MDN</a>
Link supports client-side navigation and prefetching.

\`\`\`


### Q33. What is prefetching?

Prefetching loads route data before the user clicks a link, making navigation feel faster.
Next.js Link can prefetch routes in the viewport.nextjs


### Q34. What is the Router Cache?

The Router Cache is a client-side in-memory cache that stores RSC payloads for visited and prefetched route segments.nextjs
It helps make client-side navigation faster.


### Q35. What is hydration?

Hydration is the process where React attaches interactivity to server-rendered HTML.
After hydration, buttons, forms, state, and event handlers become interactive.


### Q36. What is a hydration mismatch?

A hydration mismatch occurs when server-rendered HTML differs from the HTML React expects on the client.
Common causes:
Using Date.now() directly in render.
Using Math.random() directly in render.
Using browser-only values during initial render.
Different locale/timezone formatting.
Invalid HTML nesting.


### Q37. What is dynamic = "force-dynamic"?


\`\`\`tsx
export const dynamic = "force-dynamic";
It forces a route to render dynamically on every request instead of being statically prerendered.

\`\`\`


### Q38. What is revalidatePath?

revalidatePath refreshes cached content for a specific path.

\`\`\`tsx
revalidatePath("/courses");
Use it after a mutation changes data displayed on that route.

\`\`\`


### Q39. What is revalidateTag?

revalidateTag refreshes all cached fetches associated with a tag.

\`\`\`tsx
fetch(url, {
  next: {
    tags: ["courses"],
  },
});
\`\`\`


\`\`\`tsx
revalidateTag("courses");

\`\`\`


### Q40. What is the difference between getServerSideProps, getStaticProps, and App Router data fetching?


| Approach | Router | Status |
| :--- | :--- | :--- |
| \`getServerSideProps\` | Pages Router | Legacy but supported |
| \`getStaticProps\` | Pages Router | Legacy but supported |
| \`Server Components + fetch\` | App Router | Modern recommended approach |


For new projects, use the App Router and Server Components.


### Q41. What is a catch-all route?

A catch-all route matches multiple URL segments.

\`\`\`text
app/docs/[...slug]/page.tsx
It matches:
\`\`\`


\`\`\`text
/docs/react
/docs/react/hooks
/docs/react/hooks/use-effect

\`\`\`


### Q42. What is a route group?

A route group organizes routes without changing the URL.

\`\`\`text
app/(marketing)/about/page.tsx
URL:
\`\`\`


\`\`\`text
/about

\`\`\`


### Q43. What is useSearchParams?

useSearchParams reads query parameters in a Client Component.

\`\`\`tsx
"use client";

import { useSearchParams } from "next/navigation";

export default function Filter() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category");

  return <p>Category: {category}</p>;
}

\`\`\`


### Q44. What is usePathname?

usePathname returns the current pathname.

\`\`\`tsx
const pathname = usePathname();
Use it to highlight active navigation links.

\`\`\`


### Q45. What is useRouter?

useRouter enables programmatic navigation.

\`\`\`tsx
const router = useRouter();

router.push("/dashboard");
router.replace("/login");
router.refresh();

\`\`\`


### Q46. What is redirect()?

redirect() sends the user to another route from a Server Component, Server Action, or Route Handler.

\`\`\`tsx
import { redirect } from "next/navigation";

redirect("/login");

\`\`\`


### Q47. How do you handle errors in Next.js?

Use:
error.tsx for route-level errors.
not-found.tsx for missing routes.
try/catch for expected errors.
Global error boundary for unexpected app-wide errors.
Monitoring tools for production.


### Q48. How do you deploy a Next.js app?


\`\`\`bash
npm run build
npm run start
For Vercel:
\`\`\`


\`\`\`bash
vercel
Add environment variables, connect a database, configure a custom domain, and verify production build output.

\`\`\`


### Q49. What are common Next.js mistakes?

Using "use client" everywhere.
Fetching data in Client Components when Server Components are better.
Exposing secrets through NEXT_PUBLIC_.
Not handling loading/error states.
Fetching sequentially when parallel fetching is possible.
Not validating server input.
Using stale cache without a revalidation strategy.
Using useEffect for server-fetchable data.


### Q50. How should you explain Next.js on your resume in an interview?

Avoid saying only:
“I know Next.js.”
A stronger answer:
“I use Next.js to build production-ready full-stack React applications. I understand the App Router, Server and Client Components, SSR, SSG, ISR, streaming, data fetching, caching, Route Handlers, Server Actions, middleware, authentication, SEO metadata, and deployment. I choose Server Components for data-heavy pages and Client Components only for interactive UI.”
If you built a project:
“I built a Next.js course platform with App Router, Server Components for course data, Client Components for interactive filters, Server Actions for enrollment, secure authentication with HTTP-only cookies, dynamic metadata for SEO, and Vercel deployment.”
That is a strong, credible interview explanation.

### 18.2 Advanced Patterns Recap
You have completed all 50 Next.js interview questions covering the full spectrum from basic App Router mechanics to advanced edge middleware, cache tagging, revalidation, and production architecture.`,
    quiz: [
      {
        question: "According to Q26, where should user session tokens be stored in a production Next.js application?",
        options: ["In localStorage", "In secure HTTP-only cookies", "In window global variables", "In URL parameters"],
        answer: 1,
        explanation:
          "HTTP-only cookies protect sessions against cross-site scripting (XSS) attacks by preventing browser JavaScript from accessing the token.",
      },
      {
        question: "According to Q36, what is a hydration mismatch in Next.js?",
        options: [
          "When the CSS fails to load",
          "When the server-rendered HTML differs from the HTML React calculates during client hydration",
          "When the database runs out of connections",
          "When images have different aspect ratios",
        ],
        answer: 1,
        explanation:
          "A hydration mismatch occurs when server-rendered HTML diverges from client-rendered markup (e.g., using `Date.now()`, `Math.random()`, or browser-only variables on initial render).",
      },
      {
        question: "According to Q41, which folder name creates a catch-all route matching `/docs/react/hooks`?",
        options: [
          "`app/docs/[slug]/page.tsx`",
          "`app/docs/[...slug]/page.tsx`",
          "`app/docs/(slug)/page.tsx`",
          "`app/docs/_slug/page.tsx`",
        ],
        answer: 1,
        explanation: "`[...slug]` captures all subsequent path segments as an array of strings in `params.slug`.",
      },
      {
        question:
          "According to Q46, which function should be used for server-side redirects in a Server Component or Action?",
        options: [
          "useRouter().push()",
          "redirect() from 'next/navigation'",
          "window.location.replace()",
          "res.redirect()",
        ],
        answer: 1,
        explanation:
          "`redirect()` from `next/navigation` works on the server by throwing an internal navigation control exception.",
      },
      {
        question: "According to Q50, how should you formulate a strong resume description of your Next.js skillset?",
        options: [
          "Just write 'Knows Next.js'",
          "Highlight full-stack App Router architecture, Server/Client component balance, rendering strategies, auth with HTTP-only cookies, and production deployment",
          "List every single npm library in node_modules",
          "Claim you invented Next.js",
        ],
        answer: 1,
        explanation:
          "Strong answers highlight architectural decisions, trade-offs between Server/Client components, data fetching, caching, authentication, and deployment.",
      },
    ],
    drill: [
      {
        task: "Write a Next.js middleware function that redirects unauthenticated requests (Q27).",
        solution:
          "import { NextRequest, NextResponse } from 'next/server';\n\nexport function middleware(request: NextRequest) {\n  const session = request.cookies.get('session')?.value;\n  if (!session) {\n    return NextResponse.redirect(new URL('/login', request.url));\n  }\n}",
        hint: "Read request.cookies.get('session') and return NextResponse.redirect.",
      },
      {
        task: "Optimize an image using `next/image` specifying dimensions and alt text (Q28).",
        solution:
          'import Image from \'next/image\';\n\nexport function CourseCard() {\n  return (\n    <Image\n      src="/course.png"\n      alt="Course preview"\n      width={800}\n      height={450}\n    />\n  );\n}',
        hint: "Pass src, alt, width, and height props to Image.",
      },
      {
        task: "Write a `generateMetadata` function that dynamically fetches course data for SEO (Q31).",
        solution:
          "export async function generateMetadata({ params }: { params: { courseId: string } }) {\n  const course = await getCourse(params.courseId);\n  return {\n    title: course.title,\n    description: course.description,\n  };\n}",
        hint: "Export async function generateMetadata returning title and description.",
      },
      {
        task: "Demonstrate reading query parameters in a Client Component with `useSearchParams` (Q43).",
        solution:
          "'use client';\nimport { useSearchParams } from 'next/navigation';\n\nexport default function Filter() {\n  const searchParams = useSearchParams();\n  const category = searchParams.get('category');\n  return <p>Category: {category}</p>;\n}",
        hint: "Call useSearchParams().get('category').",
      },
      {
        task: "Demonstrate programmatic navigation using `useRouter` (Q45).",
        solution:
          "'use client';\nimport { useRouter } from 'next/navigation';\n\nexport function NavigateExample() {\n  const router = useRouter();\n  return (\n    <div className=\"space-x-2\">\n      <button onClick={() => router.push('/dashboard')}>Push</button>\n      <button onClick={() => router.replace('/login')}>Replace</button>\n      <button onClick={() => router.refresh()}>Refresh</button>\n    </div>\n  );\n}",
        hint: "Use router.push, router.replace, router.refresh.",
      },
    ],
  },

  {
    id: "nextjs-m19",
    number: 19,
    title: "Quick Revision, Common Traps, Resume Checklist & Projects",
    emoji: "🏆",
    summary:
      "Complete reference tables, 7 deadly anti-patterns/traps to avoid, 4-tier resume readiness checklist, 10 project ideas, and the flagship CodeStudio Course Platform blueprint.",
    content: `# Next.js Quick Revision, Best Practices & Project Blueprint

Next.js quick revision sheet
App Router files

| File | Purpose |
| :--- | :--- |
| \`page.tsx\` | Route UI |
| \`layout.tsx\` | Shared wrapper UI |
| \`loading.tsx\` | Loading fallback |
| \`error.tsx\` | Error UI |
| \`not-found.tsx\` | 404 UI |
| \`route.ts\` | API endpoint |
| \`template.tsx\` | Re-created layout |
| \`middleware.ts\` | Request-level logic |


Server versus Client Components

| Server Component | Client Component |
| :--- | :--- |
| Runs on server | Runs in browser |
| Can access DB/secrets | Can use browser APIs |
| No useState | Uses useState |
| No useEffect | Uses useEffect |
| No event handlers | Handles events |
| Best for data/SEO | Best for interactivity |


Rendering strategies

| Strategy | Best for |
| :--- | :--- |
| **SSG** | Static pages |
| **SSR** | User-specific pages |
| **ISR** | Frequently updated static-like pages |
| **CSR** | Interactive/private dashboards |
| **Streaming** | Pages with slow sections |


Data-fetching guide

| Need | Approach |
| :--- | :--- |
| SEO-friendly page data | **Server Component** |
| Database query | **Server Component** |
| User-specific dashboard | **Server Component with cookies/session** |
| Real-time updates | **Client Component + SWR/React Query** |
| Form submission | **Server Action** |
| Public REST API | **Route Handler** |

### Premium feature: Next.js Resume Readiness Checklist


### Level 1: Basic familiarity

You can write:

\`\`\`text
Next.js — Familiar
If you can:
Create a Next.js app.
Build pages using App Router.
Use Link.
Create layouts.
Use dynamic routes.
Deploy a basic app.
\`\`\`


### Level 2: Working knowledge

You can write:

\`\`\`text
Next.js — Working knowledge
If you can also:
Use Server and Client Components correctly.
Fetch data on the server.
Use loading.tsx and error.tsx.
Create Route Handlers.
Use environment variables.
Add metadata.
Build forms.
Use middleware for basic protection.
\`\`\`


### Level 3: Resume-ready

You can write:

\`\`\`text
Next.js — Proficient
If you can also:
Explain SSR, SSG, ISR, CSR, and streaming.
Use caching and revalidation correctly.
Build Server Actions and mutations.
Implement authentication and protected routes.
Optimize images, fonts, metadata, and performance.
Build a full-stack Next.js project.
Deploy with environment variables and production configuration.
\`\`\`


### Level 4: Interview-validated

Mark Next.js as interview-validated only when you can:
Score 70% or higher on the Next.js TechDepth quiz.
Explain App Router, rendering strategies, caching, and Server/Client Components clearly.
Build a full-stack feature with authentication and database integration.
Defend your Next.js project architecture in a mock interview.


### Premium feature: Common Next.js traps


### Trap 1: Using "use client" everywhere

Bad:

\`\`\`tsx
"use client";

export default async function CoursesPage() {
  const courses = await getCourses();
}
Server Components should handle server data fetching.
\`\`\`


### Trap 2: Fetching client-side when server fetching is better

Bad:

\`\`\`tsx
"use client";

useEffect(() => {
  fetch("/api/courses");
}, []);
Use Server Component fetching for SEO-friendly and database-backed pages.
\`\`\`


### Trap 3: Exposing secrets

Bad:

\`\`\`text
NEXT_PUBLIC_DATABASE_URL=secret
Only use NEXT_PUBLIC_ for browser-safe values.
\`\`\`


### Trap 4: Missing loading and error states

Always handle:

\`\`\`text
Loading
Empty
Error
Success
\`\`\`


### Trap 5: Fetching sequentially unnecessarily

Bad:

\`\`\`tsx
const user = await getUser();
const courses = await getCourses();
Use parallel fetching when requests are independent:
\`\`\`


\`\`\`tsx
const [user, courses] = await Promise.all([
  getUser(),
  getCourses(),
]);
\`\`\`


### Trap 6: Trusting client validation

Always validate on the server.

### Trap 7: Storing sensitive tokens in localStorage

Prefer secure HTTP-only cookies for authentication sessions.


### Premium feature: Next.js project ideas


| Project | Next.js Concepts | Difficulty |
| :--- | :--- | :--- |
| **Portfolio Website** | App Router, metadata, static pages | \`Beginner\` |
| **Blog with MDX** | SSG, dynamic routes, metadata | \`Beginner\` |
| **Course Platform** | Server Components, auth, database | \`Intermediate\` |
| **Job Board** | Search params, filters, API routes | \`Intermediate\` |
| **E-commerce Store** | Product pages, cart, checkout, ISR | \`Advanced\` |
| **SaaS Dashboard** | Auth, middleware, charts, role-based UI | \`Advanced\` |
| **AI Resume Analyzer** | Server Actions, file upload, AI API | \`Advanced\` |
| **Multi-tenant SaaS** | Dynamic routes, middleware, database | \`Advanced\` |
| **Real-time Chat App** | WebSockets, auth, streaming UI | \`Advanced\` |
| **CodeStudio Full Clone** | Full-stack App Router architecture | \`Advanced\` |



### Best project: CodeStudio Course Platform


### Features


\`\`\`text
Course listing
Course details
Search and filters
User authentication
Protected dashboard
Course enrollment
Progress tracking
Admin panel
SEO-friendly pages
Next.js concepts demonstrated
\`\`\`


\`\`\`text
App Router
Server Components
Client Components
Dynamic routes
Route Handlers
Server Actions
Middleware
Authentication
Caching
Metadata
Image optimization
Deployment
Resume bullet
Built a full-stack Next.js course platform using the App Router, Server Components, Server Actions, secure cookie-based authentication, middleware-protected routes, dynamic SEO metadata, and optimized images/fonts.

Suggested TechDepth page tabs
\`\`\`


\`\`\`text
Overview
Learn Deeply
App Router
Server Components
Client Components
Rendering Guide
Data Fetching
Caching Guide
API Guide
Auth Guide
SEO Guide
Quick Revision
Interview Q&A
Common Traps
Projects
Quiz
Mock Interview
My Progress
Recommended publishing sequence
\`\`\`


\`\`\`text
1. Next.js setup and App Router basics
2. Pages, layouts and navigation
3. Dynamic routes and route groups
4. Server Components
5. Client Components
6. Rendering strategies
7. Data fetching
8. Streaming and loading states
9. Caching and revalidation
10. Route Handlers
11. Server Actions and forms
12. Authentication and middleware
13. SEO, metadata and performance
14. Deployment
15. 50 interview questions
16. Quizzes, project guide and mock interview
The most important differentiator for Next.js TechD


\`\`\``,
    quiz: [
      {
        question: "According to Common Trap 1, what is the mistake of putting 'use client' everywhere?",
        options: [
          "It causes the CSS to vanish",
          "It forfeits the benefits of React Server Components, bloats the client JS bundle, and exposes internal data logic to the browser",
          "It converts the app to Angular",
          "It prevents the app from running on Android",
        ],
        answer: 1,
        explanation:
          "Overusing 'use client' eliminates the primary advantages of Next.js: zero client bundle weight, direct DB access, and server execution.",
      },
      {
        question:
          "According to Common Trap 3, which environment variables are dangerous to prefix with `NEXT_PUBLIC_`?",
        options: [
          "The Google Analytics public tracking ID",
          "Private database URLs, secret JWT keys, and third-party API secret tokens",
          "The company name",
          "The theme color hex code",
        ],
        answer: 1,
        explanation:
          "`NEXT_PUBLIC_` variables are inlined into the client bundle and visible to any user who inspects the browser source code.",
      },
      {
        question: "What is Level 3 in the Next.js Resume Readiness Checklist?",
        options: [
          "Basic familiarity",
          "Resume-ready / Proficient: explaining SSR/SSG/ISR/streaming, caching, Server Actions, auth, and full-stack deployment",
          "Next.js core contributor",
          "Never touching React",
        ],
        answer: 1,
        explanation:
          "Level 3 confirms you can explain rendering trade-offs, caching layers, write server actions, secure authentication, and deploy production full-stack apps.",
      },
      {
        question: "In the CodeStudio Course Platform project blueprint, which Next.js feature handles user enrollment?",
        options: [
          "CSS animations",
          "Server Actions with database mutation and on-demand cache revalidation",
          "An iframe to PayPal",
          "A localStorage array",
        ],
        answer: 1,
        explanation:
          "Course enrollment is handled via Server Actions that validate user input, update database records, and revalidate course cache tags.",
      },
      {
        question:
          "According to Common Trap 5, how should independent data fetches (like user profile and course list) be handled?",
        options: [
          "Sequentially with multiple awaits, one after the other",
          "Concurrently using `Promise.all([getUser(), getCourses()])` to prevent request waterfalls",
          "Inside a while(true) loop",
          "By delaying each request by 5 seconds",
        ],
        answer: 1,
        explanation:
          "Independent requests should always be fetched concurrently with `Promise.all` to avoid compounding latency.",
      },
    ],
    drill: [
      {
        task: "Summarize the 4-level resume readiness criteria for Next.js in a concise bulleted guide.",
        solution:
          "// Level 1 (Familiar): App router setup, layouts, Link, dynamic routes, basic deploy.\n// Level 2 (Working Knowledge): Server vs Client components, loading/error states, Route Handlers, env vars.\n// Level 3 (Proficient): SSR/SSG/ISR/streaming, caching & revalidation, Server Actions, auth & middleware, SEO.\n// Level 4 (Interview-Validated): 70%+ on TechDepth quiz, clear architectural explanations, full-stack project defense.",
        hint: "Outline levels 1, 2, 3, and 4.",
      },
      {
        task: "Write a resume bullet for the CodeStudio Course Platform following the blueprint in Module 19.",
        solution:
          "const resumeBullet = 'Built a full-stack Next.js course platform using the App Router, Server Components, Server Actions, secure cookie-based authentication, middleware-protected routes, dynamic SEO metadata, and optimized images/fonts.';",
        hint: "Use the exact resume bullet from the guide.",
      },
      {
        task: "Fix Common Trap 2: Refactor client-side useEffect fetching into an async Server Component.",
        solution:
          "// BEFORE (Trap 2):\n// 'use client';\n// useEffect(() => { fetch('/api/courses').then(r => r.json()).then(setCourses); }, []);\n\n// AFTER (Best Practice):\nexport default async function CoursesPage() {\n  const courses = await db.course.findMany();\n  return <CourseGrid courses={courses} />;\n}",
        hint: "Remove useEffect and fetch directly in the async component.",
      },
      {
        task: "Fix Common Trap 5: Refactor sequential fetching to parallel fetching.",
        solution:
          "// BEFORE:\n// const user = await getUser();\n// const courses = await getCourses();\n\n// AFTER:\nconst [user, courses] = await Promise.all([\n  getUser(),\n  getCourses(),\n]);",
        hint: "Use Promise.all.",
      },
      {
        task: "Draft the recommended 4-phase project architecture for the CodeStudio Course Platform.",
        solution:
          "// Phase 1: App Router layout, landing page, and dynamic course pages with generateMetadata.\n// Phase 2: Secure cookie-based authentication with Edge middleware route protection.\n// Phase 3: Server Actions for course enrollment, reviews, and revalidateTag mutations.\n// Phase 4: Production Vercel deployment with environment variables and custom domain.",
        hint: "App router, auth, server actions, deployment.",
      },
    ],
  },
];

export const nextjsLearningModules: NextJSModule[] = nextjsCourseModules.filter((m) => m.number <= 16);
export const nextjsQaParts: NextJSModule[] = nextjsCourseModules.filter((m) => m.number === 17 || m.number === 18);

export function parseInterviewQuestions(modules: NextJSModule[]): InterviewQuestionItem[] {
  const qaMods = modules.filter((m) => m.number === 17 || m.number === 18);
  const questions: InterviewQuestionItem[] = [];

  for (const mod of qaMods) {
    const rawContent = mod.content;
    const parts = rawContent.split(/###\s+Q(\d+)\.\s+/);

    for (let i = 1; i < parts.length; i += 2) {
      const qNum = parseInt(parts[i], 10);
      const rest = parts[i + 1] || "";
      const lines = rest.split("\n");
      const questionText = lines[0].trim();
      const answerContent = lines
        .slice(1)
        .join("\n")
        .split(/###\s+\d+\.2\s+/)[0]
        .trim();

      const category =
        qNum <= 10
          ? "Fundamentals & Core Concepts"
          : qNum <= 20
            ? "Rendering, Streaming & Caching"
            : qNum <= 30
              ? "APIs, Mutations & Authentication"
              : qNum <= 40
                ? "Routing, Optimization & SEO"
                : "Advanced Patterns & Best Practices";

      questions.push({
        id: qNum,
        number: qNum,
        question: questionText,
        answer: answerContent,
        category,
      });
    }
  }

  return questions;
}

export const nextjsInterviewQuestions: InterviewQuestionItem[] = parseInterviewQuestions(nextjsCourseModules);

const nextjsRevisionModule = nextjsCourseModules.find((m) => m.number === 19);

export const nextJsCourse: TechDepthCourseData = {
  slug: "next-js",
  name: "Next.js",
  category: "Frontend development",
  subtitle: "Build production-ready full-stack React applications",
  description:
    "Learn the App Router, Server and Client Components, rendering strategies, data fetching, caching, APIs, authentication, SEO, and deployment.",
  modules: nextjsLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: nextjsInterviewQuestions.map(({ number, question, answer }) => ({
    number,
    question,
    answer,
  })),
  revision: nextjsRevisionModule?.content ?? "",
};

export const nextjsCourse: TechDepthCourseData = nextJsCourse;

// Aliases for seamless interoperability
export const nextCourseModules = nextjsCourseModules;
export const nextLearningModules = nextjsLearningModules;
export const nextQaParts = nextjsQaParts;
export const nextInterviewQuestions = nextjsInterviewQuestions;
export const nextCourse = nextjsCourse;

export default nextjsCourse;
