// Independent TechDepth React.js content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const reactCourseModules: CourseModule[] = [
  {
    id: "react-m1",
    number: 1,
    title: "Module 1: React Fundamentals and Component-Driven Architecture",
    emoji: "⚛️",
    summary: "Module 1: React Fundamentals and Component-Driven Architecture",
    content: `## Module 1 – React Fundamentals and Component-Driven Architecture

### 1.1 Module Overview

React is a declarative, component-based JavaScript library for building modern user interfaces. Instead of manually traversing and manipulating the browser DOM, you describe what the UI should look like for a given state, and React efficiently computes and applies the minimal necessary DOM mutations.

By the end of this module, you should be able to:

- Explain what React is and why it dominates modern frontend engineering.
- Contrast imperative DOM manipulation with declarative UI rendering.
- Understand the component-driven development model.
- Set up a modern React development environment using Vite.
- Structure a clean, scalable production React project layout.

---

### 1.2 Declarative versus Imperative UI

\`\`\`text
IMPERATIVE (Vanilla JS)               DECLARATIVE (React)
"How to update step-by-step"           "What the UI should look like"

  const el = document.getElementById();     function Counter() {
  el.textContent = count;                      const [count, setCount] = useState(0);
  el.classList.add("active");                  return <h1 className="active">{count}</h1>;
  // Manual DOM synchronization             }
\`\`\`

---

### 1.3 The Component Mental Model

A component is an independent, reusable, isolated piece of UI that pairs layout logic with appearance:

\`\`\`text
+-------------------------------------------------------+
|  <App />                                              |
|  +-------------------------------------------------+  |
|  |  <Header />                                     |  |
|  |  +-------------------+  +--------------------+  |  |
|  |  | <Logo />          |  | <Navigation />     |  |  |
|  |  +-------------------+  +--------------------+  |  |
|  +-------------------------------------------------+  |
|  +-------------------------------------------------+  |
|  |  <CourseList />                                 |  |
|  |  +------------------+  +---------------------+  |  |
|  |  | <CourseCard />   |  | <CourseCard />      |  |  |
|  |  +------------------+  +---------------------+  |  |
|  +-------------------------------------------------+  |
|  +-------------------------------------------------+  |
|  |  <Footer />                                     |  |
|  +-------------------------------------------------+  |
+-------------------------------------------------------+
\`\`\`

---

### 1.4 Setting Up a React Application with Vite

Vite provides near-instant Hot Module Replacement (HMR) and fast build times using native ES Modules:

\`\`\`bash
# Create React project with Vite
npm create vite@latest codestudio-app -- --template react

# Navigate into project directory
cd codestudio-app

# Install dependencies and launch local dev server
npm install
npm run dev
\`\`\`

---

### 1.5 Scalable Production Project Structure

\`\`\`text
src/
├── api/             # API client instances and fetch definitions
├── assets/          # Static assets (images, SVGs, global fonts)
├── components/      # Reusable presentation components
│   ├── ui/          # Generic atomic UI (Button, Modal, Input)
│   └── layout/      # Layout landmarks (Header, Sidebar, Footer)
├── context/         # React Context providers (AuthContext, ThemeContext)
├── features/        # Feature-sliced domain modules (courses, auth, profile)
├── hooks/           # Reusable custom hooks (useFetch, useDebounce)
├── pages/           # Route views (Home, CourseDetails, Dashboard)
├── utils/           # Helper functions, formatters, and validators
├── App.jsx          # Root component and router configuration
└── main.jsx         # Application entry point (createRoot mount)
\`\`\`

---

### 1.6 Practice Exercises

1. Initialize a new React application using Vite and explore the generated file tree.
2. Build three functional components (\`Header\`, \`MainContent\`, \`Footer\`) and compose them inside \`App.jsx\`.
3. Compare the number of code lines required to build an interactive counter in vanilla JavaScript versus React.
4. Set up an alias import path (\`@/components\`) inside \`vite.config.js\`.

---

### 1.7 Module Recap

In this module, you learned:

- React replaces manual DOM mutations with a declarative state-driven model.
- Components are modular building blocks that combine appearance with logic.
- Vite provides a fast development setup using native ES Modules.
- Structuring directories by domain features keeps large React codebases maintainable.`,
    quiz: [
      {
        q: "What is the primary difference between declarative and imperative UI programming?",
        options: [
          "Declarative code runs only on the server",
          "Imperative code specifies step-by-step instructions for mutating the DOM; declarative code describes the desired UI for a given state",
          "Declarative code requires compilation to WebAssembly",
          "Imperative code has no access to JavaScript",
        ],
        answer: 1,
        explanation:
          "In declarative UI, you describe what the UI looks like for a state; React handles the underlying DOM mutations imperatively.",
      },
      {
        q: "Is React a full-fledged MVC framework or a view library?",
        options: [
          "A full-stack MVC framework",
          "A JavaScript library focused on building user interfaces (the View layer)",
          "A database query engine",
          "A styling preprocessor",
        ],
        answer: 1,
        explanation:
          "React is fundamentally a UI library for rendering views and managing component state, not a full-stack MVC framework.",
      },
      {
        q: "Why is Vite favored over legacy Create React App (CRA) in modern development?",
        options: [
          "Vite removes JavaScript completely",
          "Vite uses native browser ES Modules for near-instant server starts and faster hot reloading",
          "Vite is only for backend APIs",
          "Vite does not support JSX",
        ],
        answer: 1,
        explanation:
          "Vite leverages native ES modules and esbuild for fast builds and hot updates compared to CRA's Webpack pipeline.",
      },
      {
        q: "What is the entry point method used in React 18+ to mount an application into the HTML DOM?",
        options: [
          "ReactDOM.render()",
          "createRoot(domNode).render(<App />)",
          "React.mount(<App />)",
          "document.attach(<App />)",
        ],
        answer: 1,
        explanation: "React 18 introduced createRoot from 'react-dom/client' to enable concurrent rendering features.",
      },
      {
        q: "What defines a React component?",
        options: [
          "A global variable in the window object",
          "An independent, reusable JavaScript function that returns JSX describing the UI",
          "A CSS stylesheet",
          "An SQL table schema",
        ],
        answer: 1,
        explanation:
          "React components are JavaScript functions that accept props and return JSX elements describing UI structure.",
      },
    ],
    drill: [
      "Initialize a React app with Vite and run npm run dev.",
      "Compose three nested components inside App.jsx.",
      "Inspect the root mounting element in main.jsx and index.html.",
      "Refactor a basic counter from vanilla DOM code into React.",
      "Explain the declarative UI paradigm in 60 seconds.",
    ],
  },
  {
    id: "react-m2",
    number: 2,
    title: "Module 2: JSX Architecture, Compilation, and Rendering Rules",
    emoji: "📜",
    summary: "Module 2: JSX Architecture, Compilation, and Rendering Rules",
    content: `## Module 2: JSX Architecture, Compilation, and Rendering Rules

### 2.1 Module Overview

JSX (JavaScript XML) is a syntax extension for JavaScript that lets you write HTML-like markup directly inside JavaScript files. JSX is not understood by browsers natively—it is transformed at build time into pure JavaScript function calls.

By the end of this module, you should be able to:

- Explain how JSX compiles to \`React.createElement\` or the automatic JSX runtime.
- Apply the core syntax rules of JSX (single parent, closing tags, camelCase attributes).
- Use React Fragments (\`<>...</>\`) to avoid redundant wrapper DOM nodes.
- Embed dynamic JavaScript expressions inside curly braces (\`{}\`).
- Mount applications using React 18's \`createRoot\` API.

---

### 2.2 How JSX Compiles Under the Hood

\`\`\`text
JSX SYNTAX:
  <h1 className="title">Hello, CodeStudio!</h1>

        ↓ (Babel / SWC / esbuild compilation)

JAVASCRIPT OUTPUT (React.createElement):
  React.createElement("h1", { className: "title" }, "Hello, CodeStudio!");

        ↓ (Runtime execution)

VIRTUAL DOM OBJECT (React Element):
  {
    type: "h1",
    props: { className: "title", children: "Hello, CodeStudio!" },
    key: null,
    ref: null
  }
\`\`\`

---

### 2.3 The Core Rules of JSX

**1. Return a Single Root Element (or Fragment)**

Components must return a single top-level element because a JavaScript function cannot return multiple values without wrapping them:

\`\`\`jsx
// Bad: SyntaxError
return (
  <h1>Hello</h1>
  <p>Welcome</p>
);

// Good: React Fragment (<>...</>) groups children without adding an extra DOM node
return (
  <>
    <h1>Hello</h1>
    <p>Welcome</p>
  </>
);
\`\`\`

**2. All Tags Must Close Explicitly**

Void elements that were unclosed in HTML5 must self-close in JSX:

\`\`\`jsx
<img src="logo.png" alt="Logo" />
<input type="text" />
<br />
\`\`\`

**3. Attributes Use camelCase**

Because JSX compiles into JavaScript object properties, HTML attribute names are written in camelCase:
- \`class\` becomes \`className\`
- \`for\` becomes \`htmlFor\`
- \`onclick\` becomes \`onClick\`
- \`tabindex\` becomes \`tabIndex\`

**4. Embed JavaScript Expressions with \`{}\`**

Any valid JavaScript expression (variables, calculations, ternary checks, function calls) can be evaluated inside curly braces:

\`\`\`jsx
const student = "Sanjay";
const score = 95;

return (
  <div className="card">
    <h2>Student: {student}</h2>
    <p>Status: {score >= 90 ? "Distinction" : "Pass"}</p>
    <p>Year: {new Date().getFullYear()}</p>
  </div>
);
\`\`\`

---

### 2.4 Practice Exercises

1. Write a component that returns a fragment with an image, heading, and paragraph.
2. Embed multiple dynamic variables and math operations inside JSX expressions.
3. Inspect the compiled output of a JSX file using the online Babel REPL.
4. Add conditional inline styling using an object inside double braces (\`style={{ color: "blue" }}\`).

---

### 2.5 Module Recap

In this module, you learned:

- JSX is syntactic sugar that compiles into plain JavaScript objects called React elements.
- Components must return a single root element; Fragments (\`<>...</>\`) avoid extra DOM nodes.
- HTML attributes map to camelCase identifiers (\`className\`, \`htmlFor\`).
- Curly braces \`{}\` embed dynamic JavaScript expressions into markup.`,
    quiz: [
      {
        q: "What does JSX compile into during the build step?",
        options: [
          "Raw HTML strings",
          "JavaScript function calls (e.g. React.createElement) that create virtual element objects",
          "WebAssembly binaries",
          "CSS stylesheets",
        ],
        answer: 1,
        explanation:
          "JSX is compiled by tools like Babel or SWC into React.createElement calls that produce plain virtual DOM objects.",
      },
      {
        q: "Why does JSX require 'className' instead of standard HTML 'class'?",
        options: [
          "Browsers reject the word class",
          "'class' is a reserved keyword in JavaScript",
          "className is faster to parse",
          "It is required by CSS Modules",
        ],
        answer: 1,
        explanation:
          "Because JSX is JavaScript, 'class' is a reserved keyword used for class declarations, so 'className' is used instead.",
      },
      {
        q: "What does a React Fragment (<>...</>) render into the actual browser DOM?",
        options: [
          "A <div> tag",
          "Nothing; it groups children without creating an extra DOM node",
          "A <fragment> tag",
          "A <span> tag",
        ],
        answer: 1,
        explanation: "Fragments group elements together without rendering an extra container node into the actual DOM.",
      },
      {
        q: "What types of JavaScript syntax can be placed inside JSX curly braces { ... }?",
        options: [
          "Any JavaScript expression that evaluates to a value",
          "if-else statements and for-loops directly",
          "Only strings",
          "Function declarations only",
        ],
        answer: 0,
        explanation:
          "Curly braces accept expressions (values, ternaries, map calls), but not statements like if-else or for loops directly.",
      },
      {
        q: "Do void tags like <img> and <input> need to close in JSX?",
        options: [
          "No, closing is optional",
          "Yes, all tags in JSX must explicitly close or self-close (<img />)",
          "Only in production mode",
          "Only with TypeScript",
        ],
        answer: 1,
        explanation: "JSX follows strict XML-like rules where every tag must be explicitly closed or self-closed.",
      },
    ],
    drill: [
      "Return multiple elements using a React Fragment (<>...</>).",
      "Embed a ternary operator inside JSX to display dynamic text.",
      "Convert an HTML snippet with class and for attributes into valid JSX.",
      "Pass an object with camelCase styling via the style={{ ... }} prop.",
      "Explain how JSX compiles in 60 seconds.",
    ],
  },
  {
    id: "react-m3",
    number: 3,
    title: "Module 3: Components, Props, and Data Flow",
    emoji: "🧩",
    summary: "Module 3: Components, Props, and Data Flow",
    content: `## Module 3: Components, Props, and Data Flow

### 3.1 Module Overview

React applications operate on **unidirectional data flow**: data flows downwards from parent components to child components via **props** (short for properties). Props allow components to be configured, customized, and reused across an application.

By the end of this module, you should be able to:

- Create functional components that accept and destructure props.
- Pass values, objects, arrays, and functions as props.
- Use \`props.children\` to build composable container components.
- Provide default fallback props with JavaScript default parameters.
- Understand and diagnose prop drilling.

---

### 3.2 Unidirectional (Top-Down) Data Flow

\`\`\`text
[ Parent Component (Holds State/Data) ]
                 |
                 |  Props flow DOWN (read-only)
                 v
   [ Child Component A ]       [ Child Component B ]
                 |
                 v
   [ Grandchild Component ]
\`\`\`

**Rule:** Props are **read-only (immutable)**. A child component must **never** modify the props it receives. If a child needs to communicate back to a parent, the parent passes a callback function via props.

---

### 3.3 Passing and Destructuring Props

\`\`\`jsx
// Child component with destructured props & default values
export function CourseCard({ title, duration, isLive = false }) {
  return (
    <article className="card">
      <h3>{title}</h3>
      <p>Duration: {duration} hours</p>
      {isLive && <span className="badge">LIVE NOW</span>}
    </article>
  );
}

// Parent component rendering configurable children
export function App() {
  return (
    <main>
      <CourseCard
        title="Full-Stack React & Node"
        duration={40}
        isLive={true}
      />
      <CourseCard
        title="DSA in C++ Mastery"
        duration={60}
      />
    </main>
  );
}
\`\`\`

---

### 3.4 Composition with \`children\`

The special \`children\` prop allows components to act as generic wrappers that accept arbitrary nested content:

\`\`\`jsx
// Generic reusable Card wrapper
export function Card({ title, children }) {
  return (
    <div className="card-container">
      {title && <h2 className="card-header">{title}</h2>}
      <div className="card-body">{children}</div>
    </div>
  );
}

// Usage: composing custom content into the wrapper
export function Profile() {
  return (
    <Card title="Student Profile">
      <p>Name: Sanjay Saharan</p>
      <button>Edit Details</button>
    </Card>
  );
}
\`\`\`

---

### 3.5 What is Prop Drilling?

**Prop drilling** occurs when data must pass through multiple intermediate components that do not need the data themselves, solely to reach a deeply nested child:

\`\`\`text
<App user={user}>
  └── <Dashboard user={user}>
        └── <Sidebar user={user}>
              └── <UserProfile user={user} />  <-- Only component that uses user!
\`\`\`

**Solutions for Prop Drilling:**
1. **Component Composition**: Pass the child directly using \`children\`.
2. **React Context**: Expose data through a global context provider.
3. **State Management**: Use tools like Redux, Zustand, or TanStack Query.

---

### 3.6 Practice Exercises

1. Build a reusable \`Button\` component that accepts \`variant\`, \`onClick\`, and \`children\`.
2. Create a \`Modal\` layout component that renders its internal body using \`props.children\`.
3. Pass a callback function from a parent to a child and verify that the parent executes it.
4. Refactor a 3-layer prop drilling example using component composition with \`children\`.

---

### 3.7 Module Recap

In this module, you learned:

- Props pass data unidirectionally from parent to child components.
- Props are strictly read-only; child components must not mutate them.
- \`props.children\` enables flexible layout and container composition.
- Prop drilling can be mitigated using composition or React Context.`,
    quiz: [
      {
        q: "Can a child component directly modify a prop passed to it by its parent?",
        options: [
          "Yes, if using strict mode",
          "No, props are read-only and immutable snapshots",
          "Only if the prop is a number",
          "Only inside useEffect",
        ],
        answer: 1,
        explanation:
          "React enforces pure component rules where props are read-only inputs that must never be mutated by the receiver.",
      },
      {
        q: "What does the special 'children' prop represent in a component?",
        options: [
          "An array of child state variables",
          "The JSX elements or text passed between the component's opening and closing tags",
          "A list of database IDs",
          "The component's child class",
        ],
        answer: 1,
        explanation:
          "props.children captures whatever nested elements are authored between <Component>...</Component> tags.",
      },
      {
        q: "How does a child component send data or notify changes back up to its parent component?",
        options: [
          "By directly modifying the parent's state variable",
          "By invoking a callback function passed down to it through props",
          "By emitting DOM events to the window object",
          "Through CSS selectors",
        ],
        answer: 1,
        explanation:
          "Parents pass callback functions (e.g. onSelect={handleSelect}) as props, which children invoke with updated values.",
      },
      {
        q: "What is 'prop drilling' in React?",
        options: [
          "Validating props with PropTypes",
          "Passing props through several intermediate components that do not need them just to reach a deeply nested child",
          "Using props in loops",
          "A build-time compilation step",
        ],
        answer: 1,
        explanation:
          "Prop drilling is the friction of threading props through intermediate layers that merely pass them along.",
      },
      {
        q: "How can default values be assigned to optional props cleanly?",
        options: [
          "Using JavaScript default parameters in destructuring: ({ label = 'Click Me' })",
          "Using window.defaultProps",
          "Through CSS fallback values",
          "By declaring an if-check in main.jsx",
        ],
        answer: 0,
        explanation:
          "Standard ES6 parameter destructuring defaults ({ variant = 'primary' }) provide clean prop fallbacks.",
      },
    ],
    drill: [
      "Create a reusable Button component with variant and onClick props.",
      "Build a container Card that renders nested content using props.children.",
      "Pass a function prop from a parent to trigger an alert when a child button is clicked.",
      "Set a default prop using ES6 default parameter syntax.",
      "Explain unidirectional data flow in 60 seconds.",
    ],
  },
  {
    id: "react-m4",
    number: 4,
    title: "Module 4: State Management with useState and Event Handling",
    emoji: "⚡",
    summary: "Module 4: State Management with useState and Event Handling",
    content: `## Module 4: State Management with useState and Event Handling

### 4.1 Module Overview

While props configure a component from the outside, **state** is a component's internal memory. State holds data that changes over time in response to user interactions, timers, or network responses. When a state setter is called, React schedules a re-render to update the user interface.

By the end of this module, you should be able to:

- Declare and initialize local state with \`useState\`.
- Understand that state updates trigger component re-renders.
- Use functional state updates (\`prev => prev + 1\`) safely.
- Update objects and arrays immutably using the spread operator (\`...\`).
- Attach synthetic event listeners and pass parameters to handlers.

---

### 4.2 How \`useState\` Works

\`\`\`jsx
import { useState } from "react";

export function Counter() {
  // [currentState, setterFunction] = useState(initialValue)
  const [count, setCount] = useState(0);

  function handleIncrement() {
    setCount(count + 1);
  }

  return (
    <div>
      <p>Current Count: {count}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  );
}
\`\`\`

---

### 4.3 State Updates Are Asynchronous and Batched

Calling \`setCount(count + 1)\` does not immediately update the \`count\` variable on the current line of execution—it queues a state update for the next render:

\`\`\`jsx
function handleClick() {
  setCount(count + 1);
  console.log(count); // Still logs the OLD value!
}
\`\`\`

**The Solution: Functional State Updates**

When the next state depends on the previous state, pass an updater function:

\`\`\`jsx
function handleDoubleIncrement() {
  // Receives the most up-to-date queued state value
  setCount((prevCount) => prevCount + 1);
  setCount((prevCount) => prevCount + 1);
}
\`\`\`

---

### 4.4 Immutability Rules: Updating Objects and Arrays

**Never mutate state directly in React.** Always create a new copy with the spread operator (\`...\`):

\`\`\`jsx
// 1. Updating Objects Immutably
const [user, setUser] = useState({ name: "Sanjay", role: "Student" });

function updateRole(newRole) {
  // WRONG: user.role = newRole; (React will not detect the change!)
  
  // CORRECT: Spread previous object and override updated keys
  setUser((prevUser) => ({
    ...prevUser,
    role: newRole,
  }));
}

// 2. Updating Arrays Immutably
const [skills, setSkills] = useState(["JavaScript", "React"]);

function addSkill(newSkill) {
  // WRONG: skills.push(newSkill);
  
  // CORRECT: Create a new array containing old items plus the new one
  setSkills((prevSkills) => [...prevSkills, newSkill]);
}

function removeSkill(targetSkill) {
  // Filter returns a brand-new array without mutating the original
  setSkills((prevSkills) => prevSkills.filter((s) => s !== targetSkill));
}
\`\`\`

---

### 4.5 Synthetic Events and Passing Arguments

React wraps native browser events in cross-browser **SyntheticEvents**:

\`\`\`jsx
export function ActionList() {
  function handleDelete(id, event) {
    console.log("Deleted item with ID:", id);
    console.log("Event type:", event.type);
  }

  return (
    <!-- Wrap in an inline arrow function to pass arguments -->
    <button onClick={(e) => handleDelete(101, e)}>
      Delete Item
    </button>
  );
}
\`\`\`

**Warning:** Do not write \`onClick={handleDelete(101)}\`. This calls the function immediately during render rather than on click!

---

### 4.6 Practice Exercises

1. Build an interactive counter that increments, decrements, and resets.
2. Build an input field that adds string items to an array state and displays them.
3. Manage a user profile object in state and update individual fields immutably.
4. Demonstrate why calling \`setCount(count + 1)\` twice in a row fails without a functional updater.

---

### 4.7 Module Recap

In this module, you learned:

- \`useState\` returns the current state and a setter function that triggers a re-render.
- State updates are batched; use functional updates (\`prev => prev + 1\`) when deriving new state.
- Objects and arrays must be updated immutably using the spread operator (\`...\`).
- Event handlers receive SyntheticEvents and should be passed as function references.`,
    quiz: [
      {
        q: "What happens when you call a state setter function like setCount(1)?",
        options: [
          "The browser page reloads",
          "React schedules a re-render of the component with the new state value",
          "The database updates automatically",
          "It mutates the DOM directly on the same line of code",
        ],
        answer: 1,
        explanation:
          "Calling a state setter notifies React that state has changed and schedules a component re-render.",
      },
      {
        q: "Why is setCount(prev => prev + 1) preferred when updating state based on previous state?",
        options: [
          "It runs faster on the GPU",
          "It guarantees that the calculation is based on the most up-to-date queued state value",
          "It prevents page scrolling",
          "It avoids using JavaScript functions",
        ],
        answer: 1,
        explanation:
          "Functional updates ensure you are operating on the latest queued state rather than a stale closure snapshot.",
      },
      {
        q: "What is wrong with 'user.name = \"Aman\"; setUser(user);'?",
        options: [
          "It causes a syntax error",
          "It mutates state directly; because the object reference is unchanged, React may skip re-rendering",
          "setUser only accepts strings",
          "name is a reserved keyword",
        ],
        answer: 1,
        explanation:
          "Direct mutation leaves the object reference identical, so React's shallow comparison may miss the update.",
      },
      {
        q: "How should an item be appended immutably to an array in state?",
        options: [
          "items.push(newItem); setItems(items);",
          "setItems(prev => [...prev, newItem])",
          "items.unshift(newItem);",
          "setItems(items.concat())",
        ],
        answer: 1,
        explanation:
          "The spread operator [...prev, newItem] constructs a brand-new array reference without mutating the original.",
      },
      {
        q: "What is the problem with writing <button onClick={handleClick()}>Click</button>?",
        options: [
          "It causes a compile error",
          "It invokes handleClick immediately during component rendering rather than waiting for user click events",
          "It disables the button",
          "It prevents state updates",
        ],
        answer: 1,
        explanation:
          "Parentheses call the function immediately during render; pass the function reference {handleClick} instead.",
      },
    ],
    drill: [
      "Build a Counter component with increment, decrement, and reset buttons.",
      "Add an item to an array state using the spread operator.",
      "Remove an item from an array state using .filter().",
      "Pass an ID argument to an event handler using an arrow function.",
      "Explain state immutability in 60 seconds.",
    ],
  },
  {
    id: "react-m5",
    number: 5,
    title: "Module 5: Conditional Rendering and Dynamic Lists",
    emoji: "🔀",
    summary: "Module 5: Conditional Rendering and Dynamic Lists",
    content: `## Module 5: Conditional Rendering and Dynamic Lists

### 5.1 Module Overview

Real-world interfaces constantly adapt to user status, authentication, and dynamic data collections. This module covers conditional rendering patterns, rendering dynamic collections with \`.map()\`, and why stable, unique \`key\` props are critical for React's reconciliation engine.

By the end of this module, you should be able to:

- Render UI conditionally using \`if/else\`, ternary operators (\`?\`/\`:\`), and logical AND (\`&&\`).
- Avoid the "falsy zero" rendering bug with \`&&\`.
- Transform arrays into JSX collections using \`Array.prototype.map()\`.
- Explain how React uses \`key\` props during reconciliation.
- Understand why array indices make poor keys for dynamic lists.

---

### 5.2 Conditional Rendering Patterns

\`\`\`text
1. TERNARY (Condition ? <IfTrue /> : <IfFalse />)
   Best for toggling between two distinct UI views.

2. LOGICAL AND (Condition && <Component />)
   Best for rendering an element only when a condition is true.

3. EARLY RETURN (if (!data) return <Loading />)
   Best for guarding whole-page views, loading states, or errors.
\`\`\`

**Examples**

\`\`\`jsx
export function UserBanner({ user, isLoading, error }) {
  // 1. Early Return
  if (isLoading) return <p>Loading profile...</p>;
  if (error) return <p className="error">Error: {error}</p>;
  if (!user) return null; // Returns nothing to the DOM

  return (
    <div>
      {/* 2. Ternary Operator */}
      <h2>Welcome, {user.isPremium ? "VIP Member" : "Guest"}</h2>

      {/* 3. Logical AND */}
      {user.unreadCount > 0 && (
        <span className="badge">{user.unreadCount} Unread</span>
      )}
    </div>
  );
}
\`\`\`

---

### 5.3 The Falsy Zero \`&&\` Trap

In JavaScript, \`0 && <Component />\` evaluates to \`0\`, not \`false\`. React prints numbers directly to the screen:

\`\`\`jsx
// Bug: When count is 0, React renders "0" onto the page!
{count && <p>Items: {count}</p>}

// Correct: Always ensure the left side evaluates to a true boolean
{count > 0 && <p>Items: {count}</p>}
{Boolean(count) && <p>Items: {count}</p>}
\`\`\`

---

### 5.4 Rendering Lists with \`.map()\` and the \`key\` Prop

\`\`\`jsx
const courses = [
  { id: "c1", title: "JavaScript Mastery", price: 49 },
  { id: "c2", title: "React Architecture", price: 59 },
  { id: "c3", title: "Node.js Microservices", price: 69 },
];

export function CourseCatalog() {
  return (
    <ul>
      {courses.map((course) => (
        // Always place the unique key on the top-level element inside .map()
        <li key={course.id}>
          <strong>{course.title}</strong> — \${course.price}
        </li>
      ))}
    </ul>
  );
}
\`\`\`

---

### 5.5 Why Keys Matter in Reconciliation

\`\`\`text
LIST WITHOUT STABLE KEYS:
[ A, B, C ] -> prepend item X -> [ X, A, B, C ]
React mutates item 1 to X, item 2 to A, item 3 to B, and inserts C at the end.
(All inputs lose their state, focus, and animations!)

LIST WITH UNIQUE KEYS (key="id"):
[ A, B, C ] -> prepend item X -> [ X, A, B, C ]
React matches key A, key B, and key C, and simply prepends new DOM node X.
(Minimal DOM work; all internal input states are preserved!)
\`\`\`

**Rule:** Never use array indices (\`key={index}\`) if the list can be reordered, sorted, filtered, or have items inserted/deleted. Use stable, unique database IDs.

---

### 5.6 Practice Exercises

1. Build a conditional authentication card that switches between a Login form and a Welcome screen.
2. Render an array of task objects with \`.map()\`, providing unique IDs as keys.
3. Reproduce the \`0 && <Component />\` bug and fix it using a comparison operator.
4. Build a filterable course list that updates dynamically based on category.

---

### 5.7 Module Recap

In this module, you learned:

- \`if/else\`, ternary operators, and logical \`&&\` handle conditional rendering.
- Always compare numbers explicitly (\`count > 0\`) to avoid printing \`0\` via \`&&\`.
- Lists are mapped into JSX collections using \`Array.prototype.map()\`.
- \`key\` props give React stable element identities during DOM reconciliation.
- Array indices make poor keys for dynamic or reorderable lists.`,
    quiz: [
      {
        q: "What does React render on screen when evaluating '{0 && <p>Hello</p>}'?",
        options: ["Nothing", "The number 0", "<p>Hello</p>", "false"],
        answer: 1,
        explanation: "Because 0 is falsy, 0 && <p> evaluates to 0, which React renders as text.",
      },
      {
        q: "What is the primary role of the 'key' prop when rendering lists in React?",
        options: [
          "It sets CSS styling order",
          "It helps React uniquely identify which items were added, removed, or reordered during reconciliation",
          "It creates an index array in local storage",
          "It binds click events",
        ],
        answer: 1,
        explanation:
          "Keys provide stable identities that allow React's diffing algorithm to match elements across renders.",
      },
      {
        q: "When is it acceptable to use the array index as a key (key={index})?",
        options: [
          "Always; it is the recommended best practice",
          "Only when the list is completely static (never reordered, filtered, added to, or deleted from)",
          "Never, React throws an error",
          "Only for lists longer than 100 items",
        ],
        answer: 1,
        explanation:
          "Array indices are acceptable only if the list is completely static and will never be sorted, filtered, or modified.",
      },
      {
        q: "Where must the 'key' prop be placed when mapping over an array?",
        options: [
          "Inside the child component's internal root tag",
          "Directly on the outermost element or component returned inside the .map() callback",
          "On the parent <ul> container",
          "In a global stylesheet",
        ],
        answer: 1,
        explanation: "The key prop must sit on the outermost element returned by the map function.",
      },
      {
        q: "How can a component render nothing at all to the screen?",
        options: ["return undefined;", "return null;", "return false;", "return 0;"],
        answer: 1,
        explanation: "Returning null from a component instructs React to render nothing to the DOM.",
      },
    ],
    drill: [
      "Render a list of objects using .map() with unique ID keys.",
      "Build a component that returns null early if an isLoading prop is true.",
      "Fix a falsy zero bug by rewriting count && <p> as count > 0 && <p>.",
      "Toggle between two views using a ternary operator in JSX.",
      "Explain the purpose of React keys in 60 seconds.",
    ],
  },
  {
    id: "react-m6",
    number: 6,
    title: "Module 6: Hooks Architecture and the useEffect Lifecycle",
    emoji: "⚓",
    summary: "Module 6: Hooks Architecture and the useEffect Lifecycle",
    content: `## Module 6: Hooks Architecture and the useEffect Lifecycle

### 6.1 Module Overview

Hooks allow function components to access state, effects, context, and other React capabilities. \`useEffect\` manages **side effects** (data fetching, subscriptions, timers, manual DOM updates) and integrates cleanup logic to prevent memory leaks.

By the end of this module, you should be able to:

- Explain the 2 official Rules of Hooks and why order matters.
- Understand the lifecycle of \`useEffect\` (mount, update, unmount).
- Configure the dependency array accurately.
- Write cleanup functions to clear timers and event listeners.
- Contrast \`useEffect\` with \`useLayoutEffect\`.

---

### 6.2 The Rules of Hooks

\`\`\`text
1. ONLY CALL HOOKS AT THE TOP LEVEL:
   Do not call Hooks inside loops, conditions, or nested functions.
   React relies on the call order of Hooks across every render to preserve state!

2. ONLY CALL HOOKS FROM REACT FUNCTIONS:
   Call Hooks only from React functional components or custom Hooks (useXYZ).
\`\`\`

---

### 6.3 The \`useEffect\` Dependency Array Lifecycle

\`\`\`jsx
import { useEffect, useState } from "react";

export function EffectLifecycleDemo({ userId }) {
  const [count, setCount] = useState(0);

  // 1. NO DEPENDENCY ARRAY: Runs after EVERY single render
  useEffect(() => {
    console.log("Runs on mount and after every re-render");
  });

  // 2. EMPTY ARRAY []: Runs ONCE on initial mount only
  useEffect(() => {
    console.log("Component mounted into the DOM");
  }, []);

  // 3. WITH DEPENDENCIES [userId]: Runs on mount AND whenever userId changes
  useEffect(() => {
    console.log("User ID changed to:", userId);
  }, [userId]);
}
\`\`\`

---

### 6.4 Effect Cleanup Functions (Preventing Memory Leaks)

If your effect establishes an ongoing subscription, interval, or event listener, return a **cleanup function**. The cleanup function runs:
1. Before the effect re-runs (if dependencies change).
2. When the component unmounts from the DOM.

\`\`\`jsx
export function WindowResizer() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    // Attach event listener on mount
    window.addEventListener("resize", handleResize);

    // CLEANUP: Detach event listener on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Empty array: attach once, clean up on unmount

  return <p>Window width: {width}px</p>;
}
\`\`\`

---

### 6.5 \`useEffect\` versus \`useLayoutEffect\`

| Hook | Execution Timing | Best Use Case |
|---|---|---|
| **\`useEffect\`** | **Asynchronous** (runs *after* the browser paints the screen) | 99% of effects: data fetching, timers, analytics, event listeners |
| **\`useLayoutEffect\`** | **Synchronous** (runs *before* the browser paints, right after DOM mutation) | Measuring DOM elements (tooltips, popovers) to prevent visual flickering |

---

### 6.6 Practice Exercises

1. Update the document title dynamically (\`document.title = \`...\`\`) using \`useEffect\`.
2. Build a timer component using \`setInterval\` that clears its interval in the cleanup function.
3. Observe React 18 StrictMode double-invoking effects in development to verify cleanup logic.
4. Listen to global window keydown events and clean up the listener properly.

---

### 6.7 Module Recap

In this module, you learned:

- The Rules of Hooks ensure that Hook execution order remains consistent across renders.
- The dependency array controls when an effect re-runs.
- Cleanup functions prevent memory leaks by clearing timers, sockets, and event listeners.
- \`useEffect\` runs after browser paint; \`useLayoutEffect\` runs synchronously before paint.`,
    quiz: [
      {
        q: "Why can't Hooks be placed inside an if-condition (e.g. if (isReady) useState(0);)?",
        options: [
          "It causes syntax errors in JavaScript",
          "React tracks Hooks by their call order; changing the order breaks state associations",
          "if-conditions are deprecated in React",
          "Hooks require switch statements instead",
        ],
        answer: 1,
        explanation:
          "React relies on the call order of Hooks remaining identical across renders to match state to variables.",
      },
      {
        q: "When does the cleanup function returned by useEffect execute?",
        options: [
          "Only when the browser closes",
          "Before the effect re-runs (if dependencies change) and when the component unmounts",
          "Immediately before the effect body executes on mount",
          "Only on page refresh",
        ],
        answer: 1,
        explanation:
          "Cleanup functions execute to tear down previous work before re-running the effect, and finally on unmount.",
      },
      {
        q: "What does an empty dependency array (useEffect(fn, [])) signify?",
        options: [
          "Run the effect after every render",
          "Run the effect once after the initial component mount only",
          "Never run the effect",
          "Run the effect on unmount only",
        ],
        answer: 1,
        explanation:
          "An empty dependency array indicates that the effect has no reactive dependencies, so it runs once on mount.",
      },
      {
        q: "Why does React 18 StrictMode run effects twice in development mode?",
        options: [
          "It is a known bug in React 18",
          "To stress-test and ensure your effect cleanup functions properly tear down side effects",
          "To warm up the browser cache",
          "To check network speed",
        ],
        answer: 1,
        explanation:
          "StrictMode mounts, unmounts, and re-mounts components in development to verify that cleanup functions work correctly.",
      },
      {
        q: "When is useLayoutEffect preferred over standard useEffect?",
        options: [
          "For all API data fetching",
          "When synchronously measuring DOM geometry (e.g. tooltip position) before the browser paints to prevent flickering",
          "For setting interval timers",
          "When using TypeScript",
        ],
        answer: 1,
        explanation:
          "useLayoutEffect fires synchronously before the browser paints, making it ideal for layout measurements.",
      },
    ],
    drill: [
      "Update document.title using useEffect whenever a count state updates.",
      "Set an interval with setInterval and clear it in the effect's cleanup return.",
      "Add a global window scroll event listener and remove it on unmount.",
      "Observe what happens when a dependency is missing from the dependency array.",
      "Explain the useEffect lifecycle in 60 seconds.",
    ],
  },
  {
    id: "react-m7",
    number: 7,
    title: "Module 7: Data Fetching, Race Conditions, and Custom Hooks",
    emoji: "🌐",
    summary: "Module 7: Data Fetching, Race Conditions, and Custom Hooks",
    content: `## Module 7: Data Fetching, Race Conditions, and Custom Hooks

### 7.1 Module Overview

Data fetching is central to web applications. Fetching data with \`useEffect\` requires managing loading, error, and data states, preventing race conditions on fast query changes, and packaging data logic into reusable **custom Hooks**.

By the end of this module, you should be able to:

- Fetch API data inside \`useEffect\` with proper state management.
- Handle loading, error, and empty response states.
- Prevent race condition bugs using cleanup flags or \`AbortController\`.
- Build and reuse a custom \`useFetch\` hook.

---

### 7.2 The 3 States of Data Fetching

Every asynchronous network request moves through three states:

\`\`\`text
[ IDLE / INITIAL MOUNT ]
           ↓
[ 1. LOADING: isLoading = true, error = null ]
           ↓
   +-------+-------+
   |               |
   v               v
[ 2. SUCCESS ]    [ 3. ERROR ]
data = payload    error = error.message
isLoading = false isLoading = false
\`\`\`

---

### 7.3 Standard Data Fetching Pattern

\`\`\`jsx
import { useState, useEffect } from "react";

export function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false; // Prevents race conditions and unmounted state updates

    async function loadUsers() {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch("https://api.example.com/users");
        if (!response.ok) {
          throw new Error(\`Network error: \${response.status}\`);
        }
        const data = await response.json();

        if (!isCancelled) {
          setUsers(data);
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err.message);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      isCancelled = true; // Cleanup flag
    };
  }, []);

  if (isLoading) return <p>Loading users...</p>;
  if (error) return <p className="error">Error: {error}</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

---

### 7.4 What is a Race Condition?

A **race condition** happens when a user rapidly changes search parameters (e.g. typing "React", then "Redux"). If the first network request ("React") takes longer than the second request ("Redux"), the older response may resolve last and overwrite the newer data.

**How to Prevent Race Conditions:**
1. **Boolean Cancellation Flag**: Ignore responses if the effect has cleaned up.
2. **\`AbortController\`**: Actively abort the in-flight HTTP request on cleanup:

\`\`\`jsx
useEffect(() => {
  const controller = new AbortController();

  fetch(url, { signal: controller.signal })
    .then((res) => res.json())
    .then((data) => setData(data))
    .catch((err) => {
      if (err.name !== "AbortError") setError(err.message);
    });

  return () => controller.abort();
}, [url]);
\`\`\`

---

### 7.5 Reusable Custom Hook: \`useFetch\`

A custom Hook is a JavaScript function whose name begins with \`use\` that calls other React Hooks:

\`\`\`jsx
// hooks/useFetch.js
import { useState, useEffect } from "react";

export function useFetch(url) {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    async function execute() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const result = await res.json();
        if (isActive) setData(result);
      } catch (err) {
        if (isActive) setError(err.message);
      } finally {
        if (isActive) setIsLoading(false);
      }
    }

    execute();
    return () => { isActive = false; };
  }, [url]);

  return { data, isLoading, error };
}
\`\`\`

---

### 7.6 Practice Exercises

1. Build a component that fetches and displays a user profile based on a \`userId\` prop.
2. Build a search input that fetches suggestions and cancels pending requests using \`AbortController\`.
3. Extract reusable data fetching logic into the custom \`useFetch\` hook.
4. Add a manual refetch function to the \`useFetch\` hook.

---

### 7.7 Module Recap

In this module, you learned:

- Network requests require tracking loading, error, and data states.
- Race conditions occur when earlier responses overwrite newer queries; cancel or ignore stale responses.
- \`AbortController\` provides clean request cancellation on effect cleanup.
- Custom Hooks package data-fetching state and side effects into reusable abstractions.`,
    quiz: [
      {
        q: "What causes a network race condition in React applications?",
        options: [
          "Running code on two different browser tabs",
          "Multiple requests resolve out of order, allowing older data to overwrite newer query results",
          "React 18 concurrent mode crashing",
          "Using Vite instead of Webpack",
        ],
        answer: 1,
        explanation:
          "A race condition occurs when responses arrive out of order, and the slower, older request overwrites newer data.",
      },
      {
        q: "How does an AbortController prevent race conditions in useEffect?",
        options: [
          "It forces synchronous execution",
          "It aborts the previous pending fetch request when the effect cleans up before the next request runs",
          "It caches the data in local storage",
          "It deletes the component",
        ],
        answer: 1,
        explanation:
          "controller.abort() cancels in-flight HTTP requests when dependencies change or the component unmounts.",
      },
      {
        q: "What naming convention must custom Hooks follow in React?",
        options: [
          "Must end with Hook (e.g. fetchHook)",
          "Must begin with the lowercase word 'use' (e.g. useFetch, useAuth)",
          "Must be capitalized (e.g. Fetch())",
          "Must be written as classes",
        ],
        answer: 1,
        explanation: "React relies on the 'use' prefix to identify custom Hooks and enforce the Rules of Hooks.",
      },
      {
        q: "Do two components using the same custom Hook share the same state values?",
        options: [
          "Yes, custom hooks are global singletons",
          "No, each component that calls a custom Hook gets its own independent isolated state",
          "Only if they have the same parent",
          "Only in production mode",
        ],
        answer: 1,
        explanation:
          "Custom Hooks share stateful logic, not state itself; each component instance maintains its own state.",
      },
      {
        q: "Why should async functions not be passed directly as the callback to useEffect (useEffect(async () => ...))?",
        options: [
          "Async functions return a Promise, whereas useEffect expects either undefined or a cleanup function",
          "Async is unsupported in JavaScript",
          "It freezes the browser",
          "It causes infinite loops",
        ],
        answer: 0,
        explanation:
          "useEffect expects either nothing or a cleanup function returned; async functions return a Promise.",
      },
    ],
    drill: [
      "Write an API fetch effect with loading, data, and error states.",
      "Add an isCancelled boolean flag to prevent race conditions.",
      "Cancel an active fetch request using AbortController in effect cleanup.",
      "Create a reusable useFetch(url) custom hook.",
      "Explain the data-fetching lifecycle in 60 seconds.",
    ],
  },
  {
    id: "react-m8",
    number: 8,
    title: "Module 8: Controlled Forms and Client-Side Validation",
    emoji: "📝",
    summary: "Module 8: Controlled Forms and Client-Side Validation",
    content: `## Module 8: Controlled Forms and Client-Side Validation

### 8.1 Module Overview

Forms collect user input, credentials, and settings. In React, **controlled components** keep form input values synchronized with React state, serving as the single source of truth for input values, changes, and validation.

By the end of this module, you should be able to:

- Understand controlled versus uncontrolled components.
- Bind text inputs, textareas, selects, and checkboxes to state.
- Manage multiple form inputs with a single state object.
- Implement client-side validation and accessible error messages.
- Prevent default page reloads on form submission.

---

### 8.2 Controlled versus Uncontrolled Components

- **Controlled Component**: The input's current value is driven by React state (\`value={state}\`), and changes call a state setter via \`onChange\`. React controls the input.
- **Uncontrolled Component**: The input maintains its own internal DOM state. Values are read on demand using a \`ref\` (\`inputRef.current.value\`).

\`\`\`text
CONTROLLED INPUT FLOW:
User types key "A"
      ↓
SyntheticEvent fires (onChange)
      ↓
State updates via setState("A")
      ↓
Component re-renders
      ↓
Input displays updated value="A" (Single source of truth)
\`\`\`

---

### 8.3 Managing Multiple Form Inputs with One State Object

Using computed property names (\`[name]: value\`), a single state object can handle multiple inputs cleanly:

\`\`\`jsx
import { useState } from "react";

export function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    track: "frontend",
    agreeToTerms: false,
  });

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault(); // Prevents browser page reload
    console.log("Submitting:", formData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Name</label>
      <input
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <label htmlFor="track">Track</label>
      <select id="track" name="track" value={formData.track} onChange={handleChange}>
        <option value="frontend">Frontend</option>
        <option value="backend">Backend</option>
        <option value="fullstack">Full-Stack</option>
      </select>

      <label>
        <input
          type="checkbox"
          name="agreeToTerms"
          checked={formData.agreeToTerms}
          onChange={handleChange}
        />
        I agree to the terms
      </label>

      <button type="submit">Register</button>
    </form>
  );
}
\`\`\`

---

### 8.4 Form Validation and Accessible Error Messaging

\`\`\`jsx
export function ValidatedInput() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function validate(val) {
    if (!val.includes("@")) {
      setError("Please enter a valid email containing '@'.");
    } else {
      setError("");
    }
  }

  return (
    <div>
      <label htmlFor="user-email">Email</label>
      <input
        id="user-email"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          validate(e.target.value);
        }}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "email-err-msg" : undefined}
      />
      {error && (
        <p id="email-err-msg" className="error-text" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
\`\`\`

---

### 8.5 Practice Exercises

1. Build a controlled login form with email and password fields.
2. Implement validation that requires passwords to be at least 8 characters long before enabling the submit button.
3. Manage a multi-field address form using a single state object with computed property names.
4. Link error messages to input fields accessibly using \`aria-describedby\`.

---

### 8.6 Module Recap

In this module, you learned:

- Controlled components bind inputs to React state via \`value\` and \`onChange\`.
- Computed property names (\`[name]: value\`) let one handler manage many form fields.
- Checkboxes use the \`checked\` property instead of \`value\`.
- Forms require \`event.preventDefault()\` on submit to avoid full-page reloads.
- Accessible validation connects inputs to error messages via \`aria-describedby\`.`,
    quiz: [
      {
        q: "What defines a controlled form input in React?",
        options: [
          "An input whose value is driven by React state and updated via an onChange handler",
          "An input with disabled=true",
          "An input validated on the server",
          "An input accessed only using a ref",
        ],
        answer: 0,
        explanation:
          "Controlled inputs use value={state} and onChange={setState}, keeping React state as the single source of truth.",
      },
      {
        q: "Why is event.preventDefault() called inside form onSubmit handlers?",
        options: [
          "To stop JavaScript execution",
          "To prevent the browser's default behavior of reloading the page and submitting as an HTTP GET/POST",
          "To clear input values",
          "To disable CSS styling",
        ],
        answer: 1,
        explanation:
          "event.preventDefault() stops the browser's native form submission behavior, allowing React to handle submission via JavaScript.",
      },
      {
        q: "Which property must be read on a checkbox input event target instead of event.target.value?",
        options: ["event.target.selected", "event.target.checked", "event.target.boolean", "event.target.active"],
        answer: 1,
        explanation: "Checkbox elements store their boolean state on event.target.checked.",
      },
      {
        q: "How can multiple form inputs be updated using a single change handler?",
        options: [
          "By using individual if-statements for each field",
          "By matching input 'name' attributes to state keys via computed properties: { [name]: value }",
          "By using separate useState hooks for each keystroke",
          "Through window.formData",
        ],
        answer: 1,
        explanation:
          "Computed property names ([event.target.name]: value) update matching keys in a unified state object.",
      },
      {
        q: "What ARIA attribute signals that an input field currently contains invalid data?",
        options: ["aria-error='true'", "aria-invalid='true'", "aria-required='true'", "aria-alert='true'"],
        answer: 1,
        explanation: "aria-invalid='true' notifies screen readers that the input contains validation errors.",
      },
    ],
    drill: [
      "Build a controlled text input bound to a useState string.",
      "Handle a multi-input form using a single state object and computed property names.",
      "Control a checkbox using checked={state} and onChange.",
      "Add validation that checks email format before form submission.",
      "Explain controlled vs uncontrolled inputs in 60 seconds.",
    ],
  },
  {
    id: "react-m9",
    number: 9,
    title: "Module 9: React Context and Global State Architecture",
    emoji: "🌍",
    summary: "Module 9: React Context and Global State Architecture",
    content: `## Module 9: React Context and Global State Architecture

### 9.1 Module Overview

When application state is needed across many components at different nesting levels (e.g. user authentication, theme preferences, shopping cart data), passing props through every layer becomes cumbersome. React's **Context API** provides a way to share values across the component tree without prop drilling.

By the end of this module, you should be able to:

- Create, provide, and consume React Context.
- Build clean Context Providers with custom consumer hooks (\`useAuth\`, \`useTheme\`).
- Recognize when Context is appropriate versus when state libraries (Redux, Zustand) are needed.
- Optimize Context performance by memoizing provider values and splitting contexts.

---

### 9.2 The Context Architecture

\`\`\`text
WITHOUT CONTEXT (Prop Drilling):
<App user={user}>
   └── <Layout user={user}>
         └── <Navbar user={user}>
               └── <ProfileBadge user={user} />

WITH CONTEXT (Broadcast & Consume):
<UserContext.Provider value={user}>
   └── <Layout>
         └── <Navbar>
               └── <ProfileBadge /> (Reads directly via useContext(UserContext))
</UserContext.Provider>
\`\`\`

---

### 9.3 Building a Production Context: \`AuthContext\`

A production-ready Context includes a dedicated Provider component and a custom consumer Hook with built-in guard checks:

\`\`\`jsx
// context/AuthContext.jsx
import { createContext, useContext, useState, useMemo } from "react";

// 1. Create Context
const AuthContext = createContext(null);

// 2. Build Provider Component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }

  // 3. Memoize value object to avoid unnecessary consumer re-renders
  const value = useMemo(
    () => ({ user, login, logout }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 4. Custom Consumer Hook with safety check
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be consumed within an <AuthProvider>");
  }
  return context;
}
\`\`\`

---

### 9.4 Consuming Context in Components

\`\`\`jsx
import { useAuth } from "../context/AuthContext";

export function HeaderProfile() {
  const { user, logout } = useAuth();

  if (!user) {
    return <a href="/login">Sign In</a>;
  }

  return (
    <div>
      <span>Welcome, {user.name}</span>
      <button onClick={logout}>Sign Out</button>
    </div>
  );
}
\`\`\`

---

### 9.5 Context Performance Considerations

**The Consumer Re-render Rule:**
Whenever the \`value\` prop passed to \`<Context.Provider>\` changes, **every single component that calls \`useContext\` for that context re-renders**.

**Best Practices:**
1. **Memoize Provider Values**: Wrap objects in \`useMemo\` so new references aren't created on unrelated renders.
2. **Split Unrelated Contexts**: Keep frequently changing state (e.g. video playback timer) separate from stable state (e.g. user theme).
3. **Use Dedicated State Libraries for High-Frequency Updates**: For complex, high-frequency state updates, libraries like Zustand, Redux Toolkit, or Jotai are often a better fit than Context.

---

### 9.6 Practice Exercises

1. Build a \`ThemeContext\` that toggles between "light" and "dark" modes.
2. Build an \`AuthProvider\` and protect a child component based on login state.
3. Write a custom consumer hook with an error check that verifies the component is inside its provider.
4. Memoize a context provider value object with \`useMemo\` to prevent unnecessary consumer re-renders.

---

### 9.7 Module Recap

In this module, you learned:

- Context shares data across the component tree without prop drilling.
- \`createContext\` creates the store; \`<Provider value={...}>\` broadcasts values; \`useContext\` consumes them.
- Custom consumer hooks with guard checks make Context easier and safer to use.
- Every consumer re-renders when the context value updates; split contexts and memoize values to optimize performance.`,
    quiz: [
      {
        q: "What happens to components consuming a Context when the Provider's 'value' changes?",
        options: [
          "Only the Provider re-renders",
          "All components calling useContext for that Context re-render automatically",
          "The browser refreshes",
          "Nothing, unless they use React.memo",
        ],
        answer: 1,
        explanation:
          "Any change to the context value prop triggers a re-render in all components consuming that context.",
      },
      {
        q: "Why is it recommended to create a custom hook like useAuth() instead of exporting the raw context?",
        options: [
          "It improves compilation speed",
          "It encapsulates the useContext call and provides a helpful error if used outside its Provider",
          "It is required by React",
          "It prevents CSS collisions",
        ],
        answer: 1,
        explanation:
          "Custom hooks provide a cleaner API and throw clear errors if developers forget to wrap the component in a Provider.",
      },
      {
        q: "Why should context provider values be wrapped in useMemo?",
        options: [
          "To convert values to strings",
          "To prevent creating a new object reference on every parent render, which triggers unnecessary consumer re-renders",
          "To disable strict mode",
          "To speed up database calls",
        ],
        answer: 1,
        explanation:
          "Wrapping the provider's value object in useMemo preserves object reference stability across renders.",
      },
      {
        q: "When is React Context NOT recommended?",
        options: [
          "For theme preferences",
          "For high-frequency state updates that change every few milliseconds (like animation timers or mouse coords)",
          "For user authentication",
          "For language localization",
        ],
        answer: 1,
        explanation:
          "High-frequency updates in Context can cause broad re-render cascades across many consuming components.",
      },
      {
        q: "What is returned by useContext(MyContext) if a component is rendered outside of <MyContext.Provider>?",
        options: [
          "null",
          "The defaultValue passed to createContext(defaultValue)",
          "An error is thrown automatically by React",
          "undefined",
        ],
        answer: 1,
        explanation:
          "If no Provider is found up the tree, useContext returns the default value passed when creating the context.",
      },
    ],
    drill: [
      "Create a ThemeContext with a light/dark toggle.",
      "Build a custom useTheme() hook with a provider guard check.",
      "Wrap a provider value object in useMemo.",
      "Consume context data in a deeply nested component without passing props.",
      "Explain Context API performance considerations in 60 seconds.",
    ],
  },
  {
    id: "react-m10",
    number: 10,
    title: "Module 10: Complex State Architecture with useReducer",
    emoji: "🔄",
    summary: "Module 10: Complex State Architecture with useReducer",
    content: `## Module 10: Complex State Architecture with useReducer

### 10.1 Module Overview

When component state involves multiple interdependent sub-values, complex business logic, or distinct transition actions, multiple \`useState\` calls become difficult to maintain. The \`useReducer\` Hook manages state transitions through a pure **reducer function** and action dispatches, matching the Redux pattern natively in React.

By the end of this module, you should be able to:

- Compare \`useState\` versus \`useReducer\`.
- Write pure reducer functions using \`switch\` statements.
- Dispatch structured actions (\`{ type, payload }\`).
- Manage complex multi-field state (e.g. shopping carts, multi-step forms).
- Combine \`useReducer\` with React Context for global state management.

---

### 10.2 The Reducer Flow

\`\`\`text
USER ACTION (Click "+")
      ↓
dispatch({ type: "increment", payload: 1 })
      ↓
REDUCER FUNCTION: (previousState, action) => newState
      ↓
New state returned
      ↓
Component re-renders with updated state
\`\`\`

---

### 10.3 Basic \`useReducer\` Counter

\`\`\`jsx
import { useReducer } from "react";

// 1. Initial State
const initialState = { count: 0 };

// 2. Pure Reducer Function: must NOT mutate state directly!
function counterReducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    case "reset":
      return initialState;
    default:
      throw new Error(\`Unhandled action type: \${action.type}\`);
  }
}

export function Counter() {
  // [state, dispatch] = useReducer(reducer, initialState)
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "reset" })}>Reset</button>
    </div>
  );
}
\`\`\`

---

### 10.4 Managing Complex State: E-Commerce Shopping Cart

\`\`\`jsx
const cartInitialState = {
  items: [],
  totalPrice: 0,
};

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const updatedItems = [...state.items, action.payload];
      return {
        items: updatedItems,
        totalPrice: updatedItems.reduce((acc, item) => acc + item.price, 0),
      };
    }
    case "REMOVE_ITEM": {
      const updatedItems = state.items.filter((i) => i.id !== action.payload);
      return {
        items: updatedItems,
        totalPrice: updatedItems.reduce((acc, item) => acc + item.price, 0),
      };
    }
    case "CLEAR_CART":
      return cartInitialState;
    default:
      return state;
  }
}
\`\`\`

---

### 10.5 When to Choose \`useState\` versus \`useReducer\`

| Requirement | Preferred Hook |
|---|---|
| Simple primitive state (string, number, boolean) | **\`useState\`** |
| 1–2 independent state fields | **\`useState\`** |
| Complex state objects with multiple interdependent fields | **\`useReducer\`** |
| State transitions governed by strict business logic rules | **\`useReducer\`** |
| Testability: desire to unit test state logic without rendering components | **\`useReducer\`** (pure function) |

---

### 10.6 Practice Exercises

1. Build a shopping cart reducer handling \`ADD_ITEM\`, \`REMOVE_ITEM\`, and \`UPDATE_QUANTITY\`.
2. Build a multi-step form wizard using \`useReducer\`.
3. Unit-test a reducer function directly as a pure JavaScript function without rendering components.
4. Combine \`useReducer\` with \`createContext\` to share dispatch and state globally.

---

### 10.7 Module Recap

In this module, you learned:

- \`useReducer\` centralizes state transition logic into a pure reducer function.
- Actions (\`{ type, payload }\`) describe what happened, and reducers compute the next state.
- Reducers must never mutate state directly; they must return new state objects.
- \`useReducer\` is ideal for complex, interdependent state or business-rule-heavy updates.`,
    quiz: [
      {
        q: "What are the two arguments passed to a reducer function in useReducer?",
        options: ["(currentState, action)", "(dispatch, setState)", "(props, children)", "(state, error)"],
        answer: 0,
        explanation:
          "A reducer function always takes the current state and the dispatched action: (state, action) => newState.",
      },
      {
        q: "Must a reducer function be pure in React?",
        options: [
          "No, it can perform API calls and DOM mutations",
          "Yes, it must be a pure function that returns the next state without side effects or mutations",
          "Only in production mode",
          "Only when using TypeScript",
        ],
        answer: 1,
        explanation:
          "Reducers must be pure: given the same state and action, they must return the exact same new state with zero side effects.",
      },
      {
        q: "When is useReducer preferred over useState?",
        options: [
          "For simple boolean toggles",
          "When state logic is complex, involves multiple interdependent sub-values, or follows strict action transitions",
          "Only for API data fetching",
          "When you want to avoid using JavaScript functions",
        ],
        answer: 1,
        explanation:
          "useReducer is ideal when state transitions are complex, involve multiple fields, or benefit from centralized logic.",
      },
      {
        q: "What function sends actions to a reducer in useReducer?",
        options: ["commit()", "dispatch()", "send()", "emit()"],
        answer: 1,
        explanation: "The dispatch function sends action objects (e.g. dispatch({ type: 'ADD' })) to the reducer.",
      },
      {
        q: "Can a reducer function be unit-tested outside of a React component?",
        options: [
          "No, it requires React rendering",
          "Yes, because it is a plain JavaScript pure function",
          "Only with Jest",
          "Only if exported as a class",
        ],
        answer: 1,
        explanation:
          "Because reducers are pure functions, you can test them directly with assertions: expect(reducer(state, action)).toEqual(newState).",
      },
    ],
    drill: [
      "Write a pure reducer function handling increment, decrement, and reset actions.",
      "Manage a shopping cart state using useReducer.",
      "Unit-test a reducer function without rendering any components.",
      "Pass dispatch down through React Context.",
      "Explain useState vs useReducer in 60 seconds.",
    ],
  },
  {
    id: "react-m11",
    number: 11,
    title: "Module 11: Production-Grade Custom Hooks",
    emoji: "🪝",
    summary: "Module 11: Production-Grade Custom Hooks",
    content: `## Module 11: Production-Grade Custom Hooks

### 11.1 Module Overview

Custom Hooks are the primary mechanism for sharing and reusing stateful logic across React components without repeating code. By packaging \`useState\`, \`useEffect\`, and browser APIs into custom functions starting with \`use\`, you create clean, testable abstractions.

By the end of this module, you should be able to:

- Identify opportunities to extract repeated component logic into custom Hooks.
- Build a persistent \`useLocalStorage\` hook.
- Build a \`useDebounce\` hook to optimize search inputs.
- Build a \`useMediaQuery\` hook for responsive JavaScript.
- Test and compose custom Hooks.

---

### 11.2 Custom Hook: \`useLocalStorage\`

Synchronizes component state with the browser's \`localStorage\` API, parsing and serializing JSON automatically:

\`\`\`jsx
// hooks/useLocalStorage.js
import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // Lazy state initialization function (runs once on mount)
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error("Failed to read from localStorage:", error);
      return initialValue;
    }
  });

  // Sync state changes back to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error("Failed to write to localStorage:", error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}
\`\`\`

**Usage**

\`\`\`jsx
export function TaskApp() {
  const [tasks, setTasks] = useLocalStorage("codestudio_tasks", []);

  function addTask(title) {
    setTasks((prev) => [...prev, { id: Date.now(), title }]);
  }

  return <div>{/* UI rendering tasks */}</div>;
}
\`\`\`

---

### 11.3 Custom Hook: \`useDebounce\`

Prevents firing expensive API queries on every keystroke by delaying state updates until typing pauses:

\`\`\`jsx
// hooks/useDebounce.js
import { useState, useEffect } from "react";

export function useDebounce(value, delay = 400) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Set timer to update debounced value after specified delay
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // CLEANUP: Reset timer if value changes before delay elapses
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}
\`\`\`

**Usage in Search Component**

\`\`\`jsx
export function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearch) {
      // Runs only after user pauses typing for 500ms
      fetchSearchResults(debouncedSearch);
    }
  }, [debouncedSearch]);

  return <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />;
}
\`\`\`

---

### 11.4 Practice Exercises

1. Build a \`useToggle(initialBoolean)\` hook that returns \`[value, toggleFunction]\`.
2. Implement a \`useWindowSize\` hook that tracks viewport dimensions on resize.
3. Build a debounced search input using \`useDebounce\` and verify that API calls are throttled.
4. Build a \`useOnlineStatus\` hook that listens to \`window.online\` and \`window.offline\` events.

---

### 11.5 Module Recap

In this module, you learned:

- Custom Hooks extract and reuse stateful logic across components.
- Lazy state initialization (\`useState(() => ...)\`) runs expensive initializations only on mount.
- \`useLocalStorage\` synchronizes state with browser storage automatically.
- \`useDebounce\` optimizes search inputs and API workloads by waiting for user pauses.`,
    quiz: [
      {
        q: "What must a custom Hook start with to comply with React's linter rules?",
        options: ["get", "use", "hook", "handle"],
        answer: 1,
        explanation:
          "Custom Hooks must start with 'use' (e.g. useDebounce, useAuth) so React and linters can enforce the Rules of Hooks.",
      },
      {
        q: "What is the purpose of passing a function to useState (() => getInitialData())?",
        options: [
          "It makes the state read-only",
          "Lazy state initialization: it executes the function only once on initial mount, avoiding expensive re-evaluations on re-renders",
          "It forces asynchronous rendering",
          "It enables TypeScript support",
        ],
        answer: 1,
        explanation:
          "Lazy initialization functions run once during initial component mounting, saving CPU work on subsequent renders.",
      },
      {
        q: "What problem does the useDebounce hook solve in an autocomplete search bar?",
        options: [
          "It translates user input into multiple languages",
          "It prevents an API request from firing on every keystroke, waiting until typing pauses before sending the request",
          "It encrypts user input",
          "It caches the search history permanently",
        ],
        answer: 1,
        explanation:
          "Debouncing batches rapid keystroke events and fires network requests only after user input has paused for a duration.",
      },
      {
        q: "Can custom Hooks call other custom Hooks internally?",
        options: [
          "No, custom hooks can only call built-in React hooks",
          "Yes, custom Hooks can compose other custom and built-in Hooks freely",
          "Only in class components",
          "Only in server components",
        ],
        answer: 1,
        explanation: "Custom Hooks can compose other custom Hooks and built-in Hooks as needed.",
      },
      {
        q: "Do two components using useLocalStorage share the same state variable automatically?",
        options: [
          "Yes, custom hooks are shared singletons",
          "No, each component calling the hook creates an independent state instance",
          "Only if they share the same key",
          "Only on mobile devices",
        ],
        answer: 1,
        explanation: "Hooks share logic, not state; each component invocation gets its own independent state snapshot.",
      },
    ],
    drill: [
      "Implement a useToggle hook from scratch.",
      "Build a useLocalStorage hook with JSON parsing.",
      "Build a useDebounce hook with timer cleanup.",
      "Create a useWindowWidth hook that listens to resize events.",
      "Explain custom Hooks in 60 seconds.",
    ],
  },
  {
    id: "react-m12",
    number: 12,
    title: "Module 12: Refs, DOM Access, and Non-Rendering State with useRef",
    emoji: "📌",
    summary: "Module 12: Refs, DOM Access, and Non-Rendering State with useRef",
    content: `## Module 12: Refs, DOM Access, and Non-Rendering State with useRef

### 12.1 Module Overview

While \`useState\` triggers a re-render whenever state changes, \`useRef\` creates a persistent, mutable reference container that **does not trigger re-renders when mutated**. It is used for directly accessing DOM elements and holding mutable values that shouldn't affect the visual render cycle.

By the end of this module, you should be able to:

- Access and manipulate real DOM elements using \`ref\`.
- Store mutable values (timers, interval IDs, flags) without triggering re-renders.
- Track previous prop and state values using \`useRef\`.
- Understand when to use \`useState\` versus \`useRef\`.

---

### 12.2 Direct DOM Access with \`useRef\`

The most common use of \`useRef\` is reading or focusing real DOM elements:

\`\`\`jsx
import { useRef, useEffect } from "react";

export function AutoFocusSearch() {
  const inputRef = useRef(null);

  function handleFocusClick() {
    // Access the raw DOM node via inputRef.current
    inputRef.current.focus();
    inputRef.current.select();
  }

  useEffect(() => {
    // Automatically focus input on mount
    inputRef.current?.focus();
  }, []);

  return (
    <div>
      <input ref={inputRef} type="search" placeholder="Search courses..." />
      <button onClick={handleFocusClick}>Focus Input</button>
    </div>
  );
}
\`\`\`

---

### 12.3 Storing Mutable Values Without Re-rendering

Changing a ref's \`.current\` property does **not** trigger a component re-render. This makes it ideal for storing interval IDs, timers, or tracking whether a component has mounted:

\`\`\`jsx
import { useState, useRef } from "react";

export function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  // Store timer ID in a ref so mutating it doesn't cause extra renders
  const timerIdRef = useRef(null);

  function start() {
    if (timerIdRef.current !== null) return;
    timerIdRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  }

  function stop() {
    clearInterval(timerIdRef.current);
    timerIdRef.current = null;
  }

  return (
    <div>
      <p>Elapsed Time: {seconds}s</p>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
    </div>
  );
}
\`\`\`

---

### 12.4 Tracking Previous State Values

\`\`\`jsx
export function PreviousValueTracker({ count }) {
  const prevCountRef = useRef();

  useEffect(() => {
    // Updates AFTER render finishes, storing previous value for the next render
    prevCountRef.current = count;
  }, [count]);

  return (
    <p>
      Current: {count} | Previous: {prevCountRef.current ?? "N/A"}
    </p>
  );
}
\`\`\`

---

### 12.5 \`useState\` versus \`useRef\`

| Feature | \`useState\` | \`useRef\` |
|---|---|---|
| **Triggers re-render on change?** | **Yes** | **No** |
| **Access syntax** | Direct variable value (\`count\`) | Via property (\`ref.current\`) |
| **Best used for** | UI data, text inputs, view toggles | DOM nodes, timers, interval IDs, mutable flags |

---

### 12.6 Practice Exercises

1. Build a component with an input that focuses automatically when a button is clicked.
2. Track how many times a component has re-rendered using a \`renderCountRef\`.
3. Build a video player with custom Play/Pause buttons using a \`videoRef\`.
4. Store an interval ID in a ref and clean it up when stopping a timer.

---

### 12.7 Module Recap

In this module, you learned:

- \`useRef\` returns a mutable object \`{ current: initialValue }\` that persists across renders.
- Changing \`ref.current\` does not trigger component re-renders.
- \`useRef\` provides direct access to native DOM nodes.
- Use state when data affects the rendered UI; use refs for DOM access and non-visual tracking.`,
    quiz: [
      {
        q: "What happens when you update a ref value (myRef.current = 5)?",
        options: [
          "The component re-renders immediately",
          "The value updates silently without triggering a component re-render",
          "An error is thrown",
          "The DOM resets",
        ],
        answer: 1,
        explanation:
          "Mutating ref.current does not trigger a re-render, making it ideal for non-visual mutable values.",
      },
      {
        q: "What is the primary use case for attaching a ref to a JSX element (<input ref={inputRef} />)?",
        options: [
          "To apply CSS styles",
          "To get direct access to the underlying native DOM node (e.g. to call focus() or scrollIntoView())",
          "To make the element invisible",
          "To speed up rendering",
        ],
        answer: 1,
        explanation:
          "Refs attached to JSX elements provide direct access to the native browser DOM node via ref.current.",
      },
      {
        q: "Which of the following is an ideal candidate for useRef rather than useState?",
        options: [
          "A modal open/closed visibility flag",
          "Storing a setInterval timer ID",
          "Displaying an updated username on screen",
          "A list of search results",
        ],
        answer: 1,
        explanation: "Interval IDs are non-visual values that don't need to trigger re-renders when stored or cleared.",
      },
      {
        q: "Can you read or write ref.current during component rendering (inside the main return JSX body)?",
        options: [
          "Yes, it is encouraged",
          "No, avoid reading or writing ref.current during rendering; update refs inside effects or event handlers to avoid rendering inconsistencies",
          "Only with TypeScript",
          "Only in functional components",
        ],
        answer: 1,
        explanation:
          "React components should be pure functions during render; mutating refs during rendering can lead to visual bugs.",
      },
      {
        q: "How does useRef retain its value across re-renders?",
        options: [
          "It saves the value to the browser's localStorage",
          "React preserves the same ref object reference internally throughout the component's entire lifecycle",
          "It uses global window variables",
          "It compiles to WebAssembly",
        ],
        answer: 1,
        explanation:
          "React guarantees that the object returned by useRef remains the exact same instance across renders.",
      },
    ],
    drill: [
      "Access and focus a text input using useRef and inputRef.current.focus().",
      "Store a setInterval timer ID in a ref and clear it cleanly.",
      "Count total component renders using a renderCountRef without triggering re-renders.",
      "Play and pause a video element using videoRef.current.play().",
      "Explain useState vs useRef in 60 seconds.",
    ],
  },
  {
    id: "react-m13",
    number: 13,
    title: "Module 13: Performance Optimization, React.memo, useMemo, and useCallback",
    emoji: "🏎️",
    summary: "Module 13: Performance Optimization, React.memo, useMemo, and useCallback",
    content: `## Module 13: Performance Optimization, React.memo, useMemo, and useCallback

### 13.1 Module Overview

React is fast by default, but unnecessary re-renders in large component trees can cause UI stutter. Understanding how React decides to re-render, when to memoize components with \`React.memo\`, how to cache expensive calculations with \`useMemo\`, and how to preserve function references with \`useCallback\` keeps your app running smoothly.

By the end of this module, you should be able to:

- Explain what triggers a component re-render in React.
- Prevent child re-renders using \`React.memo\` and shallow prop comparisons.
- Cache expensive calculations with \`useMemo\`.
- Preserve function references across renders with \`useCallback\`.
- Avoid the performance trap of premature, unnecessary memoization.

---

### 13.2 When Does a Component Re-render?

\`\`\`text
A component re-renders when:
1. Its local state changes (via setState or useReducer).
2. Its parent component re-renders (ALL children re-render by default!).
3. A Context value it consumes changes.
\`\`\`

**Key Insight:** When a parent component re-renders, React re-renders **all of its children by default**, even if their props haven't changed!

---

### 13.3 Skipping Child Re-renders with \`React.memo\`

\`React.memo\` wraps a component and skips re-rendering if its props are **shallowly equal** to the previous render:

\`\`\`jsx
import { memo } from "react";

// Wrapped in memo: Only re-renders if 'title' or 'onDelete' changes!
export const CourseCard = memo(function CourseCard({ title, onDelete }) {
  console.log("Rendering CourseCard:", title);
  return (
    <div>
      <h3>{title}</h3>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
});
\`\`\`

---

### 13.4 Preserving Function References with \`useCallback\`

In JavaScript, \`() => {}\` creates a **brand-new function reference** in memory on every render. If you pass an un-memoized function as a prop to a \`React.memo\` child, shallow comparison fails, and the child re-renders anyway!

**The Fix:** Wrap the function in \`useCallback\`:

\`\`\`jsx
import { useState, useCallback } from "react";

export function Parent() {
  const [count, setCount] = useState(0);

  // Without useCallback, handleDelete gets a NEW memory reference every render,
  // breaking React.memo on CourseCard!
  const handleDelete = useCallback((id) => {
    console.log("Deleting course:", id);
  }, []); // Empty dependencies: function reference never changes

  return (
    <div>
      <button onClick={() => setCount(count + 1)}>Re-render Parent ({count})</button>
      <CourseCard title="React Mastery" onDelete={handleDelete} />
    </div>
  );
}
\`\`\`

---

### 13.5 Caching Expensive Computations with \`useMemo\`

\`useMemo\` caches the **result** of an expensive calculation, recalculating it only when specified dependencies change:

\`\`\`jsx
import { useMemo, useState } from "react";

export function CourseSearch({ courses, query }) {
  // Only recalculates filter when 'courses' or 'query' changes
  const filteredCourses = useMemo(() => {
    console.log("Filtering 10,000 courses...");
    return courses.filter((c) =>
      c.title.toLowerCase().includes(query.toLowerCase())
    );
  }, [courses, query]);

  return <ul>{/* Render filtered courses */}</ul>;
}
\`\`\`

---

### 13.6 Summary: When to Use Which Tool

| Tool | What It Caches | When to Use |
|---|---|---|
| **\`React.memo\`** | Entire component render | Pure child components that render often with the same props |
| **\`useMemo\`** | Computed value/result | Expensive calculations (filtering large lists, complex transformations) |
| **\`useCallback\`** | Function reference | Functions passed as props to \`React.memo\` components or Hook dependencies |

**The Premature Optimization Trap:**
Do not wrap every function or calculation in memoization hooks. Memoization has memory and comparison overhead. Profile your app with the React DevTools Profiler first, and optimize where you measure actual performance bottlenecks.

---

### 13.7 Practice Exercises

1. Profile a component with the React DevTools Profiler before and after applying \`React.memo\`.
2. Wrap a filter over a 5,000-item array in \`useMemo\`.
3. Pass a callback function to a memoized child component and preserve its reference using \`useCallback\`.
4. Test why an object passed as a prop breaks \`React.memo\` unless memoized.

---

### 13.8 Module Recap

In this module, you learned:

- By default, a child component re-renders whenever its parent re-renders.
- \`React.memo\` skips child re-renders when props pass shallow equality checks.
- \`useCallback\` preserves function reference identity across renders.
- \`useMemo\` caches expensive computation results between dependency changes.
- Avoid premature optimization; use the React Profiler to identify real bottlenecks.`,
    quiz: [
      {
        q: "What happens by default to child components when a parent component re-renders?",
        options: [
          "Only children whose props changed re-render",
          "All child components re-render by default, regardless of whether their props changed",
          "Children never re-render",
          "Only stateful children re-render",
        ],
        answer: 1,
        explanation: "In React, a parent re-render recursively triggers re-renders of all child components by default.",
      },
      {
        q: "What type of comparison does React.memo perform on incoming props by default?",
        options: [
          "Deep recursive object comparison",
          "Shallow equality comparison (=== on each prop)",
          "JSON string comparison",
          "No comparison",
        ],
        answer: 1,
        explanation:
          "React.memo performs shallow equality (Object.is / ===) comparisons on current and previous props.",
      },
      {
        q: "Why does passing an inline arrow function (onClick={() => doSomething()}) break React.memo on a child?",
        options: [
          "It causes a syntax error",
          "Every render creates a brand-new function instance in memory, causing shallow comparison to fail",
          "Inline functions cannot be called",
          "It disables GPU acceleration",
        ],
        answer: 1,
        explanation:
          "Functions declared inline create a new memory reference on each render, failing the shallow equality check.",
      },
      {
        q: "What is the difference between useMemo and useCallback?",
        options: [
          "useMemo caches a computed value; useCallback caches a function definition",
          "useCallback is for numbers; useMemo is for strings",
          "useCallback runs on the server; useMemo runs on the client",
          "There is no difference",
        ],
        answer: 0,
        explanation:
          "useMemo caches the return value of a calculation; useCallback caches the function instance itself.",
      },
      {
        q: "Should every function and calculation in a React app be wrapped in useCallback and useMemo?",
        options: [
          "Yes, always optimize everything",
          "No, memoization incurs memory and comparison overhead; only optimize measured bottlenecks or referential dependencies",
          "Only in TypeScript",
          "Only in Vite projects",
        ],
        answer: 1,
        explanation:
          "Premature memoization introduces memory overhead and code complexity without measurable performance gains.",
      },
    ],
    drill: [
      "Wrap an expensive component in React.memo.",
      "Cache an expensive filter calculation with useMemo.",
      "Pass a stable function reference to a memoized child using useCallback.",
      "Profile component renders using the Chrome React Profiler extension.",
      "Explain React.memo vs useMemo vs useCallback in 60 seconds.",
    ],
  },
  {
    id: "react-m14",
    number: 14,
    title: "Module 14: Client-Side Routing with React Router",
    emoji: "🧭",
    summary: "Module 14: Client-Side Routing with React Router",
    content: `## Module 14: Client-Side Routing with React Router

### 14.1 Module Overview

Single-Page Applications (SPAs) do not fetch a new HTML document on every link click. Instead, **client-side routing** intercepts URL changes and swaps out components dynamically without full-page reloads. React Router is the standard routing library for modern React applications.

By the end of this module, you should be able to:

- Configure route trees using \`BrowserRouter\`, \`Routes\`, and \`Route\`.
- Navigate without page reloads using \`<Link>\` and \`<NavLink>\`.
- Read dynamic URL parameters using \`useParams\`.
- Programmatically navigate using the \`useNavigate\` hook.
- Protect routes based on user authentication.

---

### 14.2 Client-Side Routing Architecture

\`\`\`text
USER CLICKS LINK (/courses/101)
      ↓
HTML5 History API updates URL (window.history.pushState)
      ↓
Browser does NOT send an HTTP GET request to the server
      ↓
React Router matches URL path to <Route path="/courses/:id" />
      ↓
Swaps the view component dynamically without a full-page reload
\`\`\`

---

### 14.3 Setting Up React Router

\`\`\`bash
npm install react-router-dom
\`\`\`

\`\`\`jsx
// App.jsx
import { BrowserRouter, Routes, Route, Link, NavLink } from "react-router-dom";
import { Home } from "./pages/Home";
import { CourseList } from "./pages/CourseList";
import { CourseDetails } from "./pages/CourseDetails";
import { NotFound } from "./pages/NotFound";

export function App() {
  return (
    <BrowserRouter>
      <nav className="navbar">
        <Link to="/">Home</Link>
        {/* NavLink automatically injects an 'active' class when active */}
        <NavLink to="/courses" className={({ isActive }) => (isActive ? "active-link" : "")}>
          Courses
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<CourseList />} />
        {/* Dynamic Route Parameter */}
        <Route path="/courses/:id" element={<CourseDetails />} />
        {/* 404 Catch-All Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

---

### 14.4 Reading Dynamic Parameters: \`useParams\`

\`\`\`jsx
// pages/CourseDetails.jsx
import { useParams } from "react-router-dom";

export function CourseDetails() {
  // Extracts the ':id' parameter from the URL path
  const { id } = useParams();

  return (
    <div>
      <h2>Course Details</h2>
      <p>Viewing Course ID: {id}</p>
    </div>
  );
}
\`\`\`

---

### 14.5 Programmatic Navigation: \`useNavigate\`

Use \`useNavigate\` to redirect users after completing an action (e.g. form submission, logout):

\`\`\`jsx
import { useNavigate } from "react-router-dom";

export function LoginForm() {
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();
    await authenticateUser();
    // Navigate programmatically to the dashboard
    navigate("/dashboard");
  }

  return <form onSubmit={handleLogin}>{/* form inputs */}</form>;
}
\`\`\`

---

### 14.6 Protected Routes

\`\`\`jsx
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

export function ProtectedRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    // Redirect to login if user is not authenticated
    return <Navigate to="/login" replace />;
  }

  return children;
}

// In App.jsx:
// <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
\`\`\`

---

### 14.7 Practice Exercises

1. Set up a multi-page app with Home, Courses, and About pages using React Router.
2. Build a dynamic details page that reads a numeric \`:id\` from the URL.
3. Redirect users to a \`Dashboard\` after login using \`useNavigate\`.
4. Implement a 404 Not Found page using a catch-all route (\`path="*"\`).

---

### 14.8 Module Recap

In this module, you learned:

- Client-side routing swaps components dynamically without full-page reloads.
- \`<Link>\` and \`<NavLink>\` update the URL using the HTML5 History API.
- \`useParams\` reads dynamic URL segments like \`:id\`.
- \`useNavigate\` provides programmatic redirects.
- Protected route wrappers enforce authentication before rendering private pages.`,
    quiz: [
      {
        q: "Why should <Link to='/about'> be used instead of standard <a href='/about'> in React apps?",
        options: [
          "Links look better visually",
          "<Link> intercepts clicks and updates the view via client-side routing without triggering a full page reload",
          "<a> tags are not supported in React",
          "Links automatically download the page as a PDF",
        ],
        answer: 1,
        explanation:
          "<Link> prevents full-page browser refreshes by using client-side routing via the HTML5 History API.",
      },
      {
        q: "What hook reads dynamic URL parameters like /courses/:courseId in React Router?",
        options: ["useQuery()", "useParams()", "useUrl()", "useRoute()"],
        answer: 1,
        explanation: "useParams() returns an object containing key/value pairs of dynamic route parameters.",
      },
      {
        q: "Which hook handles programmatic navigation (e.g. redirecting after form submission)?",
        options: ["useHistory() in React Router v6+", "useNavigate()", "useRedirect()", "useLocation()"],
        answer: 1,
        explanation: "useNavigate() returns an imperative navigation function (navigate('/dashboard')).",
      },
      {
        q: "What does the route path='*' represent in React Router?",
        options: [
          "Matches only the root home page",
          "A catch-all wildcard route matching any undefined URL path (ideal for 404 pages)",
          "A protected admin route",
          "Matches all external links",
        ],
        answer: 1,
        explanation: "path='*' acts as a wildcard fallback route when no other defined routes match.",
      },
      {
        q: "How does NavLink differ from a standard Link component?",
        options: [
          "NavLink can only be used in headers",
          "NavLink knows when its destination matches the current URL and applies active styling classes automatically",
          "NavLink is slower than Link",
          "NavLink requires an API call",
        ],
        answer: 1,
        explanation:
          "NavLink provides an isActive flag that makes it easy to apply active styling to navigation items.",
      },
    ],
    drill: [
      "Configure a BrowserRouter with Home, About, and 404 routes.",
      "Extract dynamic URL parameters using useParams().",
      "Redirect after a simulated form submission using useNavigate().",
      "Style the currently active navigation link using NavLink.",
      "Explain client-side routing in 60 seconds.",
    ],
  },
  {
    id: "react-m15",
    number: 15,
    title: "Module 15: Error Boundaries, Suspense, and Code Splitting",
    emoji: "🛡️",
    summary: "Module 15: Error Boundaries, Suspense, and Code Splitting",
    content: `## Module 15: Error Boundaries, Suspense, and Code Splitting

### 15.1 Module Overview

In production, an unhandled JavaScript error in a single component shouldn't crash the entire application to a white screen. **Error Boundaries** catch rendering errors in component subtrees, while **React.lazy** and **Suspense** split large JavaScript bundles into smaller chunks that load on demand.

By the end of this module, you should be able to:

- Create and deploy class-based Error Boundaries to catch render crashes.
- Understand what Error Boundaries can and cannot catch.
- Split code dynamically using \`React.lazy\` and dynamic \`import()\`.
- Provide loading fallback states with \`<Suspense>\`.

---

### 15.2 Error Boundaries

An **Error Boundary** is a React component that catches JavaScript errors anywhere in its child component tree, logs the error, and displays a fallback UI instead of crashing the whole app.

\`\`\`jsx
// components/ErrorBoundary.jsx
import { Component } from "react";

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  // 1. Update state so next render shows fallback UI
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // 2. Log error information to monitoring services (e.g. Sentry)
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-fallback">
          <h2>Something went wrong in this section.</h2>
          <button onClick={() => this.setState({ hasError: false })}>
            Try Again
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
\`\`\`

**Usage**

\`\`\`jsx
<ErrorBoundary>
  <CourseDashboard />
</ErrorBoundary>
\`\`\`

**What Error Boundaries DO NOT Catch:**
- Errors inside event handlers (use standard \`try/catch\` there).
- Asynchronous code (e.g. \`setTimeout\` or \`fetch\` callbacks).
- Errors during server-side rendering.
- Errors thrown inside the Error Boundary itself.

---

### 15.3 Code Splitting with \`React.lazy\` and \`Suspense\`

By default, bundlers pack your entire application into a single large JavaScript bundle. **Code splitting** breaks this bundle into smaller chunks that download on demand when the user visits that route:

\`\`\`jsx
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Lazy-load route components dynamically on demand
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));

export function App() {
  return (
    <BrowserRouter>
      {/* Suspense displays a fallback UI while lazy chunks download */}
      <Suspense fallback={<div className="loading-spinner">Loading page...</div>}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/courses/:id" element={<CourseDetails />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
\`\`\`

---

### 15.4 Practice Exercises

1. Build an Error Boundary class component that renders a fallback card with a "Reset" button.
2. Intentionally throw an error during a child render to verify the boundary catches it.
3. Split a route using \`React.lazy\` and inspect the resulting network chunks in DevTools.
4. Wrap a lazy component in \`<Suspense fallback={<Loading />}>\`.

---

### 15.5 Module Recap

In this module, you learned:

- Error Boundaries prevent single-component crashes from breaking the entire page.
- Error Boundaries are implemented as class components using \`getDerivedStateFromError\` and \`componentDidCatch\`.
- \`React.lazy\` enables on-demand code splitting with dynamic \`import()\`.
- \`<Suspense>\` displays fallback loading UI while lazy components are downloading.`,
    quiz: [
      {
        q: "What is the primary role of an Error Boundary in React?",
        options: [
          "To validate form inputs",
          "To catch rendering errors in child components and display a fallback UI instead of crashing the whole app",
          "To catch 404 network errors",
          "To encrypt passwords",
        ],
        answer: 1,
        explanation:
          "Error Boundaries catch errors thrown during rendering in their child tree, preventing full-app white-screen crashes.",
      },
      {
        q: "Do Error Boundaries catch errors inside asynchronous click handlers?",
        options: [
          "Yes, they catch all errors",
          "No, errors in event handlers must be caught using regular try/catch blocks",
          "Only in production",
          "Only with TypeScript",
        ],
        answer: 1,
        explanation:
          "Error Boundaries only catch errors during rendering, lifecycle methods, and constructors; event handlers need try/catch.",
      },
      {
        q: "What does React.lazy(() => import('./Component')) accomplish?",
        options: [
          "Slows down execution",
          "Enables code splitting by loading the component chunk dynamically only when it is rendered",
          "Converts the component to CSS",
          "Runs the component in a Web Worker",
        ],
        answer: 1,
        explanation:
          "React.lazy splits code so that components are fetched over the network on demand rather than upfront.",
      },
      {
        q: "What must wrap a component loaded via React.lazy?",
        options: ["<ErrorBoundary>", "<Suspense fallback={...}>", "<BrowserRouter>", "<Fragment>"],
        answer: 1,
        explanation:
          "Lazy-loaded components must be wrapped in a <Suspense> boundary that provides a fallback while loading.",
      },
      {
        q: "Which lifecycle method updates state to show an Error Boundary's fallback UI?",
        options: [
          "componentDidMount",
          "static getDerivedStateFromError(error)",
          "shouldComponentUpdate",
          "renderError",
        ],
        answer: 1,
        explanation: "static getDerivedStateFromError updates boundary state to render the fallback UI.",
      },
    ],
    drill: [
      "Create an ErrorBoundary class component with a fallback view.",
      "Intentionally throw an error during render to test the boundary.",
      "Lazy-load a page component using React.lazy and import().",
      "Wrap a lazy component in a Suspense boundary with a fallback spinner.",
      "Explain code splitting and Suspense in 60 seconds.",
    ],
  },
  {
    id: "react-m16",
    number: 16,
    title: "Module 16: Production Project Architecture and State Placement",
    emoji: "🏗️",
    summary: "Module 16: Production Project Architecture and State Placement",
    content: `## Module 16: Production Project Architecture and State Placement

### 16.1 Module Overview

Writing a clean, maintainable React application requires thoughtful state placement and directory architecture. Placing state too high causes unnecessary re-renders; placing it too low leads to prop drilling. This module covers state placement strategies, feature-sliced directory design, and architectural best practices for production projects.

By the end of this module, you should be able to:

- Apply state placement rules (local, shared, global, server, URL).
- Structure React projects using Feature-Driven (feature-sliced) architecture.
- Distinguish UI presentation components from domain feature containers.
- Avoid common state anti-patterns.

---

### 16.2 State Placement Decision Matrix

\`\`\`text
Where should your data live?

1. LOCAL UI STATE:
   Used only by a single component (e.g. isModalOpen, dropdownOpen)
   -> Keep inside the component with useState.

2. SHARED SIBLING STATE:
   Needed by 2-3 nearby sibling components (e.g. SearchBar and CourseList)
   -> Lift state up to their closest common parent.

3. GLOBAL CLIENT STATE:
   Needed across distant areas (e.g. current authenticated user, theme)
   -> Place in React Context or lightweight global state (Zustand).

4. SERVER / NETWORK CACHE STATE:
   Data fetched from an external API (e.g. courses list, user profile)
   -> Use a data-fetching cache library (TanStack Query / SWR / custom hook).

5. URL STATE:
   Filters, search terms, pagination, active tab IDs
   -> Store in the URL (useSearchParams, useParams) so views can be shared and bookmarked!
\`\`\`

---

### 16.3 Feature-Driven Directory Architecture

For production apps, group files by **domain feature** rather than by file type:

\`\`\`text
src/
├── api/                   # Central API clients (axios / fetch interceptors)
├── components/            # Shared, domain-agnostic UI building blocks
│   ├── ui/                # Buttons, Modals, Inputs, Cards
│   └── layout/            # Navigation, Footer, Container shells
├── context/               # Global providers (AuthContext, ThemeContext)
├── features/              # Feature-sliced domain modules
│   ├── auth/              # Auth forms, user hooks, login API services
│   │   ├── components/    # LoginForm.jsx, RegisterModal.jsx
│   │   ├── hooks/         # useAuthSession.js
│   │   └── api/           # authApi.js
│   ├── courses/           # Course cards, catalog, course search hooks
│   │   ├── components/    # CourseCard.jsx, CourseFilters.jsx
│   │   └── hooks/         # useCourseFilters.js
│   └── dashboard/         # Progress stats, analytics widgets
├── hooks/                 # Shared generic hooks (useDebounce, useLocalStorage)
├── pages/                 # Route entry points (Home.jsx, CoursePage.jsx)
├── utils/                 # Formatters, date math, validation schemas
├── App.jsx
└── main.jsx
\`\`\`

---

### 16.4 Common State Anti-Patterns

1. **Redundant State**: Storing values that can be derived directly during render:
   \`\`\`jsx
   // BAD:
   const [items, setItems] = useState([]);
   const [itemCount, setItemCount] = useState(0); // Redundant!

   // GOOD:
   const [items, setItems] = useState([]);
   const itemCount = items.length; // Calculated on the fly!
   \`\`\`
2. **Duplicating Props in State**: Initializing state with props that update over time:
   \`\`\`jsx
   // BAD: Doesn't update when props change!
   function Details({ initialName }) {
     const [name, setName] = useState(initialName);
   }
   \`\`\`

---

### 16.5 Practice Exercises

1. Refactor a project organized by file type (\`/components\`, \`/reducers\`, \`/actions\`) into feature-based folders.
2. Move filter and pagination state from \`useState\` into URL search params.
3. Identify and remove redundant state that can be derived from existing arrays or strings.
4. Lift state shared between two sibling components to their closest common parent.

---

### 16.6 Module Recap

In this module, you learned:

- State should be placed as close as possible to the components that read and update it.
- Store shareable filters and pagination in URL search params.
- Feature-driven directory architecture keeps components, hooks, and API logic grouped together by domain.
- Derive computed values during render rather than creating redundant state variables.`,
    quiz: [
      {
        q: "Where should search and filter state be stored so that links can be shared and bookmarked?",
        options: ["In localStorage only", "In the URL (query search parameters)", "In a ref", "Inside a CSS class"],
        answer: 1,
        explanation: "URL query parameters allow users to bookmark and share filtered views directly.",
      },
      {
        q: "What is an example of redundant state that should be calculated during render instead?",
        options: [
          "A user input form value",
          "Storing 'fullName' in state alongside 'firstName' and 'lastName'",
          "The current active tab",
          "A theme toggle",
        ],
        answer: 1,
        explanation:
          "fullName can be computed on the fly as `${firstName} ${lastName}` without a separate state variable.",
      },
      {
        q: "What is the primary benefit of a Feature-Driven directory layout over grouping all components in one folder?",
        options: [
          "It makes the app compile faster",
          "It collocates domain-specific components, hooks, and API services together, making features easier to find and maintain",
          "It avoids using React",
          "It removes the need for props",
        ],
        answer: 1,
        explanation:
          "Feature-driven structure groups related code by business domain, improving modularity and maintainability.",
      },
      {
        q: "What is 'lifting state up' in React?",
        options: [
          "Moving state to window.state",
          "Moving state to the closest common parent of components that need to share it",
          "Moving state to the server",
          "Converting useState to useReducer",
        ],
        answer: 1,
        explanation:
          "Lifting state up means moving state to the closest ancestor shared by the components that need to read and update it.",
      },
      {
        q: "Why should you avoid keeping server cache data in local component useState?",
        options: [
          "useState cannot hold objects",
          "Server data involves loading, error, caching, refetching, and deduplication logic better handled by libraries like TanStack Query",
          "useState is deprecated",
          "Server data must be stored in cookies",
        ],
        answer: 1,
        explanation:
          "Server cache data benefits from dedicated caching, background revalidation, and deduplication utilities.",
      },
    ],
    drill: [
      "Derive a total count during render instead of storing it in separate state.",
      "Organize components into a features/auth directory with components and api files.",
      "Read and write a search filter using URL search params.",
      "Lift state between two sibling inputs to their parent component.",
      "Explain state placement principles in 60 seconds.",
    ],
  },
  {
    id: "react-m17",
    number: 17,
    title: "Module 17: React.js Interview Questions – Part 1 (Q1–Q25)",
    emoji: "❓",
    summary: "Module 17: React.js Interview Questions – Part 1 (Q1–Q25)",
    content: `## Module 17: React.js Interview Questions – Part 1 (Q1–Q25)

### 17.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is React and why is it used?

React is an open-source, component-based JavaScript library developed by Facebook for building user interfaces. It uses a declarative programming model: you describe what the UI should look like for a given state, and React manages DOM updates efficiently.

**Interview-ready answer**

React is a component-based library for building user interfaces. It uses declarative state, a virtual DOM representation, and an efficient reconciliation engine to update only the parts of the DOM that changed. This makes complex UIs modular, testable, and easier to maintain.

---

### Q2. What is a component in React?

A component is an independent, reusable JavaScript function (or class) that accepts inputs (props) and returns JSX describing a portion of the user interface.

---

### Q3. What is JSX?

JSX (JavaScript XML) is a syntax extension for JavaScript that allows you to write HTML-like markup inside JavaScript files. It is compiled at build time into standard JavaScript function calls (\`React.createElement\` or the JSX runtime) that create virtual DOM objects.

---

### Q4. What are props?

Props (properties) are read-only inputs passed from a parent component down to a child component. Props allow child components to be customized and reused. Props are strictly immutable snapshots: child components must never mutate them directly.

---

### Q5. What is state?

State is internal component memory that holds data that changes over time in response to user events, timers, or network responses. When a state setter is invoked, React schedules a component re-render.

---

### Q6. What is the difference between props and state?

- **Props**: Passed down from parent components; read-only and immutable within the child; configure components.
- **State**: Initialized and managed locally within the component; updated using a setter function; changes trigger re-renders.

---

### Q7. What is useState?

\`useState\` is a built-in Hook that adds local state to functional components:

\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`

It returns a tuple with the current state value and a setter function.

---

### Q8. Why should we use functional state updates?

State updates are batched and asynchronous. When calculating the next state based on the previous state, pass an updater function (\`setCount(prev => prev + 1)\`) to guarantee you are operating on the most up-to-date queued value rather than a stale closure snapshot.

---

### Q9. Why must we never mutate state directly?

React uses shallow reference equality checks (\`Object.is\`) to determine whether state has changed. Mutating an object or array in place leaves the reference unchanged, so React may skip the scheduled re-render. Always treat state as immutable and update using the spread operator (\`...\`).

---

### Q10. What is useEffect?

\`useEffect\` is a Hook that runs side effects (data fetching, subscriptions, manual DOM manipulation, timers) in functional components after the component renders.

---

### Q11. What is the dependency array in useEffect?

The dependency array controls when the effect re-runs:
- **No array**: Runs after every single render.
- **Empty array (\`[]\`)**: Runs once after initial mount.
- **Array with dependencies (\`[userId]\`)**: Runs on mount and whenever any dependency value changes between renders.

---

### Q12. What is effect cleanup?

A cleanup function returned from \`useEffect\` runs before the effect re-runs and when the component unmounts. It prevents memory leaks by clearing timers, unsubscribing from event listeners, and cancelling pending network requests.

---

### Q13. Compare useEffect and useLayoutEffect.

- **\`useEffect\`**: Runs asynchronously **after** the browser paints the screen (standard for 99% of side effects).
- **\`useLayoutEffect\`**: Runs synchronously **before** the browser paints, right after DOM mutation. Use it for measuring layout geometry to prevent visual flickering.

---

### Q14. What are keys in React and why are they needed?

Keys are unique string or numeric identifiers passed to elements in dynamic lists (\`<li key={item.id}>\`). They give elements a stable identity across renders, helping React's reconciliation algorithm determine which items were added, removed, or reordered with minimal DOM operations.

---

### Q15. What is reconciliation?

Reconciliation is the process by which React compares its previous Virtual DOM tree with the new Virtual DOM tree (diffing) and calculates the minimal set of changes needed to update the real browser DOM.

---

### Q16. What is the Virtual DOM?

The Virtual DOM is a lightweight in-memory JavaScript representation of the actual browser DOM. When state changes, React updates the Virtual DOM first, compares it to the previous tree, and batches changes to the real DOM to optimize performance.

---

### Q17. What is conditional rendering?

Rendering different JSX outputs based on runtime conditions using \`if/else\`, ternary operators (\`?\`/\`:\`), or logical AND (\`&&\`).

---

### Q18. What is "lifting state up"?

Moving shared state from child components up to their closest common ancestor so multiple sibling components can access and update the same data.

---

### Q19. What is prop drilling?

Passing props through multiple intermediate components that do not need them, simply to deliver data to a deeply nested child component.

---

### Q20. What is React Context?

An API that allows values (e.g. auth user, theme, localization) to be shared throughout the component tree without passing props manually through every intermediate level.

---

### Q21. What is useContext?

A Hook that accepts a Context object and returns the current value provided by the nearest matching \`<Context.Provider>\` above it in the tree.

---

### Q22. What is useReducer?

A Hook for managing complex state that accepts a reducer function \`(state, action) => newState\` and an initial state, returning the current state and a \`dispatch\` function.

---

### Q23. What is a custom Hook?

A reusable JavaScript function whose name starts with \`use\` that can call other React Hooks. Custom Hooks package stateful logic so it can be reused across components.

---

### Q24. What is useRef?

A Hook that returns a mutable object \`{ current: initialValue }\` that persists across renders. Mutating \`current\` does not trigger a re-render. It is used for accessing DOM elements and storing non-visual mutable values.

---

### Q25. What is the difference between state and refs?

- **State**: Changing state triggers a component re-render; used for visual UI data.
- **Ref**: Changing \`ref.current\` does not trigger a re-render; used for DOM access and internal tracking values.

---

### 17.2 Part 1 Recap

You have completed the first 25 core React.js interview questions, covering library fundamentals, JSX, props, state, effects, reconciliation, context, and basic hooks. Continue to Part 2 for questions on performance optimization, forms, routing, concurrent mode, and architecture.`,
    quiz: [
      {
        q: "What is the primary difference between state and props?",
        options: [
          "Props are managed internally; state is passed from parents",
          "Props are read-only inputs passed from parents; state is internal component memory that triggers re-renders when updated",
          "State cannot be updated",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "Props configure components from the outside and are immutable; state is managed locally and triggers re-renders on change.",
      },
      {
        q: "What occurs when state is mutated directly without using its setter function?",
        options: [
          "An immediate syntax error",
          "The object reference remains unchanged, so React's shallow comparison may miss the update and skip re-rendering",
          "The DOM updates immediately",
          "A memory leak occurs",
        ],
        answer: 1,
        explanation:
          "Direct mutation bypasses React's state management, leaving references identical and skipping scheduled updates.",
      },
      {
        q: "When does useLayoutEffect execute relative to the browser painting the screen?",
        options: [
          "After the browser paints the screen",
          "Synchronously before the browser paints the screen",
          "Only in Web Workers",
          "After 1 second",
        ],
        answer: 1,
        explanation:
          "useLayoutEffect runs synchronously immediately after DOM mutations, before the browser paints pixels on screen.",
      },
      {
        q: "What is the Virtual DOM in React?",
        options: [
          "A direct copy of the Chrome browser C++ engine",
          "A lightweight in-memory JavaScript representation of the real DOM used for diffing and batching updates",
          "A CSS styling engine",
          "A server database",
        ],
        answer: 1,
        explanation: "The Virtual DOM is an in-memory tree of plain JavaScript objects representing the UI.",
      },
      {
        q: "What does calling dispatch({ type: 'ADD' }) do when using useReducer?",
        options: [
          "Sends an action to the pure reducer function to calculate the next state",
          "Reloads the page",
          "Clears local storage",
          "Invokes an effect cleanup",
        ],
        answer: 0,
        explanation: "dispatch sends an action to the reducer, which calculates and returns the next state.",
      },
    ],
    drill: [
      "Explain the difference between state and props aloud in 60 seconds.",
      "Write a functional state update with setCount(prev => prev + 1).",
      "Diagram the Virtual DOM reconciliation process on paper.",
      "Write a useEffect hook that tracks a count state with dependency array.",
      "Review Questions Q1–Q25 out loud.",
    ],
  },
  {
    id: "react-m18",
    number: 18,
    title: "Module 18: React.js Interview Questions – Part 2 (Q26–Q50)",
    emoji: "🏆",
    summary: "Module 18: React.js Interview Questions – Part 2 (Q26–Q50)",
    content: `## Module 18: React.js Interview Questions – Part 2 (Q26–Q50)

### 18.1 Overview

Part 2 covers performance optimization (\`useMemo\`, \`useCallback\`, \`memo\`), controlled forms, client-side routing, Suspense, Server Components, and architectural decisions.

---

### Q26. What is useMemo?

\`useMemo\` caches the result of an expensive calculation between renders, recalculating only when specified dependencies change.

---

### Q27. What is useCallback?

\`useCallback\` caches a function definition between renders, preserving its reference identity so it can be passed to memoized child components without triggering unnecessary re-renders.

---

### Q28. What is React.memo?

A higher-order component that wraps a component and skips re-rendering if its incoming props are shallowly equal to its previous props.

---

### Q29. What is the difference between useMemo and useCallback?

- \`useMemo\`: Caches the **return value** of a function call.
- \`useCallback\`: Caches the **function instance** itself.

---

### Q30. What is a controlled component?

An input whose displayed value is bound to React state (\`value={val}\`) and updated via an event handler (\`onChange={setVal}\`), keeping React state as the single source of truth.

---

### Q31. What is an uncontrolled component?

An input that maintains its own internal DOM state. Its current value is read on demand using a \`ref\` (\`inputRef.current.value\`).

---

### Q32. How do you handle forms in React?

Bind inputs to state as controlled components, manage multi-input updates with computed property names (\`[name]: value\`), and prevent default page reloads with \`event.preventDefault()\` on submission.

---

### Q33. How do you fetch data in React?

Call an asynchronous function inside \`useEffect\` with an empty dependency array (for initial mount), manage loading, error, and data states, and provide cleanup via \`AbortController\` to prevent race conditions.

---

### Q34. What are common data-fetching mistakes in React?

1. Forgetting to handle loading and error states.
2. Creating race conditions by not handling out-of-order responses.
3. Fetching directly inside the render body instead of inside an effect.
4. Omitting effect dependencies.
5. Updating state after a component has unmounted.

---

### Q35. What is React Router?

A standard client-side routing library that manages URL navigation, dynamic parameters (\`useParams\`), and programmatic redirects (\`useNavigate\`) without full-page browser refreshes.

---

### Q36. What is lazy loading in React?

Splitting code so components are loaded on demand over the network when needed (\`React.lazy(() => import("./Page"))\`), reducing the initial JavaScript bundle size.

---

### Q37. What is Suspense?

A component boundary that displays a fallback UI (such as a loading spinner) while child components or data sources are waiting to load.

---

### Q38. What is an Error Boundary?

A class component that implements \`getDerivedStateFromError\` and \`componentDidCatch\` to catch rendering errors in child component trees and render a fallback UI instead of crashing the entire app.

---

### Q39. Compare Client-Side Rendering (CSR) and Server-Side Rendering (SSR).

- **CSR**: Browser downloads a minimal HTML shell and a JavaScript bundle, rendering the UI on the client. Great for rich SPAs; can have slower initial paint on low-end devices.
- **SSR**: Server generates complete HTML for the page on request. Delivers faster initial content visibility and better SEO indexing.

---

### Q40. What is hydration?

The process where client-side React attaches event listeners and state management to server-rendered HTML, making static markup interactive.

---

### Q41. What is React.StrictMode?

A development-only tool that highlights potential problems: it double-invokes render and effect lifecycles to detect accidental side effects and warns about deprecated APIs. It has zero impact on production builds.

---

### Q42. What are React Fragments?

A syntax (\`<>...</>\`) that groups multiple child elements without creating an extra wrapping DOM node.

---

### Q43. What is the difference between an element and a component?

- **Element**: A plain JavaScript object describing what should appear on screen (\`const el = <h1>Hello</h1>\`).
- **Component**: A function or class that accepts props and returns elements (\`function Button() { ... }\`).

---

### Q44. What are common React performance anti-patterns?

1. Creating inline functions or objects as props to \`React.memo\` children.
2. Using array indices as \`key\` props in dynamic, reorderable lists.
3. Placing frequently updated state in global Context without splitting contexts.
4. Overusing \`useMemo\` and \`useCallback\` on cheap operations.
5. Rendering thousands of list items without windowing or virtualization.

---

### Q45. What is TanStack Query (React Query)?

A server-state management library that automates data fetching, caching, background synchronization, deduplication, and error/loading states for asynchronous operations.

---

### Q46. What is Redux?

A predictable global state container that stores application state in a single immutable store, updating it via dispatched action objects and pure reducer functions.

---

### Q47. What is the difference between Context and Redux?

- **Context**: Built into React; ideal for low-frequency global values (auth, theme, language). Every consumer re-renders on value updates.
- **Redux**: External library; provides fine-grained selector subscriptions, middleware, and DevTools for high-frequency, complex global state.

---

### Q48. What are React Server Components (RSC)?

Components that execute exclusively on the server and stream rendered output to the client without sending their JavaScript bundle, reducing client-side bundle size.

---

### Q49. What is React 18 Concurrent Rendering?

A rendering engine that allows React to prepare multiple versions of the UI concurrently. It enables interruptible rendering, automatic batching of state updates, and transition prioritization (\`useTransition\`).

---

### Q50. How should you explain React on your resume in an interview?

**Weak answer**

"I know React."

**Strong answer**

"I build component-driven web applications using modern React. I understand the component lifecycle, hooks, state management, and the reconciliation process. I design clean form workflows with controlled components, build custom data-fetching hooks with race-condition prevention, and optimize performance using React.memo, useCallback, code splitting, and Error Boundaries."

**If you built a project**

"I built an end-to-end Course Platform using React, Vite, and React Router. I structured state across local components, custom data-fetching hooks, and an AuthContext provider. I optimized the application with code splitting via React.lazy and Suspense, and prevented layout crashes using Error Boundaries."

---

### 18.2 Part 2 Recap

You have completed all 50 React.js interview questions, covering the library from basic components to advanced performance tuning, architectural patterns, and production deployment considerations. Proceed to Module 19 for revision sheets, common traps, resume checklists, and project blueprints.`,
    quiz: [
      {
        q: "What is the difference between useMemo and useCallback?",
        options: [
          "useMemo returns a memoized value; useCallback returns a memoized callback function",
          "useMemo is for components; useCallback is for styles",
          "useCallback runs on the server",
          "There is no difference",
        ],
        answer: 0,
        explanation:
          "useMemo caches the computed result of a function; useCallback caches the function definition itself.",
      },
      {
        q: "What happens during React hydration in Server-Side Rendering (SSR)?",
        options: [
          "HTML is deleted and re-rendered",
          "React attaches event listeners and state management to the static server-rendered HTML",
          "CSS is downloaded",
          "Local storage is cleared",
        ],
        answer: 1,
        explanation:
          "Hydration is the client-side process where React takes over existing server HTML and makes it interactive.",
      },
      {
        q: "What does React 18 automatic batching accomplish?",
        options: [
          "Batches CSS files",
          "Batches multiple state updates across promises, timeouts, and native events into a single re-render",
          "Downloads all images at once",
          "Disables strict mode",
        ],
        answer: 1,
        explanation:
          "React 18 batches multiple state updates together regardless of where they originate, reducing re-renders.",
      },
      {
        q: "What is the primary difference between a controlled and an uncontrolled input?",
        options: [
          "Controlled inputs are bound to React state; uncontrolled inputs store their own value in the DOM",
          "Uncontrolled inputs cannot have buttons",
          "Controlled inputs are faster",
          "Uncontrolled inputs are deprecated",
        ],
        answer: 0,
        explanation:
          "Controlled inputs use state as their single source of truth; uncontrolled inputs maintain internal DOM state read via refs.",
      },
      {
        q: "What does React.lazy require as a wrapping boundary to show fallback loading UI?",
        options: ["<ErrorBoundary>", "<Suspense fallback={...}>", "<Provider>", "<BrowserRouter>"],
        answer: 1,
        explanation:
          "React.lazy requires a <Suspense> boundary with a fallback prop to display while the component is loading.",
      },
    ],
    drill: [
      "Cache an expensive filter calculation with useMemo.",
      "Preserve a callback function reference using useCallback.",
      "Build a controlled input with value and onChange.",
      "Deliver your 60-second React resume pitch out loud.",
      "Conduct a mock interview on Questions Q26–Q50.",
    ],
  },
  {
    id: "react-m19",
    number: 19,
    title: "Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "📋",
    summary: "Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects

### 19.1 Module Overview

This final module brings together your React knowledge into a quick revision reference, highlights the 7 most common traps that fail technical interviews, provides a 4-level resume readiness checklist, and details project implementations you can build and defend.

---

### 19.2 Learning Map

\`\`\`text
React Fundamentals & Declarative UI
   ↓
JSX Compilation & Rendering Rules
   ↓
Components, Props & Unidirectional Flow
   ↓
State (useState) & Synthetic Events
   ↓
Conditional Rendering & Dynamic Lists (Keys)
   ↓
Hooks Architecture & useEffect Lifecycle
   ↓
Data Fetching, Race Conditions & Custom Hooks
   ↓
Controlled Forms & Client Validation
   ↓
Context API & Global State
   ↓
Complex State with useReducer
   ↓
Refs & DOM Access (useRef)
   ↓
Performance (React.memo, useMemo, useCallback)
   ↓
Routing (React Router) & Code Splitting (lazy/Suspense)
   ↓
Error Boundaries & Project Architecture
   ↓
50 Interview Questions Mastery
\`\`\`

---

### 19.3 Quick Revision Sheet

**Hooks at a Glance**

| Hook | Primary Use Case | Re-render on Change? |
|---|---|---|
| **\`useState\`** | Component-level reactive state | **Yes** |
| **\`useEffect\`** | Side effects (data fetching, timers, DOM sync) | No (runs *after* render) |
| **\`useContext\`** | Consumes values from a Context Provider | **Yes** (when provider value changes) |
| **\`useReducer\`** | Complex, multi-step state transitions | **Yes** |
| **\`useRef\`** | Direct DOM access or mutable non-visual values | **No** |
| **\`useMemo\`** | Caches expensive calculation results | No (preserves computed value) |
| **\`useCallback\`** | Caches function reference identities | No (preserves function instance) |

**Reconciliation & Rendering Rules**

\`\`\`text
State / Props Change -> Component Re-renders -> Virtual DOM Diffing -> Minimal Real DOM Mutations
\`\`\`

- Keys must be stable, unique identifiers (never array indices in dynamic lists).
- Always treat props and state as immutable snapshots.

---

### 19.4 The 7 Common React Traps

**Trap 1: Calling Hooks Conditionally**

\`\`\`jsx
// BAD: Breaks Hook call order across renders!
if (isLoggedIn) {
  const [user, setUser] = useState(null);
}

// GOOD: Always call Hooks at the top level
const [user, setUser] = useState(null);
if (isLoggedIn) { /* use user */ }
\`\`\`

**Trap 2: Using Array Indices as Keys in Dynamic Lists**

Using indices as keys breaks input focus and component state when items are filtered, inserted, or reordered. Use stable database IDs instead.

**Trap 3: Mutating State Directly**

\`\`\`jsx
// BAD: React won't detect the change!
items.push(newItem);
setItems(items);

// GOOD: Create a new array reference
setItems((prev) => [...prev, newItem]);
\`\`\`

**Trap 4: Missing Cleanup Functions in Effects**

Failing to clear intervals, subscriptions, or listeners causes memory leaks and updates to unmounted components. Always return a cleanup function from \`useEffect\`.

**Trap 5: Using \`useEffect\` for Derived State**

\`\`\`jsx
// BAD: Unnecessary state, effect, and extra re-render!
const [fullName, setFullName] = useState("");
useEffect(() => {
  setFullName(\`\${first} \${last}\`);
}, [first, last]);

// GOOD: Compute directly during render!
const fullName = \`\${first} \${last}\`;
\`\`\`

**Trap 6: Putting Frequently Changing State in Global Context**

Every component consuming a Context re-renders when its value changes. Split contexts by update frequency or use state libraries (Zustand) for high-frequency updates.

**Trap 7: Overusing \`useMemo\` and \`useCallback\`**

Do not wrap every function or calculation in memoization hooks. Use them only when passing callbacks to \`React.memo\` children or caching expensive computations.

---

### 19.5 Resume Readiness Checklist

**Level 1: Familiar**

- Create functional components and write JSX.
- Pass props and render children.
- Use \`useState\` to handle user events.
- Render lists with \`.map()\` and unique keys.

**Level 2: Working Knowledge**

- Use \`useEffect\`, \`useRef\`, and conditional rendering.
- Build controlled form components with validation.
- Fetch API data handling loading and error states.
- Manage global state using React Context.
- Set up client-side routing with React Router.

**Level 3: Proficient (Resume-Ready)**

- Explain the Virtual DOM, reconciliation, and diffing.
- Optimize components using \`React.memo\`, \`useMemo\`, and \`useCallback\`.
- Manage complex state transitions with \`useReducer\`.
- Build custom Hooks to encapsulate business logic.
- Implement code splitting with \`React.lazy\`, \`Suspense\`, and Error Boundaries.

**Level 4: Interview-Validated**

- Score 80%+ on technical React assessments.
- Confidently explain Hooks, rendering rules, and reconciliation verbally.
- Solve medium-level React coding challenges live in an interview.
- Defend architecture and state placement decisions in mock interviews.

---

### 19.6 Recommended Portfolio Project: CodeStudio Course Platform

**Key Features**

1. Course catalog with search filtering, category tabs, and pagination.
2. Dynamic course details page with routing via \`useParams\`.
3. Authentication flow using \`AuthContext\` and protected dashboard routes.
4. Custom \`useFetch\` hook with \`AbortController\` cancellation.
5. Lazy-loaded pages with \`React.lazy\` and \`Suspense\`.
6. Error Boundary wrappers to prevent page-wide crashes.

**React Concepts Demonstrated**

- Functional components, props, and composition.
- State management with \`useState\`, \`useReducer\`, and Context.
- Custom Hooks (\`useFetch\`, \`useDebounce\`, \`useAuth\`).
- Client-side routing with React Router v6.
- Performance tuning with \`useMemo\`, \`useCallback\`, and \`React.memo\`.
- Code splitting and Error Boundaries.

**Resume Bullet Example**

> Built a responsive, accessible React course platform featuring Context-based authentication, custom data-fetching hooks with race-condition prevention, protected routes, lazy-loaded pages via Suspense, and Error Boundary isolation.

---

### 19.7 Final Study Plan

1. Review Modules 1–5 and build interactive components from scratch.
2. Review Modules 6–10 to master \`useEffect\`, data fetching, forms, Context, and \`useReducer\`.
3. Review Modules 11–16, focusing on custom Hooks, performance optimization, and routing.
4. Practice answering all 50 interview questions in Modules 17–18 out loud without notes.
5. Build the Course Platform project and practice explaining its architecture.

---

### 19.8 Module Recap

In this module, you reviewed:

- A quick revision reference for core Hooks and the reconciliation cycle.
- The 7 most common React traps and how to avoid them.
- A 4-level resume readiness assessment.
- Architecture and resume talking points for a production-style portfolio project.`,
    quiz: [
      {
        q: "What is the primary danger of mutating state directly (e.g. items.push(x)) in React?",
        options: [
          "It crashes the server",
          "Because the array reference is identical, React's shallow comparison may miss the update and skip re-rendering",
          "It converts the array into a string",
          "It deletes the component",
        ],
        answer: 1,
        explanation: "React relies on new object references to detect state changes and schedule re-renders.",
      },
      {
        q: "Why should you avoid using useEffect to compute values that can be derived directly from existing props or state?",
        options: [
          "useEffect is deprecated",
          "It causes unnecessary extra re-renders, adds code clutter, and introduces state synchronization bugs",
          "It is required by TypeScript",
          "It only works with numbers",
        ],
        answer: 1,
        explanation:
          "Derived values should be calculated on the fly during render rather than stored in separate state synced via effects.",
      },
      {
        q: "What defines Level 3 (Resume-Ready) proficiency in React?",
        options: [
          "Only knowing how to create a button",
          "Understanding the Virtual DOM, reconciliation, memoization tools, custom hooks, code splitting, and Error Boundaries",
          "Using jQuery",
          "Writing class components exclusively",
        ],
        answer: 1,
        explanation:
          "Resume-ready React developers understand reconciliation, performance optimization, custom hooks, and architectural patterns.",
      },
      {
        q: "What hook should you use when managing complex state with multiple interdependent sub-values?",
        options: ["useReducer", "useRef", "useId", "useLayoutEffect"],
        answer: 0,
        explanation: "useReducer is ideal for complex state transitions governed by actions and business rules.",
      },
      {
        q: "Why is an empty dependency array in useEffect dangerous if the effect reads a state variable?",
        options: [
          "It crashes the browser",
          "It creates a stale closure where the effect only sees the initial value from the first render",
          "It runs on every keystroke",
          "It deletes the state",
        ],
        answer: 1,
        explanation:
          "Omitting dependencies causes the effect to capture stale closures, missing subsequent state updates.",
      },
    ],
    drill: [
      "Review the quick revision sheet and write out all 7 core Hooks from memory.",
      "Identify and fix all 7 common React traps in a sample component.",
      "Evaluate your skill level using the Resume Readiness Checklist.",
      "Build the Course Platform project architecture using React Router and Context.",
      "Conduct a mock interview on Questions Q1–Q50.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const reactLearningModules = reactCourseModules
  .filter((m) => m.number !== 17 && m.number !== 18)
  .map((m) =>
    m.number === 19
      ? {
          ...m,
          number: 17,
          title: m.title.replace("Module 19", "Module 17"),
          summary: m.summary.replace("Module 19", "Module 17"),
          content: m.content
            .replace(/Module 19/g, "Module 17")
            .replace(/^(### )19\./gm, (_, heading: string) => `${heading}17.`),
        }
      : m,
  );

export const reactQaParts = reactCourseModules
  .filter((m) => m.number === 17 || m.number === 18)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:17|18)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `react-q${match[1]}`,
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

export const reactInterviewQuestions = reactQaParts.flatMap((part) => part.questions);

// Backward compatibility alias exports
export const reactjsCourseModules = reactCourseModules;
export const reactjsLearningModules = reactLearningModules;
export const reactjsQaParts = reactQaParts;
export const reactjsInterviewQuestions = reactInterviewQuestions;

// Catalog representation; the React workspace also retains quizzes and drills above.
export const reactCourse = {
  slug: "react",
  name: "React.js",
  category: "Frontend development",
  modules: reactLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: reactInterviewQuestions.map(({ number, title, content }) => ({
    number,
    question: title,
    answer: content,
  })),
};

export const reactjsCourse = reactCourse;
export const reactJsCourse = reactCourse;
