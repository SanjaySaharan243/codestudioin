// Independent TechDepth HTML5 content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const htmlCourseModules: CourseModule[] = [
  {
    id: "html-m1",
    number: 1,
    title: "Module 1: HTML Fundamentals, Element Anatomy, and Nesting Rules",
    emoji: "📄",
    summary: "Module 1: HTML Fundamentals, Element Anatomy, and Nesting Rules",
    content: `## Module 1 – HTML Fundamentals, Element Anatomy, and Nesting Rules

### 1.1 Module Overview

HTML (HyperText Markup Language) is the foundational markup language that defines the structure and meaning of web content. HTML is not a programming language—it is a markup language that provides meaning, structure, accessibility, SEO landmarks, and the DOM that CSS styles and JavaScript manipulates.

By the end of this module, you should be able to:

- Explain the roles of HTML, CSS, and JavaScript in web architecture.
- Identify the anatomical parts of an HTML element (tags, content, attributes).
- Recognize void (self-closing) elements versus standard elements.
- Apply strict nesting and attribute formatting rules.
- Understand the distinction between block-level and inline document flow.

---

### 1.2 The Triad of Web Development

\`\`\`text
HTML       → Structure, meaning, and document semantics
CSS        → Presentation, visual styling, and responsive layout
JavaScript → Behavior, client-side interactivity, and dynamic state
\`\`\`

---

### 1.3 Element Anatomy

\`\`\`html
<p class="intro">Hello, CodeStudio!</p>
\`\`\`

- \`<p class="intro">\`: Opening tag with attribute.
- \`class="intro"\`: Attribute (name: \`class\`, value: \`"intro"\`).
- \`Hello, CodeStudio!\`: Text content.
- \`</p>\`: Closing tag.

**Void (Self-Closing) Elements**

Void elements do not have content or closing tags:

\`\`\`html
<img src="logo.png" alt="CodeStudio logo">
<br>
<hr>
<input type="text">
<meta charset="UTF-8">
\`\`\`

---

### 1.4 Attributes

Attributes provide metadata, configuration, and identifiers for elements:

\`\`\`html
<a href="https://codestudio.pro" target="_blank" rel="noopener noreferrer">
  Visit CodeStudio
</a>
\`\`\`

- \`href\`: Specifies destination URL.
- \`target="_blank"\`: Opens destination in a new browser tab.
- \`rel="noopener noreferrer"\`: Prevents security vulnerabilities (tabnabbing) on external links.

---

### 1.5 Nesting Rules

Elements must close in the reverse order in which they were opened (Last In, First Out):

\`\`\`html
<!-- Bad: Improper nesting -->
<p>Hello <strong>CodeStudio</p></strong>

<!-- Good: Proper nesting -->
<p>Hello <strong>CodeStudio</strong></p>
\`\`\`

---

### 1.6 Block-Level versus Inline Flow

| Property | Block-Level Elements | Inline Elements |
|---|---|---|
| **Default Flow** | Starts on a new line | Flows within current text line |
| **Width** | Stretches to fill available container width | Takes only width required by content |
| **Common Examples** | \`<div>\`, \`<p>\`, \`<h1>\`-\`<h6>\`, \`<section>\`, \`<ul>\` | \`<span>\`, \`<a>\`, \`<strong>\`, \`<em>\`, \`<code>\` |

---

### 1.7 Practice Exercises

1. Create a minimal HTML snippet containing a heading, a paragraph with bold and italic text, and an external link.
2. Nest an inline link inside a block paragraph correctly.
3. Use HTML comments to annotate sections of a document.
4. Experiment with void elements (\`<img>\`, \`<input>\`, \`<hr>\`).

---

### 1.8 Module Recap

In this module, you learned:

- HTML defines structure and meaning; CSS styles; JavaScript animates.
- The anatomy of opening tags, closing tags, attributes, and void elements.
- The importance of proper nesting to prevent browser parsing errors.
- The default layout behavior of block-level versus inline elements.`,
    quiz: [
      {
        q: "Is HTML a programming language?",
        options: [
          "Yes, it has compilers and runtime memory",
          "No, it is a declarative markup language that defines document structure",
          "Only when combined with CSS",
          "Only in HTML5",
        ],
        answer: 1,
        explanation:
          "HTML is a markup language, not a programming language; it lacks logic, variables, and control flow.",
      },
      {
        q: "Which of the following is a void (self-closing) element in HTML5?",
        options: ["<p>", "<div>", "<img>", "<section>"],
        answer: 2,
        explanation: "<img> cannot have child content or a closing tag and is a void element.",
      },
      {
        q: "Why is rel='noopener noreferrer' recommended with target='_blank'?",
        options: [
          "It makes the page load faster",
          "It prevents the opened page from accessing window.opener and exploiting security vulnerabilities",
          "It is required by CSS",
          "It enables cookies on the link",
        ],
        answer: 1,
        explanation:
          "rel='noopener noreferrer' stops the target page from accessing window.opener, preventing reverse tabnabbing attacks.",
      },
      {
        q: "What characterizes block-level elements by default?",
        options: [
          "They start on a new line and expand to the full width of their container",
          "They always display as inline text",
          "They cannot contain text",
          "They are invisible",
        ],
        answer: 0,
        explanation: "Block elements break onto a new line and consume the full available horizontal space by default.",
      },
      {
        q: "Which nesting order is syntactically valid in HTML?",
        options: [
          "<p>Hello <em>world</p></em>",
          "<p>Hello <em>world</em></p>",
          "<em><p>Hello</em> world</p>",
          "<p><em>Hello</p> world</em>",
        ],
        answer: 1,
        explanation: "Tags must close in reverse order of opening; <em> must close before <p> closes.",
      },
    ],
    drill: [
      "Write a properly nested paragraph containing both <strong> and <a> tags.",
      "Identify 4 void elements from memory.",
      "Add target='_blank' and rel='noopener noreferrer' to an external anchor tag.",
      "Create a sample block-level container wrapping two inline elements.",
      "Explain the difference between block and inline elements in 60 seconds.",
    ],
  },
  {
    id: "html-m2",
    number: 2,
    title: "Module 2: Document Structure, Metadata, Viewport, and SEO",
    emoji: "🏗️",
    summary: "Module 2: Document Structure, Metadata, Viewport, and SEO",
    content: `## Module 2: Document Structure, Metadata, Viewport, and SEO

### 2.1 Module Overview

Every production web page begins with a valid HTML5 document boilerplate. The \`<head>\` section contains machine-readable metadata that controls character encoding, responsive mobile scaling, SEO ranking signals, social share previews, and asset links.

By the end of this module, you should be able to:

- Construct a standards-compliant HTML5 document boilerplate.
- Explain the significance of \`<!DOCTYPE html>\` and standards mode.
- Use the \`lang\` attribute for internationalization and screen readers.
- Configure mobile responsiveness with the viewport meta tag.
- Implement Open Graph metadata for rich social previews.

---

### 2.2 Standard HTML5 Document Boilerplate

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CodeStudio | Placement Preparation</title>
  <meta name="description" content="Master DSA, web development, core CS, and technical interview preparation with CodeStudio.">
  <link rel="stylesheet" href="styles.css">
  <script src="script.js" defer></script>
</head>
<body>
  <h1>Welcome to CodeStudio</h1>
</body>
</html>
\`\`\`

---

### 2.3 Core Document Directives

**1. \`<!DOCTYPE html>\`**

Tells the browser to render the page in **Standards Mode**. Without it, browsers fall back into **Quirks Mode**, emulating legacy 1990s rendering bugs and producing broken layouts.

**2. \`<html lang="en">\`**

Declares the primary language of the document. Crucial for:
- Screen readers to apply correct pronunciation dictionaries.
- Search engines to index localized language queries.
- Translation tools.

**3. \`<meta charset="UTF-8">\`**

Specifies UTF-8 character encoding, supporting virtually all human languages, symbols, and emojis.

---

### 2.4 The Responsive Viewport Meta Tag

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
\`\`\`

- \`width=device-width\`: Sets the viewport width to match the physical device screen width.
- \`initial-scale=1.0\`: Establishes a 1:1 zoom ratio when the page is first loaded.

Without this tag, mobile browsers render desktop-width pages (980px) and scale them down into unreadable miniaturized views.

---

### 2.5 SEO and Social Sharing Metadata (Open Graph)

\`\`\`html
<!-- Primary SEO -->
<title>CodeStudio | Tech Interview Prep</title>
<meta name="description" content="Structured roadmaps, DSA sheets, and placement prep.">
<link rel="canonical" href="https://codestudio.pro/">

<!-- Open Graph / Facebook / LinkedIn -->
<meta property="og:title" content="CodeStudio | Tech Interview Prep">
<meta property="og:description" content="Structured roadmaps, DSA sheets, and placement prep.">
<meta property="og:image" content="https://codestudio.pro/og-image.png">
<meta property="og:url" content="https://codestudio.pro/">
<meta property="og:type" content="website">

<!-- Twitter Cards -->
<meta name="twitter:card" content="summary_large_image">
\`\`\`

---

### 2.6 Practice Exercises

1. Build a complete HTML5 boilerplate from memory with title and metadata.
2. Add Open Graph meta tags and test social sharing preview cards.
3. Observe how a web page renders on mobile without the viewport meta tag.
4. Set the document language to Hindi (\`hi\`) and test screen reader pronunciation.

---

### 2.7 Module Recap

In this module, you learned:

- \`<!DOCTYPE html>\` activates modern browser standards mode.
- \`lang="en"\` ensures proper accessibility pronunciation and SEO indexing.
- The viewport tag enables responsive mobile layouts.
- Open Graph tags control rich social link previews.`,
    quiz: [
      {
        q: "What occurs if <!DOCTYPE html> is omitted from an HTML document?",
        options: [
          "The page will not display",
          "Browsers render in Quirks Mode, potentially causing layout bugs and inconsistent styling",
          "JavaScript is disabled",
          "Images fail to load",
        ],
        answer: 1,
        explanation:
          "Omitting the DOCTYPE triggers Quirks Mode, where browsers emulate legacy bugs for backwards compatibility.",
      },
      {
        q: "What does the meta viewport tag 'width=device-width, initial-scale=1.0' accomplish?",
        options: [
          "Enforces desktop-only rendering",
          "Instructs mobile devices to match viewport width to the device screen and sets initial zoom to 100%",
          "Locks orientation to landscape",
          "Enables dark mode",
        ],
        answer: 1,
        explanation: "It ensures mobile devices render pages at their physical screen width with a 1:1 initial zoom.",
      },
      {
        q: "Why is the 'lang' attribute on <html> essential for accessibility?",
        options: [
          "It changes browser font sizes",
          "It informs screen readers which language dictionary to use for accurate pronunciation",
          "It forces spellcheck in text areas",
          "It disables translation popups",
        ],
        answer: 1,
        explanation: "Screen readers rely on the lang attribute to pronounce words and sentences accurately.",
      },
      {
        q: "Where does the text inside the <title> tag appear?",
        options: [
          "At the top of the visible webpage body",
          "In the browser tab, bookmarks, and search engine search result headlines",
          "Inside the footer",
          "In console logs only",
        ],
        answer: 1,
        explanation: "<title> defines the title shown on browser tabs, search engine results pages, and bookmarks.",
      },
      {
        q: "What character encoding standard should modern web pages specify?",
        options: ["ASCII", "UTF-8", "ISO-8859-1", "Windows-1252"],
        answer: 1,
        explanation: "UTF-8 encodes all Unicode characters, including international alphabets and emojis.",
      },
    ],
    drill: [
      "Write an HTML5 boilerplate from memory in 60 seconds.",
      "Add responsive viewport and UTF-8 meta tags.",
      "Configure Open Graph meta tags for Facebook and LinkedIn.",
      "Set up a canonical URL link tag.",
      "Explain the purpose of Quirks Mode vs Standards Mode in 60 seconds.",
    ],
  },
  {
    id: "html-m3",
    number: 3,
    title: "Module 3: Text Formatting, Links, and Lists",
    emoji: "✍️",
    summary: "Module 3: Text Formatting, Links, and Lists",
    content: `## Module 3: Text Formatting, Links, and Lists

### 3.1 Module Overview

Text is the primary carrier of information on the web. Establishing clear heading hierarchies, choosing semantic inline formatting, structuring links accessibly, and organizing list items properly are core to accessible user experiences.

By the end of this module, you should be able to:

- Establish logical heading hierarchies (\`<h1>\` through \`<h6>\`).
- Use semantic inline formatting (\`<strong>\`, \`<em>\`, \`<code>\`, \`<mark>\`).
- Differentiate \`<strong>\` vs \`<b>\` and \`<em>\` vs \`<i>\`.
- Build internal, external, anchor, and download links.
- Write accessible link text that avoids "click here".
- Implement unordered (\`<ul>\`), ordered (\`<ol>\`), and description (\`<dl>\`) lists.

---

### 3.2 Heading Hierarchy

Headings organize content into logical sections for users and assistive screen reader technology:

\`\`\`html
<h1>CodeStudio Placement Preparation</h1>
<h2>Data Structures & Algorithms</h2>
<h3>Binary Trees</h3>
<h4>Binary Search Trees</h4>
\`\`\`

**Heading Rules**

- Use exactly **one \`<h1>\`** per page representing the main document title.
- Do not skip levels (e.g. going from \`<h2>\` directly to \`<h4>\`).
- Use headings for structural hierarchy, never for adjusting visual font size.

---

### 3.3 Semantic Text Formatting

| Element | Meaning | Contrast With |
|---|---|---|
| \`<strong>\` | Strong importance, urgency, or seriousness | \`<b>\` (stylistic bold without semantic importance) |
| \`<em>\` | Stressed emphasis (changes sentence meaning) | \`<i>\` (alternate voice, mood, technical term) |
| \`<mark>\` | Relevant highlighted text (e.g. search term match) | - |
| \`<code>\` | Inline code fragment | \`<pre>\` (preformatted code block) |
| \`<del>\` / \`<ins>\` | Deleted and inserted text (edits/revisions) | - |
| \`<small>\` | Side comments and legal disclaimers | - |

\`\`\`html
<p>
  <strong>Warning:</strong> Always validate external input.
  Use the <code>fetch()</code> API to retrieve data.
</p>
\`\`\`

---

### 3.4 Hyperlinks (\`<a>\`)

**1. Absolute and External Links**

\`\`\`html
<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">
  MDN Web Docs
</a>
\`\`\`

**2. Internal and Root-Relative Links**

\`\`\`html
<a href="/courses/dsa">DSA Practice Sheets</a>
\`\`\`

**3. In-Page Anchor Links (Jump Links)**

\`\`\`html
<a href="#curriculum">Jump to Curriculum</a>

<!-- Later in the page -->
<section id="curriculum">
  <h2>Course Curriculum</h2>
</section>
\`\`\`

**4. Download and Mailto Links**

\`\`\`html
<a href="/assets/cheat-sheet.pdf" download>Download PDF Cheat Sheet</a>
<a href="mailto:support@codestudio.pro">Contact Support</a>
\`\`\`

**Accessible Link Text Rule:**

Never write "click here" or "learn more". Link text must describe the destination when read out of context by a screen reader:
- ❌ Bad: \`<a href="/dsa">Click here</a>\`
- ✅ Good: \`<a href="/dsa">Explore DSA practice sheets</a>\`

---

### 3.5 Lists

**Unordered Lists (\`<ul>\`)**

Used when item order is non-sequential:

\`\`\`html
<ul>
  <li>HTML5</li>
  <li>CSS3</li>
  <li>JavaScript</li>
</ul>
\`\`\`

**Ordered Lists (\`<ol>\`)**

Used when sequential order matters:

\`\`\`html
<ol>
  <li>Write source code</li>
  <li>Compile with tsc</li>
  <li>Deploy to production</li>
</ol>
\`\`\`

**Description Lists (\`<dl>\`)**

Used for terms and descriptions, glossaries, or metadata key-value pairs:

\`\`\`html
<dl>
  <dt>HTML</dt>
  <dd>Defines web page structure and meaning.</dd>
  <dt>CSS</dt>
  <dd>Defines web page presentation and layout.</dd>
</dl>
\`\`\`

---

### 3.6 Practice Exercises

1. Build a table of contents using an ordered list with anchor links jumping to page sections.
2. Create a glossary of 3 web development terms using a description list (\`<dl>\`).
3. Replace all generic "click here" links on a page with descriptive destination text.
4. Format a code snippet using \`<pre><code>\`.

---

### 3.7 Module Recap

In this module, you learned:

- Headings (\`<h1>\`-\`<h6>\`) create an outline used by screen readers and search engines.
- \`<strong>\` and \`<em>\` convey semantic importance; \`<b>\` and \`<i>\` are stylistic.
- Descriptive link text ensures accessibility.
- Unordered, ordered, and description lists organize collections of information.`,
    quiz: [
      {
        q: "How many <h1> elements should a standard webpage typically have?",
        options: ["None", "Exactly one representing the main topic of the page", "One for each paragraph", "Five"],
        answer: 1,
        explanation:
          "Best accessibility and SEO practices dictate a single <h1> per page representing the document's primary subject.",
      },
      {
        q: "What is the difference between <strong> and <b>?",
        options: [
          "<strong> has semantic importance announced by screen readers; <b> is purely visual bold styling",
          "<b> is newer than <strong>",
          "<strong> is italicized",
          "There is no difference",
        ],
        answer: 0,
        explanation:
          "<strong> conveys strong importance or urgency semantically, whereas <b> is stylistic without semantic weight.",
      },
      {
        q: "Why is link text like 'Click here' considered poor practice?",
        options: [
          "It breaks CSS styling",
          "Screen readers read links out of context, so users cannot tell where the link leads",
          "Search engines ban the phrase",
          "It requires extra JavaScript",
        ],
        answer: 1,
        explanation: "Descriptive link text explains the link's destination independently of surrounding content.",
      },
      {
        q: "Which list element is best suited for defining terms and definitions or key-value pairs?",
        options: ["<ul>", "<ol>", "<dl>", "<li>"],
        answer: 2,
        explanation: "<dl> (Description List) pairs terms (<dt>) with descriptions (<dd>).",
      },
      {
        q: "How do you link directly to a specific section with id='pricing' on the same page?",
        options: ["<a href='pricing'>", "<a href='#pricing'>", "<a href='?pricing'>", "<a to='pricing'>"],
        answer: 1,
        explanation: "Hash links (<a href='#id'>) navigate directly to matching IDs on the page.",
      },
    ],
    drill: [
      "Create a document outline using proper h1, h2, and h3 hierarchy.",
      "Format an inline code snippet with <code> inside a paragraph.",
      "Build a term-definition pair using <dl>, <dt>, and <dd>.",
      "Create an internal jump link connecting to a section ID.",
      "Explain the difference between strong and b in 60 seconds.",
    ],
  },
  {
    id: "html-m4",
    number: 4,
    title: "Module 4: Semantic Page Layout and Landmarks",
    emoji: "🏛️",
    summary: "Module 4: Semantic Page Layout and Landmarks",
    content: `## Module 4: Semantic Page Layout and Landmarks

### 4.1 Module Overview

Semantic layout elements communicate the purpose and structural organization of a document to browsers, screen readers, search engines, and developers. Replacing generic \`<div>\` containers with landmark elements improves page navigation and accessibility.

By the end of this module, you should be able to:

- Use semantic landmarks: \`<header>\`, \`<nav>\`, \`<main>\`, \`<section>\`, \`<article>\`, \`<aside>\`, \`<footer>\`.
- Structure accessible landmarks with \`aria-label\` and \`aria-labelledby\`.
- Differentiate \`<section>\` vs \`<article>\` vs \`<div>\`.
- Eliminate the "div soup" anti-pattern.

---

### 4.2 Semantic Landmark Elements

\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>CodeStudio | Placement Prep</title>
</head>
<body>
  <!-- Page Header -->
  <header>
    <a href="/" class="logo">CodeStudio</a>
    <nav aria-label="Main navigation">
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/courses">Courses</a></li>
        <li><a href="/roadmap">Roadmaps</a></li>
      </ul>
    </nav>
  </header>

  <!-- Unique Main Content -->
  <main>
    <section aria-labelledby="courses-heading">
      <h2 id="courses-heading">Featured Tracks</h2>

      <article>
        <h3>Full-Stack JavaScript</h3>
        <p>Master React, Node.js, Express, and modern web architecture.</p>
      </article>

      <article>
        <h3>Data Structures in C++</h3>
        <p>Comprehensive algorithmic mastery for tech interviews.</p>
      </article>
    </section>

    <!-- Sidebar / Tangential Content -->
    <aside aria-label="Related resources">
      <h2>Placement Guides</h2>
      <ul>
        <li><a href="/resume">Resume Checklist</a></li>
        <li><a href="/salary">Salary Negotiation</a></li>
      </ul>
    </aside>
  </main>

  <!-- Page Footer -->
  <footer>
    <p>&copy; 2026 CodeStudio. All rights reserved.</p>
  </footer>
</body>
</html>
\`\`\`

---

### 4.3 Landmark Purpose Reference

| Element | Semantic Purpose | Rules |
|---|---|---|
| \`<header>\` | Introductory content or navigation | Can be used at the page level or inside \`<article>\`/\`<section>\` |
| \`<nav>\` | Major block of navigation links | Use \`aria-label\` if multiple nav landmarks exist on one page |
| \`<main>\` | Central, unique content of the page | Exactly **one** visible \`<main>\` per document |
| \`<section>\` | Thematic grouping of content | Should almost always include a heading (\`<h2>\`-\`<h6>\`) |
| \`<article>\` | Self-contained, independently distributable content | Usable in a feed, blog post, comment, or card |
| \`<aside>\` | Content indirectly related to main content | Sidebars, pull quotes, related links, advertising |
| \`<footer>\` | Concluding footer content | Copyright, author info, legal disclaimers, sitemap |

---

### 4.4 \`<section>\` versus \`<article>\` versus \`<div>\`

- **\`<article>\`**: Represents a standalone piece of content that makes sense on its own if republished elsewhere (e.g. blog post, product card, user review).
- **\`<section>\`**: Represents a thematic grouping of content, typically with a heading (e.g. Introduction section, Testimonials section).
- **\`<div>\`**: Has **no semantic meaning**. Use only as a styling or layout hook when no semantic element applies.

---

### 4.5 The "Div Soup" Anti-Pattern

\`\`\`html
<!-- Bad: Div Soup -->
<div class="header">
  <div class="nav">...</div>
</div>
<div class="main">
  <div class="article">...</div>
</div>
<div class="footer">...</div>

<!-- Good: Semantic Architecture -->
<header>
  <nav>...</nav>
</header>
<main>
  <article>...</article>
</main>
<footer>...</footer>
\`\`\`

---

### 4.6 Practice Exercises

1. Convert a non-semantic \`div\`-based landing page layout into semantic HTML5 elements.
2. Label multiple \`<nav>\` elements using \`aria-label="Main"\` and \`aria-label="Footer"\`.
3. Build a blog post layout using \`<article>\`, \`<header>\`, \`<footer>\`, and \`<time>\`.
4. Validate that exactly one \`<main>\` landmark exists in your document.

---

### 4.7 Module Recap

In this module, you learned:

- Semantic elements define landmarks that assistive technologies use to navigate pages.
- Exactly one \`<main>\` element contains the document's primary content.
- \`<article>\` is self-contained; \`<section>\` groups thematic content; \`<div>\` is generic.
- Avoiding "div soup" improves maintainability, accessibility, and SEO.`,
    quiz: [
      {
        q: "How many <main> elements should be visible in a valid HTML document?",
        options: ["Unlimited", "Exactly one", "None", "One per section"],
        answer: 1,
        explanation: "A document must contain only one visible <main> element representing its primary unique content.",
      },
      {
        q: "When should <article> be used instead of <section>?",
        options: [
          "Whenever styling cards",
          "When content is self-contained and could be distributed or syndicated independently",
          "Only in newspaper websites",
          "Only with images",
        ],
        answer: 1,
        explanation: "<article> represents standalone, reusable content like blog posts, news stories, or comments.",
      },
      {
        q: "What element represents content tangentially related to the main content (e.g. sidebars, related links)?",
        options: ["<sidebar>", "<aside>", "<nav>", "<section>"],
        answer: 1,
        explanation: "<aside> represents content indirectly related to the primary document flow.",
      },
      {
        q: "Why should generic <div> elements be avoided for major layout landmarks?",
        options: [
          "Browsers reject divs",
          "div elements convey zero semantic meaning to search engines and assistive technologies",
          "div elements cannot be styled with CSS",
          "divs are deprecated in HTML5",
        ],
        answer: 1,
        explanation:
          "div is a generic container; using semantic landmarks communicates page structure to screen readers.",
      },
      {
        q: "How should multiple <nav> elements on a single page be distinguished for screen readers?",
        options: [
          "Using id='nav1' and id='nav2'",
          "Using aria-label (e.g. aria-label='Primary' and aria-label='Footer')",
          "Using class names",
          "Using title attributes",
        ],
        answer: 1,
        explanation:
          "aria-label gives assistive technologies distinct accessible names for multiple navigation landmarks.",
      },
    ],
    drill: [
      "Construct a complete semantic page layout with header, nav, main, aside, and footer.",
      "Label multiple nav elements with aria-label.",
      "Refactor a div soup layout to use semantic elements.",
      "Nest an article containing its own header and footer inside a main section.",
      "Explain the difference between section and article in 60 seconds.",
    ],
  },
  {
    id: "html-m5",
    number: 5,
    title: "Module 5: Images, Responsive Media, Audio, Video, and iframes",
    emoji: "🖼️",
    summary: "Module 5: Images, Responsive Media, Audio, Video, and iframes",
    content: `## Module 5: Images, Responsive Media, Audio, Video, and iframes

### 5.1 Module Overview

Modern web applications deliver rich multimedia experiences across diverse device displays and network conditions. Choosing proper image formats, writing accessible \`alt\` text, implementing responsive image sets (\`srcset\` and \`<picture>\`), and embedding native audio, video, and iframes are essential skills.

By the end of this module, you should be able to:

- Use \`<img>\` with \`alt\`, \`width\`, \`height\`, and native lazy loading (\`loading="lazy"\`).
- Apply the 4 rules of accessible \`alt\` text.
- Serve responsive images using \`srcset\` and \`sizes\`.
- Deliver modern formats (AVIF, WebP) using the \`<picture>\` element.
- Embed accessible native \`<audio>\` and \`<video>\` with subtitles.
- Embed accessible, secure \`<iframe>\` content.

---

### 5.2 The \`<img>\` Element and \`alt\` Text Rules

\`\`\`html
<img
  src="/images/logo.png"
  alt="CodeStudio placement preparation logo"
  width="180"
  height="45"
  loading="lazy"
>
\`\`\`

**The 4 Rules of \`alt\` Text**

1. **Informative Image**: Describe the visual information or message directly.
2. **Decorative Image**: Use an **empty** \`alt=""\` attribute so screen readers skip it. Never omit the attribute.
3. **Functional Image (Icon/Button/Link)**: Describe the destination or action (e.g. \`alt="Go to user dashboard"\`).
4. **Complex Image (Chart/Infographic)**: Provide a summary in \`alt\` and link to a full text description via \`<figure>\` and \`<figcaption>\`.

---

### 5.3 Responsive Images: \`srcset\` and \`sizes\`

Allows the browser to choose the most appropriate image resolution based on screen width and device pixel density:

\`\`\`html
<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1200.jpg 1200w"
  sizes="(max-width: 600px) 100vw, 800px"
  alt="Students collaborating on algorithmic code"
  loading="lazy"
>
\`\`\`

---

### 5.4 Format Art Direction: The \`<picture>\` Element

Use \`<picture>\` to serve modern, compressed image formats (AVIF, WebP) with a fallback to JPEG/PNG:

\`\`\`html
<picture>
  <!-- Next-gen format (highest compression) -->
  <source srcset="banner.avif" type="image/avif">
  <!-- Modern web format -->
  <source srcset="banner.webp" type="image/webp">
  <!-- Universal fallback -->
  <img src="banner.jpg" alt="CodeStudio bootcamp cohort celebration">
</picture>
\`\`\`

---

### 5.5 Native Audio and Video

\`\`\`html
<!-- Audio Player -->
<audio controls preload="metadata">
  <source src="lecture.mp3" type="audio/mpeg">
  Your browser does not support audio playback.
</audio>

<!-- Video Player with Subtitles -->
<video controls width="640" height="360" poster="poster.jpg" preload="metadata">
  <source src="lecture.mp4" type="video/mp4">
  <source src="lecture.webm" type="video/webm">
  <track kind="captions" src="subtitles-en.vtt" srclang="en" label="English" default>
  Your browser does not support HTML5 video.
</video>
\`\`\`

---

### 5.6 Accessible and Secure iframes

\`\`\`html
<iframe
  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
  title="Introduction to Data Structures Tutorial"
  width="560"
  height="315"
  loading="lazy"
  allowfullscreen
></iframe>
\`\`\`

**Rule:** Every \`<iframe>\` **must** have a descriptive \`title\` attribute so screen reader users know its content without entering it.

---

### 5.7 Practice Exercises

1. Create a responsive image utilizing \`srcset\` across three resolution breakpoints.
2. Build an image card wrapped in \`<figure>\` with an explanatory \`<figcaption>\`.
3. Embed a video player with WebVTT captions (\`<track>\`).
4. Embed an iframe with lazy loading and a descriptive \`title\` attribute.

---

### 5.8 Module Recap

In this module, you learned:

- Always specify \`alt\`, \`width\`, and \`height\` on images to avoid layout shift (CLS).
- Decorative images must have an empty \`alt=""\` attribute.
- \`srcset\` and \`sizes\` adapt resolution; \`<picture>\` provides format fallbacks.
- Native \`<video>\` supports accessibility subtitles with \`<track>\`.
- All \`<iframe>\` elements require accessible \`title\` attributes.`,
    quiz: [
      {
        q: "What should the alt attribute be for a purely decorative background divider image?",
        options: [
          "alt='decorative'",
          "alt='' (empty string)",
          "Omit the alt attribute entirely",
          "alt='divider image'",
        ],
        answer: 1,
        explanation:
          "alt='' signals screen readers to skip the decorative image cleanly; omitting alt causes the screen reader to announce the image URL.",
      },
      {
        q: "Why should explicit width and height attributes be provided on <img> tags?",
        options: [
          "To force image compression",
          "To allow browsers to calculate aspect ratio and prevent Cumulative Layout Shift (CLS)",
          "To enable JavaScript clicks",
          "They are required by HTML validators",
        ],
        answer: 1,
        explanation:
          "Declaring width and height reserves layout space before download, preventing jarring Cumulative Layout Shifts.",
      },
      {
        q: "What does the loading='lazy' attribute on an image do?",
        options: [
          "Delays image loading until it is near the browser viewport",
          "Reduces image resolution by 50%",
          "Converts image to black and white",
          "Stops image caching",
        ],
        answer: 0,
        explanation: "Native lazy loading defers off-screen image requests until the user scrolls close to them.",
      },
      {
        q: "What element provides closed captions and subtitles to an HTML5 <video>?",
        options: ["<caption>", "<track>", "<subtitle>", "<audio>"],
        answer: 1,
        explanation: "<track kind='captions'> attaches WebVTT subtitle files to media elements.",
      },
      {
        q: "What required attribute must be added to <iframe> for screen reader accessibility?",
        options: ["alt", "title", "aria-hidden", "name"],
        answer: 1,
        explanation:
          "iframes require a descriptive title attribute to inform assistive technology users of the frame's contents.",
      },
    ],
    drill: [
      "Implement responsive images with srcset and sizes.",
      "Provide modern image formats using the picture element with AVIF, WebP, and JPEG.",
      "Add a video element with custom poster and WebVTT captions.",
      "Embed a YouTube iframe with title and lazy loading.",
      "Explain alt text best practices in 60 seconds.",
    ],
  },
  {
    id: "html-m6",
    number: 6,
    title: "Module 6: Accessible Tabular Data with Tables",
    emoji: "📊",
    summary: "Module 6: Accessible Tabular Data with Tables",
    content: `## Module 6: Accessible Tabular Data with Tables

### 6.1 Module Overview

HTML tables present two-dimensional tabular data. Using tables for page layout is an outdated anti-pattern, but structured tables with captions, headers, and scope attributes make data clear and accessible.

By the end of this module, you should be able to:

- Structure tables using \`<table>\`, \`<caption>\`, \`<thead>\`, \`<tbody>\`, and \`<tfoot>\`.
- Distinguish header cells (\`<th>\`) from data cells (\`<td>\`).
- Associate headers with data using the \`scope\` attribute.
- Span rows and columns using \`rowspan\` and \`colspan\`.
- Explain why tables must never be used for layout.

---

### 6.2 Accessible Table Structure

\`\`\`html
<table>
  <caption>Student Technical Assessment Scores (2026 Cohort)</caption>

  <thead>
    <tr>
      <th scope="col">Student Name</th>
      <th scope="col">DSA Score (100)</th>
      <th scope="col">System Design (100)</th>
      <th scope="col">Status</th>
    </tr>
  </thead>

  <tbody>
    <tr>
      <th scope="row">Sanjay Saharan</th>
      <td>95</td>
      <td>92</td>
      <td>Interview Ready</td>
    </tr>
    <tr>
      <th scope="row">Aman Sharma</th>
      <td>88</td>
      <td>90</td>
      <td>Interview Ready</td>
    </tr>
  </tbody>

  <tfoot>
    <tr>
      <th scope="row">Batch Average</th>
      <td>91.5</td>
      <td>91.0</td>
      <td>N/A</td>
    </tr>
  </tfoot>
</table>
\`\`\`

---

### 6.3 Semantic Table Elements

| Element | Semantic Purpose |
|---|---|
| \`<table>\` | Wrapper for tabular data |
| \`<caption>\` | Table title and summary (must be the first child of \`<table>\`) |
| \`<thead>\` | Groups the table header rows |
| \`<tbody>\` | Groups the main body data rows |
| \`<tfoot>\` | Groups summary or calculation footer rows |
| \`<tr>\` | Table row |
| \`<th>\` | Header cell (column or row header) |
| \`<td>\` | Regular data cell |

---

### 6.4 The \`scope\` Attribute

Screen readers do not see grid lines. The \`scope\` attribute explicitly tells screen readers which data cells a header applies to:
- \`<th scope="col">\`: Header applies to all cells in that vertical column.
- \`<th scope="row">\`: Header applies to all cells in that horizontal row.

---

### 6.5 Spanning Columns and Rows

\`\`\`html
<table>
  <tr>
    <!-- Spans 2 horizontal columns -->
    <th colspan="2">Candidate Information</th>
  </tr>
  <tr>
    <!-- Spans 2 vertical rows -->
    <td rowspan="2">Active Candidate</td>
    <td>Sanjay</td>
  </tr>
  <tr>
    <td>Abu Road</td>
  </tr>
</table>
\`\`\`

**Rule:** Do not use tables for page layout. Use CSS Grid or Flexbox instead. Tables are strictly for two-dimensional data.

---

### 6.6 Practice Exercises

1. Build a pricing tier comparison table with caption and column scopes.
2. Structure a student gradebook with row scopes for student names and column scopes for subjects.
3. Combine cells using \`colspan\` to create categorized subheadings.
4. Add a \`<tfoot>\` row showing calculated averages.

---

### 6.7 Module Recap

In this module, you learned:

- Tables are strictly for two-dimensional tabular data, never layout.
- \`<caption>\` provides an accessible title for the table.
- \`<thead>\`, \`<tbody>\`, and \`<tfoot>\` segment table sections.
- \`scope="col"\` and \`scope="row"\` ensure screen readers read tables accurately.`,
    quiz: [
      {
        q: "What element provides an accessible title and summary for a table?",
        options: ["<title>", "<summary>", "<caption>", "<header>"],
        answer: 2,
        explanation:
          "<caption> acts as the heading for a table and must be placed immediately following the opening <table> tag.",
      },
      {
        q: "What is the purpose of the 'scope' attribute on a <th> element?",
        options: [
          "Sets CSS styling color",
          "Informs assistive technology whether the header applies to a column or a row",
          "Limits data visibility",
          "Freezes the row during scrolling",
        ],
        answer: 1,
        explanation:
          "scope='col' or scope='row' tells screen readers how headers associate with corresponding data cells.",
      },
      {
        q: "Why should HTML tables never be used to structure overall website page layouts?",
        options: [
          "Browsers no longer support tables",
          "It harms accessibility, introduces confusing screen reader announcements, and creates rigid responsive layouts",
          "Tables cannot contain text",
          "It requires extra JavaScript",
        ],
        answer: 1,
        explanation:
          "Using tables for layout creates confusing screen reader navigation and inflexible, unmaintainable layouts.",
      },
      {
        q: "Which attribute merges two adjacent horizontal table columns into one cell?",
        options: ["colmerge='2'", "colspan='2'", "rowspan='2'", "span='2'"],
        answer: 1,
        explanation: "colspan='2' merges two adjacent columns horizontally.",
      },
      {
        q: "Which element wraps the summary or aggregate calculations at the bottom of a table?",
        options: ["<bottom>", "<tfoot>", "<summary>", "<end>"],
        answer: 1,
        explanation: "<tfoot> groups the footer summary rows of a table.",
      },
    ],
    drill: [
      "Construct a semantic table with caption, thead, tbody, and tfoot.",
      "Add scope='col' to column headers and scope='row' to row headers.",
      "Merge two cells horizontally with colspan='2'.",
      "Verify that caption is the first direct child of the table.",
      "Explain the importance of scope in 60 seconds.",
    ],
  },
  {
    id: "html-m7",
    number: 7,
    title: "Module 7: Accessible Forms, Input Types, and Client-Side Validation",
    emoji: "📝",
    summary: "Module 7: Accessible Forms, Input Types, and Client-Side Validation",
    content: `## Module 7: Accessible Forms, Input Types, and Client-Side Validation

### 7.1 Module Overview

Forms are the primary interactive tool for collecting user input. Building accessible, production-ready forms requires explicit label associations, modern HTML5 input types, field grouping with fieldsets, built-in validation attributes, and linked error messages.

By the end of this module, you should be able to:

- Pair every form control with an explicit \`<label>\`.
- Choose appropriate HTML5 input types (\`email\`, \`tel\`, \`number\`, \`date\`).
- Apply built-in validation attributes (\`required\`, \`pattern\`, \`min\`, \`max\`, \`minlength\`).
- Group radio buttons and checkboxes using \`<fieldset>\` and \`<legend>\`.
- Link accessible error messages with \`aria-describedby\` and \`aria-invalid\`.
- Distinguish between \`GET\` and \`POST\` submission methods.

---

### 7.2 Explicit Label Association

Every input must have an accessible label. The \`for\` attribute on the \`<label>\` must match the \`id\` attribute of the target control:

\`\`\`html
<!-- Explicit label association (Preferred) -->
<label for="user-email">Email Address</label>
<input type="email" id="user-email" name="email" required autocomplete="email">

<!-- Implicit label association -->
<label>
  Password
  <input type="password" name="password" required>
</label>
\`\`\`

Clicking a label moves focus to its linked input, improving usability on mobile screens.

---

### 7.3 Grouping with \`<fieldset>\` and \`<legend>\`

Related controls (especially radio buttons and checkbox groups) should be grouped inside a \`<fieldset>\` with a \`<legend>\`:

\`\`\`html
<fieldset>
  <legend>Select Target Career Track</legend>

  <label>
    <input type="radio" name="track" value="frontend" required>
    Frontend Engineering
  </label>

  <label>
    <input type="radio" name="track" value="backend">
    Backend Systems
  </label>

  <label>
    <input type="radio" name="track" value="fullstack">
    Full-Stack Development
  </label>
</fieldset>
\`\`\`

---

### 7.4 HTML5 Input Types and Validation Attributes

\`\`\`html
<form action="/api/register" method="POST">
  <!-- Email validation -->
  <label for="email">Work Email</label>
  <input type="email" id="email" name="email" required autocomplete="email">

  <!-- Regex pattern for 10-digit phone number -->
  <label for="phone">Phone Number</label>
  <input
    type="tel"
    id="phone"
    name="phone"
    pattern="[0-9]{10}"
    title="Please enter a 10-digit mobile number"
    required
  >

  <!-- Number limits -->
  <label for="experience">Years of Experience</label>
  <input type="number" id="experience" name="experience" min="0" max="40" required>

  <!-- Textarea with length limits -->
  <label for="bio">Professional Summary</label>
  <textarea id="bio" name="bio" rows="4" minlength="20" maxlength="500" required></textarea>

  <button type="submit">Submit Application</button>
</form>
\`\`\`

---

### 7.5 Accessible Error Linking with ARIA

\`\`\`html
<label for="signup-email">Email Address</label>
<input
  type="email"
  id="signup-email"
  name="email"
  required
  aria-describedby="email-error-msg"
  aria-invalid="true"
>

<p id="email-error-msg" class="error" role="alert">
  Please enter a valid company email address.
</p>
\`\`\`

- \`aria-describedby\`: Tells screen readers to read the error message when the input is focused.
- \`aria-invalid="true"\`: Announces to assistive technology that the field contains an invalid value.

---

### 7.6 \`GET\` versus \`POST\` Methods

- **\`GET\`**: Appends form data to the URL as query parameters (\`?q=search\`). Suitable for search, filtering, and idempotent queries that can be bookmarked. Never use for passwords or sensitive data.
- **\`POST\`**: Sends form data in the HTTP request body. Suitable for creating accounts, payments, and data modifications.

---

### 7.7 Practice Exercises

1. Build a user registration form with validation for name, email, 10-digit phone number, and password.
2. Group radio options inside a \`<fieldset>\` with a \`<legend>\`.
3. Add a file upload input for resumes with \`accept=".pdf,.docx"\`.
4. Connect an accessible error message to an input using \`aria-describedby\`.

---

### 7.8 Module Recap

In this module, you learned:

- Every form control needs an explicit \`<label for="id">\`.
- \`<fieldset>\` and \`<legend>\` group radio and checkbox options.
- Built-in HTML5 validation attributes (\`required\`, \`pattern\`, \`min\`, \`max\`) reduce reliance on custom JavaScript.
- \`aria-describedby\` links error messages directly to form inputs.`,
    quiz: [
      {
        q: "How does an explicit <label> link to its corresponding <input>?",
        options: [
          "The label's 'for' attribute matches the input's 'id' attribute",
          "The label's 'name' matches the input's 'name'",
          "Through CSS selectors only",
          "Using aria-label only",
        ],
        answer: 0,
        explanation: "The 'for' attribute of the label references the unique 'id' of the input.",
      },
      {
        q: "Which elements are required to group related radio buttons accessibly?",
        options: ["<div> and <span>", "<fieldset> and <legend>", "<group> and <title>", "<section> and <h2>"],
        answer: 1,
        explanation: "<fieldset> groups the options and <legend> provides an accessible caption for the group.",
      },
      {
        q: "What ARIA attribute links a form input to its error message text?",
        options: ["aria-label", "aria-labelledby", "aria-describedby", "aria-controls"],
        answer: 2,
        explanation:
          "aria-describedby points to the id of helper or error text so screen readers read it when the input is focused.",
      },
      {
        q: "Why should sensitive form submissions (passwords, logins) always use method='POST'?",
        options: [
          "GET is deprecated",
          "GET exposes form inputs in the URL query string, browser history, and server logs",
          "POST is faster",
          "GET only works with numbers",
        ],
        answer: 1,
        explanation:
          "GET places parameters directly in the URL query string, exposing sensitive credentials in history and access logs.",
      },
      {
        q: "What does the 'autocomplete' attribute on inputs improve?",
        options: [
          "Server response speed",
          "Browser autofill accuracy and mobile user experience",
          "Database query indexing",
          "CSS layout rendering",
        ],
        answer: 1,
        explanation:
          "Standard autocomplete tokens (e.g. 'email', 'new-password') allow browsers and password managers to fill forms accurately.",
      },
    ],
    drill: [
      "Build a form with explicit label associations for all inputs.",
      "Group a radio button list using fieldset and legend.",
      "Add pattern validation for a 10-digit phone number.",
      "Link an error message to an input using aria-describedby and aria-invalid.",
      "Explain the difference between GET and POST in 60 seconds.",
    ],
  },
  {
    id: "html-m8",
    number: 8,
    title: "Module 8: Accessibility Fundamentals, Keyboard Navigation, and ARIA",
    emoji: "♿",
    summary: "Module 8: Accessibility Fundamentals, Keyboard Navigation, and ARIA",
    content: `## Module 8: Accessibility Fundamentals, Keyboard Navigation, and ARIA

### 8.1 Module Overview

Web accessibility (a11y) ensures that websites are usable by everyone, including people with auditory, cognitive, physical, neurological, and visual disabilities. The golden rule of accessibility is: **Use semantic HTML elements first.** WAI-ARIA should only supplement HTML when native elements cannot express the needed interaction.

By the end of this module, you should be able to:

- Understand WCAG principles (Perceivable, Operable, Understandable, Robust).
- Maintain keyboard navigation (\`Tab\`, \`Enter\`, \`Space\`, arrows).
- Understand the first rule of ARIA.
- Use key ARIA attributes (\`aria-label\`, \`aria-labelledby\`, \`aria-describedby\`, \`aria-expanded\`, \`aria-hidden\`, \`aria-live\`).
- Avoid creating inaccessible fake buttons with \`<div>\`.

---

### 8.2 The First Rule of ARIA

> **"If you can use a native HTML element or attribute with the semantics and behavior you require already built in, then do so instead of re-purposing an element and adding ARIA."** — W3C WAI

Native elements like \`<button>\`, \`<a>\`, \`<input>\`, and \`<select>\` already have keyboard focus, role identification, and keyboard activation behavior built in:

\`\`\`html
<!-- Bad: Fake div button (inaccessible without custom tabindex & JS keys) -->
<div class="btn" onclick="submitOrder()">Submit</div>

<!-- Good: Native button with built-in accessibility -->
<button type="button" onclick="submitOrder()">Submit</button>
\`\`\`

---

### 8.3 Keyboard Accessibility

Every interactive control must be operable using a keyboard alone:
- **\`Tab\`**: Moves focus to the next interactive control.
- **\`Shift + Tab\`**: Moves focus to the previous interactive control.
- **\`Enter\`**: Activates links and buttons.
- **\`Space\`**: Activates buttons and toggles checkboxes.
- **Arrow keys**: Navigates radio buttons, tabs, and select dropdowns.

Never remove focus outlines (\`outline: none\`) in CSS without providing a clear, high-contrast custom alternative.

---

### 8.4 Essential ARIA Attributes

**1. \`aria-label\` (Provides an invisible text label)**

\`\`\`html
<!-- Icon-only button with accessible name -->
<button aria-label="Close modal dialog">
  <svg aria-hidden="true">...</svg>
</button>
\`\`\`

**2. \`aria-labelledby\` (References another element's visible text)**

\`\`\`html
<h2 id="billing-title">Billing Address</h2>
<section aria-labelledby="billing-title">...</section>
\`\`\`

**3. \`aria-expanded\` (Communicates collapsed/expanded state)**

\`\`\`html
<button aria-expanded="false" aria-controls="mobile-menu">
  Menu
</button>
\`\`\`

**4. \`aria-hidden="true"\` (Hides decorative content from screen readers)**

\`\`\`html
<button>
  <span aria-hidden="true">★</span> Add to Favorites
</button>
\`\`\`

**5. \`aria-live\` (Announces dynamic updates)**

\`\`\`html
<!-- Announces updates politely when the user is idle -->
<div aria-live="polite" role="status">
  3 new messages received.
</div>
\`\`\`

---

### 8.5 Practice Exercises

1. Replace an inaccessible \`div\`-based click handler with a native \`<button>\`.
2. Add \`aria-label\` to an icon-only search button.
3. Build a collapsible accordion toggle using \`aria-expanded\` and \`aria-controls\`.
4. Create an \`aria-live="polite"\` notification container for dynamic updates.

---

### 8.6 Module Recap

In this module, you learned:

- Always prefer semantic HTML elements over custom ARIA widgets.
- Interactive controls must support keyboard navigation (\`Tab\`, \`Enter\`, \`Space\`).
- \`aria-label\` names controls lacking visible text; \`aria-labelledby\` points to existing text.
- \`aria-live\` announces dynamic updates without requiring a page reload.`,
    quiz: [
      {
        q: "What is the First Rule of ARIA?",
        options: [
          "Use ARIA on every HTML element",
          "Prefer native semantic HTML elements over ARIA whenever possible",
          "Always hide images with ARIA",
          "ARIA replaces CSS",
        ],
        answer: 1,
        explanation:
          "The First Rule of ARIA states that native HTML elements should always be preferred over custom ARIA overrides.",
      },
      {
        q: "Why is a <div onclick='...'> problematic for accessibility?",
        options: [
          "It fails to compile",
          "It cannot receive keyboard Tab focus and does not respond to Enter or Space keys automatically",
          "It is hidden by browsers",
          "It breaks CSS",
        ],
        answer: 1,
        explanation: "A plain div cannot receive keyboard focus or keyboard activation events by default.",
      },
      {
        q: "What does aria-hidden='true' do?",
        options: [
          "Hides the element visually from the screen",
          "Hides the element from assistive screen readers while keeping it visible on screen",
          "Disables user clicks",
          "Deletes the element from the DOM",
        ],
        answer: 1,
        explanation:
          "aria-hidden='true' removes an element from the accessibility tree while keeping it visible on screen.",
      },
      {
        q: "Which attribute announces dynamic asynchronous notifications to screen reader users?",
        options: ["aria-live", "aria-notify", "aria-dynamic", "aria-speak"],
        answer: 0,
        explanation: "aria-live ('polite' or 'assertive') informs screen readers to announce dynamic content changes.",
      },
      {
        q: "What does aria-expanded='false' indicate on an accordion toggle button?",
        options: [
          "The target panel is currently collapsed",
          "The button is disabled",
          "The panel is currently visible",
          "The page is reloading",
        ],
        answer: 0,
        explanation: "aria-expanded='false' communicates that the controlled content is currently collapsed.",
      },
    ],
    drill: [
      "Audit a page for keyboard tab focus navigation.",
      "Add aria-label to an icon-only button.",
      "Set up an accordion button with aria-expanded and aria-controls.",
      "Build a polite notification banner using aria-live='polite'.",
      "Explain the First Rule of ARIA in 60 seconds.",
    ],
  },
  {
    id: "html-m9",
    number: 9,
    title: "Module 9: SEO Architecture, Core Web Vitals, and Performance",
    emoji: "🔍",
    summary: "Module 9: SEO Architecture, Core Web Vitals, and Performance",
    content: `## Module 9: SEO Architecture, Core Web Vitals, and Performance

### 9.1 Module Overview

Search Engine Optimization (SEO) begins with clean, semantic HTML. Search engine crawlers parse HTML to index content, understand topical hierarchy, and assess page performance. This module covers SEO metadata, canonical URLs, preloading, script execution strategies, and reducing Cumulative Layout Shift (CLS).

By the end of this module, you should be able to:

- Structure on-page SEO signals (headings, metadata, canonical links).
- Prevent duplicate content issues using \`<link rel="canonical">\`.
- Preload critical fonts and hero assets.
- Optimize script loading using \`defer\`, \`async\`, and \`type="module"\`.
- Mitigate Cumulative Layout Shift (CLS) through aspect-ratio sizing.

---

### 9.2 On-Page SEO Architecture

\`\`\`html
<!-- Primary Title: 50-60 characters, brand at end -->
<title>Frontend Interview Preparation Sheet | CodeStudio</title>

<!-- Meta Description: 150-160 characters, clear call to action -->
<meta name="description" content="Prepare for tech placements with comprehensive HTML5, CSS3, JavaScript, and React practice sheets.">

<!-- Canonical Link: Resolves duplicate URL parameters -->
<link rel="canonical" href="https://codestudio.pro/courses/frontend">
\`\`\`

**Heading Hierarchy for SEO**

- One descriptive \`<h1>\` containing primary target keywords.
- Logical \`<h2>\` and \`<h3>\` section headings.
- Descriptive link text (anchor text) instead of generic phrases.

---

### 9.3 Resource Hints: Preload, Prefetch, and Preconnect

\`\`\`html
<!-- Preconnect to external third-party origins (e.g. Google Fonts) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

<!-- Preload critical hero assets needed immediately on initial render -->
<link rel="preload" href="/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/images/hero.webp" as="image">

<!-- Prefetch resources likely needed for the NEXT page navigation -->
<link rel="prefetch" href="/courses/react.html">
\`\`\`

---

### 9.4 Script Loading Strategies

\`\`\`text
1. Default:  <script src="app.js">
   Parsing: [ HTML Parse ] -------- PAUSED -------- [ HTML Parse ]
   Network:                [ Download ] [ Execute ]

2. defer:    <script src="app.js" defer>
   Parsing: [ HTML Parse ................................ ]
   Network: [ Download ................ ]                   [ Execute ]

3. async:    <script src="app.js" async>
   Parsing: [ HTML Parse ] -------- PAUSED -------- [ HTML Parse ]
   Network: [ Download ]                [ Execute ]
\`\`\`

- Use \`defer\` for scripts that touch the DOM or depend on other scripts.
- Use \`async\` for independent scripts like analytics or ads.

---

### 9.5 Core Web Vitals and HTML

- **LCP (Largest Contentful Paint)**: Do **not** lazy-load your primary hero banner image. Preload it.
- **CLS (Cumulative Layout Shift)**: Always provide explicit \`width\` and \`height\` on images and videos so browsers reserve layout space before downloading.

---

### 9.6 Practice Exercises

1. Set up canonical tags and Open Graph metadata for a blog post.
2. Preload a web font using \`<link rel="preload">\` with appropriate \`crossorigin\` attributes.
3. Compare page load waterfall charts between standard, \`defer\`, and \`async\` scripts.
4. Eliminate layout shifts by adding \`width\` and \`height\` attributes to images.

---

### 9.7 Module Recap

In this module, you learned:

- Headings, title tags, and descriptions form the foundation of on-page SEO.
- Canonical links resolve duplicate URL issues.
- Resource hints (\`preload\`, \`preconnect\`) speed up critical resource discovery.
- \`defer\` downloads in parallel and preserves execution order after HTML parsing.
- Explicit image dimensions protect against layout shifts (CLS).`,
    quiz: [
      {
        q: "What does <link rel='canonical'> prevent in SEO?",
        options: [
          "Cross-Site Scripting",
          "Search engines indexing duplicate content across multiple URLs",
          "Slow page load times",
          "Missing CSS files",
        ],
        answer: 1,
        explanation:
          "Canonical tags designate the authoritative URL for a page, preventing duplicate-content ranking penalties.",
      },
      {
        q: "Why should you avoid adding loading='lazy' to the primary above-the-fold hero image?",
        options: [
          "It causes the image to blur",
          "It delays the Largest Contentful Paint (LCP) metric, hurting performance scores",
          "Browsers throw an error",
          "It breaks the aspect ratio",
        ],
        answer: 1,
        explanation:
          "Lazy-loading the hero image delays its download, hurting the Largest Contentful Paint (LCP) Core Web Vital score.",
      },
      {
        q: "What does <link rel='preload'> tell the browser?",
        options: [
          "Download the resource in the background for the next page",
          "Fetch this critical resource immediately because it is needed on the current page",
          "Cache this permanently",
          "Delete this resource",
        ],
        answer: 1,
        explanation: "rel='preload' forces early fetching of critical assets needed for the current page render.",
      },
      {
        q: "How does 'defer' differ from 'async' for script loading?",
        options: [
          "defer executes after the HTML document is parsed and preserves script order; async executes as soon as downloaded and order is not guaranteed",
          "defer is for CSS only",
          "async preserves order; defer does not",
          "There is no difference",
        ],
        answer: 0,
        explanation:
          "defer guarantees execution after document parsing in script order; async executes immediately upon download.",
      },
      {
        q: "What metric is improved by adding explicit width and height attributes to images?",
        options: [
          "FID (First Input Delay)",
          "CLS (Cumulative Layout Shift)",
          "TTFB (Time to First Byte)",
          "DNS lookup time",
        ],
        answer: 1,
        explanation:
          "Specifying width and height allows browsers to reserve layout space and eliminates Cumulative Layout Shift.",
      },
    ],
    drill: [
      "Add canonical and Open Graph metadata to a template.",
      "Preload a critical font using rel='preload'.",
      "Assign explicit width and height attributes to all images to prevent CLS.",
      "Compare defer vs async script loading in DevTools.",
      "Explain the impact of HTML on Core Web Vitals in 60 seconds.",
    ],
  },
  {
    id: "html-m10",
    number: 10,
    title: "Module 10: The DOM Tree and Browser Rendering Pipeline",
    emoji: "🌳",
    summary: "Module 10: The DOM Tree and Browser Rendering Pipeline",
    content: `## Module 10: The DOM Tree and Browser Rendering Pipeline

### 10.1 Module Overview

When a browser loads an HTML document, it transforms raw bytes into the Document Object Model (DOM) tree. Understanding how HTML parsing works, how CSSOM is formed, and how the Render Tree creates layout and paint phases helps you write performant code and troubleshoot rendering bottlenecks.

By the end of this module, you should be able to:

- Diagram the critical browser rendering path (HTML -> DOM -> CSSOM -> Render Tree -> Layout -> Paint).
- Differentiate between DOM nodes, element nodes, and text nodes.
- Explain parser-blocking behavior caused by synchronous scripts.
- Understand parent, child, and sibling relationships in the DOM.

---

### 10.2 The Critical Rendering Path

\`\`\`text
1. HTML Bytes  --> Tokenizer --> DOM Tree
2. CSS Bytes   --> Tokenizer --> CSSOM Tree
3. DOM + CSSOM Combine        --> Render Tree (Visible nodes only)
4. Layout Phase               --> Computes exact geometry and coordinates (Box Model)
5. Paint Phase                --> Converts vectors into pixels on screen
6. Composite Phase            --> Draws layers to screen GPU
\`\`\`

---

### 10.3 The DOM Tree Hierarchy

\`\`\`html
<ul id="skills">
  <li>HTML</li>
  <li>CSS</li>
</ul>
\`\`\`

\`\`\`text
              document
                 |
               <html>
                 |
               <body>
                 |
          <ul id="skills">       <-- Parent
            /          \
          <li>        <li>       <-- Children (and Siblings)
           |           |
        "HTML"       "CSS"       <-- Text Nodes
\`\`\`

- **Node**: Base interface for all items in the tree.
- **Element Node**: An HTML tag representation (e.g. \`HTMLUListElement\`).
- **Text Node**: The literal text content inside elements.

---

### 10.4 Parser-Blocking Scripts

When the HTML parser encounters a standard synchronous \`<script src="app.js">\` tag:

1. HTML parsing **halts immediately**.
2. The network downloads the script.
3. The JavaScript engine executes the script.
4. Only then does HTML parsing resume.

This is why \`defer\` or placing scripts at the end of \`<body>\` is essential to avoid white-screen rendering blocks.

---

### 10.5 Practice Exercises

1. Trace DOM tree node relationships using \`element.parentNode\`, \`element.children\`, and \`element.nextElementSibling\`.
2. Observe how an inline synchronous script in \`<head>\` blocks rendering of subsequent body elements.
3. Inspect the DOM tree versus rendered elements in browser DevTools Elements panel.
4. Use JavaScript to query an element by ID and update its text content.

---

### 10.6 Module Recap

In this module, you learned:

- How browsers parse HTML into the DOM tree and combine it with CSSOM into the Render Tree.
- The difference between DOM element nodes and text nodes.
- Why synchronous scripts block the HTML parser.
- How DOM hierarchy forms the backbone for JavaScript manipulation.`,
    quiz: [
      {
        q: "What is the Document Object Model (DOM)?",
        options: [
          "A stylesheet language",
          "The browser's in-memory tree representation of an HTML document accessible via JavaScript",
          "A server-side database",
          "A graphic design tool",
        ],
        answer: 1,
        explanation:
          "The DOM is the object-oriented representation of the web page that can be modified with JavaScript.",
      },
      {
        q: "What occurs during the browser's Layout (Reflow) stage?",
        options: [
          "JavaScript is compiled",
          "The browser calculates the exact size and position of every visible element",
          "HTML bytes are fetched from the server",
          "Cookies are sent",
        ],
        answer: 1,
        explanation: "Layout computes the geometric dimensions and screen coordinates for each box in the render tree.",
      },
      {
        q: "Why are synchronous scripts in the <head> called 'parser-blocking'?",
        options: [
          "They delete the CSSOM",
          "HTML parsing pauses while the script is downloaded and executed",
          "They cause syntax errors",
          "They disable mouse clicks",
        ],
        answer: 1,
        explanation: "The browser stops parsing HTML until the synchronous script finishes downloading and running.",
      },
      {
        q: "What does the Render Tree consist of?",
        options: [
          "The complete DOM tree, including <head> and hidden elements",
          "Only elements that are visible on the page, paired with their computed CSSOM styles",
          "Only image tags",
          "JavaScript functions",
        ],
        answer: 1,
        explanation:
          "The Render Tree includes only visible nodes (excluding <head>, display: none, etc.) along with computed styles.",
      },
      {
        q: "What is the relationship between two <li> elements inside the same <ul>?",
        options: ["Parent and child", "Siblings", "Ancestor and descendant", "Unrelated"],
        answer: 1,
        explanation: "Elements sharing the same direct parent are siblings in the DOM tree.",
      },
    ],
    drill: [
      "Diagram the Critical Rendering Path from bytes to paint.",
      "Inspect the DOM tree of a live website in Chrome DevTools.",
      "Access an element's parentNode and children via the console.",
      "Demonstrate parser blocking using an intentional delay script.",
      "Explain the Critical Rendering Path in 60 seconds.",
    ],
  },
  {
    id: "html-m11",
    number: 11,
    title: "Module 11: Modern HTML5 Elements – dialog, details, template, and data-*",
    emoji: "📱",
    summary: "Module 11: Modern HTML5 Elements – dialog, details, template, and data-*",
    content: `## Module 11: Modern HTML5 Elements – dialog, details, template, and data-*

### 11.1 Module Overview

HTML5 includes interactive built-in elements that historically required custom JavaScript libraries: native accordions with \`<details>\` and \`<summary>\`, modal dialogs with \`<dialog>\`, client-side templating with \`<template>\`, and custom attributes with \`data-*\`.

By the end of this module, you should be able to:

- Build native disclosure widgets (accordions/FAQs) with \`<details>\` and \`<summary>\`.
- Implement accessible modal dialogs with the native \`<dialog>\` element.
- Define inert client-side DOM templates with \`<template>\`.
- Store and read custom data using \`data-*\` attributes and the \`dataset\` API.

---

### 11.2 Native Disclosure Accordions: \`<details>\` and \`<summary>\`

Creates an interactive show/hide disclosure widget without any JavaScript:

\`\`\`html
<details>
  <summary>What topics are covered in the placement roadmap?</summary>
  <p>The roadmap covers DSA in C++/Java, System Design, Operating Systems, DBMS, and Web Development.</p>
</details>

<details open>
  <summary>Is this course suitable for beginners?</summary>
  <p>Yes, all topics begin from foundational concepts before advancing to interview-level problems.</p>
</details>
\`\`\`

The \`open\` attribute expands the item by default.

---

### 11.3 Accessible Native Modals: The \`<dialog>\` Element

The \`<dialog>\` element provides built-in accessibility, backdrop styling, and focus-trapping out of the box:

\`\`\`html
<button id="open-btn">Open Terms Modal</button>

<dialog id="terms-dialog">
  <h2>Terms & Conditions</h2>
  <p>Please review our placement enrollment terms.</p>

  <form method="dialog">
    <button value="cancel">Close</button>
  </form>
</dialog>
\`\`\`

\`\`\`javascript
const dialog = document.querySelector("#terms-dialog");
const openBtn = document.querySelector("#open-btn");

// Opens as a modal with backdrop and automatic focus trapping
openBtn.addEventListener("click", () => dialog.showModal());

// Pressing the Escape key automatically closes showModal() dialogs!
\`\`\`

---

### 11.4 Inert Reusable Content: The \`<template>\` Element

The \`<template>\` element holds client-side markup that is **inert**: it is not parsed into the active DOM, does not render, and does not load contained images until cloned with JavaScript:

\`\`\`html
<template id="course-card-template">
  <article class="card">
    <h3 class="card-title"></h3>
    <p class="card-desc"></p>
  </article>
</template>
\`\`\`

\`\`\`javascript
const template = document.querySelector("#course-card-template");
const clone = template.content.cloneNode(true);

clone.querySelector(".card-title").textContent = "React 19 Mastery";
clone.querySelector(".card-desc").textContent = "Build modern web apps.";
document.body.appendChild(clone);
\`\`\`

---

### 11.5 Custom Metadata: \`data-*\` Attributes

Attach custom metadata to elements for access via CSS or JavaScript without affecting presentation:

\`\`\`html
<button
  class="enroll-btn"
  data-course-id="101"
  data-category="frontend"
  data-is-active="true"
>
  Enroll Now
</button>
\`\`\`

\`\`\`javascript
const btn = document.querySelector(".enroll-btn");

// Read via the dataset API (kebab-case converts to camelCase)
console.log(btn.dataset.courseId); // "101"
console.log(btn.dataset.category); // "frontend"

// Modify
btn.dataset.category = "fullstack";
\`\`\`

---

### 11.6 Practice Exercises

1. Build an FAQ accordion containing 3 items using \`<details>\` and \`<summary>\`.
2. Implement a modal dialog with \`<dialog>\` that opens via \`dialog.showModal()\` and closes with a button or Escape key.
3. Clone and populate a card using \`<template>\` and \`cloneNode(true)\`.
4. Read and log data attributes using the JavaScript \`dataset\` API.

---

### 11.7 Module Recap

In this module, you learned:

- \`<details>\` and \`<summary>\` provide native, accessible disclosure widgets without JavaScript.
- \`<dialog>\` provides built-in focus trapping, Escape key support, and modal backdrops.
- \`<template>\` holds inert markup for client-side cloning.
- \`data-*\` attributes store custom metadata accessible via \`element.dataset\`.`,
    quiz: [
      {
        q: "Which element provides built-in show/hide accordion functionality without JavaScript?",
        options: ["<accordion>", "<details> and <summary>", "<toggle>", "<collapse>"],
        answer: 1,
        explanation: "<details> paired with <summary> provides a native, accessible show/hide disclosure widget.",
      },
      {
        q: "What JavaScript method opens a <dialog> element as a modal with a backdrop and focus trapping?",
        options: ["dialog.open()", "dialog.show()", "dialog.showModal()", "dialog.display()"],
        answer: 2,
        explanation:
          "dialog.showModal() opens the dialog as an accessible modal with an overlay backdrop and keyboard focus trapping.",
      },
      {
        q: "What happens to images and scripts placed inside a <template> element on page load?",
        options: [
          "They download and execute immediately",
          "They are inert: images do not download and scripts do not run until cloned into the DOM",
          "They cause a syntax error",
          "They render at the bottom of the body",
        ],
        answer: 1,
        explanation:
          "The content of a <template> is inert until cloned and inserted into the active document with JavaScript.",
      },
      {
        q: "How is an attribute 'data-user-id=\"42\"' accessed in JavaScript?",
        options: ["element.dataUserId", "element.dataset.userId", "element.get('data-user-id')", "element.userId"],
        answer: 1,
        explanation:
          "The dataset property converts kebab-cased data-* attributes into camelCased properties (dataset.userId).",
      },
      {
        q: "What key automatically closes a modal opened via dialog.showModal()?",
        options: ["Enter", "Space", "Escape", "Tab"],
        answer: 2,
        explanation:
          "The browser automatically handles pressing the Escape key to close modal dialogs opened with showModal().",
      },
    ],
    drill: [
      "Build an interactive FAQ accordion using details and summary.",
      "Create a native modal dialog and trigger it with dialog.showModal().",
      "Clone and populate a template element using JavaScript.",
      "Read and update data attributes using element.dataset.",
      "Explain the template element in 60 seconds.",
    ],
  },
  {
    id: "html-m12",
    number: 12,
    title: "Module 12: HTML5 Interview Questions – Part 1 (Q1–Q20)",
    emoji: "❓",
    summary: "Module 12: HTML5 Interview Questions – Part 1 (Q1–Q20)",
    content: `## Module 12: HTML5 Interview Questions – Part 1 (Q1–Q20)

### 12.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is HTML and what is its role in web development?

HTML (HyperText Markup Language) defines the structure and meaning of web content. It works alongside CSS (which handles visual styling and layout) and JavaScript (which provides behavior and interactivity).

**Interview-ready answer**

HTML provides the structural skeleton and semantic meaning of every web page. It defines headings, paragraphs, links, images, forms, tables, media, and landmarks that form the DOM for CSS styling and JavaScript interaction.

---

### Q2. What is the difference between HTML, CSS, and JavaScript?

- **HTML**: Structure and semantics (\`<button>Enroll</button>\`).
- **CSS**: Presentation, styling, and responsiveness (\`.btn { background: blue; }\`).
- **JavaScript**: Behavior and logic (\`btn.addEventListener('click', ...)\`).

---

### Q3. What is semantic HTML?

Semantic HTML means using elements that clearly describe their meaning to both the browser and the developer (e.g. \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<aside>\`, \`<footer>\`) rather than generic \`<div>\` and \`<span>\` tags. It enhances accessibility, SEO, and maintainability.

---

### Q4. What is the difference between <section>, <article>, and <div>?

- **\`<article>\`**: Self-contained content that makes sense independently (e.g. blog post, card, news article).
- **\`<section>\`**: Thematic grouping of content, typically introduced by a heading.
- **\`<div>\`**: Generic container with no semantic meaning, used solely as a styling or layout wrapper.

---

### Q5. What is the difference between <header>, <h1>, and <head>?

- **\`<head>\`**: Container for non-visible page metadata, stylesheets, and scripts.
- **\`<header>\`**: Visible container for introductory content or navigation at the page or section level.
- **\`<h1>\`**: The primary top-level heading text of the document.

---

### Q6. What is the purpose of <!DOCTYPE html>?

It instructs the browser to render the page in **Standards Mode**. Without it, browsers fall back into **Quirks Mode**, emulating legacy browser bugs and producing inconsistent layouts.

---

### Q7. What is the viewport meta tag?

\`<meta name="viewport" content="width=device-width, initial-scale=1.0">\` ensures mobile devices render the page matching their physical screen width with a 1:1 initial zoom ratio, which is essential for responsive design.

---

### Q8. What is the difference between block-level and inline elements?

Block elements start on a new line and expand to the full width of their container by default (\`<div>\`, \`<p>\`, \`<h1>\`). Inline elements flow within the current text line, consuming only the width required by their content (\`<span>\`, \`<a>\`, \`<strong>\`).

---

### Q9. What is the difference between <div> and <span>?

\`<div>\` is a generic block-level container. \`<span>\` is a generic inline container. Neither carries any semantic meaning.

---

### Q10. What is the difference between <strong> and <b>?

\`<strong>\` indicates strong semantic importance or urgency and is announced accordingly by screen readers. \`<b>\` styles text in bold visually without adding semantic weight.

---

### Q11. What is the difference between <em> and <i>?

\`<em>\` indicates stressed emphasis that alters the meaning of a sentence. \`<i>\` represents text set off in an alternate voice or technical term without adding emphasis.

---

### Q12. What is the difference between id and class?

- **\`id\`**: Must be unique within the entire document. Used for unique element identification, anchor jump links, and label associations.
- **\`class\`**: Can be reused across multiple elements to apply shared styles.

---

### Q13. Compare absolute, relative, and root-relative URLs.

- **Absolute**: \`https://codestudio.pro/dsa\` (includes protocol and domain).
- **Relative**: \`dsa.html\` (relative to the current folder).
- **Root-relative**: \`/dsa\` (relative to the website's root domain).

---

### Q14. What is the purpose of alt text on images?

The \`alt\` attribute provides a text alternative for users who cannot see the image (screen reader users) or when the image fails to load. Decorative images should have an empty \`alt=""\` attribute so they are skipped by screen readers.

---

### Q15. What is the difference between <img>, <figure>, and <picture>?

- **\`<img>\`**: Displays an image.
- **\`<figure>\`**: Groups an image or illustration with an optional \`<figcaption>\`.
- **\`<picture>\`**: Provides multiple image sources for art direction and format fallbacks (AVIF, WebP, JPEG).

---

### Q16. What is lazy loading on images?

\`loading="lazy"\` instructs the browser to defer downloading images until they approach the viewport, improving initial page load time and saving bandwidth.

---

### Q17. What is the difference between <audio> and <video>?

\`<audio>\` plays audio files. \`<video>\` plays video streams and supports subtitles (\`<track>\`), poster images, and custom sizing.

---

### Q18. What is an iframe?

An \`<iframe>\` embeds another HTML document inside the current page. For accessibility, every iframe requires a descriptive \`title\` attribute.

---

### Q19. What are the core table elements?

\`<table>\` wraps tabular data, \`<caption>\` provides a title, \`<tr>\` creates rows, \`<th>\` defines header cells, and \`<td>\` holds data cells.

---

### Q20. What is the scope attribute in tables?

\`<th scope="col">\` and \`<th scope="row">\` tell screen readers whether a header cell applies to a column or a row, ensuring accessible tabular data navigation.

---

### 12.2 Part 1 Recap

You have completed the first 20 HTML5 interview questions, covering fundamentals, document structure, semantic layout, text semantics, media, and tables. Continue to Part 2 for questions on forms, validation, accessibility, ARIA, and performance.`,
    quiz: [
      {
        q: "What does semantic HTML improve most directly?",
        options: [
          "Page rendering speed only",
          "Accessibility (screen readers), SEO indexing, and code maintainability",
          "Server database queries",
          "JavaScript execution speed",
        ],
        answer: 1,
        explanation:
          "Semantic HTML clearly defines document meaning, directly benefiting assistive technology and search engines.",
      },
      {
        q: "What occurs if an image is purely decorative and alt='' is provided?",
        options: [
          "The browser deletes the image",
          "Screen readers skip the image cleanly without announcing it",
          "The browser throws an error",
          "A broken image icon appears",
        ],
        answer: 1,
        explanation:
          "An empty alt='' attribute explicitly informs screen readers that the image has no informative content and can be skipped.",
      },
      {
        q: "Which element wraps an image alongside an explanatory caption?",
        options: ["<div>", "<figure> and <figcaption>", "<picture>", "<section>"],
        answer: 1,
        explanation: "<figure> wraps media and <figcaption> provides its caption.",
      },
      {
        q: "What does loading='lazy' do when added to an <img> tag?",
        options: [
          "Reduces image size by 50%",
          "Defers loading of off-screen images until scrolled near the viewport",
          "Disables image clicks",
          "Converts image to WebP",
        ],
        answer: 1,
        explanation: "Native lazy loading defers off-screen image requests until the user scrolls close to them.",
      },
      {
        q: "What attribute links a <th> header to an entire horizontal row?",
        options: ["scope='row'", "scope='col'", "row='true'", "span='row'"],
        answer: 0,
        explanation:
          "scope='row' defines the header cell as the header for all subsequent cells in that horizontal row.",
      },
    ],
    drill: [
      "Explain semantic HTML vs div soup in 60 seconds.",
      "Demonstrate the difference between strong and b in code.",
      "Configure an accessible table with caption, thead, tbody, and scope attributes.",
      "Add alt text to informative vs decorative images.",
      "Review Questions Q1–Q20 out loud.",
    ],
  },
  {
    id: "html-m13",
    number: 13,
    title: "Module 13: HTML5 Interview Questions – Part 2 (Q21–Q40)",
    emoji: "🏆",
    summary: "Module 13: HTML5 Interview Questions – Part 2 (Q21–Q40)",
    content: `## Module 13: HTML5 Interview Questions – Part 2 (Q21–Q40)

### 13.1 Overview

Part 2 covers forms, validation, accessibility, ARIA, browser rendering, script loading, and career-oriented resume positioning.

---

### Q21. What is a form in HTML?

A \`<form>\` collects user input through controls (inputs, textareas, selects, checkboxes) and submits that data to a server endpoint.

---

### Q22. What is the difference between method="GET" and method="POST"?

- **\`GET\`**: Appends form data to the URL query string (\`?key=val\`). Used for searches and read-only queries that can be bookmarked.
- **\`POST\`**: Transmits form data inside the HTTP request body. Used for authentication, file uploads, and state-altering data modifications.

---

### Q23. What is the difference between name and id in form controls?

- **\`id\`**: Uniquely identifies the element within the client-side DOM (used by labels and CSS).
- **\`name\`**: Defines the data key sent to the backend server upon submission.

---

### Q24. Why are labels critical in forms?

\`<label for="id">\` associates descriptive text with an input. Screen readers announce the label when the input is focused, and clicking the label focuses the input.

---

### Q25. What is the difference between required and aria-required?

Use native HTML5 \`required\` for standard form controls to enable built-in browser validation. Use \`aria-required="true"\` only on custom, non-native widgets where native attributes cannot be used.

---

### Q26. What is the difference between disabled and readonly?

- **\`disabled\`**: Input cannot be focused or edited, looks visually dimmed, and is **not submitted** with the form.
- **\`readonly\`**: Input cannot be edited, looks normal, can receive focus, and **is submitted** with the form.

---

### Q27. What is the difference between <button> and <a>?

Use \`<button>\` for actions on the current page (submitting forms, opening dialogs). Use \`<a>\` for navigating to a new URL or page section. Never use \`<a>\` for button actions.

---

### Q28. What is the autocomplete attribute?

\`autocomplete\` helps browsers and password managers autofill common user details accurately (e.g. \`autocomplete="email"\`, \`autocomplete="current-password"\`).

---

### Q29. What is ARIA?

Accessible Rich Internet Applications (WAI-ARIA) is a specification providing roles, states, and properties that improve accessibility for dynamic web components when native HTML elements are insufficient.

---

### Q30. What is aria-label?

\`aria-label\` provides an accessible text label for elements that lack visible text, such as icon-only close buttons.

---

### Q31. What is aria-labelledby?

\`aria-labelledby\` points to the ID of another visible element on the page that acts as the label.

---

### Q32. What is aria-describedby?

\`aria-describedby\` points to the ID of helper text or an error message, prompting screen readers to read the description when the input is focused.

---

### Q33. What is aria-live?

\`aria-live="polite"\` or \`"assertive"\` announces dynamically updated content (notifications, status changes) to screen reader users without requiring a page refresh.

---

### Q34. What is aria-hidden?

\`aria-hidden="true"\` hides an element from screen readers while keeping it visible on screen. It is typically used for decorative icons.

---

### Q35. What is SEO in HTML?

Search Engine Optimization in HTML involves using clean, semantic markup to help search engines understand page content: single \`<h1>\` tag, logical heading hierarchy, descriptive \`<title>\` and meta descriptions, canonical URLs, and structured data.

---

### Q36. What is the difference between defer and async on scripts?

- **\`defer\`**: Downloads in parallel with HTML parsing, preserves script execution order, and executes only after HTML parsing completes.
- **\`async\`**: Downloads in parallel and executes immediately as soon as ready, potentially interrupting HTML parsing. Execution order is not guaranteed.

---

### Q37. What is the DOM?

The Document Object Model is the browser's in-memory object tree representation of an HTML document, which JavaScript can query and modify.

---

### Q38. What is the difference between tags, elements, and attributes?

- **Tag**: The markup syntax (\`<p>\` or \`</p>\`).
- **Element**: The complete component, from opening tag through content to closing tag (\`<p>Hello</p>\`).
- **Attribute**: Extra configuration on opening tags (\`class="intro"\`).

---

### Q39. What are data-* attributes?

Attributes prefixed with \`data-\` store custom data directly on HTML elements. They can be read and modified in JavaScript via the \`element.dataset\` API.

---

### Q40. How should you explain HTML5 on your resume in an interview?

**Weak answer**

"I know HTML5."

**Strong answer**

"I write semantic, accessible, and SEO-optimized HTML5. I use semantic landmarks (\`header\`, \`main\`, \`nav\`, \`section\`, \`article\`) for clean DOM structure, build accessible forms with proper label associations and client-side validation, manage responsive media with \`srcset\` and \`picture\`, and apply ARIA where native elements are insufficient."

**If you built a project**

"I built an accessible, responsive landing page using semantic HTML5 landmarks, optimized WebP images with aspect-ratio sizing to eliminate layout shifts (CLS), and built an accessible multi-step form with proper label associations and ARIA error messaging."

---

### 13.2 Part 2 Recap

You have completed all 40 HTML5 interview questions, covering forms, validation, accessibility, ARIA, browser rendering, script loading, and resume positioning. Continue to Module 14 for revision sheets, common traps, resume checklists, and project blueprints.`,
    quiz: [
      {
        q: "What is the difference between an input marked 'readonly' vs 'disabled' during form submission?",
        options: [
          "readonly is submitted with the form; disabled is not submitted",
          "disabled is submitted; readonly is not",
          "Both are submitted",
          "Neither is submitted",
        ],
        answer: 0,
        explanation:
          "readonly values are included in form submissions; disabled inputs are ignored by the browser when submitting.",
      },
      {
        q: "When should an <a> tag be chosen over a <button> tag?",
        options: [
          "Whenever navigation to another page or URL occurs",
          "For running JavaScript actions",
          "For opening modals",
          "Only in headers",
        ],
        answer: 0,
        explanation:
          "Links (<a>) are for navigation between URLs; buttons (<button>) are for triggering actions on the current page.",
      },
      {
        q: "What ARIA attribute announces dynamic asynchronous notifications to screen reader users?",
        options: ["aria-live", "aria-dynamic", "aria-alert", "aria-notify"],
        answer: 0,
        explanation: "aria-live ('polite' or 'assertive') informs screen readers to announce dynamic content changes.",
      },
      {
        q: "What does the 'defer' attribute on a <script> tag guarantee?",
        options: [
          "The script will run only on mobile devices",
          "The script downloads in parallel, executes after HTML parsing completes, and preserves script order",
          "The script runs synchronously before parsing",
          "The script is converted to a Web Worker",
        ],
        answer: 1,
        explanation:
          "defer ensures the script executes only after HTML parsing completes, while maintaining execution order.",
      },
      {
        q: "How are data-* attributes accessed on a DOM element in JavaScript?",
        options: ["element.dataAttributes", "element.dataset", "element.customData", "element.data"],
        answer: 1,
        explanation:
          "The dataset property provides access to all data-* attributes on the element in camelCase format.",
      },
    ],
    drill: [
      "Compare readonly vs disabled in a test form and inspect submitted values.",
      "Implement an accessible close button using aria-label on an icon.",
      "Connect an error message to a form input using aria-describedby.",
      "Read custom data attributes using the JavaScript dataset API.",
      "Deliver your 60-second HTML5 resume pitch out loud.",
    ],
  },
  {
    id: "html-m14",
    number: 14,
    title: "Module 14: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "📋",
    summary: "Module 14: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 14: Quick Revision, Common Traps, Resume Checklist, and Projects

### 14.1 Module Overview

This final module brings together your HTML5 knowledge into a quick revision reference, highlights the 7 most common traps that fail technical interviews, provides a 4-level resume readiness checklist, and details project implementations you can build and defend.

---

### 14.2 Learning Map

\`\`\`text
HTML Fundamentals & Element Anatomy
   ↓
Document Structure, DOCTYPE & Viewport
   ↓
Text Hierarchy, Formatting & Links
   ↓
Semantic Page Layout & Landmarks
   ↓
Responsive Images & Media (srcset, picture)
   ↓
Accessible Tabular Data (table, scope)
   ↓
Accessible Forms & HTML5 Validation
   ↓
Accessibility & First Rule of ARIA
   ↓
SEO Metadata & Core Web Vitals (CLS, LCP)
   ↓
DOM Tree & Browser Rendering Pipeline
   ↓
Modern Features (dialog, details, template)
   ↓
40 Interview Questions Mastery
\`\`\`

---

### 14.3 Quick Revision Sheet

**Document Boilerplate Essentials**

- \`<!DOCTYPE html>\`: Standards mode.
- \`<html lang="en">\`: Document language for accessibility and SEO.
- \`<meta charset="UTF-8">\`: Full international character encoding.
- \`<meta name="viewport" content="width=device-width, initial-scale=1.0">\`: Mobile responsiveness.

**Semantic Landmarks**

- \`<header>\`: Introductory content / site header.
- \`<nav>\`: Navigation links.
- \`<main>\`: The single, unique primary content of the page.
- \`<section>\`: Thematic grouping with a heading.
- \`<article>\`: Independent, self-contained content.
- \`<aside>\`: Tangential content / sidebar.
- \`<footer>\`: Page or section footer.

**Form Best Practices**

- Every input must have an explicit \`<label for="id">\`.
- Group radio buttons and checkboxes with \`<fieldset>\` and \`<legend>\`.
- Use \`aria-describedby\` to link error messages to inputs.
- Use \`method="POST"\` for sensitive data submissions.

---

### 14.4 The 7 Common HTML Traps

**Trap 1: Missing Form Labels**

Inputs without linked labels are difficult to use with screen readers and reduce clickable target area on touchscreens.

**Trap 2: Meaningless Alt Text**

Avoid generic alt text like \`alt="image"\` or \`alt="photo"\`. Use descriptive text, or use an empty \`alt=""\` for purely decorative images.

**Trap 3: Using Tables for Page Layout**

Never use tables for page layout. Use CSS Grid or Flexbox instead. Tables are strictly for two-dimensional data.

**Trap 4: Div Soup**

Nesting generic \`<div>\` containers without semantic landmarks hurts accessibility and makes code harder to maintain.

**Trap 5: Skipping Heading Levels**

Jumping from \`<h1>\` directly to \`<h3>\` or \`<h4>\` breaks the document outline for screen readers.

**Trap 6: Using \`<a>\` for JavaScript Actions**

Do not use \`<a href="#" onclick="...">\`. Use a \`<button type="button">\` for in-page actions.

**Trap 7: Using \`innerHTML\` with Untrusted Input**

Inserting unescaped user input via \`innerHTML\` opens your application to Cross-Site Scripting (XSS) attacks. Use \`textContent\` instead.

---

### 14.5 Resume Readiness Checklist

**Level 1: Familiar**

- Create a valid HTML document.
- Use headings, paragraphs, links, images, and lists.
- Build a basic form.
- Link CSS and JavaScript files.

**Level 2: Working Knowledge**

- Build semantic page layouts with landmarks.
- Build accessible forms with explicit labels and validation.
- Structure tables using \`<thead>\`, \`<tbody>\`, and \`scope\`.
- Implement responsive images with \`srcset\` and \`<picture>\`.
- Add SEO metadata and understand DOM hierarchy.

**Level 3: Proficient (Resume-Ready)**

- Build accessible navigation, forms, and dialogs.
- Apply ARIA attributes correctly when native HTML elements fall short.
- Optimize images and scripts to improve Core Web Vitals (CLS, LCP).
- Build responsive, accessible pages that meet WCAG guidelines.
- Explain the browser rendering pipeline from HTML parsing to paint.

**Level 4: Interview-Validated**

- Score 80%+ on technical HTML assessments.
- Build an accessible form with validation from scratch.
- Explain semantic landmarks and the First Rule of ARIA clearly.
- Defend project architecture and accessibility choices in technical interviews.

---

### 14.6 Recommended Portfolio Project: CodeStudio Landing Page

**Key Features**

1. Semantic header with accessible navigation links.
2. Hero section featuring preloaded responsive images.
3. Feature cards built with \`<article>\` elements.
4. FAQ accordion using native \`<details>\` and \`<summary>\`.
5. Accessible newsletter signup form with explicit labels, validation, and error messaging.
6. Open Graph metadata and canonical links for SEO.

**HTML5 Concepts Demonstrated**

- Semantic landmarks (\`header\`, \`nav\`, \`main\`, \`section\`, \`article\`, \`aside\`, \`footer\`).
- Responsive image sets (\`srcset\`, \`sizes\`, \`<picture>\`).
- Native disclosure widgets (\`<details>\`, \`<summary>\`).
- Explicit form label associations and built-in validation attributes.
- Keyboard accessibility and ARIA error linking (\`aria-describedby\`).

**Resume Bullet Example**

> Built a responsive, accessible landing page using semantic HTML5 landmarks, Open Graph metadata, responsive image sets with aspect-ratio sizing to eliminate layout shifts (CLS), and accessible forms with client-side validation.

---

### 14.7 Final Study Plan

1. Review Modules 1–4 and practice building semantic layouts from memory.
2. Review Modules 5–7 to master responsive images, tables, and accessible forms.
3. Review Modules 8–11, focusing on accessibility, Core Web Vitals, and modern HTML5 elements.
4. Practice answering all 40 interview questions in Modules 12–13 out loud without notes.
5. Build the CodeStudio Landing Page project and practice explaining its architecture.

---

### 14.8 Module Recap

In this module, you reviewed:

- A quick revision reference for document structure, semantic layout, and forms.
- The 7 most common HTML traps and how to avoid them.
- A 4-level resume readiness assessment.
- Architecture and resume talking points for an accessible portfolio project.`,
    quiz: [
      {
        q: 'What is the recommended replacement for \'<a href="#" onclick="action()">\'?',
        options: [
          '<button type="button" onclick="action()">',
          '<div onclick="action()">',
          '<span onclick="action()">',
          '<a href="javascript:void(0)">',
        ],
        answer: 0,
        explanation: "Actions that trigger in-page logic should always use <button type='button'>, not anchor links.",
      },
      {
        q: "Why is skipping heading levels (e.g. h1 to h4) considered bad practice?",
        options: [
          "It breaks the document outline used by screen readers and assistive technology for navigation",
          "Browsers refuse to render the page",
          "It causes text to disappear",
          "CSS font size cannot be adjusted",
        ],
        answer: 0,
        explanation:
          "Screen reader users navigate via headings; skipping levels creates a confusing document structure.",
      },
      {
        q: "Which element provides built-in show/hide accordion behavior without JavaScript?",
        options: ["<details> and <summary>", "<accordion>", "<toggle>", "<section>"],
        answer: 0,
        explanation: "<details> paired with <summary> creates an accessible, native show/hide disclosure widget.",
      },
      {
        q: "What should you use instead of innerHTML when inserting untrusted user content?",
        options: ["outerHTML", "textContent", "document.write", "eval()"],
        answer: 1,
        explanation:
          "textContent inserts raw text without evaluating HTML tags, preventing Cross-Site Scripting (XSS).",
      },
      {
        q: "What defines Level 3 (Resume-Ready) proficiency in HTML5?",
        options: [
          "Only knowing how to bold text",
          "Building accessible, responsive, semantic pages that follow WCAG guidelines and Core Web Vitals best practices",
          "Writing JavaScript exclusively",
          "Using only <div> tags",
        ],
        answer: 1,
        explanation:
          "Resume-ready HTML5 involves semantic structure, accessibility (WCAG), responsive media, and Core Web Vitals optimization.",
      },
    ],
    drill: [
      "Review the quick revision sheet and write the HTML5 boilerplate from memory.",
      "Identify and fix all 7 common HTML traps in a sample file.",
      "Evaluate your skill level using the Resume Readiness Checklist.",
      "Build the semantic landing page project outline.",
      "Conduct a mock interview on Questions Q1–Q40.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const htmlLearningModules = htmlCourseModules
  .filter((m) => m.number !== 12 && m.number !== 13)
  .map((m) =>
    m.number === 14
      ? {
          ...m,
          number: 12,
          title: m.title.replace("Module 14", "Module 12"),
          summary: m.summary.replace("Module 14", "Module 12"),
          content: m.content
            .replace(/Module 14/g, "Module 12")
            .replace(/^(### )14\./gm, (_, heading: string) => `${heading}12.`),
        }
      : m,
  );

export const htmlQaParts = htmlCourseModules
  .filter((m) => m.number === 12 || m.number === 13)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:12|13)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `html-q${match[1]}`,
        number: Number(match[1]),
        title: match[2],
        content: module.content.slice(start, end),
        partId: module.id,
      };
    });
    return {
      module,
      intro: module.content.slice(0, boundaries[0]?.index ?? 0),
      recap: recapStart < 0 ? "" : module.content.slice(recapStart),
      questions,
    };
  });

export const htmlInterviewQuestions = htmlQaParts.flatMap((part) => part.questions);

// Backward compatibility alias exports
export const html5CourseModules = htmlCourseModules;
export const html5LearningModules = htmlLearningModules;
export const html5QaParts = htmlQaParts;
export const html5InterviewQuestions = htmlInterviewQuestions;

// Catalog representation; the HTML workspace also retains quizzes and drills above.
export const htmlCourse = {
  slug: "html",
  name: "HTML5",
  category: "Web development",
  modules: htmlLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: htmlInterviewQuestions.map(({ number, title, content }) => ({
    number,
    question: title,
    answer: content,
  })),
};

export const html5Course = htmlCourse;
