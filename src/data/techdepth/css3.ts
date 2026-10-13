// Independent TechDepth CSS3 content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const cssCourseModules: CourseModule[] = [
  {
    id: "css-m1",
    number: 1,
    title: "Module 1: CSS Fundamentals, Syntax, and Resets",
    emoji: "🎨",
    summary: "Module 1: CSS Fundamentals, Syntax, and Resets",
    content: `## Module 1 – CSS Fundamentals, Syntax, and Resets

### 1.1 Module Overview

CSS (Cascading Style Sheets) is the presentation language of the modern web. It controls layout, typography, color palettes, spacing, responsiveness, visual hierarchy, and animations. CSS transforms plain HTML structures into engaging, accessible user interfaces.

By the end of this module, you should be able to:

- Explain what CSS is and how it relates to HTML and JavaScript.
- Apply CSS via external stylesheets, internal style blocks, and inline styles.
- Understand CSS rule syntax (selectors, properties, values).
- Implement a modern CSS reset using \`box-sizing: border-box\`.

---

### 1.2 The Web Architecture Triad

\`\`\`text
HTML       → Structure, content semantics, and document tree
CSS        → Presentation, visual styling, typography, and responsive layout
JavaScript → Behavior, client-side state, and user interactivity
\`\`\`

---

### 1.3 Methods of Applying CSS

**1. External CSS (Recommended)**

\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

\`\`\`css
/* styles.css */
p {
  color: #2563eb;
}
\`\`\`
Maintains clean separation of concerns and allows browser caching across pages.

**2. Internal CSS (\`<style>\`)**

\`\`\`html
<head>
  <style>
    p {
      color: #2563eb;
    }
  </style>
</head>
\`\`\`
Useful for single-file prototypes or page-specific critical CSS.

**3. Inline Styles (Avoid in Production)**

\`\`\`html
<p style="color: blue;">Hello, CodeStudio!</p>
\`\`\`
Hard to maintain, violates separation of concerns, and has high specificity that is difficult to override.

---

### 1.4 CSS Syntax and Rule Anatomy

\`\`\`css
/* Selector { Property: Value; } */
h1 {
  color: #2563eb;
  font-size: 2rem;
  line-height: 1.2;
}
\`\`\`

- **Selector**: Targets the HTML elements to style (\`h1\`).
- **Declaration Block**: Enclosed in curly braces \`{ ... }\`.
- **Property**: The style feature being changed (\`color\`, \`font-size\`).
- **Value**: The setting applied to the property (\`#2563eb\`, \`2rem\`).

---

### 1.5 Modern CSS Reset

Browsers apply inconsistent default styles (user-agent stylesheets). A modern reset establishes a clean, predictable baseline:

\`\`\`css
/* Modern Minimal Reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.5;
  color: #111827;
  background-color: #ffffff;
}

img,
video {
  display: block;
  max-width: 100%;
  height: auto;
}
\`\`\`

---

### 1.6 Practice Exercises

1. Set up an HTML page with an external CSS stylesheet.
2. Apply a modern reset that sets \`box-sizing: border-box\` globally.
3. Style headings, paragraphs, and links using basic element selectors.
4. Inspect default browser user-agent styles in DevTools and override them cleanly.

---

### 1.7 Module Recap

In this module, you learned:

- CSS controls visual presentation and layout.
- External stylesheets provide maintainability and browser caching.
- CSS syntax consists of selectors, properties, and values.
- Global resets with \`box-sizing: border-box\` create predictable sizing across browsers.`,
    quiz: [
      {
        q: "What is the preferred method for applying CSS in production web applications?",
        options: [
          "Inline style attributes on every tag",
          "External stylesheets linked via <link rel='stylesheet'>",
          "Multiple internal <style> blocks in body",
          "document.write in JavaScript",
        ],
        answer: 1,
        explanation: "External stylesheets promote separation of concerns, maintainability, and allow browsers to cache CSS assets.",
      },
      {
        q: "What does the universal selector '*' target in CSS?",
        options: [
          "Only the <body> element",
          "All elements in the DOM tree",
          "Class names only",
          "Unstyled elements only",
        ],
        answer: 1,
        explanation: "The universal selector '*' matches all elements on the page.",
      },
      {
        q: "Why is box-sizing: border-box recommended in a global reset?",
        options: [
          "It makes text bold by default",
          "It includes padding and borders inside the declared width and height of elements",
          "It disables responsive layouts",
          "It speeds up JavaScript execution",
        ],
        answer: 1,
        explanation: "border-box ensures padding and borders do not expand an element beyond its specified width.",
      },
      {
        q: "Why should inline styles (<p style='...'>) generally be avoided?",
        options: [
          "Browsers reject them",
          "They mix structure with presentation, prevent caching, and create high specificity that is hard to override",
          "They only work in Firefox",
          "They disable fonts",
        ],
        answer: 1,
        explanation: "Inline styles clutter HTML markup, cannot be cached independently, and create maintenance issues due to high specificity.",
      },
      {
        q: "How are CSS comments formatted?",
        options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"],
        answer: 1,
        explanation: "CSS comments use /* ... */ syntax.",
      },
    ],
    drill: [
      "Create a modern CSS reset snippet with border-box from memory.",
      "Link an external stylesheet to an HTML document.",
      "Write three CSS rules styling headings, body text, and links.",
      "Inspect computed styles in Chrome DevTools.",
      "Explain the purpose of a CSS reset in 60 seconds.",
    ],
  },
  {
    id: "css-m2",
    number: 2,
    title: "Module 2: Selectors, Combinators, Pseudo-Classes, and Specificity",
    emoji: "🎯",
    summary: "Module 2: Selectors, Combinators, Pseudo-Classes, and Specificity",
    content: `## Module 2: Selectors, Combinators, Pseudo-Classes, and Specificity

### 2.1 Module Overview

CSS selectors determine which elements receive style declarations. Mastering combinators, attribute selectors, pseudo-classes (element states), pseudo-elements (virtual sub-parts), and the specificity calculation algorithm allows you to write clean, maintainable styles without resorting to \`!important\`.

By the end of this module, you should be able to:

- Target elements using class, ID, attribute, and combinator selectors.
- Use pseudo-classes (\`:hover\`, \`:focus-visible\`, \`:nth-child\`).
- Generate content using pseudo-elements (\`::before\`, \`::after\`).
- Calculate CSS specificity using the 3-column system (\`[ID, Class, Element]\`).
- Avoid the \`!important\` anti-pattern.

---

### 2.2 Selectors and Combinators

**Basic Selectors**

\`\`\`css
/* Type selector */
p { color: #4b5563; }

/* Class selector */
.card { border: 1px solid #e5e7eb; }

/* ID selector */
#main-header { font-size: 2rem; }

/* Attribute selector */
input[type="email"] { border-color: #2563eb; }
\`\`\`

**Combinators**

| Combinator | Syntax | Target Description |
|---|---|---|
| **Descendant** | \`.card p\` | All \`<p>\` elements anywhere inside \`.card\` |
| **Child** | \`.card > p\` | Direct child \`<p>\` elements of \`.card\` |
| **Adjacent Sibling** | \`h2 + p\` | The very first \`<p>\` directly following \`<h2>\` |
| **General Sibling** | \`h2 ~ p\` | All sibling \`<p>\` elements following \`<h2>\` |

---

### 2.3 Pseudo-Classes (State and Structural Selection)

Pseudo-classes select elements based on state, interaction, or DOM position (prefixed by a single colon \`:\`):

\`\`\`css
/* Interactive states */
.button:hover { background-color: #1d4ed8; }
.button:active { transform: scale(0.98); }
.button:focus-visible { outline: 3px solid #facc15; outline-offset: 2px; }

/* Form validation states */
input:invalid { border-color: #ef4444; }
input:disabled { opacity: 0.5; cursor: not-allowed; }

/* Structural selectors */
li:first-child { font-weight: bold; }
li:last-child { margin-bottom: 0; }
li:nth-child(odd) { background-color: #f9fafb; }
li:nth-child(3n + 1) { color: #2563eb; }

/* Negation */
button:not(.primary) { background-color: #f3f4f6; }
\`\`\`

---

### 2.4 Pseudo-Elements (Virtual Content)

Pseudo-elements style specific parts of an element or insert generated content (prefixed by double colons \`::\`):

\`\`\`css
/* Insert decorative content */
.badge::before {
  content: "★ ";
  color: #eab308;
}

/* Custom text selection styling */
::selection {
  background-color: #2563eb;
  color: #ffffff;
}

/* Style input placeholder */
input::placeholder {
  color: #9ca3af;
}
\`\`\`

**Rule:** \`::before\` and \`::after\` **must** define a \`content\` property (even if empty \`content: ""\`) to render.

---

### 2.5 The Specificity Algorithm

When multiple conflicting rules match an element, the browser resolves them using **specificity**:

\`\`\`text
Inline Style  >  ID Selectors  >  Classes, Pseudo-classes, Attributes  >  Elements, Pseudo-elements
[1, 0, 0, 0]      [0, 1, 0, 0]             [0, 0, 1, 0]                       [0, 0, 0, 1]
\`\`\`

**Calculation Examples**

| Selector | Specificity | Explanation |
|---|---|---|
| \`p\` | \`0-0-1\` | 1 element |
| \`.card\` | \`0-1-0\` | 1 class |
| \`.card p\` | \`0-1-1\` | 1 class + 1 element |
| \`.card > p.highlight\` | \`0-2-1\` | 2 classes + 1 element |
| \`#main-title\` | \`1-0-0\` | 1 ID |
| \`#main-title.highlight\` | \`1-1-0\` | 1 ID + 1 class |

Higher specificity wins. If specificity is tied, the rule appearing **later in the source order** wins.

---

### 2.6 The \`!important\` Anti-Pattern

\`\`\`css
/* Bad practice: breaks the cascade */
.btn {
  color: white !important;
}
\`\`\`
Avoid \`!important\` in normal application code. It overrides standard cascade rules and makes styles difficult to maintain. Keep specificity low and balanced using class selectors.

---

### 2.7 Practice Exercises

1. Calculate the specificity of 5 distinct selector combinations.
2. Style alternating rows of a table using \`:nth-child(even)\`.
3. Create a custom hover tooltip indicator using \`::after\` and \`content\`.
4. Style an accessible focus ring using \`:focus-visible\`.

---

### 2.8 Module Recap

In this module, you learned:

- Combinators (\`>\`, \`+\`, \`~\`) target elements based on hierarchy and sibling relationships.
- Pseudo-classes (\`:\`) target states; pseudo-elements (\`::\`) style virtual content.
- Specificity is calculated as \`[ID, Class, Element]\`.
- Avoid \`!important\` by maintaining consistent class-based specificity.`,
    quiz: [
      {
        q: "What is the specificity of the selector '#header .nav li.active a'?",
        options: ["1-2-2", "0-2-2", "1-1-2", "0-3-1"],
        answer: 0,
        explanation: "1 ID (#header), 2 classes (.nav, .active), and 2 elements (li, a) equals 1-2-2.",
      },
      {
        q: "Which combinator targets only direct children of a container?",
        options: ["Space (descendant)", "> (child)", "+ (adjacent sibling)", "~ (general sibling)"],
        answer: 1,
        explanation: "The child combinator (>) selects elements that are immediate direct children of the parent.",
      },
      {
        q: "What property is required for ::before and ::after pseudo-elements to render?",
        options: ["display", "content", "position", "width"],
        answer: 1,
        explanation: "Pseudo-elements require a 'content' property (e.g. content: '';) to generate a box.",
      },
      {
        q: "Which pseudo-class targets an element when focused specifically via keyboard navigation?",
        options: [":focus", ":focus-visible", ":active", ":hover"],
        answer: 1,
        explanation: ":focus-visible triggers only when focus needs to be visually apparent, such as during keyboard Tab navigation.",
      },
      {
        q: "If two rules targeting the same element have identical specificity, which rule takes precedence?",
        options: [
          "The first rule in the file",
          "The rule appearing later in the source order",
          "The shorter selector",
          "Neither; the browser throws an error",
        ],
        answer: 1,
        explanation: "When specificity is tied, the cascade resolves conflicts using source order: the later rule wins.",
      },
    ],
    drill: [
      "Calculate specificity for 4 different selectors on paper.",
      "Use :nth-child(odd) to alternate table row background colors.",
      "Add decorative quotation marks to a blockquote using ::before.",
      "Style keyboard focus rings using :focus-visible.",
      "Explain CSS specificity calculation in 60 seconds.",
    ],
  },
  {
    id: "css-m3",
    number: 3,
    title: "Module 3: The Cascade, Inheritance, and CSS Variables",
    emoji: "🌊",
    summary: "Module 3: The Cascade, Inheritance, and CSS Variables",
    content: `## Module 3: The Cascade, Inheritance, and CSS Variables

### 3.1 Module Overview

The cascade is the core conflict-resolution engine of CSS. It combines origin, specificity, and source order to decide which styles apply. Understanding which properties inherit naturally, alongside modern CSS Custom Properties (variables), enables scalable design tokens and dynamic theming.

By the end of this module, you should be able to:

- Explain the 3 stages of the CSS cascade.
- Distinguish between inherited and non-inherited properties.
- Use \`inherit\`, \`initial\`, and \`unset\` keywords.
- Define and consume CSS Custom Properties (variables).
- Build a dark/light theme switcher using CSS variables.

---

### 3.2 The Cascade Algorithm

When multiple conflicting declarations target an element, CSS resolves them in this order:

\`\`\`text
1. Importance & Origin:
   User-agent !important > User !important > Author !important >
   Author styles > User styles > User-agent default styles

2. Specificity:
   Inline styles > ID > Class/Pseudo-class/Attribute > Element

3. Source Order:
   Later declaration wins when specificity and origin are tied.
\`\`\`

---

### 3.3 Property Inheritance

Certain CSS properties pass down from parent elements to their descendants automatically:

- **Inherited by default**: \`color\`, \`font-family\`, \`font-size\`, \`font-weight\`, \`line-height\`, \`letter-spacing\`, \`text-align\`, \`visibility\`.
- **Not inherited by default**: \`margin\`, \`padding\`, \`border\`, \`width\`, \`height\`, \`background-color\`, \`display\`, \`position\`.

\`\`\`css
body {
  font-family: system-ui, sans-serif;
  color: #1f2937;
}

/* Paragraphs and headings inherit font-family and color automatically */
\`\`\`

**Explicit Inheritance Control**

- \`inherit\`: Forces an element to take its parent's computed value.
- \`initial\`: Resets the property to its default CSS specification value.
- \`unset\`: Resets to inherited value if it naturally inherits, else to initial value.

\`\`\`css
button {
  /* Buttons do not inherit font by default; force it: */
  font-family: inherit;
}
\`\`\`

---

### 3.4 CSS Custom Properties (CSS Variables)

Custom properties store reusable values, scoped to the selector where they are declared:

\`\`\`css
/* Global design tokens on :root */
:root {
  --primary: #2563eb;
  --primary-hover: #1d4ed8;
  --surface: #ffffff;
  --text: #111827;
  --radius-md: 8px;
  --spacing-unit: 1rem;
}

.card {
  background-color: var(--surface);
  color: var(--text);
  border-radius: var(--radius-md);
  padding: var(--spacing-unit);
  border: 1px solid var(--primary);
}

.button {
  /* With fallback value */
  background-color: var(--primary, blue);
}
\`\`\`

---

### 3.5 Dynamic Dark/Light Mode Theming

\`\`\`css
:root {
  --bg-page: #ffffff;
  --text-main: #0f172a;
  --card-bg: #f8fafc;
}

[data-theme="dark"] {
  --bg-page: #0f172a;
  --text-main: #f8fafc;
  --card-bg: #1e293b;
}

body {
  background-color: var(--bg-page);
  color: var(--text-main);
  transition: background-color 0.3s ease, color 0.3s ease;
}
\`\`\`

---

### 3.6 Practice Exercises

1. Define a global palette of design tokens on \`:root\` using CSS variables.
2. Implement a working dark/light theme switch toggled via a \`data-theme\` attribute.
3. Force a \`<button>\` to inherit font-family from the body using \`inherit\`.
4. Demonstrate source-order cascade behavior by declaring two identical class rules.

---

### 3.7 Module Recap

In this module, you learned:

- The cascade resolves conflicts using origin, specificity, and source order.
- Typography and color properties inherit by default; box model properties do not.
- Keywords like \`inherit\` and \`initial\` control property inheritance explicitly.
- CSS Custom Properties (\`--var\`) provide reactive design tokens and dynamic theming.`,
    quiz: [
      {
        q: "Which of the following CSS properties is inherited by child elements by default?",
        options: ["padding", "margin", "color", "border"],
        answer: 2,
        explanation: "Typography and color properties inherit down the DOM tree, whereas box model properties do not.",
      },
      {
        q: "What pseudo-class represents the top-level document root for defining global CSS variables?",
        options: [":root", "html", ":global", "body"],
        answer: 0,
        explanation: ":root matches the root element of the document tree and has higher specificity than the html type selector.",
      },
      {
        q: "How do you provide a fallback value when accessing a CSS variable with var()?",
        options: [
          "var(--color || blue)",
          "var(--color, blue)",
          "var(--color default blue)",
          "var(--color: blue)",
        ],
        answer: 1,
        explanation: "var(--name, fallbackValue) supplies a comma-separated fallback if the variable is undeclared.",
      },
      {
        q: "What does the 'inherit' keyword do on a property like font-family?",
        options: [
          "Resets the font to browser default Times New Roman",
          "Forces the element to take the computed value of its parent element",
          "Disables the font",
          "Loads a web font",
        ],
        answer: 1,
        explanation: "inherit explicitly instructs the property to adopt the computed value of its parent.",
      },
      {
        q: "If two rules from the same stylesheet target the same element with identical specificity, which one applies?",
        options: [
          "The one declared first",
          "The one declared later in the stylesheet source order",
          "The rule with more properties",
          "Neither",
        ],
        answer: 1,
        explanation: "Under the cascade rules, if specificity and origin are tied, source order breaks the tie: later rules win.",
      },
    ],
    drill: [
      "Declare a set of design tokens on :root for colors, spacing, and radius.",
      "Build a complete dark mode color scheme using data-theme='dark'.",
      "Force a form button to inherit font styling with font: inherit.",
      "Test fallback values inside var(--undefined-var, fallback).",
      "Explain the CSS cascade in 60 seconds.",
    ],
  },
  {
    id: "css-m4",
    number: 4,
    title: "Module 4: The CSS Box Model, Spacing, and Outlines",
    emoji: "📦",
    summary: "Module 4: The CSS Box Model, Spacing, and Outlines",
    content: `## Module 4: The CSS Box Model, Spacing, and Outlines

### 4.1 Module Overview

Every HTML element rendered on screen is treated as a rectangular box. The CSS Box Model governs how content, padding, borders, and margins combine to determine the size and spacing of that box. Controlling this model with \`box-sizing: border-box\` is foundational to modern web development.

By the end of this module, you should be able to:

- Explain the 4 components of the Box Model.
- Compare \`content-box\` vs \`border-box\`.
- Apply margin and padding shorthand syntaxes.
- Distinguish between borders and accessibility outlines.
- Understand margin collapsing and how to prevent it.

---

### 4.2 The 4 Layers of the Box Model

\`\`\`text
+---------------------------------------------+
| Margin: External space outside border       |
|  +---------------------------------------+  |
|  | Border: Boundary edge surrounding box |  |
|  |  +---------------------------------+  |  |
|  |  | Padding: Internal space buffer  |  |  |
|  |  |  +---------------------------+  |  |  |
|  |  |  | Content: Text, image, etc.|  |  |  |
|  |  |  +---------------------------+  |  |  |
|  |  +---------------------------------+  |  |
|  +---------------------------------------+  |
+---------------------------------------------+
\`\`\`

---

### 4.3 \`box-sizing: content-box\` versus \`border-box\`

\`\`\`css
/* Legacy default */
.box-content {
  box-sizing: content-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total rendered width: 300 + (20 * 2) + (5 * 2) = 350px! */
}

/* Modern standard */
.box-border {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  /* Total rendered width: exactly 300px (content shrinks to 250px) */
}
\`\`\`

Always apply \`box-sizing: border-box\` globally so sizing remains predictable.

---

### 4.4 Shorthand Spacing Syntax

\`\`\`css
/* 4 values: Top Right Bottom Left (Clockwise) */
margin: 10px 20px 30px 40px;

/* 3 values: Top Horizontal Bottom */
margin: 10px 20px 30px;

/* 2 values: Vertical Horizontal */
margin: 10px 20px;

/* Horizontal Centering for Block Elements */
margin: 0 auto;
\`\`\`

---

### 4.5 Border versus Outline

- **\`border\`**: Part of the box model; occupies space and affects layout calculations.
- **\`outline\`**: Drawn outside the border; does **not** take up space or affect document layout. Ideal for accessible focus rings:

\`\`\`css
.button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px; /* Leaves a visible gap between border and outline */
}
\`\`\`

---

### 4.6 Margin Collapsing

Vertical margins of adjacent block-level elements in normal document flow collapse into a single margin equal to the **largest** of the two margins:

\`\`\`css
.header { margin-bottom: 40px; }
.content { margin-top: 20px; }
/* The space between them is 40px, NOT 60px! */
\`\`\`

**Ways to avoid margin collapse:**
- Use Flexbox or Grid with the \`gap\` property instead of margins.
- Add padding or a border to the parent container.
- Establish a new formatting context (e.g. \`flow-root\`).

---

### 4.7 Practice Exercises

1. Build two boxes side-by-side demonstrating the sizing difference between \`content-box\` and \`border-box\`.
2. Center a container with \`max-width\` and \`margin: 0 auto\`.
3. Create an accessible focus ring using \`outline\` and \`outline-offset\`.
4. Observe margin collapse between two vertical paragraphs and resolve it with Flexbox \`gap\`.

---

### 4.8 Module Recap

In this module, you learned:

- The box model comprises content, padding, border, and margin.
- \`border-box\` keeps declared dimensions fixed regardless of padding and borders.
- Clockwise shorthand rules apply to margin and padding.
- Outlines provide non-disruptive accessibility rings for keyboard focus.
- Vertical margins collapse in normal flow, while modern layout systems rely on \`gap\`.`,
    quiz: [
      {
        q: "What is the total rendered width of an element with width: 200px, padding: 10px, border: 2px solid black under box-sizing: border-box?",
        options: ["224px", "200px", "212px", "176px"],
        answer: 1,
        explanation: "Under border-box, the total width matches the declared width (200px); padding and borders fit inside.",
      },
      {
        q: "What does the declaration 'padding: 10px 20px;' set?",
        options: [
          "Top: 10px, Right/Bottom/Left: 20px",
          "Vertical (Top/Bottom): 10px, Horizontal (Left/Right): 20px",
          "Top/Left: 10px, Bottom/Right: 20px",
          "Horizontal: 10px, Vertical: 20px",
        ],
        answer: 1,
        explanation: "The two-value shorthand sets [Vertical Horizontal] spacing.",
      },
      {
        q: "Why is outline preferred over border for interactive focus rings?",
        options: [
          "outlines are always green",
          "outlines do not occupy layout space, avoiding layout shifts when focus appears",
          "borders cannot be styled",
          "outlines only work in Chrome",
        ],
        answer: 1,
        explanation: "Outlines sit on top of elements without consuming space, preventing layout shifts on focus.",
      },
      {
        q: "When does margin collapsing occur in CSS?",
        options: [
          "Between horizontal inline elements",
          "Between vertical margins of adjacent block elements in normal flow",
          "Inside flex containers",
          "Inside CSS grid cells",
        ],
        answer: 1,
        explanation: "Vertical margins of adjacent block elements in normal flow collapse into the largest single margin.",
      },
      {
        q: "How do you horizontally center a block-level container with a fixed max-width in normal flow?",
        options: [
          "text-align: center;",
          "margin: 0 auto;",
          "align: center;",
          "float: center;",
        ],
        answer: 1,
        explanation: "margin: 0 auto distributes available horizontal space equally on both sides of a block element.",
      },
    ],
    drill: [
      "Calculate total element width under both content-box and border-box.",
      "Center a 600px container using margin: 0 auto.",
      "Style an outline focus state using outline-offset.",
      "Reproduce margin collapsing and inspect the computed spacing in DevTools.",
      "Explain the CSS box model in 60 seconds.",
    ],
  },
  {
    id: "css-m5",
    number: 5,
    title: "Module 5: Typography, Web Fonts, and Modern Color Systems",
    emoji: "🔤",
    summary: "Module 5: Typography, Web Fonts, and Modern Color Systems",
    content: `## Module 5: Typography, Web Fonts, and Modern Color Systems

### 5.1 Module Overview

Typography sets tone, readability, and content hierarchy. Color creates brand identity, contrast, and visual feedback. Modern CSS includes fluid typography with \`clamp()\`, system font stacks, and flexible color spaces like HSL and OKLCH.

By the end of this module, you should be able to:

- Configure responsive typography stacks.
- Use font shorthand syntax and font loading strategies.
- Implement fluid typography using \`clamp()\`.
- Work with modern color formats: Hex, RGB, HSL, and OKLCH.
- Ensure WCAG contrast compliance for readability.

---

### 5.2 System Font Stacks and Typography

\`\`\`css
body {
  /* Fast, modern system font stack requiring zero network downloads */
  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI",
               Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.6; /* Proportional line height for readability */
  letter-spacing: -0.01em;
}

h1 {
  /* Font shorthand: style weight size/line-height family */
  font: bold 2.5rem/1.2 system-ui, sans-serif;
  letter-spacing: -0.025em;
}
\`\`\`

---

### 5.3 Fluid Typography with \`clamp()\`

Instead of writing multiple media queries for font sizes across screens, use \`clamp(min, preferred, max)\`:

\`\`\`css
h1 {
  /* Scales smoothly from 2rem on mobile up to 3.5rem on large viewports */
  font-size: clamp(2rem, 5vw + 1rem, 3.5rem);
}
\`\`\`

- **Minimum**: \`2rem\` (will not shrink smaller than this on mobile).
- **Preferred**: \`5vw + 1rem\` (scales dynamically with viewport width).
- **Maximum**: \`3.5rem\` (will not grow larger than this on wide screens).

---

### 5.4 Color Systems: Hex, RGB, HSL, and OKLCH

\`\`\`css
/* Hexadecimal */
color: #2563eb;
color: #2563eb80; /* With 50% alpha transparency */

/* RGB / RGBA (Modern space-separated syntax) */
color: rgb(37 99 235);
color: rgb(37 99 235 / 0.5);

/* HSL: Hue (0-360), Saturation (%), Lightness (%) */
/* Intuitive for adjusting themes programmatically */
color: hsl(221 83% 53%);
color: hsl(221 83% 53% / 80%);

/* OKLCH: Modern perceptual uniformity */
color: oklch(0.6 0.2 250);
\`\`\`

---

### 5.5 Contrast and WCAG Accessibility

Text must maintain sufficient contrast against its background for readability:

- **WCAG AA**: Minimum contrast ratio of **4.5:1** for regular text; **3:1** for large text (18pt+ or 14pt bold).
- **WCAG AAA**: Minimum contrast ratio of **7:1** for regular text; **4.5:1** for large text.

Never use low-contrast text (e.g. light gray \`#9ca3af\` on white) for body copy. Check contrast in browser DevTools.

---

### 5.6 Practice Exercises

1. Build a fluid typography scale for \`h1\`, \`h2\`, and \`p\` using \`clamp()\`.
2. Create an accessible primary/secondary color palette using HSL variables.
3. Check color contrast ratios in Chrome DevTools to verify WCAG AA compliance.
4. Set up an optimized system font stack on the \`<body>\` element.

---

### 5.7 Module Recap

In this module, you learned:

- System font stacks load instantly without external network requests.
- \`clamp()\` creates fluid typography that scales with the viewport without media queries.
- HSL and OKLCH simplify building programmatic color palettes and themes.
- WCAG standards require at least 4.5:1 contrast for regular text.`,
    quiz: [
      {
        q: "What does font-size: clamp(1.5rem, 4vw, 3rem) do?",
        options: [
          "Sets font size to exactly 4vw on all screens",
          "Locks font size to 1.5rem",
          "Scales font dynamically with viewport width, bounded between 1.5rem and 3rem",
          "Changes font size randomly",
        ],
        answer: 2,
        explanation: "clamp(min, preferred, max) constrains dynamic values between specified lower and upper bounds.",
      },
      {
        q: "What is the minimum WCAG AA contrast ratio required for normal body text?",
        options: ["2:1", "3:1", "4.5:1", "10:1"],
        answer: 2,
        explanation: "WCAG AA guidelines require at least a 4.5:1 contrast ratio between body text and its background.",
      },
      {
        q: "What do the three values in HSL color notation represent?",
        options: [
          "High, Soft, Low",
          "Hue (angle 0-360), Saturation (percentage), Lightness (percentage)",
          "Hex, Shade, Luminance",
          "Horizontal, Scale, Linear",
        ],
        answer: 1,
        explanation: "HSL stands for Hue (color wheel degree), Saturation (color intensity), and Lightness (brightness).",
      },
      {
        q: "Why is a unitless line-height (e.g. line-height: 1.5;) preferred over pixel units?",
        options: [
          "It breaks in old browsers",
          "It scales proportionally with the font-size of any child elements",
          "Pixels are not supported for line-height",
          "It forces uppercase text",
        ],
        answer: 1,
        explanation: "Unitless line-height scales proportionally with font-size, avoiding clipping when font sizes change.",
      },
      {
        q: "What is an advantage of a modern system font stack?",
        options: [
          "It downloads a 2MB font file",
          "It uses high-quality fonts already installed on the user's OS, ensuring instant rendering with zero network delay",
          "It only works on Apple devices",
          "It disables italic text",
        ],
        answer: 1,
        explanation: "System font stacks avoid network requests, eliminating layout shifts and font-loading delays.",
      },
    ],
    drill: [
      "Implement fluid typography using clamp() for headings.",
      "Create a theme palette using HSL custom properties.",
      "Inspect and verify text contrast using DevTools color pickers.",
      "Set unitless line-height on body text and observe child inheritance.",
      "Explain the advantages of clamp() in 60 seconds.",
    ],
  },
  {
    id: "css-m6",
    number: 6,
    title: "Module 6: Backgrounds, Gradients, Shadows, and Visual Effects",
    emoji: "🖼️",
    summary: "Module 6: Backgrounds, Gradients, Shadows, and Visual Effects",
    content: `## Module 6: Backgrounds, Gradients, Shadows, and Visual Effects

### 6.1 Module Overview

Modern CSS delivers rich visual treatments without relying on heavy raster graphics: responsive backgrounds, smooth linear and radial gradients, multi-layered box shadows, border radii, filters, and frosted-glass backdrop blur effects.

By the end of this module, you should be able to:

- Configure responsive background images using \`background-size: cover\`.
- Build linear and radial gradients.
- Create realistic, multi-layered elevation box shadows.
- Use CSS \`filter\` and \`backdrop-filter\` for frosted glass effects.
- Round corners and create circular avatars with \`border-radius\`.

---

### 6.2 Responsive Background Images

\`\`\`css
.hero-banner {
  background-color: #0f172a;
  background-image: url("/images/hero.webp");
  background-size: cover;      /* Scales image to cover container without distortion */
  background-position: center; /* Centers the image */
  background-repeat: no-repeat;
  min-height: 400px;
}
\`\`\`

---

### 6.3 CSS Gradients

\`\`\`css
/* Linear Gradient: Direction, Color 1, Color 2 */
.gradient-header {
  background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%);
}

/* Radial Gradient: Shape at Position, Color 1, Color 2 */
.hero-glow {
  background: radial-gradient(circle at center, #3b82f6 0%, #0f172a 70%);
}
\`\`\`

---

### 6.4 Border Radius and Shapes

\`\`\`css
/* Rounded card */
.card {
  border-radius: 12px;
}

/* Circular avatar (requires square dimensions) */
.avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

/* Individual corners: top-left, top-right, bottom-right, bottom-left */
.tab {
  border-radius: 8px 8px 0 0;
}
\`\`\`

---

### 6.5 Realistic Elevation Shadows

Single hard shadows often look artificial. Stacking soft, layered shadows creates natural depth:

\`\`\`css
/* Clean modern card elevation shadow */
.card {
  box-shadow:
    0 1px 3px 0 rgb(0 0 0 / 0.1),
    0 1px 2px -1px rgb(0 0 0 / 0.1);
}

.card:hover {
  box-shadow:
    0 10px 15px -3px rgb(0 0 0 / 0.1),
    0 4px 6px -4px rgb(0 0 0 / 0.1);
  transform: translateY(-2px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
\`\`\`

---

### 6.6 Filters and Frosted Glass (\`backdrop-filter\`)

\`\`\`css
/* Filter: applies to the element itself */
.grayscale-img {
  filter: grayscale(100%) contrast(1.2);
}

/* Frosted glass: blurs content BEHIND the element */
.glass-nav {
  background-color: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
}
\`\`\`

---

### 6.7 Practice Exercises

1. Build a hero banner with a responsive background image using \`background-size: cover\`.
2. Create a circular user avatar with \`border-radius: 50%\` and \`object-fit: cover\`.
3. Implement a modern frosted-glass header with \`backdrop-filter: blur()\`.
4. Create a multi-layered elevation shadow for a card hover effect.

---

### 6.8 Module Recap

In this module, you learned:

- \`background-size: cover\` scales background images cleanly across screen sizes.
- Gradients provide smooth background color transitions.
- Multi-layered shadows create realistic visual elevation and depth.
- \`backdrop-filter: blur()\` enables modern frosted-glass UI treatments.`,
    quiz: [
      {
        q: "What does 'background-size: cover' do to a background image?",
        options: [
          "Tiles the image across the screen",
          "Scales the image to completely cover the container, preserving aspect ratio (may crop edges)",
          "Compresses the image file size",
          "Stretches the image to fit without cropping",
        ],
        answer: 1,
        explanation: "cover scales the image proportionally so the entire container is covered, cropping edges if aspect ratios differ.",
      },
      {
        q: "How do you create a perfect circle from a square element?",
        options: ["border-radius: 100px", "border-radius: 50%", "shape: circle", "clip: round"],
        answer: 1,
        explanation: "border-radius: 50% on a square element (equal width and height) produces a circle.",
      },
      {
        q: "What is the difference between filter and backdrop-filter?",
        options: [
          "filter applies to the element itself; backdrop-filter applies to the area behind the element",
          "backdrop-filter is deprecated",
          "filter only works on text",
          "There is no difference",
        ],
        answer: 0,
        explanation: "filter modifies the element itself; backdrop-filter applies graphical effects (like blur) to content rendered behind the element.",
      },
      {
        q: "What property keeps an <img> from distorting when placed inside a fixed width and height box?",
        options: ["object-fit: cover;", "image-scale: auto;", "aspect-ratio: none;", "resize: both;"],
        answer: 0,
        explanation: "object-fit: cover preserves the image's aspect ratio and fills the box cleanly.",
      },
      {
        q: "Why are multiple comma-separated shadows preferred over a single harsh shadow?",
        options: [
          "They load faster",
          "Layering multiple soft shadows mimics natural light diffusion, creating realistic elevation",
          "Single shadows are deprecated",
          "They are required by CSS Grid",
        ],
        answer: 1,
        explanation: "Multi-layered shadows simulate ambient and direct light diffusion, creating realistic visual depth.",
      },
    ],
    drill: [
      "Create a responsive hero background using background-size: cover.",
      "Build a linear gradient button with a hover transition.",
      "Implement a circular profile avatar with object-fit: cover.",
      "Build a frosted glass navbar using backdrop-filter: blur(10px).",
      "Explain the difference between filter and backdrop-filter in 60 seconds.",
    ],
  },
  {
    id: "css-m7",
    number: 7,
    title: "Module 7: Display, Normal Flow, and Overflow Handling",
    emoji: "📄",
    summary: "Module 7: Display, Normal Flow, and Overflow Handling",
    content: `## Module 7: Display, Normal Flow, and Overflow Handling

### 7.1 Module Overview

The \`display\` property determines how an element generates boxes and participates in page layout. Understanding normal document flow, how \`block\`, \`inline\`, and \`inline-block\` behave, and managing \`overflow\` prevents unexpected clipping and horizontal scrollbar bugs.

By the end of this module, you should be able to:

- Compare \`block\`, \`inline\`, and \`inline-block\` display types.
- Hide content safely using \`display: none\` vs accessibility-friendly alternatives.
- Control content overflow with \`overflow: hidden\`, \`scroll\`, and \`auto\`.
- Prevent unwanted horizontal scrolling on mobile viewports.

---

### 7.2 The Core \`display\` Values

| Value | Starts on New Line? | Respects Width & Height? | Respects Vertical Padding/Margin? |
|---|---|---|---|
| **\`block\`** | **Yes** | **Yes** | **Yes** |
| **\`inline\`** | No | No | Only horizontally (vertical padding doesn't affect flow) |
| **\`inline-block\`** | No | **Yes** | **Yes** |
| **\`none\`** | Removed from document flow and accessibility tree entirely | N/A | N/A |

\`\`\`css
/* inline-block: flows like text, but allows width, height, and margins */
.badge {
  display: inline-block;
  padding: 4px 12px;
  font-size: 0.875rem;
}
\`\`\`

---

### 7.3 Hiding Content: Visual vs Accessible

- \`display: none\`: Completely removes the element from both visual layout and the screen reader accessibility tree.
- \`visibility: hidden\`: Hides the element visually and from screen readers, but **keeps its empty layout space** intact.
- **Visually Hidden Utility (Accessible)**: Hides visually from the screen while remaining fully accessible to screen readers:

\`\`\`css
/* Screen-reader only class (.sr-only) */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
\`\`\`

---

### 7.4 Overflow Control

\`\`\`css
/* 1. overflow: visible (default) - content spills out */
.box { overflow: visible; }

/* 2. overflow: hidden - clips spilled content */
.card { overflow: hidden; border-radius: 12px; }

/* 3. overflow: auto - scrollbars appear ONLY when content exceeds bounds */
.scroll-pane {
  max-height: 300px;
  overflow-y: auto;
}
\`\`\`

**Rule:** Always prefer \`overflow: auto\` over \`overflow: scroll\`. The \`scroll\` keyword forces visible (often disabled) scrollbar tracks even when content fits comfortably.

---

### 7.5 Practice Exercises

1. Compare the behavior of \`inline\` and \`inline-block\` by adding padding to both.
2. Build a scrollable container with a fixed \`max-height\` and \`overflow-y: auto\`.
3. Implement the accessible \`.sr-only\` utility class and test it on a label.
4. Diagnose and fix a page where an oversized child element causes horizontal scrolling.

---

### 7.6 Module Recap

In this module, you learned:

- \`inline-block\` combines inline flow with block-level width and height sizing.
- \`display: none\` removes elements from both layout and screen reader accessibility trees.
- The \`.sr-only\` pattern hides content visually while preserving screen reader access.
- \`overflow: auto\` provides scrollbars only when content exceeds boundaries.`,
    quiz: [
      {
        q: "What is the difference between inline and inline-block?",
        options: [
          "inline accepts width and height; inline-block does not",
          "inline-block respects width and height properties; inline ignores them",
          "inline starts on a new line",
          "There is no difference",
        ],
        answer: 1,
        explanation: "inline-block elements flow alongside text like inline elements, but respect width, height, and vertical spacing.",
      },
      {
        q: "What happens when an element has 'display: none' applied?",
        options: [
          "It becomes transparent but still takes up space",
          "It is completely removed from both visual layout and the screen reader accessibility tree",
          "It shrinks to 1px",
          "It prints to the console",
        ],
        answer: 1,
        explanation: "display: none completely removes an element from the visual layout and accessibility tree.",
      },
      {
        q: "How does 'visibility: hidden' differ from 'display: none'?",
        options: [
          "visibility: hidden maintains the element's layout space while hiding it visually",
          "visibility: hidden is permanent",
          "visibility: hidden removes the element from the DOM",
          "There is no difference",
        ],
        answer: 0,
        explanation: "visibility: hidden keeps the box geometry and space in the document flow, but renders it transparent.",
      },
      {
        q: "Why is 'overflow: auto' preferred over 'overflow: scroll' for scrollable areas?",
        options: [
          "scroll does not work on mobile",
          "auto shows scrollbars only when content exceeds bounds, while scroll shows persistent scrollbar tracks even when unnecessary",
          "auto runs faster",
          "scroll causes memory leaks",
        ],
        answer: 1,
        explanation: "overflow: auto only displays scrollbars when content actually overflows.",
      },
      {
        q: "How should content be hidden visually while remaining readable to screen readers?",
        options: [
          "display: none",
          "visibility: hidden",
          "An accessible .sr-only utility class using clip and absolute positioning",
          "opacity: 0 on a button",
        ],
        answer: 2,
        explanation: "The .sr-only utility class clips content to 1px off-screen so assistive technologies can still read it.",
      },
    ],
    drill: [
      "Build a scrollable card container with overflow-y: auto.",
      "Compare display: none with visibility: hidden in DevTools.",
      "Create an inline-block badge with explicit padding and width.",
      "Implement the .sr-only accessible hiding utility class.",
      "Explain inline vs inline-block in 60 seconds.",
    ],
  },
  {
    id: "css-m8",
    number: 8,
    title: "Module 8: Positioning, z-index, and Stacking Contexts",
    emoji: "📑",
    summary: "Module 8: Positioning, z-index, and Stacking Contexts",
    content: `## Module 8: Positioning, z-index, and Stacking Contexts

### 8.1 Module Overview

The \`position\` property controls how elements are positioned on the page: in normal flow (\`static\`), relative to themselves (\`relative\`), relative to an ancestor (\`absolute\`), relative to the viewport (\`fixed\`), or sticking during scroll (\`sticky\`). Stacking contexts determine how overlapping elements are layered along the z-axis.

By the end of this module, you should be able to:

- Distinguish between \`static\`, \`relative\`, \`absolute\`, \`fixed\`, and \`sticky\`.
- Position elements accurately using \`top\`, \`right\`, \`bottom\`, and \`left\`.
- Understand what creates a positioning context for \`absolute\` children.
- Understand how \`z-index\` works and identify what creates a stacking context.
- Troubleshoot why a high \`z-index\` fails to appear on top.

---

### 8.2 Position Values Comparison

| Value | In Normal Flow? | Reference Point |
|---|---|---|
| **\`static\`** | **Yes** (default) | Normal flow (ignores \`top\`, \`left\`, \`z-index\`) |
| **\`relative\`** | **Yes** (space reserved) | Offsets from its own normal position |
| **\`absolute\`** | **No** (removed from flow) | Nearest positioned ancestor (\`relative\`, \`absolute\`, \`fixed\`) |
| **\`fixed\`** | **No** (removed from flow) | The browser viewport |
| **\`sticky\`** | **Yes** (hybrid) | Normal flow until scroll threshold, then sticks |

---

### 8.3 Absolute Positioning Inside a Relative Container

An absolutely positioned element looks up the DOM tree for the nearest ancestor with a \`position\` other than \`static\`:

\`\`\`css
/* Parent establishes positioning context */
.card {
  position: relative;
  padding: 1.5rem;
  border: 1px solid #e5e7eb;
}

/* Child positions relative to .card bounds */
.badge {
  position: absolute;
  top: 12px;
  right: 12px;
}
\`\`\`

---

### 8.4 Fixed and Sticky Positioning

\`\`\`css
/* Fixed: Stays in viewport across all scrolling */
.navbar-fixed {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

/* Sticky: Scrolls normally, sticks to top when reached */
.table-header {
  position: sticky;
  top: 0;
  background-color: #ffffff;
  z-index: 10;
}
\`\`\`

---

### 8.5 \`z-index\` and Stacking Contexts

\`z-index\` controls layering along the z-axis, but it works **only within the same stacking context**.

**Stacking contexts are created by:**
- The root \`<html>\` element.
- An element with \`position\` (relative, absolute, fixed, sticky) and \`z-index\` other than \`auto\`.
- An element with \`opacity\` less than 1.
- An element with \`transform\`, \`filter\`, or \`perspective\` other than \`none\`.
- A flex or grid child with \`z-index\` other than \`auto\`.

\`\`\`text
[ Root Stacking Context ]
   ├── .sidebar (z-index: 10)  --> Has child .tooltip (z-index: 9999)
   └── .modal   (z-index: 20)  --> .modal renders ABOVE .tooltip!
\`\`\`

**Key Insight:** A child with \`z-index: 9999\` inside a parent with \`z-index: 10\` cannot appear above a sibling container with \`z-index: 20\`. The parent's stacking context caps the child's level.

---

### 8.6 Practice Exercises

1. Create a notification badge positioned in the top-right corner of an avatar using \`relative\` and \`absolute\`.
2. Build a sticky table header that stays visible while scrolling a long list.
3. Diagnose and fix a stacking context bug where a high \`z-index\` tooltip is trapped behind a modal.
4. Center a modal in the viewport using \`position: fixed\` and \`transform: translate(-50%, -50%)\`.

---

### 8.7 Module Recap

In this module, you learned:

- \`relative\` reserves normal flow space and creates a positioning context for \`absolute\` children.
- \`fixed\` anchors to the viewport; \`sticky\` switches to fixed-like behavior at a scroll threshold.
- \`z-index\` works only within its active stacking context.
- Opacity, transforms, and positioning create new stacking contexts that cap child layering.`,
    quiz: [
      {
        q: "What does an element with 'position: absolute' position itself relative to?",
        options: [
          "The browser viewport always",
          "Its nearest ancestor with a position other than static (e.g. relative)",
          "Its direct parent always",
          "The next sibling",
        ],
        answer: 1,
        explanation: "Absolute elements position relative to the nearest positioned ancestor (non-static), falling back to the viewport.",
      },
      {
        q: "Why might an element with z-index: 9999 appear behind an element with z-index: 10?",
        options: [
          "z-index only goes up to 100",
          "The element is inside a parent stacking context with a lower z-index than the other element",
          "z-index requires JavaScript",
          "Browsers ignore four-digit numbers",
        ],
        answer: 1,
        explanation: "Stacking contexts are atomic; child z-index values are evaluated only within their parent's stacking context.",
      },
      {
        q: "What is the difference between fixed and sticky positioning?",
        options: [
          "fixed stays anchored to the viewport across all scrolling; sticky flows normally until a scroll threshold is met",
          "sticky only works on images",
          "fixed cannot have z-index",
          "There is no difference",
        ],
        answer: 0,
        explanation: "Fixed is permanently anchored to the viewport; sticky flows normally until reaching a scroll offset threshold.",
      },
      {
        q: "Which property, when set to a value less than 1, creates a new stacking context?",
        options: ["opacity", "border-width", "margin", "padding"],
        answer: 0,
        explanation: "Setting opacity < 1 automatically establishes a new stacking context for that element and its descendants.",
      },
      {
        q: "Does an element with 'position: relative' retain its original space in document flow?",
        options: [
          "No, it is removed from flow",
          "Yes, its original space is preserved as if it had not been moved",
          "Only if top is 0",
          "Only in Flexbox",
        ],
        answer: 1,
        explanation: "Relative positioning offsets the visual rendering while preserving the element's original space in the document flow.",
      },
    ],
    drill: [
      "Position a badge in the top-right corner of a card using position: absolute.",
      "Build a sticky table header with position: sticky and top: 0.",
      "Reproduce a stacking context bug using opacity and fix it.",
      "Center an element using position: fixed and transform: translate(-50%, -50%).",
      "Explain stacking contexts in 60 seconds.",
    ],
  },
  {
    id: "css-m9",
    number: 9,
    title: "Module 9: Flexbox – One-Dimensional Layouts and Alignment",
    emoji: "📐",
    summary: "Module 9: Flexbox – One-Dimensional Layouts and Alignment",
    content: `## Module 9: Flexbox – One-Dimensional Layouts and Alignment

### 9.1 Module Overview

Flexbox (Flexible Box Layout) is a one-dimensional layout system designed for distributing space and aligning items along a single axis (either a row or a column). It is the standard tool for component-level layouts: navigation bars, card rows, button clusters, form groups, and centering.

By the end of this module, you should be able to:

- Distinguish the Main Axis from the Cross Axis.
- Use container properties: \`flex-direction\`, \`justify-content\`, \`align-items\`, \`flex-wrap\`, and \`gap\`.
- Use item properties: \`flex-grow\`, \`flex-shrink\`, \`flex-basis\`, and \`align-self\`.
- Build common Flexbox patterns (centering, responsive navbars, sticky card footers).

---

### 9.2 The Main Axis and Cross Axis

\`\`\`text
flex-direction: row (Default)
  Main Axis:   Horizontal  ──> (justify-content)
  Cross Axis:  Vertical    ↓   (align-items)

flex-direction: column
  Main Axis:   Vertical    ↓   (justify-content)
  Cross Axis:  Horizontal  ──> (align-items)
\`\`\`

- **\`justify-content\`**: Aligns items along the **Main Axis**.
- **\`align-items\`**: Aligns items along the **Cross Axis**.

---

### 9.3 Container Properties

\`\`\`css
.nav-container {
  display: flex;
  flex-direction: row;            /* row | column | row-reverse | column-reverse */
  justify-content: space-between; /* flex-start | flex-end | center | space-between | space-around */
  align-items: center;            /* stretch | flex-start | flex-end | center | baseline */
  flex-wrap: wrap;                /* nowrap | wrap | wrap-reverse */
  gap: 1rem;                      /* Clean spacing between items along both axes */
}
\`\`\`

---

### 9.4 Item Properties: \`flex-grow\`, \`flex-shrink\`, \`flex-basis\`

\`\`\`css
.item {
  /* Shorthand: flex: [grow] [shrink] [basis] */
  flex: 1 1 250px;
}
\`\`\`

- **\`flex-grow: 1\`**: Proportional share of positive free space the item absorbs when the container expands.
- **\`flex-shrink: 1\`**: Proportional rate at which the item shrinks when space is constrained.
- **\`flex-basis: 250px\`**: The ideal default size of the item along the main axis before free space is distributed.
- **\`align-self\`**: Overrides the container's \`align-items\` setting for an individual item.

---

### 9.5 Practical Flexbox Patterns

**1. Perfect Centering**

\`\`\`css
.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}
\`\`\`

**2. Responsive Card with Sticky Bottom Footer**

\`\`\`css
.card {
  display: flex;
  flex-direction: column;
  padding: 1.5rem;
}

.card-footer {
  /* margin-top: auto pushes the footer to the bottom of the card */
  margin-top: auto;
}
\`\`\`

**3. Responsive Flexbox Grid**

\`\`\`css
.card-row {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.card-row > .card {
  flex: 1 1 280px; /* Expands to fill row, wraps when width drops below 280px */
}
\`\`\`

---

### 9.6 Practice Exercises

1. Center an element vertically and horizontally within a full-height container using Flexbox.
2. Build a responsive navbar with logo on the left and navigation links on the right.
3. Build a card with variable text where the action button sticks to the bottom using \`margin-top: auto\`.
4. Create a wrapping row of tags with even gaps between items.

---

### 9.7 Module Recap

In this module, you learned:

- Flexbox is a one-dimensional layout system operating along a main and cross axis.
- \`justify-content\` controls main axis alignment; \`align-items\` controls cross axis alignment.
- The \`flex: 1 1 250px\` shorthand manages growing, shrinking, and initial base sizing.
- \`margin-top: auto\` in a column flexbox pushes items to the bottom.`,
    quiz: [
      {
        q: "Along which axis does justify-content align items when flex-direction is 'column'?",
        options: [
          "Horizontal axis",
          "Vertical axis (the main axis)",
          "Diagonal axis",
          "It has no effect in column direction",
        ],
        answer: 1,
        explanation: "justify-content always aligns along the main axis, which runs vertically when flex-direction is column.",
      },
      {
        q: "What does the declaration 'flex: 1 1 200px;' specify?",
        options: [
          "flex-grow: 1, flex-shrink: 1, flex-basis: 200px",
          "flex-basis: 1, flex-grow: 1, flex-shrink: 200px",
          "Width: 200px, Height: 1px",
          "Grid fractions",
        ],
        answer: 0,
        explanation: "The flex shorthand syntax corresponds to flex: [grow] [shrink] [basis].",
      },
      {
        q: "How can you push a footer button to the very bottom of a flex-direction: column card?",
        options: [
          "position: absolute; bottom: 0;",
          "margin-top: auto; on the footer element",
          "align-self: flex-end;",
          "justify-content: baseline;",
        ],
        answer: 1,
        explanation: "margin-top: auto in a column flex container absorbs all remaining vertical space, pushing the element to the bottom.",
      },
      {
        q: "What modern property provides clean spacing between flex items without child margins?",
        options: ["spacing", "gap", "margin-between", "padding-grid"],
        answer: 1,
        explanation: "The gap property applies clean gutters between flex and grid items without extra margin workarounds.",
      },
      {
        q: "What happens if flex-wrap is set to 'nowrap' and items exceed container width?",
        options: [
          "Items wrap to a new line",
          "Items shrink (if flex-shrink permits) or overflow horizontally without wrapping",
          "The container crashes",
          "Items disappear",
        ],
        answer: 1,
        explanation: "nowrap (default) forces all items into a single line, shrinking them according to flex-shrink or overflowing.",
      },
    ],
    drill: [
      "Center an element vertically and horizontally using 3 lines of Flexbox.",
      "Build a responsive navbar using justify-content: space-between.",
      "Create a card with margin-top: auto on the footer.",
      "Build a wrapping flex card row with flex: 1 1 260px.",
      "Explain the difference between justify-content and align-items in 60 seconds.",
    ],
  },
  {
    id: "css-m10",
    number: 10,
    title: "Module 10: CSS Grid – Two-Dimensional Page Layouts",
    emoji: "🏁",
    summary: "Module 10: CSS Grid – Two-Dimensional Page Layouts",
    content: `## Module 10: CSS Grid – Two-Dimensional Page Layouts

### 10.1 Module Overview

CSS Grid is a two-dimensional layout system capable of arranging elements into rows and columns simultaneously. While Flexbox is ideal for one-dimensional components, Grid excels at overall page scaffolding, complex dashboards, image galleries, and auto-responsive card grids.

By the end of this module, you should be able to:

- Create two-dimensional grid layouts with \`grid-template-columns\` and \`grid-template-rows\`.
- Use the flexible fraction unit (\`fr\`) and \`repeat()\`.
- Build responsive grid layouts without media queries using \`auto-fit\` and \`minmax()\`.
- Structure application shells with named \`grid-template-areas\`.
- Center content with \`place-items: center\`.

---

### 10.2 Basic Grid and the \`fr\` Unit

The \`fr\` unit represents a fraction of the available free space in the grid container:

\`\`\`css
.dashboard {
  display: grid;
  /* Sidebar takes fixed 250px; main area takes all remaining space */
  grid-template-columns: 250px 1fr;
  gap: 1.5rem;
}

/* 3 equal columns */
.equal-columns {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
\`\`\`

---

### 10.3 Responsive Grid Without Media Queries (\`auto-fit\` + \`minmax\`)

Create auto-responsive grids where columns wrap and expand automatically based on viewport width:

\`\`\`css
.cards-grid {
  display: grid;
  /* Columns will be at least 280px wide and expand to fill row */
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
\`\`\`

- **\`auto-fit\`**: Creates as many columns as fit the container width.
- **\`minmax(280px, 1fr)\`**: Each column is at least \`280px\`, expanding up to an equal fraction of the row.

---

### 10.4 Page Layouts with Named Grid Areas

\`\`\`css
.app-layout {
  display: grid;
  grid-template-areas:
    "header  header"
    "sidebar main  "
    "footer  footer";
  grid-template-columns: 250px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.site-header { grid-area: header; }
.site-sidebar { grid-area: sidebar; }
.site-main    { grid-area: main; }
.site-footer  { grid-area: footer; }
\`\`\`

On mobile screens, adjust the areas in a single media query:

\`\`\`css
@media (max-width: 768px) {
  .app-layout {
    grid-template-areas:
      "header"
      "main"
      "sidebar"
      "footer";
    grid-template-columns: 1fr;
  }
}
\`\`\`

---

### 10.5 Centering with Grid: \`place-items: center\`

\`\`\`css
.hero-center {
  display: grid;
  place-items: center; /* Shorthand for align-items + justify-items */
  min-height: 100vh;
}
\`\`\`

---

### 10.6 Flexbox versus CSS Grid Comparison

| Feature | Flexbox | CSS Grid |
|---|---|---|
| **Dimensionality** | **One-dimensional** (row OR column) | **Two-dimensional** (rows AND columns) |
| **Primary Strength** | Component UI layout, dynamic items | Page structure, dashboards, galleries |
| **Layout Flow** | Content-driven (items push layout) | Layout-driven (grid defines placement) |
| **Best Used For** | Navbars, button groups, badges | Dashboard shells, card grids, complex templates |

---

### 10.7 Practice Exercises

1. Build an auto-responsive card grid using \`repeat(auto-fit, minmax(250px, 1fr))\`.
2. Center content with \`place-items: center\` in a full-screen hero.
3. Structure an application dashboard using named \`grid-template-areas\`.
4. Build a 12-column responsive layout grid using the \`fr\` unit.

---

### 10.8 Module Recap

In this module, you learned:

- CSS Grid controls rows and columns simultaneously.
- The \`fr\` unit distributes available space flexibly.
- \`repeat(auto-fit, minmax(...))\` builds responsive grids without media queries.
- \`grid-template-areas\` provides a readable way to scaffold page regions.`,
    quiz: [
      {
        q: "What does the declaration 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));' achieve?",
        options: [
          "Creates exactly 3 columns on all screen sizes",
          "Creates an auto-responsive grid where columns are at least 250px and wrap automatically without media queries",
          "Forces a mobile-only layout",
          "Sets fixed 250px widths on every item",
        ],
        answer: 1,
        explanation: "auto-fit with minmax calculates column counts dynamically, wrapping and expanding columns to fill the row.",
      },
      {
        q: "What does 1fr represent in CSS Grid?",
        options: [
          "1 fixed frame",
          "1 fraction of the available free space in the grid container",
          "100px",
          "1% of screen height",
        ],
        answer: 1,
        explanation: "The fr unit represents a proportional fraction of leftover space inside the grid container.",
      },
      {
        q: "What is place-items: center shorthand for?",
        options: [
          "align-content: center and justify-content: center",
          "align-items: center and justify-items: center",
          "display: grid and display: flex",
          "margin: 0 auto",
        ],
        answer: 1,
        explanation: "place-items: center sets both align-items and justify-items to center.",
      },
      {
        q: "When is CSS Grid preferred over Flexbox?",
        options: [
          "For a simple horizontal navigation bar",
          "When you need to control layout along both rows and columns simultaneously (two-dimensional)",
          "Only when using Internet Explorer",
          "Whenever styling text",
        ],
        answer: 1,
        explanation: "CSS Grid is designed for two-dimensional layouts where rows and columns must align together.",
      },
      {
        q: "How do you assign an HTML element to a named grid-template-area named 'sidebar'?",
        options: [
          "grid-name: sidebar;",
          "grid-area: sidebar;",
          "area: sidebar;",
          "grid-template: sidebar;",
        ],
        answer: 1,
        explanation: "The grid-area property binds a child element to a named grid area.",
      },
    ],
    drill: [
      "Create a responsive card grid with repeat(auto-fit, minmax(260px, 1fr)).",
      "Center an element using display: grid and place-items: center.",
      "Build a dashboard layout with named grid-template-areas.",
      "Switch grid-template-areas on a mobile breakpoint.",
      "Explain the difference between Flexbox and Grid in 60 seconds.",
    ],
  },
  {
    id: "css-m11",
    number: 11,
    title: "Module 11: Responsive Design, Media Queries, and Container Queries",
    emoji: "📱",
    summary: "Module 11: Responsive Design, Media Queries, and Container Queries",
    content: `## Module 11: Responsive Design, Media Queries, and Container Queries

### 11.1 Module Overview

Responsive web design ensures that interfaces adapt gracefully across screen sizes: mobile devices, tablets, laptops, and ultra-wide desktop monitors. Modern responsive design combines a mobile-first approach, relative units, viewport media queries, and modern **container queries**.

By the end of this module, you should be able to:

- Apply a mobile-first responsive design strategy.
- Write modern media queries using \`min-width\`.
- Compare relative units: \`rem\`, \`em\`, \`%\`, \`vw\`, \`vh\`, and \`ch\`.
- Understand and implement modern **CSS Container Queries** (\`@container\`).

---

### 11.2 Mobile-First Approach

In a mobile-first workflow, base CSS styles target small mobile screens without media queries. Media queries then use \`min-width\` to layer on enhancements for larger screens:

\`\`\`css
/* Base styles (Mobile: 1 column) */
.cards-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet: 2 columns */
@media screen and (min-width: 768px) {
  .cards-layout {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Desktop: 3 columns */
@media screen and (min-width: 1024px) {
  .cards-layout {
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem;
  }
}
\`\`\`

**Why mobile-first?**
- Mobile devices have the slowest processors and network speeds; keeping base CSS simple ensures fast rendering.
- Code is cleaner and more additive than overriding desktop styles with \`max-width\`.

---

### 11.3 Relative Units Reference

| Unit | Reference Basis | Best Use Case |
|---|---|---|
| **\`rem\`** | Root (\`<html>\`) font-size (usually 16px) | Typography, padding, margins (respects user accessibility settings) |
| **\`em\`** | Current element font-size | Component-scoped padding, icons that scale with text |
| **\`%\`** | Parent container dimensions | Fluid widths |
| **\`vw\` / \`vh\`** | 1% of viewport width / height | Full-screen sections, fluid scaling |
| **\`dvh\` / \`lvh\`** | Dynamic / Large viewport height | Full-height layouts on mobile browsers with collapsible URL bars |
| **\`ch\`** | Width of the \`0\` character in active font | Constraining paragraph reading line lengths (\`max-width: 65ch\`) |

---

### 11.4 Modern CSS Container Queries (\`@container\`)

Traditional media queries evaluate the **entire browser viewport width**. This can cause issues for reusable components: a card placed in a narrow sidebar should display in a compact format even on a wide desktop screen.

**Container Queries** allow a component to style itself based on the width of its **parent container**:

\`\`\`css
/* 1. Define parent as a container context */
.card-wrapper {
  container-type: inline-size;
  container-name: card-container;
}

/* 2. Base component styles (narrow layout) */
.card {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* 3. Re-layout based on parent container width, regardless of viewport! */
@container card-container (min-width: 450px) {
  .card {
    flex-direction: row;
    align-items: center;
  }
}
\`\`\`

---

### 11.5 Practice Exercises

1. Build a 3-tier mobile-first layout using \`min-width\` breakpoints.
2. Constrain prose article text to an accessible line length using \`max-width: 65ch\`.
3. Build a reusable card component that responds to its parent container size using \`@container\`.
4. Use \`100dvh\` to prevent mobile address bar layout jumps on full-screen heroes.

---

### 11.6 Module Recap

In this module, you learned:

- Mobile-first design builds upward using \`min-width\` media queries.
- \`rem\` units respect user root accessibility settings; \`ch\` units constrain line length.
- New viewport units (\`dvh\`) fix mobile address bar jump bugs.
- Container queries (\`@container\`) allow components to adapt to their parent container size.`,
    quiz: [
      {
        q: "Why is a mobile-first approach (using min-width) preferred over desktop-first (using max-width)?",
        options: [
          "Mobile devices cannot read max-width",
          "It writes simpler base styles for performance-constrained devices and progressively layers enhancements",
          "It is required by CSS Grid",
          "It disables JavaScript",
        ],
        answer: 1,
        explanation: "Mobile-first establishes lightweight base styles for mobile devices, adding layout enhancements as screens widen.",
      },
      {
        q: "What is the primary difference between a media query and a container query?",
        options: [
          "Media queries evaluate viewport dimensions; container queries evaluate parent container dimensions",
          "Container queries only work in React",
          "Media queries are deprecated",
          "There is no difference",
        ],
        answer: 0,
        explanation: "Media queries check global viewport size, while container queries check the dimensions of the component's parent container.",
      },
      {
        q: "Why is 'rem' preferred over 'px' for font sizing?",
        options: [
          "rem is larger than px",
          "rem respects the user's browser-configured default font size for accessibility",
          "px is deprecated in CSS3",
          "rem works only in Flexbox",
        ],
        answer: 1,
        explanation: "Using rem allows text to scale up or down if a user changes their browser's default font size settings.",
      },
      {
        q: "What does 'max-width: 65ch;' do for body copy readability?",
        options: [
          "Sets width to 65 characters of font 0, creating an optimal readable line length",
          "Forces 65 lines of text",
          "Sets padding to 65px",
          "Limits text to 65 words",
        ],
        answer: 0,
        explanation: "Setting max-width in 'ch' units constrains reading line lengths to around 45-75 characters, which is optimal for readability.",
      },
      {
        q: "What problem does the dynamic viewport height unit '100dvh' solve on mobile devices?",
        options: [
          "Prevents layout jumps caused by mobile browser address bars showing and hiding",
          "Stops horizontal scrolling",
          "Improves contrast",
          "Loads images faster",
        ],
        answer: 0,
        explanation: "100dvh adapts dynamically as browser UI chrome (address bars) expands and collapses during scrolling.",
      },
    ],
    drill: [
      "Write a mobile-first responsive layout with breakpoints at 768px and 1024px.",
      "Constrain reading paragraph width to 65ch.",
      "Build a responsive card component using @container queries.",
      "Compare rem vs em behavior inside nested elements.",
      "Explain container queries in 60 seconds.",
    ],
  },
  {
    id: "css-m12",
    number: 12,
    title: "Module 12: Transitions, Transforms, Animations, and Reduced Motion",
    emoji: "✨",
    summary: "Module 12: Transitions, Transforms, Animations, and Reduced Motion",
    content: `## Module 12: Transitions, Transforms, Animations, and Reduced Motion

### 12.1 Module Overview

CSS transitions and keyframe animations provide smooth visual feedback and delight without bogging down the JavaScript thread. Running animations on GPU-accelerated properties (\`transform\` and \`opacity\`) keeps rendering at a smooth 60fps, while respecting \`prefers-reduced-motion\` ensures accessible experiences for users with vestibular sensitivities.

By the end of this module, you should be able to:

- Create smooth state transitions with the \`transition\` property.
- Apply 2D transforms: \`translate()\`, \`scale()\`, \`rotate()\`.
- Build multi-stage keyframe animations using \`@keyframes\`.
- Optimize performance by animating only \`transform\` and \`opacity\`.
- Support the \`prefers-reduced-motion\` media query for accessibility.

---

### 12.2 CSS Transitions

Transitions smoothly interpolate property changes between two states (e.g. normal and \`:hover\`):

\`\`\`css
.button {
  background-color: #2563eb;
  /* transition: [property] [duration] [timing-function] [delay] */
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.button:hover {
  background-color: #1d4ed8;
  transform: translateY(-2px);
}
\`\`\`

---

### 12.3 2D Transforms

Transforms modify visual positioning and shape without altering normal document layout or triggering reflow:

\`\`\`css
/* Translate (move) */
.modal {
  transform: translate(-50%, -50%);
}

/* Scale (grow/shrink) */
.card:hover {
  transform: scale(1.03);
}

/* Rotate */
.icon-rotate {
  transform: rotate(45deg);
}
\`\`\`

---

### 12.4 Keyframe Animations (\`@keyframes\`)

Keyframe animations can run automatically and define complex, multi-stage sequences:

\`\`\`css
@keyframes pulseGlow {
  0% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.08);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0.8;
  }
}

.pulse-badge {
  /* animation: [name] [duration] [timing] [delay] [count] [direction] [fill-mode] */
  animation: pulseGlow 2s ease-in-out infinite;
}
\`\`\`

---

### 12.5 Performance: The Golden Rule of Animation

To maintain 60fps performance and avoid UI stutter:

- **Animate only**: \`transform\` and \`opacity\` (handled on the GPU compositor thread without triggering Layout or Paint).
- **Avoid animating**: \`width\`, \`height\`, \`top\`, \`left\`, \`margin\`, \`padding\` (forces expensive browser Layout reflows on every single frame).

---

### 12.6 Accessibility: Respecting \`prefers-reduced-motion\`

Users with vestibular disorders or motion sensitivities can request reduced motion in their operating system settings. Always respect this preference in your CSS:

\`\`\`css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
\`\`\`

---

### 12.7 Practice Exercises

1. Build an interactive card with a smooth hover lift effect using \`transform: translateY(-4px)\`.
2. Create an infinite rotating loading spinner using \`@keyframes\` and \`transform: rotate()\`.
3. Add a pulse animation to a call-to-action button.
4. Test that all animations are disabled when \`prefers-reduced-motion\` is enabled.

---

### 12.8 Module Recap

In this module, you learned:

- Transitions smooth state changes between selectors.
- Transforms alter visual geometry without triggering document layout reflows.
- Keyframes define multi-step animation sequences.
- Restricting animations to \`transform\` and \`opacity\` ensures smooth 60fps performance.
- \`prefers-reduced-motion\` is an essential accessibility requirement for motion sensitivity.`,
    quiz: [
      {
        q: "Which properties are GPU-accelerated and recommended for smooth 60fps animations?",
        options: [
          "width and height",
          "top and left",
          "transform and opacity",
          "margin and padding",
        ],
        answer: 2,
        explanation: "transform and opacity are composited directly on the GPU, avoiding expensive Layout and Paint phases.",
      },
      {
        q: "What does the 'transform: translateY(-4px);' declaration do on hover?",
        options: [
          "Moves the element up by 4px without affecting surrounding document layout",
          "Increases top padding by 4px",
          "Deletes 4px of margin",
          "Rotates the element",
        ],
        answer: 0,
        explanation: "translateY shifts the visual rendering vertically without triggering a layout reflow.",
      },
      {
        q: "What does the prefers-reduced-motion media query indicate?",
        options: [
          "The user's battery is low",
          "The user has indicated in their OS settings that they prefer minimized non-essential animations",
          "The screen is small",
          "The browser is slow",
        ],
        answer: 1,
        explanation: "prefers-reduced-motion informs developers that the user requested minimized motion for accessibility reasons.",
      },
      {
        q: "What property controls how a keyframe animation applies styles before starting and after finishing?",
        options: ["animation-fill-mode", "animation-direction", "animation-state", "animation-persist"],
        answer: 0,
        explanation: "animation-fill-mode (e.g. 'forwards') tells the element whether to retain ending keyframe styles after finishing.",
      },
      {
        q: "What is the difference between a transition and an animation?",
        options: [
          "Transitions interpolate between two states on trigger; animations define multi-step keyframes that can run automatically",
          "Animations cannot be looped",
          "Transitions require JavaScript",
          "There is no difference",
        ],
        answer: 0,
        explanation: "Transitions interpolate between start and end states; animations can run multi-stage keyframes on their own.",
      },
    ],
    drill: [
      "Build a button with hover color and translateY transitions.",
      "Create a continuous rotating loading spinner with @keyframes.",
      "Add prefers-reduced-motion support to disable animations.",
      "Verify 60fps rendering in Chrome DevTools Performance panel.",
      "Explain the performance difference between transform and top in 60 seconds.",
    ],
  },
  {
    id: "css-m13",
    number: 13,
    title: "Module 13: Modern CSS Features – Logical Properties, :has(), and Subgrid",
    emoji: "🚀",
    summary: "Module 13: Modern CSS Features – Logical Properties, :has(), and Subgrid",
    content: `## Module 13: Modern CSS Features – Logical Properties, :has(), and Subgrid

### 13.1 Module Overview

CSS is evolving rapidly. Modern CSS specifications introduce logical properties for internationalization, the powerful \`:has()\` relational parent selector, \`aspect-ratio\` for responsive media sizing, \`@supports\` feature queries, and Subgrid for aligned nested grids.

By the end of this module, you should be able to:

- Use logical properties (\`margin-inline\`, \`padding-block\`) instead of physical directions.
- Style parent containers conditionally using the \`:has()\` selector.
- Enforce responsive dimensions with \`aspect-ratio\`.
- Check browser capability support using \`@supports\`.
- Work with subgrid to align nested child elements across parent grids.

---

### 13.2 Logical Properties (Internationalization Ready)

Physical properties (\`margin-left\`, \`padding-top\`) assume left-to-right (LTR) top-to-bottom reading modes. **Logical properties** adapt automatically to the document's writing mode and direction (\`dir="rtl"\` for Arabic or Hebrew):

| Physical Property | Logical Property | Meaning |
|---|---|---|
| \`margin-left\` / \`margin-right\` | \`margin-inline\` | Along reading text axis |
| \`margin-top\` / \`margin-bottom\` | \`margin-block\` | Perpendicular to text axis |
| \`padding-left\` / \`padding-right\` | \`padding-inline\` | Padding along reading line |
| \`padding-top\` / \`padding-bottom\` | \`padding-block\` | Padding along block flow |
| \`text-align: left\` | \`text-align: start\` | Aligns to beginning of text flow |

\`\`\`css
.card {
  padding-inline: 1.5rem;
  padding-block: 2rem;
  margin-inline: auto; /* Replaces margin: 0 auto! */
}
\`\`\`

---

### 13.3 The \`:has()\` Relational Selector (The Parent Selector)

The \`:has()\` pseudo-class selects an element based on its children or descendant elements:

\`\`\`css
/* Style a card differently IF it contains an image */
.card:has(img) {
  padding-top: 0;
}

/* Dim the submit button IF the form contains any invalid inputs */
form:has(input:invalid) button[type="submit"] {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Style figure caption when the figure contains a video */
figure:has(video) figcaption {
  font-weight: bold;
}
\`\`\`

---

### 13.4 \`aspect-ratio\`

Lock an element's proportions without old padding-top hacks:

\`\`\`css
.video-container {
  width: 100%;
  aspect-ratio: 16 / 9;
}

.square-card {
  aspect-ratio: 1 / 1;
}
\`\`\`

---

### 13.5 Feature Queries (\`@supports\`)

Progressively enhance modern styles while maintaining stable fallbacks:

\`\`\`css
/* Default flex fallback */
.layout {
  display: flex;
}

/* Enhanced grid if supported by browser */
@supports (display: grid) {
  .layout {
    display: grid;
  }
}
\`\`\`

---

### 13.6 Practice Exercises

1. Refactor physical spacing (\`margin-left\`, \`padding-right\`) to logical properties.
2. Use \`:has()\` to highlight an input label when its radio button is checked.
3. Build a video embed card with a fixed \`aspect-ratio: 16 / 9\`.
4. Wrap a modern subgrid layout inside an \`@supports (grid-template-rows: subgrid)\` block.

---

### 13.7 Module Recap

In this module, you learned:

- Logical properties adapt spacing automatically across reading directions (LTR vs RTL).
- \`:has()\` enables styling parent containers based on descendant conditions.
- \`aspect-ratio\` enforces box proportions cleanly without layout hacks.
- \`@supports\` ensures progressive enhancement for cutting-edge CSS features.`,
    quiz: [
      {
        q: "What does margin-inline: auto do in standard left-to-right writing modes?",
        options: [
          "Centers the block horizontally (replaces margin-left: auto; margin-right: auto)",
          "Removes all margins",
          "Centers the block vertically",
          "Sets margins to 10px",
        ],
        answer: 0,
        explanation: "margin-inline sets spacing along the inline (horizontal) axis, centering the element in LTR and RTL modes.",
      },
      {
        q: "What does the selector 'article:has(img)' target?",
        options: [
          "The <img> inside the article",
          "The <article> element only if it contains an <img> descendant",
          "All images on the page",
          "Articles without images",
        ],
        answer: 1,
        explanation: ":has() acts as a parent selector, selecting the article element when an img is present inside it.",
      },
      {
        q: "What does the aspect-ratio property accomplish?",
        options: [
          "Changes screen resolution",
          "Maintains a preferred width-to-height ratio on an element automatically",
          "Rotates the element 90 degrees",
          "Crops background images",
        ],
        answer: 1,
        explanation: "aspect-ratio maintains a specified width-to-height proportion across responsive scaling.",
      },
      {
        q: "What is the purpose of the @supports rule in CSS?",
        options: [
          "Applies styles conditionally based on browser support for a CSS feature",
          "Connects to customer support",
          "Checks JavaScript version",
          "Tests internet speed",
        ],
        answer: 0,
        explanation: "@supports tests whether the user agent supports a given CSS property: value pair.",
      },
      {
        q: "Why are logical properties (e.g. padding-inline) preferred in internationalized web apps?",
        options: [
          "They load faster",
          "They adapt automatically between Left-to-Right (LTR) and Right-to-Left (RTL) writing modes",
          "They bypass the box model",
          "They are required by Flexbox",
        ],
        answer: 1,
        explanation: "Logical properties adapt automatically based on the document's writing mode (e.g., LTR vs RTL).",
      },
    ],
    drill: [
      "Replace margin: 0 auto with margin-inline: auto.",
      "Style a form container using form:has(input:focus).",
      "Set an element to aspect-ratio: 16 / 9.",
      "Check CSS feature support using an @supports query.",
      "Explain the power of :has() in 60 seconds.",
    ],
  },
  {
    id: "css-m14",
    number: 14,
    title: "Module 14: CSS Accessibility, High Contrast, and Performance",
    emoji: "♿",
    summary: "Module 14: CSS Accessibility, High Contrast, and Performance",
    content: `## Module 14: CSS Accessibility, High Contrast, and Performance

### 14.1 Module Overview

CSS directly impacts accessibility and rendering performance. Stripping focus outlines, choosing poor color contrast, and animating layout-heavy properties can ruin user experiences. This module focuses on accessible focus indicators, high-contrast theming, avoiding layout shifts (CLS), and rendering pipeline optimization.

By the end of this module, you should be able to:

- Create accessible, high-contrast keyboard focus indicators with \`:focus-visible\`.
- Never rely on color alone to communicate information.
- Respect Windows High Contrast Mode with \`forced-colors\`.
- Prevent layout shifts (CLS) by reserving media dimensions.
- Optimize rendering performance by avoiding expensive reflows.

---

### 14.2 Accessible Focus Indicators

**The Golden Rule:** Never remove focus outlines (\`outline: none\`) without providing a prominent, accessible alternative.

\`\`\`css
/* Bad: Leaves keyboard users blind to their active cursor position */
*:focus {
  outline: none;
}

/* Good: Shows custom high-contrast focus rings when navigating via keyboard */
.button:focus-visible,
a:focus-visible,
input:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}
\`\`\`

---

### 14.3 Communicating Beyond Color Alone

Users with color blindness may not distinguish between green (success) and red (error). Always pair color with icons, text labels, or distinct borders:

\`\`\`css
/* Error alert */
.alert-error {
  background-color: #fef2f2;
  color: #991b1b;
  border-left: 4px solid #b91c1c;
}

/* Pair with text or an icon */
.alert-error::before {
  content: "⚠ Error: ";
  font-weight: bold;
}
\`\`\`

---

### 14.4 Supporting Forced Colors / High Contrast Mode

Windows High Contrast Mode overrides website colors with a high-contrast user palette. Ensure borders and text remain readable:

\`\`\`css
@media (forced-colors: active) {
  .card {
    /* Use system color keywords or explicit borders */
    border: 2px solid CanvasText;
  }
  .button {
    forced-color-adjust: none; /* Only if custom colors are strictly necessary */
  }
}
\`\`\`

---

### 14.5 Rendering Performance Optimization

The browser's rendering path involves three phases: **Layout (Reflow)**, **Paint**, and **Composite**:

- **Layout-triggering properties (Slowest)**: \`width\`, \`height\`, \`margin\`, \`padding\`, \`top\`, \`left\`, \`font-size\`.
- **Paint-triggering properties (Moderate)**: \`color\`, \`background-color\`, \`box-shadow\`, \`border-color\`.
- **Composite-only properties (Fastest - 60fps)**: \`transform\`, \`opacity\`.

**Performance Best Practices**

- Animate only \`transform\` and \`opacity\`.
- Use \`content-visibility: auto\` on long, off-screen content lists to defer rendering.
- Avoid deeply nested, complex CSS selectors.

---

### 14.6 Practice Exercises

1. Build a custom focus ring using \`:focus-visible\` with \`outline-offset\`.
2. Design an alert banner that communicates error status using both color and icon/text signals.
3. Replace an animation targeting \`left\` with a GPU-composited \`transform: translateX()\`.
4. Audit a web page in Chrome DevTools to verify that focus rings remain visible across all interactive controls.

---

### 14.7 Module Recap

In this module, you learned:

- \`:focus-visible\` provides visible rings for keyboard users while avoiding outlines on mouse clicks.
- Information must never be communicated through color alone.
- \`transform\` and \`opacity\` run on the GPU compositor thread without triggering layout reflows.
- Clear media dimensions and optimized animations keep user experiences fast and accessible.`,
    quiz: [
      {
        q: "Why is '*:focus { outline: none; }' considered a critical accessibility violation?",
        options: [
          "It disables mouse clicks",
          "It removes visual focus indicators, leaving keyboard-only users unable to track where they are on the page",
          "It causes browser crashes",
          "It makes text unreadable",
        ],
        answer: 1,
        explanation: "Removing focus outlines leaves keyboard users unable to see which button, link, or input currently has focus.",
      },
      {
        q: "Why shouldn't color be the only way to indicate error status on an input?",
        options: [
          "Color is slow to render",
          "Users with color blindness or visual impairments may not perceive color differences",
          "CSS colors are unreliable",
          "Screen readers cannot read CSS",
        ],
        answer: 1,
        explanation: "WCAG guidelines require that color alone is not used to convey information or distinguish visual elements.",
      },
      {
        q: "Which rendering phase is triggered by animating 'top' or 'left'?",
        options: [
          "Layout (Reflow) - the most computationally expensive phase",
          "Composite only",
          "No rendering phase",
          "Network download",
        ],
        answer: 0,
        explanation: "Modifying top or left triggers Layout, forcing the browser to recalculate the geometry of the entire page.",
      },
      {
        q: "What CSS property defers rendering of off-screen DOM content to improve initial page load speed?",
        options: ["content-visibility: auto;", "display: defer;", "render: lazy;", "visibility: auto;"],
        answer: 0,
        explanation: "content-visibility: auto defers the layout and painting of off-screen elements until they approach the viewport.",
      },
      {
        q: "How does :focus-visible improve the experience for mouse users while supporting keyboard users?",
        options: [
          "It disables all focus rings",
          "It shows focus rings when navigating via keyboard but suppresses them on mouse clicks",
          "It enlarges buttons on hover",
          "It converts forms to dialogs",
        ],
        answer: 1,
        explanation: ":focus-visible displays focus rings only when focus needs to be visually prominent, such as during keyboard navigation.",
      },
    ],
    drill: [
      "Style an accessible focus-visible ring on buttons and links.",
      "Design an alert box pairing color with text icons for color-blind accessibility.",
      "Refactor a top/left animation to use transform: translate().",
      "Apply content-visibility: auto to a long list of off-screen cards.",
      "Explain the CSS rendering performance pipeline in 60 seconds.",
    ],
  },
  {
    id: "css-m15",
    number: 15,
    title: "Module 15: CSS Architecture – BEM, CSS Modules, and Utility-First",
    emoji: "🏛️",
    summary: "Module 15: CSS Architecture – BEM, CSS Modules, and Utility-First",
    content: `## Module 15: CSS Architecture – BEM, CSS Modules, and Utility-First

### 15.1 Module Overview

As web applications scale to hundreds of components and pages, unstructured CSS becomes hard to maintain: specificity conflicts multiply, styles collide globally, and dead CSS accumulates. Modern CSS architectures provide structured methodologies: BEM (Block Element Modifier), CSS Modules, and Utility-First styling (Tailwind CSS).

By the end of this module, you should be able to:

- Structure stylesheets using the BEM naming methodology.
- Understand how CSS Modules solve global scope collisions.
- Explain the utility-first methodology.
- Choose the right CSS architecture for a project.

---

### 15.2 BEM (Block, Element, Modifier)

BEM is a naming convention that creates modular, reusable component styles with low, predictable specificity:

- **Block**: Standalone entity that has meaning on its own (\`.card\`, \`.nav\`).
- **Element**: Part of a block tied to its parent (\`.card__title\`, \`.card__button\`).
- **Modifier**: Flag on a block or element that changes appearance or behavior (\`.card--featured\`, \`.card__button--primary\`).

\`\`\`html
<article class="card card--featured">
  <h3 class="card__title">React 19 Mastery</h3>
  <p class="card__description">Learn modern server components and hooks.</p>
  <button class="card__button card__button--primary">Enroll Now</button>
</article>
\`\`\`

\`\`\`css
/* Low, single-class specificity: always 0-1-0 */
.card { padding: 1.5rem; border-radius: 8px; }
.card--featured { border: 2px solid #2563eb; }
.card__title { font-size: 1.25rem; }
.card__button { padding: 0.5rem 1rem; }
.card__button--primary { background-color: #2563eb; color: #fff; }
\`\`\`

---

### 15.3 CSS Modules (Locally Scoped CSS)

In frameworks like React, Next.js, and Vite, CSS Modules prevent global namespace collisions by automatically hashing class names at build time:

\`\`\`css
/* Button.module.css */
.button {
  background-color: #2563eb;
  padding: 0.5rem 1rem;
}

.danger {
  background-color: #ef4444;
}
\`\`\`

\`\`\`tsx
// Button.tsx
import styles from "./Button.module.css";

export function Button({ isDanger }: { isDanger?: boolean }) {
  // Compiles to: class="Button_button__a1b2c Button_danger__x9y8z"
  return (
    <button className={\`\${styles.button} \${isDanger ? styles.danger : ""}\`}>
      Click Me
    </button>
  );
}
\`\`\`

---

### 15.4 Utility-First CSS (Tailwind CSS)

Utility-first CSS applies single-purpose utility classes directly in markup. This speeds up development, keeps design tokens consistent, and prevents unused CSS from accumulating:

\`\`\`html
<button class="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors">
  Enroll Now
</button>
\`\`\`

---

### 15.5 Architecture Comparison

| Methodology | Primary Strength | Trade-off |
|---|---|---|
| **BEM** | Zero build step, low specificity, clear semantic structure | Verbose class names in HTML |
| **CSS Modules** | Scoped class names, zero global leaks | Requires a build bundler (Vite, Webpack) |
| **Utility-First** | Fast development, uniform design tokens, tiny production bundle | Dense HTML markup |

---

### 15.6 Practice Exercises

1. Refactor a messy nested stylesheet into clean BEM classes.
2. Build a reusable React button component using CSS Modules.
3. Compare the generated production bundle sizes between raw CSS and utility-first styling.
4. Establish a component directory structure pairing components with their stylesheets.

---

### 15.7 Module Recap

In this module, you learned:

- BEM organizes styles into Block, Element, and Modifier classes with flat \`0-1-0\` specificity.
- CSS Modules hash class names at build time to prevent global collisions.
- Utility-first CSS uses atomic utility classes directly in markup for fast, consistent styling.
- Choosing a consistent architecture prevents specificity conflicts as codebases grow.`,
    quiz: [
      {
        q: "What do the three parts of BEM represent in 'card__button--primary'?",
        options: [
          "Block: card, Element: button, Modifier: primary",
          "Base, Extra, Model",
          "Box, Element, Method",
          "Background, Border, Margin",
        ],
        answer: 0,
        explanation: "BEM stands for Block (card), Element (__button), and Modifier (--primary).",
      },
      {
        q: "How do CSS Modules eliminate global naming collisions?",
        options: [
          "By disabling CSS inheritance",
          "By automatically generating unique, hashed class names at build time (e.g. Button_button__x1y2)",
          "By running styles in an iframe",
          "By converting CSS to JavaScript objects",
        ],
        answer: 1,
        explanation: "CSS Modules scope class names locally by appending a unique hash to class names during bundling.",
      },
      {
        q: "What is the typical specificity of a properly written BEM class selector?",
        options: ["1-0-0", "0-1-0", "0-0-1", "0-2-1"],
        answer: 1,
        explanation: "BEM uses single class selectors, keeping specificity flat at 0-1-0 across the codebase.",
      },
      {
        q: "What is a key advantage of utility-first CSS frameworks like Tailwind CSS?",
        options: [
          "No HTML is required",
          "Consistent design tokens, rapid styling without leaving markup, and automatic pruning of unused CSS",
          "They disable media queries",
          "They make CSS files larger",
        ],
        answer: 1,
        explanation: "Utility-first CSS keeps design tokens consistent and purges unused styles to produce small production bundles.",
      },
      {
        q: "Why is deep selector nesting (e.g. .card .container ul li a span) considered an anti-pattern?",
        options: [
          "It runs out of memory",
          "It creates high specificity that is difficult to override and tightly couples styles to HTML DOM structure",
          "Browsers reject deep nesting",
          "It only works on desktop",
        ],
        answer: 1,
        explanation: "Deep selector nesting inflates specificity and makes styles brittle to HTML markup changes.",
      },
    ],
    drill: [
      "Refactor a multi-level nested selector rule into BEM classes.",
      "Build a component using CSS Modules in React or Vite.",
      "Style a card using utility classes and compare with BEM.",
      "Organize components with co-located module stylesheets.",
      "Explain BEM in 60 seconds.",
    ],
  },
  {
    id: "css-m16",
    number: 16,
    title: "Module 16: Common Layout Bugs and Debugging Strategies",
    emoji: "🐞",
    summary: "Module 16: Common Layout Bugs and Debugging Strategies",
    content: `## Module 16: Common Layout Bugs and Debugging Strategies

### 16.1 Module Overview

Even experienced frontend developers encounter common CSS bugs: centering failures, broken absolute positioning, inert \`z-index\` layers, unclipped overflowing media, and unintended horizontal scrolling on mobile devices. This module provides a diagnostic framework and proven fixes for the most common CSS issues.

By the end of this module, you should be able to:

- Diagnose and center any element reliably.
- Fix broken absolute positioning contexts.
- Resolve \`z-index\` stacking context issues.
- Prevent unconstrained image overflows.
- Eliminate horizontal page scrollbars on mobile devices.

---

### 16.2 The Top 6 CSS Layout Bugs and Proven Fixes

**Bug 1: Element is Not Centering**

\`\`\`css
/* Modern Fix (Flexbox) */
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* Or Modern Fix (Grid) */
.parent {
  display: grid;
  place-items: center;
}
\`\`\`

**Bug 2: \`position: absolute\` Escapes to the Top of the Page**

An absolutely positioned element looks up the DOM tree for a positioned ancestor. If none exists, it anchors to the viewport.
**Fix**: Add \`position: relative\` to the intended parent container:

\`\`\`css
.parent-container {
  position: relative; /* Establishes positioning context! */
}

.child-badge {
  position: absolute;
  top: 0;
  right: 0;
}
\`\`\`

**Bug 3: \`z-index\` Has No Effect**

\`z-index\` has no effect on elements with \`position: static\`, or when a parent stacking context caps the child's layer.
**Fix**: Ensure \`position\` is set (e.g. \`relative\` or \`fixed\`) and check for parent stacking contexts created by \`opacity\`, \`transform\`, or \`filter\`:

\`\`\`css
.modal-layer {
  position: fixed;
  z-index: 1000;
}
\`\`\`

**Bug 4: Images Overflow Their Containers**

By default, raster images render at their natural pixel size and can spill out of grid or flex columns.
**Fix**: Add fluid image constraints in your global reset:

\`\`\`css
img, video {
  max-width: 100%;
  height: auto;
  display: block;
}
\`\`\`

**Bug 5: Unexpected Horizontal Scrollbar on Mobile**

Caused by fixed-width elements (e.g. \`width: 1200px\`), unconstrained margins, or elements positioned outside the viewport.
**Fix**: Use fluid constraints with \`min()\`:

\`\`\`css
.container {
  width: min(100%, 1200px);
  margin-inline: auto;
}
\`\`\`

To identify which element is causing the overflow in browser DevTools:

\`\`\`javascript
// Run in console to highlight overflowing elements
document.querySelectorAll("*").forEach((el) => {
  if (el.offsetWidth > document.documentElement.offsetWidth) {
    console.log("Overflowing element:", el);
  }
});
\`\`\`

**Bug 6: Confusing Margin Collapsing**

Vertical margins between siblings collapse unexpectedly into a single shared margin.
**Fix**: Use Flexbox or Grid with the \`gap\` property instead of vertical margins.

---

### 16.3 Practice Exercises

1. Debug and fix a broken absolute badge that is escaping its parent container.
2. Resolve a horizontal scrollbar bug on mobile using \`width: min(100%, 1200px)\`.
3. Fix an element whose \`z-index: 999\` is stuck behind a sibling container.
4. Replace sibling margins with modern Flexbox \`gap\`.

---

### 16.4 Module Recap

In this module, you learned:

- Centering is solved cleanly with \`display: flex\` or \`place-items: center\`.
- \`position: absolute\` requires a non-static parent context (typically \`position: relative\`).
- \`z-index\` requires positioned elements and is constrained by parent stacking contexts.
- Fluid image rules (\`max-width: 100%\`) prevent container overflows.
- Fluid containers (\`width: min(100%, ...)\`) eliminate mobile horizontal scrollbars.`,
    quiz: [
      {
        q: "Why does 'position: absolute' on a child element sometimes position relative to the entire page body?",
        options: [
          "The child is too large",
          "None of the child's ancestor elements have a position other than static",
          "JavaScript is missing",
          "Browsers ban absolute positioning",
        ],
        answer: 1,
        explanation: "Absolute elements look up the DOM tree for the nearest positioned ancestor; if none is found, they default to the document body.",
      },
      {
        q: "What CSS rule prevents images from spilling outside their parent columns?",
        options: [
          "img { max-width: 100%; height: auto; }",
          "img { width: 1000px; }",
          "img { overflow: auto; }",
          "img { position: fixed; }",
        ],
        answer: 0,
        explanation: "max-width: 100% and height: auto ensure images shrink proportionally to fit within their parent container.",
      },
      {
        q: "Why does z-index fail to work on a default <div> element?",
        options: [
          "divs cannot have z-index",
          "By default, elements have position: static, and z-index only works on positioned elements or flex/grid items",
          "z-index only works in dark mode",
          "The number is too small",
        ],
        answer: 1,
        explanation: "z-index requires an element to be positioned (non-static) or to participate in a flex/grid formatting context.",
      },
      {
        q: "How can you prevent a fixed-width container from causing horizontal scrollbars on mobile screens?",
        options: [
          "Use 'width: min(100%, 1200px);' instead of 'width: 1200px;'",
          "Set body { overflow: hidden; }",
          "Add 100px padding",
          "Disable media queries",
        ],
        answer: 0,
        explanation: "Using width: min(100%, 1200px) allows the container to shrink to fit smaller screens while capping at 1200px.",
      },
      {
        q: "What is the cleanest modern replacement for fragile vertical sibling margins?",
        options: [
          "Floats",
          "Flexbox or Grid containers with the gap property",
          "Empty <br> tags",
          "JavaScript spacing libraries",
        ],
        answer: 1,
        explanation: "Using gap with Flexbox or Grid avoids margin collapsing issues and simplifies spacing between items.",
      },
    ],
    drill: [
      "Center an element using place-items: center in CSS Grid.",
      "Fix an escaping absolute badge by adding position: relative to the parent.",
      "Add max-width: 100% and height: auto to all images.",
      "Troubleshoot and fix a z-index layering issue.",
      "Explain how to fix horizontal scrollbars in 60 seconds.",
    ],
  },
  {
    id: "css-m17",
    number: 17,
    title: "Module 17: CSS3 Interview Questions – Part 1 (Q1–Q22)",
    emoji: "❓",
    summary: "Module 17: CSS3 Interview Questions – Part 1 (Q1–Q22)",
    content: `## Module 17: CSS3 Interview Questions – Part 1 (Q1–Q22)

### 17.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is CSS and why is it called "Cascading"?

CSS stands for Cascading Style Sheets. It is called "cascading" because multiple style sheets and rules can target the same element, and CSS resolves conflicts using origin, importance, specificity, and source order.

**Interview-ready answer**

CSS is the stylesheet language that controls the presentation of HTML. It is called cascading because when multiple rules match an element, the browser resolves conflicts through a defined cascade hierarchy: origin, specificity, inheritance, and source order.

---

### Q2. What is specificity?

Specificity is the algorithm browsers use to determine which CSS rule applies when multiple selectors match the same element.

Order of dominance:
\`Inline styles > IDs > Classes / Pseudo-classes / Attributes > Elements / Pseudo-elements\`

---

### Q3. What is the CSS Box Model?

The box model represents every HTML element as four concentric rectangular boxes:
\`Content → Padding → Border → Margin\`.

Using \`box-sizing: border-box\` ensures padding and borders are included within the declared width and height.

---

### Q4. What is the difference between padding and margin?

- **Padding**: Internal space between the content and the element's border. The element's background color renders behind padding.
- **Margin**: External space outside the border that pushes adjacent elements away. Margins are transparent and can collapse vertically.

---

### Q5. What is box-sizing: border-box?

It changes how element dimensions are calculated. Under \`border-box\`, padding and border widths fit inside the declared \`width\` and \`height\`, rather than expanding the total box size.

---

### Q6. Compare display: none, visibility: hidden, and opacity: 0.

- **\`display: none\`**: Element is removed from layout and the accessibility tree; occupies no space.
- **\`visibility: hidden\`**: Element is invisible and removed from the accessibility tree, but its layout space is preserved.
- **\`opacity: 0\`**: Element is visually transparent, preserves layout space, and remains interactive and accessible unless disabled.

---

### Q7. Compare position: relative, absolute, fixed, and sticky.

- **\`relative\`**: Offsets an element from its normal position while preserving its original space in document flow.
- **\`absolute\`**:
`,
    quiz: [],
    drill: [],
  },
];

// Keep the available lessons separate from the interview Q&A module.
export const cssLearningModules = cssCourseModules.filter(
  (module) => module.number !== 17,
);

const cssQuestionModule = cssCourseModules.find((module) => module.number === 17);
const cssQuestionBoundaries = [
  ...(cssQuestionModule?.content.matchAll(/^### Q(\d+)\. (.+)$/gm) ?? []),
];

export const cssInterviewQuestions = cssQuestionBoundaries.map((match, index) => {
  const start = (match.index ?? 0) + match[0].length;
  const end = cssQuestionBoundaries[index + 1]?.index ?? cssQuestionModule?.content.length;
  return {
    number: Number(match[1]),
    question: match[2],
    answer: cssQuestionModule?.content.slice(start, end).trim() ?? "",
  };
});

export const css3Course: import("./types").TechDepthCourseData = {
  slug: "css3",
  name: "CSS3",
  category: "Web development",
  modules: cssLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: cssInterviewQuestions,
};