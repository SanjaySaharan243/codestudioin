// Independent TechDepth JavaScript content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const javascriptCourseModules: CourseModule[] = [
  {
    id: "js-m1",
    number: 1,
    title: "Module 1: JavaScript Fundamentals and Script Loading",
    emoji: "⚡",
    summary: "Module 1: JavaScript Fundamentals and Script Loading",
    content: `## Module 1 – JavaScript Fundamentals and Script Loading

### 1.1 Module Overview

JavaScript is a lightweight, dynamically typed, garbage-collected language with first-class functions. Originally created to make web pages interactive in browsers, it now powers full-stack web applications, server APIs, mobile apps, and desktop tools through runtimes like Node.js, Deno, and Bun.

By the end of this module, you should be able to:

- Explain what JavaScript is and where it executes.
- Write and run JavaScript in browsers and Node.js.
- Distinguish between inline, external, deferred, and asynchronous script loading.
- Understand the execution lifecycle of HTML script tags.

---

### 1.2 What is JavaScript?

**Definition**

JavaScript is an interpreted or just-in-time (JIT) compiled, multi-paradigm language supporting event-driven, functional, imperative, and prototype-based object-oriented programming styles.

**Where JavaScript is used**

- Frontend web development (React, Vue, Angular, Svelte)
- Backend APIs and server systems (Node.js, Express, Fastify, NestJS)
- Full-stack frameworks (Next.js, Remix, Nuxt, Astro)
- Mobile applications (React Native, Ionic)
- Desktop applications (Electron, Tauri)
- Browser automation, testing, and extensions

---

### 1.3 Running JavaScript

**First Program**

\`\`\`javascript
console.log("Hello, CodeStudio!");
\`\`\`

**Running with Node.js**

\`\`\`bash
node script.js
\`\`\`

**Running in Browser Developer Tools**

Open Developer Tools:
- Windows/Linux: \`Ctrl + Shift + I\`
- macOS: \`Cmd + Option + I\`
Navigate to the **Console** tab to execute JavaScript interactively.

---

### 1.4 Adding JavaScript to HTML

**1. Inline Script**

\`\`\`html
<script>
  console.log("Hello from inline script");
</script>
\`\`\`

**2. External Script**

\`\`\`html
<script src="script.js"></script>
\`\`\`
Blocks HTML parsing while downloading and executing the script.

**3. Deferred Script (\`defer\`)**

\`\`\`html
<script src="script.js" defer></script>
\`\`\`
Downloads the script in parallel while HTML parsing continues, then executes it **after** the HTML document is fully parsed, preserving script execution order.

**4. Asynchronous Script (\`async\`)**

\`\`\`html
<script src="script.js" async></script>
\`\`\`
Downloads without blocking parsing and executes immediately as soon as the download finishes. Execution order is non-deterministic.

---

### 1.5 Best Practices

- Always prefer \`defer\` for scripts that manipulate the DOM or depend on other scripts.
- Use \`async\` primarily for independent third-party utilities (e.g., analytics, tracking pixels).
- Keep production JavaScript bundled, minified, and modularized using ES Modules.

---

### 1.6 Practice Exercises

1. Create an HTML file and test the loading behavior of \`defer\` versus \`async\`.
2. Run a script using Node.js in your terminal and print environmental information (\`process.version\`).
3. Open the browser console and inspect the \`window\` and \`document\` global objects.
4. Measure script load timing in the browser DevTools Network tab.

---

### 1.7 Module Recap

In this module, you learned:

- What JavaScript is and its role across modern client-side and server-side ecosystems.
- How to run code via Node.js and browser consoles.
- The difference between standard, \`defer\`, and \`async\` script loading behaviors.`,
    quiz: [
      {
        q: "What does the 'defer' attribute on a <script> tag do?",
        options: [
          "Stops HTML parsing until the script runs",
          "Downloads in parallel and runs after HTML parsing finishes, preserving order",
          "Executes the script immediately before stylesheet loading",
          "Runs the script inside a Web Worker",
        ],
        answer: 1,
        explanation:
          "'defer' downloads scripts in parallel and executes them in document order once the HTML is parsed.",
      },
      {
        q: "When should 'async' be preferred over 'defer'?",
        options: [
          "When the script depends on the full DOM being rendered",
          "When script execution order matters",
          "For independent third-party scripts like analytics that do not touch the DOM",
          "Never; async is deprecated",
        ],
        answer: 2,
        explanation: "'async' scripts execute as soon as downloaded and do not guarantee execution order.",
      },
      {
        q: "Which engine compiles and runs JavaScript inside Google Chrome and Node.js?",
        options: ["SpiderMonkey", "V8", "JavaScriptCore", "Chakra"],
        answer: 1,
        explanation: "Google Chrome and Node.js both use the V8 JavaScript engine.",
      },
      {
        q: "What command executes a JavaScript file named index.js in a terminal with Node.js installed?",
        options: ["run index.js", "node index.js", "js compile index.js", "exec index.js"],
        answer: 1,
        explanation: "'node index.js' executes the file with the Node.js runtime.",
      },
      {
        q: "Does JavaScript require ahead-of-time compilation before running in browsers?",
        options: [
          "Yes, to machine binaries",
          "No, modern browsers use Just-In-Time (JIT) compilation at runtime",
          "Only in Firefox",
          "Only when using WebAssembly",
        ],
        answer: 1,
        explanation: "Modern engines parse and JIT-compile JavaScript on the fly.",
      },
    ],
    drill: [
      "Write a basic console script and run it using Node.js.",
      "Compare the execution order of two defer scripts vs two async scripts.",
      "Inspect the global window object in the browser console.",
      "Load an external JavaScript file inside an HTML template.",
      "Explain defer versus async in 60 seconds.",
    ],
  },
  {
    id: "js-m2",
    number: 2,
    title: "Module 2: Variables, Scope, Hoisting, and the Temporal Dead Zone",
    emoji: "📦",
    summary: "Module 2: Variables, Scope, Hoisting, and the Temporal Dead Zone",
    content: `## Module 2: Variables, Scope, Hoisting, and the Temporal Dead Zone

### 2.1 Module Overview

JavaScript variable declarations evolved from function-scoped \`var\` to block-scoped \`let\` and \`const\` in ES6. Understanding lexical scope, execution context, hoisting, and the Temporal Dead Zone (TDZ) is essential for avoiding subtle bugs and passing technical interviews.

By the end of this module, you should be able to:

- Distinguish between \`var\`, \`let\`, and \`const\`.
- Explain global, function, and block scope.
- Explain how hoisting works for variables and functions.
- Understand the Temporal Dead Zone (TDZ).
- Understand why \`const\` does not mean deeply immutable value.

---

### 2.2 \`var\`, \`let\`, and \`const\`

| Feature | \`var\` | \`let\` | \`const\` |
|---|---|---|---|
| **Scope** | Function scope | Block scope | Block scope |
| **Hoisting** | Hoisted and initialized to \`undefined\` | Hoisted, in TDZ (uninitialized) | Hoisted, in TDZ (uninitialized) |
| **Re-declaration** | Allowed in same scope | \`SyntaxError\` | \`SyntaxError\` |
| **Re-assignment** | Allowed | Allowed | \`TypeError\` |
| **Modern Best Practice** | Avoid | Use when reassignment is required | Default choice |

\`\`\`javascript
var oldStyle = "function scoped";
let changeable = "block scoped";
const fixedReference = "cannot be reassigned";
\`\`\`

---

### 2.3 \`const\` Does Not Mean Deep Immutability

\`const\` prevents **reassigning** the variable binding identifier. It does not freeze or prevent mutating internal properties of referenced objects or arrays.

\`\`\`javascript
const user = {
  name: "Sanjay",
};

user.name = "Aman"; // Valid: mutating property

// user = {}; // TypeError: Assignment to constant variable
\`\`\`

To freeze an object deeply, use \`Object.freeze()\`.

---

### 2.4 Scope Levels

**1. Global Scope**

Variables defined outside any function or block are accessible everywhere.

\`\`\`javascript
const platform = "CodeStudio";

function showPlatform() {
  console.log(platform);
}
showPlatform(); // CodeStudio
\`\`\`

**2. Function Scope**

\`var\` variables are scoped to the nearest containing function and ignore \`if\`/\`for\` blocks.

\`\`\`javascript
function demo() {
  if (true) {
    var functionScoped = "I leak outside the block";
    let blockScoped = "I stay inside";
  }
  console.log(functionScoped); // Works
  // console.log(blockScoped);  // ReferenceError
}
\`\`\`

**3. Block Scope**

\`let\` and \`const\` live strictly within curly braces \`{ ... }\`.

---

### 2.5 Hoisting and the Temporal Dead Zone (TDZ)

**Hoisting with \`var\`**

\`\`\`javascript
console.log(username); // undefined
var username = "Sanjay";
\`\`\`

**Hoisting with \`let\` and \`const\`**

\`let\` and \`const\` are also hoisted, but they are **not initialized**. They reside in the **Temporal Dead Zone (TDZ)** from the start of the block until the declaration line is executed.

\`\`\`javascript
function testTDZ() {
  // TDZ for score begins here
  // console.log(score); // ReferenceError: Cannot access 'score' before initialization
  let score = 90; // TDZ ends here
  console.log(score); // 90
}
\`\`\`

---

### 2.6 Lexical Scope

Inner functions have access to variables declared in their outer parent functions based on where functions are physically authored in the source code.

\`\`\`javascript
function outer() {
  const message = "Hello";
  function inner() {
    console.log(message); // Accesses parent lexical scope
  }
  inner();
}
outer(); // Hello
\`\`\`

---

### 2.7 Practice Exercises

1. Refactor a buggy code snippet using \`var\` inside a \`for\` loop with asynchronous \`setTimeout\` to use \`let\`.
2. Demonstrate the Temporal Dead Zone using a block scope.
3. Show that mutating a \`const\` array is allowed while reassigning it fails.
4. Trace variable lookups across three nested lexical scopes.

---

### 2.8 Module Recap

In this module, you learned:

- \`var\` is function-scoped and initialized as \`undefined\`; \`let\` and \`const\` are block-scoped and protected by the TDZ.
- \`const\` fixes the reference binding, not the object's contents.
- Lexical scoping enables inner scopes to look up outer identifiers.`,
    quiz: [
      {
        q: "What error occurs when accessing a 'let' variable in its Temporal Dead Zone?",
        options: ["TypeError", "ReferenceError", "SyntaxError", "RangeError"],
        answer: 1,
        explanation: "Accessing an uninitialized let/const in the TDZ throws a ReferenceError.",
      },
      {
        q: "What does `console.log(x); var x = 5;` print?",
        options: ["5", "undefined", "ReferenceError", "null"],
        answer: 1,
        explanation: "var declarations are hoisted and initialized to undefined.",
      },
      {
        q: "Can properties of a const object be mutated in JavaScript?",
        options: [
          "No, const freezes all properties automatically",
          "Yes, const prevents reassignment of the binding, not object mutation",
          "Only in non-strict mode",
          "Only if defined with Object.create",
        ],
        answer: 1,
        explanation: "const locks the variable reference binding; object properties can still be modified.",
      },
      {
        q: "Which keyword creates block-scoped variables in modern JavaScript?",
        options: ["var only", "let and const", "function only", "global"],
        answer: 1,
        explanation: "let and const are block-scoped within { ... }.",
      },
      {
        q: "What is lexical scope in JavaScript?",
        options: [
          "Scope determined at runtime based on caller",
          "Scope determined at write time based on physical code placement",
          "Scope tied exclusively to HTML DOM elements",
          "Global scope only",
        ],
        answer: 1,
        explanation: "Lexical scope is determined by the physical placement of functions and blocks in source code.",
      },
    ],
    drill: [
      "Demonstrate the TDZ error with let in a scratch file.",
      "Mutate a const array using .push() and observe that no error occurs.",
      "Compare var vs let inside a loop with setTimeout.",
      "Shadow an outer variable in an inner block and observe outputs.",
      "Explain the Temporal Dead Zone in 60 seconds.",
    ],
  },
  {
    id: "js-m3",
    number: 3,
    title: "Module 3: Data Types, Type Coercion, and Equality",
    emoji: "🧩",
    summary: "Module 3: Data Types, Type Coercion, and Equality",
    content: `## Module 3: Data Types, Type Coercion, and Equality

### 3.1 Module Overview

JavaScript values are divided into primitives and objects. Understanding the type system, the quirks of \`typeof\`, implicit type coercion, and strict equality (\`===\` vs \`==\`) is essential for writing predictable code.

By the end of this module, you should be able to:

- Identify all 7 primitive types and non-primitive objects.
- Correctly inspect types using \`typeof\`, \`Array.isArray()\`, and \`instanceof\`.
- Explain \`null\` versus \`undefined\`.
- Predict implicit type coercion in arithmetic and string expressions.
- Use strict equality (\`===\`) and understand truthy/falsy evaluation.

---

### 3.2 The 7 Primitive Types

Primitives are immutable values stored directly:

| Type | Example | Notes |
|---|---|---|
| \`string\` | \`"CodeStudio"\` | UTF-16 character sequences |
| \`number\` | \`42\`, \`3.14\`, \`NaN\`, \`Infinity\` | IEEE 754 double precision float |
| \`boolean\` | \`true\`, \`false\` | Logical entity |
| \`undefined\` | \`undefined\` | Declared but unassigned value |
| \`null\` | \`null\` | Intentional absence of any object value |
| \`bigint\` | \`9007199254740993n\` | Arbitrary precision integers |
| \`symbol\` | \`Symbol("id")\` | Unique, immutable identifier |

**Non-Primitive Types**

Everything else is an **Object** (plain objects, arrays, functions, dates, regexes, maps, sets).

---

### 3.3 The \`typeof\` Operator and Its Quirks

\`\`\`javascript
console.log(typeof "Sanjay");       // "string"
console.log(typeof 42);             // "number"
console.log(typeof true);           // "boolean"
console.log(typeof undefined);      // "undefined"
console.log(typeof 10n);            // "bigint"
console.log(typeof Symbol("id"));   // "symbol"
console.log(typeof {});             // "object"
console.log(typeof function () {}); // "function"

// Quirk 1: null is an object (historical bug preserved for backward compatibility)
console.log(typeof null);           // "object"

// Quirk 2: arrays report as object
console.log(typeof []);             // "object"
\`\`\`

**Safe Type Checking Helpers**

\`\`\`javascript
// Checking arrays
Array.isArray([1, 2, 3]); // true

// Checking null
val === null;
\`\`\`

---

### 3.4 \`undefined\` versus \`null\`

- **\`undefined\`**: Means a variable has been declared but has not yet been assigned a value, or a function returns no value by default.
- **\`null\`**: Represents an intentional assignment indicating "no value" or "empty".

---

### 3.5 Type Coercion

JavaScript coerces types automatically in certain operations:

\`\`\`javascript
console.log("5" + 5);       // "55" (string concatenation dominates)
console.log("5" - 5);       // 0    (numeric subtraction)
console.log("5" * "2");     // 10   (numeric multiplication)
console.log(true + 1);      // 2    (true converts to 1)
console.log(false + 1);     // 1    (false converts to 0)
console.log(null + 1);      // 1    (null converts to 0)
console.log(undefined + 1); // NaN  (undefined converts to NaN)
\`\`\`

---

### 3.6 \`==\` versus \`===\`

- \`==\` (Loose Equality): Performs type coercion before comparing values.
- \`===\` (Strict Equality): Compares both value and type without coercion.

\`\`\`javascript
console.log(5 == "5");          // true
console.log(5 === "5");         // false

console.log(null == undefined);  // true
console.log(null === undefined); // false
\`\`\`

**Rule:** Always use \`===\` and \`!==\` by default.

---

### 3.7 Truthy and Falsy Values

The following 8 values are **falsy** in boolean contexts:

1. \`false\`
2. \`0\`
3. \`-0\`
4. \`0n\` (BigInt zero)
5. \`""\` (empty string)
6. \`null\`
7. \`undefined\`
8. \`NaN\`

Every other value is **truthy**, including empty arrays \`[]\` and empty objects \`{}\`.

---

### 3.8 Practice Exercises

1. Test the result of adding and subtracting numbers and strings.
2. Verify why \`typeof null === "object"\` and write a custom \`isPlainObject\` checker.
3. Compare \`[] == false\` and \`Boolean([])\` and explain the difference.
4. Implement a safe type detection function returning strings like \`"array"\`, \`"null"\`, \`"date"\`.

---

### 3.9 Module Recap

In this module, you learned:

- The 7 primitive types and reference object types.
- The historical bug where \`typeof null\` yields \`"object"\`.
- How implicit type coercion behaves with \`+\` versus \`-\`.
- The necessity of strict equality (\`===\`).
- The 8 falsy values.`,
    quiz: [
      {
        q: "What does typeof null evaluate to in JavaScript?",
        options: ["'null'", "'undefined'", "'object'", "'boolean'"],
        answer: 2,
        explanation: "Due to a legacy bug in JavaScript's original implementation, typeof null returns 'object'.",
      },
      {
        q: "Which of the following values is truthy in JavaScript?",
        options: ["0", '""', "[]", "NaN"],
        answer: 2,
        explanation: "Empty arrays and empty objects are objects, which are always truthy.",
      },
      {
        q: "What is the output of '5' - 3 in JavaScript?",
        options: ["'2'", "2", "'53'", "NaN"],
        answer: 1,
        explanation: "The subtraction operator coerces strings to numbers, yielding numeric 2.",
      },
      {
        q: "What method accurately verifies whether a value is an Array?",
        options: ["typeof val === 'array'", "Array.isArray(val)", "val instanceof Array only", "val.type === 'array'"],
        answer: 1,
        explanation: "Array.isArray(val) is the standard method that works across execution contexts and iframes.",
      },
      {
        q: "What is the result of null === undefined?",
        options: ["true", "false", "TypeError", "undefined"],
        answer: 1,
        explanation: "null === undefined is false because their types differ (object vs undefined).",
      },
    ],
    drill: [
      "Test typeof for all 7 primitives and print results.",
      "Write a safe function to differentiate between null, array, and plain object.",
      "Evaluate all 8 falsy values inside an if-statement.",
      "Compare == vs === on boundary values like 0, '', and false.",
      "Explain null vs undefined in 60 seconds.",
    ],
  },
  {
    id: "js-m4",
    number: 4,
    title: "Module 4: Operators, Control Flow, and Loops",
    emoji: "🔀",
    summary: "Module 4: Operators, Control Flow, and Loops",
    content: `## Module 4: Operators, Control Flow, and Loops

### 4.1 Module Overview

JavaScript provides modern operators for short-circuit evaluation, nullish coalescing, and safe property navigation. Choosing the correct loop construct (\`for...of\` vs \`for...in\`) prevents common iteration bugs.

By the end of this module, you should be able to:

- Master short-circuit evaluation with \`&&\` and \`||\`.
- Use the nullish coalescing operator (\`??\`) correctly.
- Safely read deeply nested properties using optional chaining (\`?.\`).
- Use \`for\`, \`while\`, \`for...of\`, and \`for...in\` appropriately.
- Avoid using \`for...in\` on arrays.

---

### 4.2 Logical Operators and Short-Circuiting

- \`A && B\`: Returns \`A\` if \`A\` is falsy; otherwise evaluates and returns \`B\`.
- \`A || B\`: Returns \`A\` if \`A\` is truthy; otherwise evaluates and returns \`B\`.

\`\`\`javascript
const name = null;
const displayName = name || "Guest";
console.log(displayName); // "Guest"
\`\`\`

---

### 4.3 Nullish Coalescing (\`??\`)

The \`||\` operator falls back on **any** falsy value, including \`0\`, \`""\`, and \`false\`. The nullish coalescing operator (\`??\`) falls back **only** when the left operand is \`null\` or \`undefined\`.

\`\`\`javascript
const score = 0;

console.log(score || 100); // 100 (Problem: 0 is a valid score!)
console.log(score ?? 100); // 0   (Correct: preserves 0)
\`\`\`

---

### 4.4 Optional Chaining (\`?.\`)

Optional chaining permits reading nested values without throwing a \`TypeError\` if an intermediate property is \`null\` or \`undefined\`.

\`\`\`javascript
const user = {
  profile: {
    name: "Sanjay",
  },
};

console.log(user?.profile?.name);  // "Sanjay"
console.log(user?.account?.email); // undefined (does not throw)
console.log(user?.getRole?.());    // undefined (safe method invocation)
\`\`\`

---

### 4.5 Loop Constructs

**1. Traditional \`for\` and \`while\` Loops**

\`\`\`javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
\`\`\`

**2. \`for...of\` Loop (Iterables)**

Iterates over **values** of an iterable (Arrays, Strings, Maps, Sets).

\`\`\`javascript
const skills = ["JavaScript", "React", "Node.js"];
for (const skill of skills) {
  console.log(skill);
}
\`\`\`

**3. \`for...in\` Loop (Enumerable Keys)**

Iterates over **keys/property names** of an object, including inherited enumerable prototype properties.

\`\`\`javascript
const user = { name: "Sanjay", role: "Developer" };
for (const key in user) {
  console.log(key, user[key]);
}
\`\`\`

**Warning:** Do not use \`for...in\` on arrays when order matters or when prototype extensions might be present. Use \`for...of\` or array methods instead.

---

### 4.6 Practice Exercises

1. Refactor a configuration fallback from \`||\` to \`??\` to support empty strings and zero values.
2. Safely traverse a 4-level deep API response payload using optional chaining.
3. Compare \`for...of\` and \`for...in\` on an array with custom prototype methods.
4. Implement a \`switch\` statement with fall-through logic for user roles.

---

### 4.7 Module Recap

In this module, you learned:

- How \`&&\` and \`||\` short-circuit expressions.
- Why \`??\` is safer than \`||\` for numeric zeros and empty strings.
- How \`?.\` prevents crashes when accessing nested missing keys.
- \`for...of\` iterates over values; \`for...in\` iterates over object keys.`,
    quiz: [
      {
        q: "What does the expression 0 ?? 100 evaluate to?",
        options: ["100", "0", "undefined", "null"],
        answer: 1,
        explanation: "?? only falls back on null or undefined; 0 is preserved.",
      },
      {
        q: "What happens when evaluating obj?.missingProperty?.subProperty if obj is null?",
        options: ["Throws TypeError", "Returns undefined", "Returns null", "Returns false"],
        answer: 1,
        explanation: "Optional chaining halts evaluation and immediately returns undefined without throwing.",
      },
      {
        q: "Which loop is recommended for iterating over values of an array?",
        options: ["for...in", "for...of", "while(true)", "switch...case"],
        answer: 1,
        explanation: "for...of cleanly iterates over values of iterable collections such as arrays.",
      },
      {
        q: "What does for...in iterate over when applied to an object?",
        options: [
          "Object values",
          "Enumerable property keys (including prototype chain)",
          "Symbol keys only",
          "Array items only",
        ],
        answer: 1,
        explanation: "for...in iterates over enumerable string keys of an object and its prototypes.",
      },
      {
        q: "What does true && 'Hello' evaluate to?",
        options: ["true", "'Hello'", "false", "undefined"],
        answer: 1,
        explanation: "The && operator returns the second operand if the first operand is truthy.",
      },
    ],
    drill: [
      "Demonstrate why || fails on numeric 0 and fix it with ??.",
      "Safely access deeply nested missing API properties using optional chaining.",
      "Iterate through an array using both for...of and for...in and observe differences.",
      "Write a short-circuit guard expression executing a function only if logged in.",
      "Explain the difference between ?? and || in 60 seconds.",
    ],
  },
  {
    id: "js-m5",
    number: 5,
    title: "Module 5: Functions, Higher-Order Functions, and Closures",
    emoji: "⚙️",
    summary: "Module 5: Functions, Higher-Order Functions, and Closures",
    content: `## Module 5: Functions, Higher-Order Functions, and Closures

### 5.1 Module Overview

Functions in JavaScript are first-class citizens. They can be assigned to variables, passed as arguments, and returned from other functions. Closures are one of the most powerful and heavily tested features in JavaScript.

By the end of this module, you should be able to:

- Distinguish function declarations, function expressions, and arrow functions.
- Work with default parameters and rest parameters (\`...args\`).
- Write higher-order functions and callbacks.
- Define and explain closures.
- Use closures for private state encapsulation and factory functions.

---

### 5.2 Function Variations

**1. Function Declaration (Hoisted)**

\`\`\`javascript
function add(a, b) {
  return a + b;
}
\`\`\`
Can be invoked before its declaration in code.

**2. Function Expression**

\`\`\`javascript
const multiply = function (a, b) {
  return a * b;
};
\`\`\`
Bound to a variable; not callable before the assignment line.

**3. Arrow Function**

\`\`\`javascript
const subtract = (a, b) => a - b;
\`\`\`
Concise syntax, implicit return for single expressions, and **lexically binds \`this\`**.

---

### 5.3 Rest and Default Parameters

\`\`\`javascript
function calculateTotal(taxRate = 0.05, ...prices) {
  const subtotal = prices.reduce((acc, p) => acc + p, 0);
  return subtotal * (1 + taxRate);
}

console.log(calculateTotal(0.1, 10, 20, 30)); // 66
\`\`\`

---

### 5.4 Higher-Order Functions and Callbacks

A **higher-order function** accepts another function as an argument, returns a function, or both.

\`\`\`javascript
function repeat(times, action) {
  for (let i = 0; i < times; i++) {
    action(i);
  }
}

repeat(3, (index) => {
  console.log(\`Execution \${index + 1}\`);
});
\`\`\`

---

### 5.5 Closures

**Definition**

A **closure** is the combination of a function bundled together with references to its surrounding lexical environment. A closure gives an inner function access to an outer function's scope even after the outer function has returned.

\`\`\`javascript
function makeCounter() {
  let count = 0; // Private state

  return function () {
    count++;
    return count;
  };
}

const counterA = makeCounter();
console.log(counterA()); // 1
console.log(counterA()); // 2

const counterB = makeCounter();
console.log(counterB()); // 1 (Independent state)
\`\`\`

---

### 5.6 Practical Closure: Data Privacy and Encapsulation

\`\`\`javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance; // Fully private variable

  return {
    deposit(amount) {
      if (amount <= 0) throw new Error("Deposit must be positive");
      balance += amount;
      return balance;
    },
    withdraw(amount) {
      if (amount > balance) throw new Error("Insufficient balance");
      balance -= amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

const account = createBankAccount(1000);
account.deposit(500);
console.log(account.getBalance()); // 1500
// account.balance is undefined; cannot be accessed or modified directly!
\`\`\`

---

### 5.7 Practice Exercises

1. Build a custom \`memoize(fn)\` higher-order function that caches calculations using a closure.
2. Fix the classic \`for (var i = 0; i < 3; i++)\` asynchronous timer bug using closures.
3. Build a rate-limiter function that allows an action at most \`N\` times.
4. Implement a function currying utility (\`curry(add)\`).

---

### 5.8 Module Recap

In this module, you learned:

- Differences between function declarations, expressions, and arrow functions.
- How higher-order functions operate.
- How closures retain references to their outer lexical scopes.
- How closures provide private state encapsulation.`,
    quiz: [
      {
        q: "What is a closure in JavaScript?",
        options: [
          "A function that returns nothing",
          "A function bundled with references to its outer lexical environment",
          "A method that closes the browser window",
          "A recursive function with a base case",
        ],
        answer: 1,
        explanation: "A closure allows an inner function to retain access to variables from its outer enclosing scope.",
      },
      {
        q: "Can a function declaration be invoked before its definition in source code?",
        options: [
          "Yes, because function declarations are fully hoisted",
          "No, it throws a ReferenceError",
          "Only in strict mode",
          "Only inside an async function",
        ],
        answer: 0,
        explanation: "Function declarations are hoisted with their complete function definition.",
      },
      {
        q: "Do arrow functions have their own 'this' context?",
        options: [
          "Yes, identical to regular functions",
          "No, they inherit 'this' lexically from the enclosing scope",
          "Only if called with the 'new' keyword",
          "Only in Node.js",
        ],
        answer: 1,
        explanation:
          "Arrow functions do not bind their own this; they retain the lexical this of the surrounding scope.",
      },
      {
        q: "What does the rest parameter syntax (...args) collect arguments into?",
        options: ["An Object", "An Array", "A Set", "A String"],
        answer: 1,
        explanation: "Rest parameters gather extra arguments into a true JavaScript Array.",
      },
      {
        q: "What is a higher-order function?",
        options: [
          "A function with high algorithmic complexity",
          "A function that takes another function as an argument or returns a function",
          "A top-level window function",
          "A class constructor",
        ],
        answer: 1,
        explanation: "Higher-order functions accept functions as parameters or return functions as output.",
      },
    ],
    drill: [
      "Write a bank account factory using a closure to protect balance.",
      "Implement a custom multiplier function factory (makeMultiplier(5)).",
      "Demonstrate function declaration hoisting vs function expression.",
      "Build a memoization caching wrapper with a closure.",
      "Explain closures in 60 seconds.",
    ],
  },
  {
    id: "js-m6",
    number: 6,
    title: "Module 6: Objects, 'this', and Explicit Binding",
    emoji: "🎯",
    summary: "Module 6: Objects, 'this', and Explicit Binding",
    content: `## Module 6: Objects, 'this', and Explicit Binding

### 6.1 Module Overview

The \`this\` keyword in JavaScript is not bound to the function where it is authored; its value depends on **how** and **where** the function is invoked. Understanding implicit binding, explicit binding (\`call\`, \`apply\`, \`bind\`), and arrow function lexical scoping is a cornerstone of JavaScript mastery.

By the end of this module, you should be able to:

- Determine the value of \`this\` across different call sites.
- Avoid losing \`this\` in callbacks and event handlers.
- Understand how arrow functions resolve \`this\`.
- Use \`call()\`, \`apply()\`, and \`bind()\` to explicitly bind context.
- Use utility methods: \`Object.keys()\`, \`Object.values()\`, and \`Object.entries()\`.

---

### 6.2 The Rules of \`this\`

The value of \`this\` is determined by 4 invocation rules:

| Rule | Invocation Example | Value of \`this\` |
|---|---|---|
| **Default Binding** | \`show()\` | Global object (\`window\` or \`global\`), or \`undefined\` in strict mode |
| **Implicit Binding** | \`user.show()\` | The object before the dot (\`user\`) |
| **Explicit Binding** | \`show.call(user)\` | The object explicitly passed |
| **\`new\` Binding** | \`new Show()\` | The newly created instance object |

---

### 6.3 Arrow Functions and \`this\`

Arrow functions **never** have their own \`this\`. They inherit \`this\` from the enclosing lexical scope at definition time.

\`\`\`javascript
const user = {
  name: "Sanjay",

  regularFunction() {
    console.log(this.name); // "Sanjay"
  },

  arrowFunction: () => {
    console.log(this.name); // undefined (points to surrounding global/module scope)
  },

  delayedGreeting() {
    // Arrow function preserves lexical this inside callbacks
    setTimeout(() => {
      console.log(\`Hello, \${this.name}\`);
    }, 500);
  },
};

user.regularFunction();
user.arrowFunction();
user.delayedGreeting(); // "Hello, Sanjay"
\`\`\`

---

### 6.4 Explicit Binding: \`call()\`, \`apply()\`, and \`bind()\`

\`\`\`javascript
function introduce(city, country) {
  return \`\${this.name} lives in \${city}, \${country}\`;
}

const user = { name: "Sanjay" };

// 1. call: invokes immediately with individual arguments
console.log(introduce.call(user, "Abu", "India"));

// 2. apply: invokes immediately with an array of arguments
console.log(introduce.apply(user, ["Abu", "India"]));

// 3. bind: returns a NEW function with permanently bound this
const boundIntro = introduce.bind(user);
console.log(boundIntro("Abu", "India"));
\`\`\`

---

### 6.5 Object Introspection Methods

\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
};

console.log(Object.keys(user));    // ['name', 'role']
console.log(Object.values(user));  // ['Sanjay', 'Developer']
console.log(Object.entries(user)); // [['name', 'Sanjay'], ['role', 'Developer']]
\`\`\`

---

### 6.6 Practice Exercises

1. Demonstrate the loss of \`this\` when passing an object method as a callback, and fix it using \`.bind()\`.
2. Write a polyfill for \`Function.prototype.bind\`.
3. Fix an object containing an arrow method that fails to read object state.
4. Transform an array of key-value pairs back into an object using \`Object.fromEntries()\`.

---

### 6.7 Module Recap

In this module, you learned:

- \`this\` is determined at call time, not definition time.
- Arrow functions bypass normal binding rules and use lexical scope.
- \`call\` and \`apply\` invoke functions immediately with a specified \`this\`.
- \`bind\` creates a new function with a permanently bound \`this\`.`,
    quiz: [
      {
        q: "What is the difference between call() and apply()?",
        options: [
          "call accepts an array of arguments; apply accepts individual arguments",
          "call accepts individual arguments; apply accepts an array of arguments",
          "call returns a new function; apply invokes immediately",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "call takes arguments individually: fn.call(thisArg, a, b); apply takes an array: fn.apply(thisArg, [a, b]).",
      },
      {
        q: "What does bind() return?",
        options: [
          "The immediate result of invoking the function",
          "A new function with 'this' permanently bound to the provided object",
          "A Promise",
          "undefined",
        ],
        answer: 1,
        explanation: "bind() returns a new bound function that can be executed later.",
      },
      {
        q: "What does 'this' point to inside a regular function invoked without any context in strict mode ('use strict')?",
        options: ["window", "undefined", "null", "globalThis"],
        answer: 1,
        explanation: "In strict mode, default binding sets this to undefined instead of the global object.",
      },
      {
        q: "Why do arrow functions make poor object methods when referencing object properties?",
        options: [
          "They cannot return values",
          "They do not have their own 'this' and inherit from the outer enclosing scope",
          "They run slower than regular functions",
          "They cannot accept parameters",
        ],
        answer: 1,
        explanation: "Arrow functions inherit this lexically, so this does not point to the object instance.",
      },
      {
        q: "What creates a newly instantiated object bound to 'this'?",
        options: ["The new keyword", "Object.assign", "bind()", "eval()"],
        answer: 0,
        explanation: "The new operator creates a new object and binds it to this inside the constructor.",
      },
    ],
    drill: [
      "Demonstrate losing 'this' in a setTimeout callback and fix it with an arrow function.",
      "Invoke a standalone function on two different objects using .call() and .apply().",
      "Bind an event handler permanently using .bind(this).",
      "Convert an object to entries and back using Object.entries and Object.fromEntries.",
      "Explain the rules of 'this' in 60 seconds.",
    ],
  },
  {
    id: "js-m7",
    number: 7,
    title: "Module 7: Prototypes and Prototypal Inheritance",
    emoji: "🧬",
    summary: "Module 7: Prototypes and Prototypal Inheritance",
    content: `## Module 7: Prototypes and Prototypal Inheritance

### 7.1 Module Overview

JavaScript uses prototypal inheritance rather than classical class-based inheritance. Even modern ES6 \`class\` syntax is syntactic sugar over prototypes. Every object in JavaScript has an internal link to a prototype object from which it inherits properties and methods.

By the end of this module, you should be able to:

- Explain the prototype chain.
- Differentiate between \`__proto__\` and \`prototype\`.
- Implement prototypal inheritance using \`Object.create()\`.
- Use constructor functions and prototypes.
- Understand how ES6 \`class\`, \`extends\`, and \`super\` map to prototypes.

---

### 7.2 The Prototype Chain

When accessing a property on an object:

1. JavaScript searches the object's own properties.
2. If not found, it checks the object's prototype (\`__proto__\`).
3. It climbs the prototype chain until it finds the property or reaches \`null\` (at the top of \`Object.prototype\`).
4. If not found anywhere, it returns \`undefined\`.

\`\`\`javascript
const user = { name: "Sanjay" };
console.log(user.toString()); // Inherited from Object.prototype
\`\`\`

---

### 7.3 \`__proto__\` versus \`prototype\`

- **\`prototype\`**: A property that exists on constructor functions and classes. It becomes the prototype object assigned to instances created with \`new\`.
- **\`__proto__\`**: An accessor property on object instances pointing to their actual prototype.

\`\`\`javascript
function Student(name) {
  this.name = name;
}

Student.prototype.introduce = function () {
  return \`I am \${this.name}\`;
};

const student = new Student("Sanjay");

console.log(student.introduce()); // "I am Sanjay"
console.log(student.__proto__ === Student.prototype); // true
\`\`\`

---

### 7.4 Prototypal Inheritance with \`Object.create()\`

\`\`\`javascript
const animal = {
  eat() {
    return "Eating food";
  },
};

const dog = Object.create(animal);
dog.bark = function () {
  return "Bark";
};

console.log(dog.eat());  // "Eating food" (Inherited from animal)
console.log(dog.bark()); // "Bark"        (Own property)
\`\`\`

---

### 7.5 ES6 Classes as Prototype Sugar

ES6 classes provide a clean, familiar syntax over the prototype chain:

\`\`\`javascript
class Person {
  constructor(name) {
    this.name = name;
  }
  describe() {
    return \`Person: \${this.name}\`;
  }
}

class Student extends Person {
  constructor(name, rollNumber) {
    super(name); // Invokes Person constructor
    this.rollNumber = rollNumber;
  }
  describe() {
    return \`Student: \${this.name} (\${this.rollNumber})\`;
  }
}

const s = new Student("Sanjay", 101);
console.log(s.describe());
console.log(s instanceof Student); // true
console.log(s instanceof Person);  // true
\`\`\`

---

### 7.6 Practice Exercises

1. Create an inheritance hierarchy using traditional constructor functions and \`prototype\`.
2. Inspect the prototype chain of an empty array up to \`Object.prototype\` and \`null\`.
3. Check whether an object owns a property using \`Object.hasOwn(obj, prop)\`.
4. Refactor a constructor function hierarchy to modern ES6 \`class\` and \`extends\`.

---

### 7.7 Module Recap

In this module, you learned:

- How property lookups traverse the prototype chain.
- The difference between a constructor's \`prototype\` and an instance's \`__proto__\`.
- How \`Object.create()\` establishes direct prototype links.
- How ES6 \`class\` and \`extends\` map onto prototypal inheritance.`,
    quiz: [
      {
        q: "What sits at the very top of the JavaScript prototype chain?",
        options: ["Object.prototype", "null", "undefined", "Function.prototype"],
        answer: 1,
        explanation: "Object.prototype.__proto__ points to null, terminating the prototype chain.",
      },
      {
        q: "What is the relationship between an instance and its constructor's prototype?",
        options: [
          "instance.prototype === Constructor.prototype",
          "instance.__proto__ === Constructor.prototype",
          "instance.__proto__ === Constructor",
          "There is no relationship",
        ],
        answer: 1,
        explanation:
          "An instance's internal prototype link (__proto__) points to its constructor function's prototype property.",
      },
      {
        q: "What does Object.create(proto) do?",
        options: [
          "Clones the proto object deeply",
          "Creates a new object whose prototype is set to the provided proto object",
          "Deletes the prototype of proto",
          "Executes proto as a constructor",
        ],
        answer: 1,
        explanation: "Object.create(proto) creates a new object with its internal prototype set to proto.",
      },
      {
        q: "Are ES6 classes a fundamentally new inheritance model in JavaScript?",
        options: [
          "Yes, they replace prototypes with classical OOP",
          "No, they are syntactic sugar over the existing prototype-based system",
          "Only in TypeScript",
          "Only when using static methods",
        ],
        answer: 1,
        explanation: "JavaScript classes are syntactic sugar over prototype chains and constructor functions.",
      },
      {
        q: "What modern method safely checks if a property belongs directly to an object (not inherited)?",
        options: ["Object.hasOwn(obj, prop)", "obj.contains(prop)", "obj.in(prop)", "Object.check(obj, prop)"],
        answer: 0,
        explanation: "Object.hasOwn(obj, prop) is the recommended modern replacement for hasOwnProperty.",
      },
    ],
    drill: [
      "Build a constructor function with prototype methods.",
      "Link two objects using Object.create() and verify property delegation.",
      "Traverse an object's prototype chain until reaching null in console.",
      "Write a class subclassing a parent class with super().",
      "Explain the prototype chain in 60 seconds.",
    ],
  },
  {
    id: "js-m8",
    number: 8,
    title: "Module 8: Arrays, Higher-Order Methods, and Immutability",
    emoji: "🧵",
    summary: "Module 8: Arrays, Higher-Order Methods, and Immutability",
    content: `## Module 8: Arrays, Higher-Order Methods, and Immutability

### 8.1 Module Overview

Modern JavaScript emphasizes functional programming techniques using array methods. Understanding which methods mutate the original array versus which return a new array is essential for state management in libraries like React and clean data transformations in Node.js.

By the end of this module, you should be able to:

- Distinguish between mutating and non-mutating array methods.
- Master \`map()\`, \`filter()\`, and \`reduce()\`.
- Use search methods: \`find()\`, \`findIndex()\`, \`some()\`, and \`every()\`.
- Sort numbers correctly using comparators.
- Apply destructuring, rest, and spread operators.

---

### 8.2 Mutating versus Non-Mutating Methods

| Method | Purpose | Mutates Original? |
|---|---|---|
| \`push()\` / \`pop()\` | Add/remove from end | **Yes** |
| \`unshift()\` / \`shift()\` | Add/remove from start | **Yes** |
| \`splice()\` | Add/remove at index | **Yes** |
| \`sort()\` / \`reverse()\` | Sort or reverse items | **Yes** |
| \`slice()\` | Copy a portion | **No** (returns new array) |
| \`map()\` | Transform every element | **No** (returns new array) |
| \`filter()\` | Select matching items | **No** (returns new array) |
| \`reduce()\` | Accumulate to single value | **No** |
| \`concat()\` | Combine arrays | **No** (returns new array) |

---

### 8.3 Core Higher-Order Array Methods

**1. \`map()\`**

\`\`\`javascript
const numbers = [1, 2, 3, 4];
const squares = numbers.map((n) => n * n);
console.log(squares); // [1, 4, 9, 16]
\`\`\`

**2. \`filter()\`**

\`\`\`javascript
const evens = numbers.filter((n) => n % 2 === 0);
console.log(evens); // [2, 4]
\`\`\`

**3. \`reduce()\`**

\`\`\`javascript
const total = numbers.reduce((sum, current) => sum + current, 0);
console.log(total); // 10
\`\`\`

---

### 8.4 Search and Test Methods

\`\`\`javascript
const students = [
  { name: "Sanjay", score: 85 },
  { name: "Aman", score: 92 },
  { name: "Priya", score: 78 },
];

// find and findIndex
const topper = students.find((s) => s.score > 90);
console.log(topper); // { name: 'Aman', score: 92 }

const topperIndex = students.findIndex((s) => s.score > 90);
console.log(topperIndex); // 1

// some and every
const hasDistinction = students.some((s) => s.score >= 90); // true
const allPassed = students.every((s) => s.score >= 60);     // true
\`\`\`

---

### 8.5 The Numeric Sorting Trap

By default, \`sort()\` converts elements into **strings** and sorts lexicographically.

\`\`\`javascript
const numbers = [10, 2, 33, 4];
numbers.sort();
console.log(numbers); // [10, 2, 33, 4] (Incorrect numeric order!)

// Correct: provide a comparator function
numbers.sort((a, b) => a - b);
console.log(numbers); // [2, 4, 10, 33]
\`\`\`

---

### 8.6 Destructuring and Spread

\`\`\`javascript
// Array Destructuring
const [firstSkill, secondSkill] = ["JavaScript", "React", "Node.js"];

// Object Destructuring with Aliasing
const user = { username: "sanjay_dev", details: { city: "Abu" } };
const { username: handle, details: { city } } = user;

// Spread Operator for Immutable Copies
const original = [1, 2, 3];
const extended = [...original, 4, 5];
\`\`\`

---

### 8.7 Practice Exercises

1. Calculate the average score of students who scored over 80 using a single chained pipeline (\`filter\` -> \`map\` -> \`reduce\`).
2. Group an array of items by category using \`Array.prototype.reduce()\`.
3. Flatten a nested array without using \`Array.prototype.flat()\`.
4. Sort a list of users alphabetically by last name, then by age.

---

### 8.8 Module Recap

In this module, you learned:

- Which array methods mutate in place (\`splice\`, \`sort\`) and which are pure (\`slice\`, \`map\`, \`filter\`).
- How \`reduce()\` aggregates values into primitives, arrays, or objects.
- How to avoid the string-sorting trap with \`sort((a, b) => a - b)\`.
- How destructuring and the spread operator simplify data handling.`,
    quiz: [
      {
        q: "What does [10, 2, 33].sort() return without a comparator?",
        options: ["[2, 10, 33]", "[10, 2, 33]", "[33, 10, 2]", "TypeError"],
        answer: 1,
        explanation: "sort() converts elements to strings, sorting '10' before '2' lexicographically.",
      },
      {
        q: "Which method mutates the original array in place?",
        options: ["slice()", "map()", "splice()", "filter()"],
        answer: 2,
        explanation: "splice() modifies the original array, whereas slice() returns a shallow copy.",
      },
      {
        q: "What does Array.prototype.reduce() do?",
        options: [
          "Shortens array length",
          "Executes a reducer function on each element to produce a single accumulated result",
          "Deletes duplicate values",
          "Reverses the array",
        ],
        answer: 1,
        explanation: "reduce runs an accumulator function over all elements to produce a single value.",
      },
      {
        q: "What is the difference between some() and every()?",
        options: [
          "some checks if all match; every checks if at least one matches",
          "some checks if at least one matches; every checks if all match",
          "some mutates; every does not",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "some() returns true if any element satisfies the predicate; every() requires all elements to pass.",
      },
      {
        q: "What does the spread operator [...arr1, ...arr2] do?",
        options: [
          "Calculates dot product",
          "Creates a new array combining elements from both arrays without mutating either",
          "Creates a circular reference",
          "Sorts both arrays",
        ],
        answer: 1,
        explanation: "Spread expands both arrays into a new array immutably.",
      },
    ],
    drill: [
      "Sum an array of numbers using reduce.",
      "Sort an array of numbers in descending order.",
      "Group a list of transactions by type ('income' vs 'expense') with reduce.",
      "Perform deep vs shallow array cloning using spread vs structuredClone.",
      "Explain map vs forEach in 60 seconds.",
    ],
  },
  {
    id: "js-m9",
    number: 9,
    title: "Module 9: Modern ES6+ Features and Modules",
    emoji: "🚀",
    summary: "Module 9: Modern ES6+ Features and Modules",
    content: `## Module 9: Modern ES6+ Features and Modules

### 9.1 Module Overview

Modern JavaScript (ES6 through ES2024) introduced features that make code cleaner, safer, and more concise. These include template literals, optional chaining, nullish coalescing, logical assignment, \`Array.at()\`, \`structuredClone()\`, and native ES Modules.

By the end of this module, you should be able to:

- Use template literals and tagged templates.
- Apply logical assignment operators (\`||=\`, \`&&=\`, \`??=\`).
- Use negative indexing with \`Array.prototype.at()\`.
- Deeply clone objects natively using \`structuredClone()\`.
- Structure modular code using ES Module \`import\` and \`export\`.

---

### 9.2 Template Literals

\`\`\`javascript
const student = "Sanjay";
const score = 92.456;

console.log(\`Student: \${student}, Score: \${score.toFixed(2)}\`);
\`\`\`

---

### 9.3 Logical Assignment Operators

\`\`\`javascript
const user = { name: "", visits: 0 };

// ||= assigns only if currently falsy
user.name ||= "Guest"; // user.name becomes "Guest"

// ??= assigns only if null or undefined
user.visits ??= 1;     // user.visits remains 0!

// &&= assigns only if currently truthy
let token = "valid_token";
token &&= "refreshed_token";
\`\`\`

---

### 9.4 \`Array.prototype.at()\`

Enables intuitive negative indexing without verbose length calculations:

\`\`\`javascript
const skills = ["JavaScript", "React", "Node.js"];

console.log(skills.at(-1)); // "Node.js" (Last item)
console.log(skills.at(-2)); // "React"   (Second to last)
\`\`\`

---

### 9.5 Deep Cloning with \`structuredClone()\`

Historically, developers used \`JSON.parse(JSON.stringify(obj))\`, which lost dates, sets, maps, and undefined values. Modern browsers and Node.js provide native \`structuredClone()\`:

\`\`\`javascript
const original = {
  name: "Sanjay",
  dateJoined: new Date(),
  skills: new Set(["JavaScript", "React"]),
};

const deepCopy = structuredClone(original);
deepCopy.skills.add("TypeScript");

console.log(original.skills.has("TypeScript")); // false (Fully independent!)
\`\`\`

---

### 9.6 ES Modules (\`import\` and \`export\`)

\`\`\`javascript
// utils.js - Named and Default Exports
export function add(a, b) {
  return a + b;
}

export const PI = 3.14159;

export default function greet(name) {
  return \`Hello, \${name}\`;
}
\`\`\`

\`\`\`javascript
// main.js - Importing
import greet, { add, PI } from "./utils.js";

console.log(greet("Sanjay"));
console.log(add(10, 20));
\`\`\`

---

### 9.7 Practice Exercises

1. Deeply clone a nested object containing Dates and Sets using \`structuredClone()\`.
2. Retrieve the last element of an array using \`.at(-1)\`.
3. Use \`??=\` to initialize configuration objects without overwriting boolean flags.
4. Set up two ES Module files and import named and default exports.

---

### 9.8 Module Recap

In this module, you learned:

- Template literals support multi-line strings and interpolation.
- Logical assignment operators (\`??=\`, \`||=\`) simplify initialization.
- \`.at()\` allows negative indexing on arrays and strings.
- \`structuredClone()\` provides safe, native deep cloning.
- ES Modules standardize code modularity across browsers and Node.js.`,
    quiz: [
      {
        q: "What does [1, 2, 3].at(-1) return?",
        options: ["undefined", "1", "3", "-1"],
        answer: 2,
        explanation: ".at(-1) retrieves the last element of an array.",
      },
      {
        q: "What is the primary advantage of structuredClone() over JSON.parse(JSON.stringify())?",
        options: [
          "It is written in Python",
          "It safely clones Dates, Sets, Maps, and handles circular references",
          "It only works on strings",
          "It freezes the object",
        ],
        answer: 1,
        explanation:
          "structuredClone preserves complex types like Dates, Maps, Sets, and correctly handles circular references.",
      },
      {
        q: "What does x ??= 5 do if x is currently 0?",
        options: [
          "Reassigns x to 5",
          "Leaves x as 0 because 0 is neither null nor undefined",
          "Throws a SyntaxError",
          "Sets x to null",
        ],
        answer: 1,
        explanation: "??= only reassigns if the left side is nullish (null or undefined).",
      },
      {
        q: "How many default exports can a single ES Module file have?",
        options: ["Unlimited", "One", "Two", "Zero"],
        answer: 1,
        explanation: "A module can have at most one default export, along with any number of named exports.",
      },
      {
        q: "Can named exports be renamed during import?",
        options: [
          "No",
          "Yes, using the 'as' keyword: import { add as sum } from './math.js'",
          "Only in Node.js",
          "Only using require",
        ],
        answer: 1,
        explanation: "Named imports can be renamed using 'as': import { original as alias } from 'module'.",
      },
    ],
    drill: [
      "Use .at(-1) to fetch the last element of an array.",
      "Clone an object containing nested arrays using structuredClone.",
      "Safely initialize a missing object property with ??=.",
      "Create a module exporting named utility functions.",
      "Explain structuredClone vs spread operator in 60 seconds.",
    ],
  },
  {
    id: "js-m10",
    number: 10,
    title: "Module 10: DOM Manipulation, Events, and Event Delegation",
    emoji: "🌐",
    summary: "Module 10: DOM Manipulation, Events, and Event Delegation",
    content: `## Module 10: DOM Manipulation, Events, and Event Delegation

### 10.1 Module Overview

The Document Object Model (DOM) is the browser's in-memory tree representation of an HTML document. JavaScript interacts with this tree to dynamically render content, handle user interactions, and manage application state.

By the end of this module, you should be able to:

- Select, create, and mutate DOM elements.
- Differentiate between \`textContent\` and \`innerHTML\`.
- Attach and remove event listeners with \`addEventListener()\`.
- Explain event bubbling, event capturing, and the target phase.
- Implement event delegation to efficiently manage dynamic elements.

---

### 10.2 Selecting and Manipulating DOM Elements

\`\`\`javascript
// Selecting elements
const title = document.querySelector("#title");
const cards = document.querySelectorAll(".card");

// Modifying content
title.textContent = "Welcome to CodeStudio"; // Safe, text-only

// Creating and mounting elements
const button = document.createElement("button");
button.textContent = "Click Me";
button.className = "primary-btn";
document.body.appendChild(button);

// Manipulating classes and styles
button.classList.add("active");
button.classList.remove("hidden");
button.classList.toggle("dark-mode");
\`\`\`

**\`textContent\` versus \`innerHTML\`**

- \`textContent\`: Sets or retrieves raw text. Safe against Cross-Site Scripting (XSS).
- \`innerHTML\`: Parses strings as HTML tags. Vulnerable to XSS if used with unsanitized user input.

---

### 10.3 Event Handling and the Event Object

\`\`\`javascript
const button = document.querySelector("#submit-btn");

button.addEventListener("click", (event) => {
  console.log("Event Type:", event.type);
  console.log("Event Target:", event.target);
  event.preventDefault(); // Prevents default browser action (e.g. form submission)
});
\`\`\`

---

### 10.4 Event Propagation: Capturing and Bubbling

When an event fires on a nested element, it moves through three phases:

\`\`\`text
1. Capturing Phase  (Travels down from window to target)
        ↓
2. Target Phase     (Reaches the target element)
        ↓
3. Bubbling Phase   (Bubbles back up from target to window)
\`\`\`

By default, listeners trigger in the **bubbling phase**. Passing \`true\` as the third argument to \`addEventListener\` activates the **capturing phase**.

\`\`\`javascript
// Stops bubbling up to parent ancestors
event.stopPropagation();
\`\`\`

---

### 10.5 Event Delegation

**Definition**

Event delegation is a design pattern where you attach a single event listener to a parent container instead of adding separate listeners to dozens of individual child elements. It leverages **event bubbling**.

\`\`\`javascript
const todoList = document.querySelector("#todo-list");

todoList.addEventListener("click", (event) => {
  // Check if the clicked target matches our button selector
  if (event.target.matches(".delete-btn")) {
    const listItem = event.target.closest("li");
    listItem.remove();
  }
});
\`\`\`

**Advantages**

- Saves memory (1 listener instead of hundreds).
- Automatically works for elements added dynamically later.

---

### 10.6 Practice Exercises

1. Build an interactive counter that increments, decrements, and resets using DOM events.
2. Implement a dynamic to-do list using event delegation to handle task deletion.
3. Demonstrate event bubbling order by nesting three \`div\` elements with click listeners.
4. Use \`event.preventDefault()\` to validate a form before allowing submission.

---

### 10.7 Module Recap

In this module, you learned:

- How to select, create, and style DOM elements.
- Why \`textContent\` is preferred over \`innerHTML\` for security.
- The three phases of event propagation (capturing, target, bubbling).
- How event delegation leverages bubbling to handle dynamic elements efficiently.`,
    quiz: [
      {
        q: "Why is textContent preferred over innerHTML for inserting user-provided text?",
        options: [
          "textContent is slower",
          "innerHTML can execute malicious scripts (XSS attack)",
          "textContent parses HTML tags",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "innerHTML evaluates HTML tags, creating vulnerabilities to Cross-Site Scripting (XSS) if user input is unescaped.",
      },
      {
        q: "What is event delegation based on?",
        options: ["Event capturing only", "Event bubbling", "CSS animations", "Synchronous callbacks"],
        answer: 1,
        explanation: "Event delegation works because events bubble up to ancestor elements.",
      },
      {
        q: "What does event.preventDefault() do?",
        options: [
          "Stops event bubbling",
          "Prevents the default browser action for that event",
          "Deletes the event listener",
          "Clears memory",
        ],
        answer: 1,
        explanation:
          "event.preventDefault() cancels the browser's default behavior, such as navigating a link or submitting a form.",
      },
      {
        q: "What does event.stopPropagation() do?",
        options: [
          "Prevents the event from traveling further along the propagation chain",
          "Prevents the form from submitting",
          "Stops JavaScript execution",
          "Refreshes the page",
        ],
        answer: 0,
        explanation:
          "event.stopPropagation() prevents the event from bubbling up or capturing down to other listeners.",
      },
      {
        q: "Which method finds the closest ancestor element matching a CSS selector?",
        options: ["element.parent()", "element.closest(selector)", "element.findParent()", "element.ancestor()"],
        answer: 1,
        explanation:
          "element.closest(selector) traverses up the DOM tree to return the nearest ancestor matching the selector.",
      },
    ],
    drill: [
      "Select an element and toggle a CSS class on click.",
      "Attach a delegated click handler to a parent <ul> for dynamically added items.",
      "Observe event bubbling order across three nested div elements.",
      "Prevent form submission if an input field is empty using event.preventDefault().",
      "Explain event delegation in 60 seconds.",
    ],
  },
  {
    id: "js-m11",
    number: 11,
    title: "Module 11: Asynchronous JavaScript and Callbacks",
    emoji: "⏳",
    summary: "Module 11: Asynchronous JavaScript and Callbacks",
    content: `## Module 11: Asynchronous JavaScript and Callbacks

### 11.1 Module Overview

JavaScript is single-threaded: it has a single call stack and executes one command at a time. To perform time-consuming tasks (network requests, disk access, timers) without freezing the user interface, JavaScript delegates asynchronous tasks to the browser or runtime environment.

By the end of this module, you should be able to:

- Explain why asynchronous programming is necessary in a single-threaded runtime.
- Understand the synchronous execution flow versus deferred execution.
- Work with asynchronous timers (\`setTimeout\`, \`setInterval\`).
- Handle asynchronous data using callbacks.
- Understand callback hell and its structural problems.

---

### 11.2 The Asynchronous Reality

\`\`\`javascript
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timer Finished");
}, 1000);

console.log("3. End");
\`\`\`

**Output**

\`\`\`text
1. Start
3. End
2. Timer Finished
\`\`\`

Even with a delay of \`0\` milliseconds, \`"Timer Finished"\` runs after synchronous execution finishes because its callback is deferred through the event loop.

---

### 11.3 Callbacks in Asynchronous Code

A **callback** is a function passed as an argument to another function, intended to be invoked once an asynchronous operation completes.

\`\`\`javascript
function fetchUserData(userId, callback) {
  setTimeout(() => {
    const user = { id: userId, name: "Sanjay" };
    callback(null, user);
  }, 1000);
}

fetchUserData(101, (error, user) => {
  if (error) {
    console.error("Error loading user:", error);
    return;
  }
  console.log("User Loaded:", user.name);
});
\`\`\`

---

### 11.4 Callback Hell (The Pyramid of Doom)

When multiple dependent asynchronous operations are chained, nested callbacks create deeply indented, hard-to-maintain code with fragmented error handling:

\`\`\`javascript
getUser(101, (user) => {
  getOrders(user.id, (orders) => {
    getOrderDetails(orders[0].id, (details) => {
      processInvoice(details, (invoice) => {
        console.log("Invoice generated:", invoice);
      });
    });
  });
});
\`\`\`

**Problems with Callback Hell**

- Inversion of control (trusting third-party code to invoke callbacks correctly).
- Complicated error handling across nested levels.
- Poor readability and maintainability.

These limitations led to the introduction of **Promises** and **async/await**.

---

### 11.5 Practice Exercises

1. Build an asynchronous timer function that executes a callback after a given delay.
2. Implement a callback-based sequential workflow that runs 3 tasks one after another.
3. Convert a callback-based function to return a Promise manually.
4. Trace execution order with multiple nested \`setTimeout\` calls.

---

### 11.6 Module Recap

In this module, you learned:

- Why JavaScript uses asynchronous APIs to prevent blocking its single main thread.
- How callbacks handle asynchronous completion.
- The architectural and maintainability challenges of callback hell.`,
    quiz: [
      {
        q: "Is JavaScript multithreaded at the language level?",
        options: [
          "Yes, it runs on multiple CPU threads by default",
          "No, JavaScript has a single call stack and runs code sequentially",
          "Only in Node.js",
          "Only when using arrow functions",
        ],
        answer: 1,
        explanation:
          "JavaScript has a single-threaded runtime environment; asynchronous operations are offloaded to host environment APIs.",
      },
      {
        q: "What does setTimeout(fn, 0) do?",
        options: [
          "Runs the function synchronously immediately",
          "Schedules the callback in the task queue to run after the current call stack clears",
          "Cancels the function",
          "Blocks the thread for 0 ms",
        ],
        answer: 1,
        explanation:
          "setTimeout(fn, 0) schedules the callback in the macrotask queue, executing after synchronous code finishes.",
      },
      {
        q: "What is 'callback hell'?",
        options: [
          "A runtime error in Node.js",
          "Deeply nested asynchronous callbacks that are hard to read and debug",
          "A memory leak caused by closures",
          "An infinite loop",
        ],
        answer: 1,
        explanation:
          "Callback hell refers to heavily nested callbacks that create unmaintainable 'pyramid of doom' code.",
      },
      {
        q: "What is 'inversion of control' in callback-based programming?",
        options: [
          "Changing loop directions",
          "Surrendering control of function execution to another function or third-party library",
          "Converting functions to classes",
          "Reversing call stack frames",
        ],
        answer: 1,
        explanation:
          "Inversion of control occurs when you pass a callback and rely on external code to call it at the right time, with the right arguments, exactly once.",
      },
      {
        q: "Which ES6 feature was introduced to solve callback hell?",
        options: ["Symbols", "Promises", "Generators only", "WeakMap"],
        answer: 1,
        explanation:
          "Promises provide clean chaining, standardized error propagation, and composability for asynchronous operations.",
      },
    ],
    drill: [
      "Demonstrate setTimeout(..., 0) running after synchronous code.",
      "Write an asynchronous task using node-style (error, data) callbacks.",
      "Simulate a 3-level deep callback chain.",
      "Wrap a setTimeout in a Promise.",
      "Explain callback hell in 60 seconds.",
    ],
  },
  {
    id: "js-m12",
    number: 12,
    title: "Module 12: Promises, async/await, and Concurrency Helpers",
    emoji: "🤝",
    summary: "Module 12: Promises, async/await, and Concurrency Helpers",
    content: `## Module 12: Promises, async/await, and Concurrency Helpers

### 12.1 Module Overview

Promises and \`async/await\` provide a clean, structured way to write asynchronous JavaScript. Understanding Promise states, error handling with \`try/catch\`, and concurrency combinators (\`Promise.all\`, \`Promise.allSettled\`, \`Promise.race\`, \`Promise.any\`) is critical for production web development.

By the end of this module, you should be able to:

- Create and chain Promises.
- Understand the 3 Promise states: \`pending\`, \`fulfilled\`, and \`rejected\`.
- Write clean asynchronous code with \`async\` and \`await\`.
- Compare sequential vs parallel asynchronous execution.
- Use Promise concurrency helpers effectively.

---

### 12.2 What is a Promise?

A **Promise** is an object representing the eventual completion or failure of an asynchronous operation.

**The 3 States of a Promise**

- **\`pending\`**: Initial state; neither fulfilled nor rejected.
- **\`fulfilled\`**: The operation completed successfully.
- **\`rejected\`**: The operation failed with an error.

\`\`\`javascript
function delay(ms) {
  return new Promise((resolve, reject) => {
    if (ms < 0) {
      reject(new Error("Delay cannot be negative"));
      return;
    }
    setTimeout(() => resolve(\`Completed in \${ms}ms\`), ms);
  });
}

delay(1000)
  .then((message) => console.log(message))
  .catch((err) => console.error(err.message))
  .finally(() => console.log("Promise operation settled"));
\`\`\`

---

### 12.3 \`async\` and \`await\`

\`async/await\` is syntactic sugar built on top of Promises that allows asynchronous code to read like synchronous code.

- Any function marked \`async\` automatically returns a Promise.
- The \`await\` keyword pauses execution of the **async function** until the awaited Promise settles. It **does not block** the browser thread.

\`\`\`javascript
async function fetchUser(userId) {
  try {
    const response = await fetch(\`https://api.example.com/users/\${userId}\`);
    if (!response.ok) {
      throw new Error(\`HTTP Error \${response.status}\`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Failed to fetch user:", error.message);
    throw error;
  }
}
\`\`\`

---

### 12.4 Sequential versus Parallel Execution

**Sequential (Slower)**

\`\`\`javascript
async function loadSequential() {
  const user = await fetchUser(1); // Waits 1 second
  const posts = await fetchPosts(1); // Waits another 1 second
  return { user, posts }; // Total: 2 seconds
}
\`\`\`

**Parallel (Faster)**

\`\`\`javascript
async function loadParallel() {
  // Initiates both network requests simultaneously
  const [user, posts] = await Promise.all([fetchUser(1), fetchPosts(1)]);
  return { user, posts }; // Total: 1 second
}
\`\`\`

---

### 12.5 Promise Concurrency Helpers

| Helper | Resolution Behavior | Rejection Behavior |
|---|---|---|
| **\`Promise.all()\`** | Resolves when **all** promises resolve (returns array of values) | **Fails fast**: Rejects immediately if **any** promise rejects |
| **\`Promise.allSettled()\`** | Resolves when **all** promises settle (returns array of \`{status, value/reason}\`) | Never rejects |
| **\`Promise.race()\`** | Settles as soon as the **first** promise settles (resolves or rejects) | Rejects if the first settling promise rejects |
| **\`Promise.any()\`** | Resolves as soon as the **first** promise **fulfills** | Rejects only if **all** promises reject (\`AggregateError\`) |

\`\`\`javascript
const results = await Promise.allSettled([
  Promise.resolve("Success A"),
  Promise.reject(new Error("Failure B")),
]);
console.log(results);
// [
//   { status: 'fulfilled', value: 'Success A' },
//   { status: 'rejected', reason: Error: Failure B }
// ]
\`\`\`

---

### 12.6 Practice Exercises

1. Wrap \`fetch()\` with an \`AbortController\` timeout utility that cancels after 5 seconds.
2. Load data from three endpoints in parallel using \`Promise.all()\`.
3. Handle partial network failures gracefully using \`Promise.allSettled()\`.
4. Implement a race between an API fetch and a 2-second timeout promise.

---

### 12.7 Module Recap

In this module, you learned:

- The three states of a Promise: \`pending\`, \`fulfilled\`, and \`rejected\`.
- How \`async/await\` provides clean, readable Promise consumption.
- How to avoid accidental sequential request bottlenecks.
- When to use \`Promise.all\`, \`Promise.allSettled\`, \`Promise.race\`, and \`Promise.any\`.`,
    quiz: [
      {
        q: "What does an async function return if you return a plain number 42?",
        options: ["The number 42 directly", "A Promise that resolves to 42", "undefined", "NaN"],
        answer: 1,
        explanation: "Async functions always wrap their return value in a resolved Promise.",
      },
      {
        q: "What happens if one promise rejects in Promise.all([p1, p2, p3])?",
        options: [
          "It ignores the failure and returns the successful values",
          "The returned promise rejects immediately with that error (fail-fast)",
          "It waits for all promises to finish and returns undefined",
          "It retries the failed promise",
        ],
        answer: 1,
        explanation: "Promise.all fails fast and rejects as soon as any input promise rejects.",
      },
      {
        q: "Which helper guarantees all promises settle and returns their individual statuses without rejecting?",
        options: ["Promise.all", "Promise.race", "Promise.allSettled", "Promise.any"],
        answer: 2,
        explanation: "Promise.allSettled waits for all promises and reports whether each fulfilled or rejected.",
      },
      {
        q: "Does the await keyword pause the entire JavaScript browser thread?",
        options: [
          "Yes, freezing user input",
          "No, it pauses only the execution of the enclosing async function",
          "Only in Web Workers",
          "Only if the promise takes over 1 second",
        ],
        answer: 1,
        explanation: "await yields control back to the event loop, pausing only the current async function.",
      },
      {
        q: "What error is thrown when all promises passed to Promise.any() reject?",
        options: ["TypeError", "AggregateError", "RangeError", "PromiseRejectionError"],
        answer: 1,
        explanation: "Promise.any rejects with an AggregateError grouping all rejection reasons together.",
      },
    ],
    drill: [
      "Fetch data from an API using async/await and try/catch.",
      "Execute two independent promises in parallel with Promise.all.",
      "Handle partial failures using Promise.allSettled.",
      "Implement a timeout race with Promise.race.",
      "Explain Promise.all vs Promise.allSettled in 60 seconds.",
    ],
  },
  {
    id: "js-m13",
    number: 13,
    title: "Module 13: The Event Loop, Microtasks, and Macrotasks",
    emoji: "🔄",
    summary: "Module 13: The Event Loop, Microtasks, and Macrotasks",
    content: `## Module 13: The Event Loop, Microtasks, and Macrotasks

### 13.1 Module Overview

The **Event Loop** is the concurrency model that powers JavaScript's non-blocking I/O. Understanding the relationship between the Call Stack, Web APIs, the Microtask Queue, and the Macrotask (Task) Queue is essential for predicting execution order and passing interview questions.

By the end of this module, you should be able to:

- Diagram the Call Stack, Web APIs, Task Queue, and Microtask Queue.
- Predict the execution order of synchronous code, promises, and timers.
- Differentiate between microtasks and macrotasks.
- Understand the danger of microtask starvation.

---

### 13.2 The JavaScript Concurrency Architecture

\`\`\`text
+-------------------+
|    Call Stack     |  <-- Executes synchronous code one frame at a time
+-------------------+
          |
+-------------------+      +-----------------------------------------+
|     Web APIs      |  --> | Timers, Fetch requests, DOM events...   |
+-------------------+      +-----------------------------------------+
          |
+-------------------+
|  Microtask Queue  |  <-- Promises (.then/.catch/finally), queueMicrotask, MutationObserver
+-------------------+
          |
+-------------------+
|  Macrotask Queue  |  <-- setTimeout, setInterval, setImmediate (Node), I/O events
+-------------------+
\`\`\`

---

### 13.3 The Event Loop Algorithm

1. Execute all synchronous code on the **Call Stack** until it is empty.
2. Check the **Microtask Queue**: Drain **all** available microtasks until the queue is completely empty (including new microtasks queued during execution).
3. If necessary, allow the browser to perform DOM rendering updates.
4. Take the **first task** from the **Macrotask Queue** and push it onto the Call Stack to execute.
5. Repeat from Step 2.

**Rule:** Microtasks **always** run before the next macrotask.

---

### 13.4 Classic Execution Order Puzzle

\`\`\`javascript
console.log("1. Synchronous Start");

setTimeout(() => {
  console.log("2. setTimeout (Macrotask)");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise (Microtask)");
});

queueMicrotask(() => {
  console.log("4. queueMicrotask (Microtask)");
});

console.log("5. Synchronous End");
\`\`\`

**Output**

\`\`\`text
1. Synchronous Start
5. Synchronous End
3. Promise (Microtask)
4. queueMicrotask (Microtask)
2. setTimeout (Macrotask)
\`\`\`

**Explanation**

1. Synchronous statements (1 and 5) run immediately.
2. The \`setTimeout\` callback is sent to the **Macrotask Queue**.
3. The Promise and \`queueMicrotask\` callbacks are sent to the **Microtask Queue**.
4. When the Call Stack clears, the engine drains all microtasks (3 and 4).
5. Only then does the engine pick up the macrotask (2).

---

### 13.5 Microtask Starvation

If a microtask continuously schedules another microtask recursively, the engine will never yield to the macrotask queue or browser rendering pipeline, freezing the user interface:

\`\`\`javascript
function infiniteMicrotasks() {
  Promise.resolve().then(infiniteMicrotasks);
}
// infiniteMicrotasks(); // Freezes the browser UI thread completely!
\`\`\`

---

### 13.6 Practice Exercises

1. Predict the output of mixed \`setTimeout\`, \`Promise\`, \`async/await\`, and synchronous logs.
2. Use \`queueMicrotask()\` to defer state synchronization.
3. Compare \`process.nextTick()\` and \`setImmediate()\` in a Node.js script.
4. Verify that rendering occurs between macrotasks by measuring DOM update ticks.

---

### 13.7 Module Recap

In this module, you learned:

- The Call Stack executes synchronous code to completion.
- Microtasks (Promise handlers) take priority over macrotasks (\`setTimeout\`).
- The Event Loop completely drains the Microtask Queue before running the next macrotask.
- Infinite microtask recursion leads to browser thread starvation.`,
    quiz: [
      {
        q: "Which queue has higher priority in the Event Loop?",
        options: ["Macrotask Queue", "Microtask Queue", "Timer Queue", "Rendering Queue"],
        answer: 1,
        explanation: "Microtasks are always drained completely before the next macrotask is processed.",
      },
      {
        q: "Which of the following schedules a microtask?",
        options: ["setTimeout()", "Promise.prototype.then()", "setInterval()", "setImmediate()"],
        answer: 1,
        explanation: "Promise .then, .catch, and .finally callbacks are scheduled as microtasks.",
      },
      {
        q: "What is the output order: console.log('A'); setTimeout(() => console.log('B'), 0); Promise.resolve().then(() => console.log('C'));",
        options: ["A, B, C", "A, C, B", "B, C, A", "C, A, B"],
        answer: 1,
        explanation: "Synchronous 'A' runs first, then microtask 'C', and finally macrotask 'B'.",
      },
      {
        q: "What causes microtask starvation in JavaScript?",
        options: [
          "Running too many setTimeout calls",
          "Recursively queueing microtasks so the microtask queue is never empty",
          "Creating too many DOM elements",
          "Using arrow functions",
        ],
        answer: 1,
        explanation:
          "Continuously adding microtasks prevents the event loop from ever reaching macrotasks or rendering.",
      },
      {
        q: "When does the browser typically perform UI rendering updates in the event loop?",
        options: [
          "Before executing synchronous scripts",
          "Between macrotasks, after the microtask queue has been drained",
          "Inside microtasks",
          "Never",
        ],
        answer: 1,
        explanation: "The rendering pipeline runs after microtasks drain and before picking up the next macrotask.",
      },
    ],
    drill: [
      "Predict and verify execution order of 5 mixed async calls.",
      "Use queueMicrotask to execute logic before the next timer.",
      "Observe microtask starvation in an isolated test environment.",
      "Trace the event loop lifecycle with console timestamps.",
      "Explain the event loop in 60 seconds.",
    ],
  },
  {
    id: "js-m14",
    number: 14,
    title: "Module 14: Error Handling, Custom Errors, and Debugging",
    emoji: "🛡️",
    summary: "Module 14: Error Handling, Custom Errors, and Debugging",
    content: `## Module 14: Error Handling, Custom Errors, and Debugging

### 14.1 Module Overview

Production applications must handle unexpected runtime errors gracefully without crashing or leaving systems in an invalid state. This module covers structured \`try/catch/finally\` blocks, subclassing the native \`Error\` class, and browser DevTools debugging strategies.

By the end of this module, you should be able to:

- Use \`try\`, \`catch\`, and \`finally\` blocks effectively.
- Create domain-specific custom error classes.
- Rethrow and chain errors with \`Error.cause\`.
- Debug JavaScript using breakpoints, \`debugger\`, and browser DevTools.

---

### 14.2 Structured Error Handling: \`try...catch...finally\`

\`\`\`javascript
try {
  const data = JSON.parse("{ invalid json }");
  console.log(data);
} catch (error) {
  console.error("Parsing failed:", error.name, error.message);
} finally {
  console.log("Cleanup executed unconditionally");
}
\`\`\`

**Block Roles**

- \`try\`: Code that might throw an exception.
- \`catch\`: Executes only if an error is thrown in \`try\`.
- \`finally\`: Executes **always**, whether an error occurred, was handled, or even if \`try\` returned early.

---

### 14.3 Custom Error Classes

Subclassing \`Error\` allows you to identify and handle application-specific error types cleanly:

\`\`\`javascript
class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

class NotFoundError extends Error {
  constructor(message) {
    super(message);
    this.name = "NotFoundError";
  }
}

function registerUser(age) {
  if (age < 18) {
    throw new ValidationError("Must be at least 18 years old", "age");
  }
}

try {
  registerUser(15);
} catch (err) {
  if (err instanceof ValidationError) {
    console.error(\`Validation failed on field '\${err.field}': \${err.message}\`);
  } else {
    throw err; // Rethrow unknown errors
  }
}
\`\`\`

---

### 14.4 Error Chaining with \`Error.cause\` (ES2022)

\`\`\`javascript
try {
  connectDatabase();
} catch (lowLevelError) {
  throw new Error("Application failed to start", { cause: lowLevelError });
}
\`\`\`

---

### 14.5 Debugging Strategies

- **\`debugger\` statement**: Pauses execution and opens browser DevTools at that line.
- **\`console.table()\`**: Displays arrays of objects in a readable tabular format.
- **Conditional Breakpoints**: Pause execution in DevTools only when an expression evaluates to \`true\`.
- **Network Tab**: Inspect HTTP headers, payloads, status codes, and latency.

---

### 14.6 Practice Exercises

1. Build a custom error hierarchy for an API client (\`ApiError\`, \`UnauthorizedError\`, \`TimeoutError\`).
2. Wrap a JSON parser to catch syntax errors and rethrow with a user-friendly message.
3. Use \`console.table()\` to display an array of user objects.
4. Set a conditional breakpoint in browser DevTools that pauses only when an ID matches a specific value.

---

### 14.7 Module Recap

In this module, you learned:

- \`try...catch...finally\` ensures structured error handling and resource cleanup.
- Custom error classes provide clear error categorization via \`instanceof\`.
- ES2022 \`cause\` preserves root-cause traces during error translation.
- Browser DevTools and \`debugger\` provide powerful inspection capabilities.`,
    quiz: [
      {
        q: "When does the finally block execute?",
        options: [
          "Only when an error occurs",
          "Only when no error occurs",
          "Always, regardless of whether an error was thrown or caught",
          "Only in async functions",
        ],
        answer: 2,
        explanation: "The finally block executes unconditionally after try and catch finish.",
      },
      {
        q: "How do you create a custom error class in modern JavaScript?",
        options: [
          "function ErrorClass() {}",
          "class CustomError extends Error {}",
          "new Error.custom()",
          "Object.create(Error.type)",
        ],
        answer: 1,
        explanation: "Custom errors extend the built-in Error class: class CustomError extends Error { ... }.",
      },
      {
        q: "What does the 'debugger;' statement do in JavaScript?",
        options: [
          "Logs all variables",
          "Acts as a breakpoint and pauses execution if DevTools is open",
          "Terminates the program",
          "Clears memory",
        ],
        answer: 1,
        explanation:
          "The debugger statement invokes available debugging functionality, pausing execution like a breakpoint.",
      },
      {
        q: "What ES2022 property preserves the original low-level error when rethrowing?",
        options: ["error.origin", "error.cause", "error.root", "error.previous"],
        answer: 1,
        explanation: "The { cause: err } option in Error constructors preserves original error chains.",
      },
      {
        q: "Which console method outputs tabular data cleanly in developer tools?",
        options: ["console.log", "console.table", "console.dir", "console.matrix"],
        answer: 1,
        explanation: "console.table() formats arrays and objects as interactive tables.",
      },
    ],
    drill: [
      "Create a custom ValidationError class inheriting from Error.",
      "Chain a low-level error using { cause: error }.",
      "Display structured data with console.table().",
      "Insert a debugger statement in a function and inspect variables in DevTools.",
      "Explain error handling and custom errors in 60 seconds.",
    ],
  },
  {
    id: "js-m15",
    number: 15,
    title: "Module 15: Browser Storage, Fetch API, and Web APIs",
    emoji: "💾",
    summary: "Module 15: Browser Storage, Fetch API, and Web APIs",
    content: `## Module 15: Browser Storage, Fetch API, and Web APIs

### 15.1 Module Overview

Client-side persistence and network communication are core to modern web applications. This module covers client storage options (\`localStorage\`, \`sessionStorage\`, cookies) and modern networking with the \`fetch()\` API.

By the end of this module, you should be able to:

- Compare \`localStorage\`, \`sessionStorage\`, and Cookies.
- Safely serialize and deserialize objects in browser storage.
- Make HTTP requests using the modern \`fetch()\` API.
- Handle HTTP error codes properly (e.g., \`response.ok\`).
- Use \`AbortController\` to cancel pending network requests.

---

### 15.2 Browser Storage Comparison

| Storage Mechanism | Capacity | Persistence | Sent with HTTP Requests? | Best Use Case |
|---|---|---|---|---|
| **\`localStorage\`** | ~5–10 MB | Persists indefinitely until cleared | No | UI preferences, themes, offline drafts |
| **\`sessionStorage\`** | ~5 MB | Cleared when browser tab closes | No | Form wizards, single-session state |
| **Cookies** | ~4 KB | Configurable expiration date | **Yes** (sent with every request) | Auth session tokens (\`HttpOnly\`) |

---

### 15.3 Working with \`localStorage\`

\`localStorage\` stores values strictly as **strings**. Objects must be serialized to JSON:

\`\`\`javascript
const userSettings = {
  theme: "dark",
  fontSize: 16,
};

// Save to storage
localStorage.setItem("settings", JSON.stringify(userSettings));

// Read from storage
const saved = localStorage.getItem("settings");
const parsed = saved ? JSON.parse(saved) : null;

// Remove item or clear all
localStorage.removeItem("settings");
localStorage.clear();
\`\`\`

**Security Warning:** Never store sensitive credentials (e.g., access tokens, passwords, credit card numbers) in \`localStorage\` due to XSS vulnerability. Use \`HttpOnly\`, \`Secure\` cookies instead.

---

### 15.4 The Fetch API

\`\`\`javascript
async function fetchProducts() {
  try {
    const response = await fetch("https://api.example.com/products");

    // Fetch does NOT reject on HTTP 404 or 500! Must check response.ok
    if (!response.ok) {
      throw new Error(\`Network error: \${response.status}\`);
    }

    const products = await response.json();
    return products;
  } catch (error) {
    console.error("Fetch failed:", error.message);
    return [];
  }
}
\`\`\`

---

### 15.5 Request Cancellation with \`AbortController\`

\`\`\`javascript
const controller = new AbortController();

async function loadData() {
  try {
    const response = await fetch("https://api.example.com/large-data", {
      signal: controller.signal,
    });
    return await response.json();
  } catch (error) {
    if (error.name === "AbortError") {
      console.log("Request was successfully aborted");
    } else {
      console.error("Fetch error:", error);
    }
  }
}

// Cancel request after 2 seconds
setTimeout(() => controller.abort(), 2000);
\`\`\`

---

### 15.6 Practice Exercises

1. Build a persistent theme toggler (light/dark mode) backed by \`localStorage\`.
2. Save multi-step form data in \`sessionStorage\` so it survives page reloads within the same session.
3. Write a utility that aborts a \`fetch\` request if it takes longer than 3 seconds.
4. Implement a cache-first network helper using \`localStorage\`.

---

### 15.7 Module Recap

In this module, you learned:

- \`localStorage\` persists indefinitely; \`sessionStorage\` lasts for the active tab session.
- Client storage holds strings, requiring \`JSON.stringify()\` and \`JSON.parse()\`.
- \`fetch()\` only rejects on network failures, so you must verify \`response.ok\`.
- \`AbortController\` enables cancellation and request timeouts.`,
    quiz: [
      {
        q: "Does fetch() reject its promise on an HTTP 404 or 500 response?",
        options: [
          "Yes, it rejects automatically",
          "No, it resolves normally; you must check response.ok or response.status",
          "Only in Node.js",
          "Only on 500 errors",
        ],
        answer: 1,
        explanation:
          "fetch() resolves normally on HTTP error status codes; it only rejects on network failure or request abortion.",
      },
      {
        q: "When is sessionStorage cleared automatically?",
        options: [
          "Never",
          "When the user closes the browser tab or window",
          "After 1 hour",
          "When the device restarts",
        ],
        answer: 1,
        explanation: "sessionStorage data is scoped to the browser tab lifecycle and is cleared when the tab closes.",
      },
      {
        q: "Why should sensitive auth tokens avoid being stored in localStorage?",
        options: [
          "localStorage is too slow",
          "Any malicious script injected via an XSS flaw can read localStorage",
          "localStorage is encrypted by default",
          "It only holds 100 bytes",
        ],
        answer: 1,
        explanation:
          "localStorage is accessible to all client-side JavaScript on the origin, making it vulnerable to XSS token theft.",
      },
      {
        q: "What API is used to cancel an active in-flight fetch() request?",
        options: ["CancelToken", "AbortController", "stopFetch()", "clearTimeout()"],
        answer: 1,
        explanation: "AbortController and its signal property are the web standard for aborting asynchronous tasks.",
      },
      {
        q: "What data format does localStorage store values in?",
        options: ["Binary buffers", "Strings only", "Objects", "JSON natively"],
        answer: 1,
        explanation: "localStorage keys and values are stored exclusively as UTF-16 DOMStrings.",
      },
    ],
    drill: [
      "Persist an object into localStorage and read it back with JSON.parse.",
      "Fetch data from an API and check response.ok before parsing JSON.",
      "Abort a fetch request using AbortController after a timeout.",
      "Compare localStorage vs sessionStorage across tab lifecycles.",
      "Explain localStorage vs cookies in 60 seconds.",
    ],
  },
  {
    id: "js-m16",
    number: 16,
    title: "Module 16: Performance Optimization, Memory Leaks, and Common Traps",
    emoji: "🏎️",
    summary: "Module 16: Performance Optimization, Memory Leaks, and Common Traps",
    content: `## Module 16: Performance Optimization, Memory Leaks, and Common Traps

### 16.1 Module Overview

Writing high-performance JavaScript requires understanding browser rendering pipelines, memory management, garbage collection, and rate-limiting patterns like debouncing and throttling.

By the end of this module, you should be able to:

- Explain how Mark-and-Sweep garbage collection works.
- Identify and prevent common memory leaks.
- Implement and distinguish between debouncing and throttling.
- Avoid classic JavaScript traps and anti-patterns.

---

### 16.2 Garbage Collection: Mark-and-Sweep

JavaScript automatically frees memory when values are no longer **reachable** from the root (global object, active execution context, call stack variables).

**Algorithm**

1. The garbage collector starts at the roots.
2. It traverses and "marks" all referenced objects.
3. Any object that remains unmarked (unreachable) is "swept" and its memory reclaimed.

---

### 16.3 Common Causes of Memory Leaks

**1. Forgotten Timers and Intervals**

\`\`\`javascript
const timerId = setInterval(() => {
  // Retains references to outer variables forever if never cleared
}, 1000);
// Fix: clearInterval(timerId); when finished
\`\`\`

**2. Uncleared Event Listeners on Removed Elements**

Removing an element from the DOM while leaving active listeners or references in JavaScript prevents garbage collection.

**3. Accidental Global Variables**

\`\`\`javascript
function leak() {
  leakedData = "I become a global property on window";
}
\`\`\`

**4. Closures Retaining Unneeded Large Objects**

An inner function holding onto a large outer buffer prevents that buffer from being reclaimed as long as the closure is alive.

---

### 16.4 Debouncing versus Throttling

| Technique | Execution Timing | Best Use Cases |
|---|---|---|
| **Debouncing** | Executes **after** a period of inactivity (resets timer on each event) | Search inputs, auto-save, window resize end |
| **Throttling** | Executes at most **once every N milliseconds** | Scroll tracking, mousemove, continuous resize |

---

### 16.5 Implementing Debounce and Throttle

**Debounce Implementation**

\`\`\`javascript
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

const onSearchInput = debounce((query) => {
  console.log("Searching for:", query);
}, 300);
\`\`\`

**Throttle Implementation**

\`\`\`javascript
function throttle(func, limit) {
  let lastCall = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastCall >= limit) {
      lastCall = now;
      func.apply(this, args);
    }
  };
}

window.addEventListener(
  "scroll",
  throttle(() => {
    console.log("Scroll position updated");
  }, 200)
);
\`\`\`

---

### 16.6 Practice Exercises

1. Implement a search input that debounces API queries by 400ms.
2. Throttle a window scroll listener to update a reading progress bar every 100ms.
3. Profile memory usage in the Chrome DevTools Memory tab and identify detached DOM nodes.
4. Clean up active intervals and event listeners when tearing down a component.

---

### 16.7 Module Recap

In this module, you learned:

- Mark-and-Sweep garbage collection reclaims unreachable memory.
- Forgotten timers, uncleared listeners, and detached nodes cause memory leaks.
- Debouncing waits for activity to pause; throttling enforces a maximum execution frequency.`,
    quiz: [
      {
        q: "What is the primary difference between debouncing and throttling?",
        options: [
          "Debouncing runs continuously; throttling runs once",
          "Debouncing waits until activity pauses; throttling limits execution to once per fixed interval",
          "Debouncing is for backend only",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "Debounce delays execution until events stop firing; throttle limits execution rate to fixed intervals.",
      },
      {
        q: "Which garbage collection algorithm do modern JavaScript engines use?",
        options: ["Reference Counting only", "Mark-and-Sweep", "Manual deallocation", "Stack unwinding"],
        answer: 1,
        explanation:
          "Modern engines use Mark-and-Sweep to detect and collect unreachable objects, including cyclic references.",
      },
      {
        q: "Which of the following causes memory leaks in client-side JavaScript?",
        options: [
          "Uncleaned setInterval timers",
          "Using const instead of let",
          "Using arrow functions",
          "Array destructuring",
        ],
        answer: 0,
        explanation:
          "Active setInterval calls retain references in memory indefinitely if not stopped via clearInterval.",
      },
      {
        q: "What is the best use case for debouncing?",
        options: [
          "Continuous scroll progress tracking",
          "Search input field with autocomplete API calls",
          "Game animation loop",
          "Mouse position tracking at 60fps",
        ],
        answer: 1,
        explanation: "Debouncing ensures the search API is only called once the user finishes typing.",
      },
      {
        q: "What is a detached DOM node memory leak?",
        options: [
          "A DOM node with no CSS",
          "A DOM element removed from the document tree but still referenced by a JavaScript variable",
          "An empty <div> tag",
          "A hidden element",
        ],
        answer: 1,
        explanation:
          "If an element is removed from the DOM but referenced in JavaScript, the garbage collector cannot free it.",
      },
    ],
    drill: [
      "Implement a reusable debounce function from memory.",
      "Implement a reusable throttle function from memory.",
      "Clear a running interval on component unmount.",
      "Inspect memory snapshots in Chrome DevTools.",
      "Explain debounce versus throttle in 60 seconds.",
    ],
  },
  {
    id: "js-m17",
    number: 17,
    title: "Module 17: JavaScript Interview Questions – Part 1 (Q1–Q25)",
    emoji: "❓",
    summary: "Module 17: JavaScript Interview Questions – Part 1 (Q1–Q25)",
    content: `## Module 17: JavaScript Interview Questions – Part 1 (Q1–Q25)

### 17.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is JavaScript?

JavaScript is a high-level, dynamically typed, prototype-based language with first-class functions and garbage collection. It is the language of the modern web, running in browsers and on servers via Node.js.

**Interview-ready answer**

JavaScript is an interpreted/JIT-compiled, single-threaded, dynamically typed language that supports event-driven, functional, and object-oriented paradigms. It handles asynchronous operations through an event loop and non-blocking I/O.

---

### Q2. What is the difference between var, let, and const?

\`var\` is function-scoped, can be redeclared, and is hoisted with an initial value of \`undefined\`.

\`let\` and \`const\` are block-scoped, cannot be redeclared in the same scope, and are hoisted without initialization (residing in the Temporal Dead Zone until declared).

\`const\` bindings cannot be reassigned, whereas \`let\` bindings can.

---

### Q3. What is hoisting?

Hoisting is the behavior where the JavaScript engine registers variable and function declarations in memory during the compile phase before executing code.

\`var\` variables are hoisted and initialized to \`undefined\`. \`let\` and \`const\` are hoisted but remain uninitialized in the Temporal Dead Zone. Function declarations are hoisted with their complete function bodies.

---

### Q4. What is the Temporal Dead Zone (TDZ)?

The Temporal Dead Zone is the period between entering a block scope and the physical evaluation of a \`let\` or \`const\` declaration line. Accessing the variable during this window throws a \`ReferenceError\`.

---

### Q5. What is the difference between == and ===?

\`==\` (loose equality) compares values after applying implicit type coercion.

\`===\` (strict equality) compares values and types directly without coercion. Always use \`===\` to prevent unexpected type conversions.

---

### Q6. What are truthy and falsy values?

There are 8 falsy values in JavaScript: \`false\`, \`0\`, \`-0\`, \`0n\`, \`""\`, \`null\`, \`undefined\`, and \`NaN\`. All other values (including empty arrays \`[]\` and empty objects \`{}\`) are truthy.

---

### Q7. What is the difference between null and undefined?

\`undefined\` indicates a variable has been declared but not yet assigned a value, or a function returns no value by default. \`null\` represents an intentional assignment indicating the absence of an object or value.

---

### Q8. What is a closure?

A closure is a function bundled with references to its surrounding lexical environment. It allows an inner function to access variables from its outer enclosing scope even after the outer function has returned.

---

### Q9. Give a practical use case for closures.

Encapsulating private state (e.g., bank account balance, private counters), function factories (multiplier functions), memoization caches, and event handler configuration.

---

### Q10. What is the difference between function declarations and function expressions?

Function declarations are hoisted with their full implementation, so they can be invoked before their definition in source code. Function expressions are bound to variables and are available only after the assignment line executes.

---

### Q11. What is an arrow function?

An arrow function is a concise syntax for writing functions introduced in ES6. Arrow functions:
1. Do not bind their own \`this\` (they inherit \`this\` lexically).
2. Do not have an \`arguments\` object.
3. Cannot be used as constructor functions with \`new\`.

---

### Q12. What is the difference between regular functions and arrow functions?

Regular functions bind \`this\` dynamically based on how they are called and support the \`arguments\` object and \`new\`. Arrow functions resolve \`this\` lexically from where they are defined and cannot be used as constructors.

---

### Q13. What is this in JavaScript?

\`this\` refers to the context in which a function is executed. Its value depends on how the function is invoked: default global binding, implicit object method binding, explicit binding (\`call\`, \`apply\`, \`bind\`), \`new\` constructor instantiation, or lexical inheritance via arrow functions.

---

### Q14. What is the difference between call(), apply(), and bind()?

- \`call(thisArg, arg1, arg2)\`: Invokes immediately with arguments passed individually.
- \`apply(thisArg, [argsArray])\`: Invokes immediately with arguments passed as an array.
- \`bind(thisArg, arg1, arg2)\`: Returns a **new function** with \`this\` permanently bound.

---

### Q15. What is a prototype?

A prototype is an object from which other objects inherit properties and methods. Every JavaScript object has an internal prototype link that forms the prototype chain.

---

### Q16. What is prototypal inheritance?

Prototypal inheritance is a model where objects inherit directly from other objects via prototype links, rather than classes generating instances from blueprints.

---

### Q17. What is the difference between __proto__ and prototype?

\`prototype\` is a property on constructor functions and classes used to build the prototype for new instances. \`__proto__\` is the internal link on an instance pointing to its actual prototype object.

---

### Q18. What is event delegation?

Event delegation is attaching a single event listener to a parent element to handle events on current or future child elements by leveraging event bubbling.

---

### Q19. What is event bubbling?

Event bubbling is the propagation phase where an event triggers on the innermost target element and then bubbles upward through its ancestors to the root document.

---

### Q20. What is event capturing?

Event capturing is the initial phase where an event travels downward from the root document down to the target element before bubbling begins.

---

### Q21. What is the DOM?

The Document Object Model is an in-memory, tree-structured object representation of an HTML document that JavaScript can inspect, traverse, and mutate.

---

### Q22. What is the difference between textContent and innerHTML?

\`textContent\` sets or retrieves literal text content safely. \`innerHTML\` parses strings as HTML tags, which can introduce Cross-Site Scripting (XSS) vulnerabilities if used with unsanitized user input.

---

### Q23. What is asynchronous JavaScript?

Asynchronous JavaScript allows long-running tasks (network requests, timers, I/O) to run in the background without blocking the single main thread.

---

### Q24. What is the event loop?

The event loop monitors the Call Stack and task queues. When the Call Stack is empty, it drains the Microtask Queue and then processes the next task from the Macrotask Queue.

---

### Q25. What is the difference between microtasks and macrotasks?

Microtasks (Promise callbacks, \`queueMicrotask\`) have higher priority and are completely drained whenever the Call Stack clears, before any macrotasks (\`setTimeout\`, \`setInterval\`, I/O) are processed.

---

### 17.2 Part 1 Recap

You have completed the first 25 core JavaScript interview questions, covering variables, scope, closures, \`this\`, prototypes, the DOM, and the basics of asynchronous execution. Continue to Part 2 for Promises, async/await, storage, performance, and architecture questions.`,
    quiz: [
      {
        q: "What does function hoisting allow?",
        options: [
          "Calling a function declaration before its line of definition",
          "Running functions in parallel",
          "Converting functions into objects",
          "Automating garbage collection",
        ],
        answer: 0,
        explanation: "Function declarations are hoisted with their bodies, allowing invocation before definition.",
      },
      {
        q: "Which invocation method accepts arguments as an array?",
        options: ["call()", "apply()", "bind()", "new()"],
        answer: 1,
        explanation: "apply() accepts arguments as an array-like collection.",
      },
      {
        q: "Can an arrow function be used as a constructor with 'new'?",
        options: [
          "Yes, always",
          "No, it throws a TypeError because it lacks a [[Construct]] internal method",
          "Only in Node.js",
          "Only with TypeScript",
        ],
        answer: 1,
        explanation: "Arrow functions cannot be invoked with new and throw a TypeError.",
      },
      {
        q: "What does event delegation leverage to handle child events?",
        options: ["Event capturing only", "Event bubbling", "CSS specificity", "Web Workers"],
        answer: 1,
        explanation: "Event delegation works because events bubble up to common ancestor listeners.",
      },
      {
        q: "What is the priority order of the event loop?",
        options: [
          "Macrotasks -> Microtasks -> Call Stack",
          "Call Stack (Sync) -> Microtasks -> Macrotask",
          "Timers -> Call Stack -> Promises",
          "Random",
        ],
        answer: 1,
        explanation: "Synchronous code runs first, then all microtasks drain, then the next macrotask runs.",
      },
    ],
    drill: [
      "Explain the difference between let, const, and var aloud in 60 seconds.",
      "Write a closure providing private state from memory.",
      "Explain how 'this' is resolved in arrow functions vs regular functions.",
      "Diagram the Event Loop on paper.",
      "Review Low-confidence questions from Q1–Q25.",
    ],
  },
  {
    id: "js-m18",
    number: 18,
    title: "Module 18: JavaScript Interview Questions – Part 2 (Q26–Q50)",
    emoji: "🏆",
    summary: "Module 18: JavaScript Interview Questions – Part 2 (Q26–Q50)",
    content: `## Module 18: JavaScript Interview Questions – Part 2 (Q26–Q50)

### 18.1 Overview

Part 2 covers Promises, async/await, performance optimization, browser storage, security, and architectural questions.

---

### Q26. What is a Promise?

A Promise is an object representing the eventual completion or failure of an asynchronous operation, existing in one of three states: \`pending\`, \`fulfilled\`, or \`rejected\`.

---

### Q27. What is async/await?

\`async/await\` is syntactic sugar over Promises. An \`async\` function always returns a Promise, and \`await\` pauses execution of the async function until the promise settles, without blocking the main browser thread.

---

### Q28. How do you handle errors in async/await?

Wrap asynchronous calls in a standard \`try...catch\` block:

\`\`\`javascript
try {
  const data = await fetchUser();
} catch (error) {
  console.error("Caught error:", error.message);
}
\`\`\`

---

### Q29. What is the difference between sequential and parallel await?

Sequential await executes requests one after another, waiting for each to finish. Parallel await initiates requests simultaneously using \`Promise.all()\` or \`Promise.allSettled()\`, reducing total execution time.

---

### Q30. What is Promise.all()?

\`Promise.all()\` takes an iterable of promises and resolves when all resolve, or rejects immediately as soon as **any** promise rejects (fail-fast).

---

### Q31. Compare Promise.all, allSettled, race, and any.

- \`all\`: All must resolve; rejects immediately if one fails.
- \`allSettled\`: Waits for all to finish; returns an array of individual outcomes.
- \`race\`: Settles as soon as the first promise settles (resolve or reject).
- \`any\`: Resolves with the first **fulfilled** promise; rejects only if all reject.

---

### Q32. What is callback hell and how is it solved?

Callback hell is deeply nested callbacks resulting in unreadable "pyramid of doom" code. It is solved using Promises and \`async/await\`.

---

### Q33. What is debouncing?

Debouncing delays a function call until a specified period of inactivity has elapsed since the last event. It is commonly used for search inputs and resize listeners.

---

### Q34. What is throttling?

Throttling enforces a maximum execution frequency, ensuring a function runs at most once per specified time interval. It is commonly used for scroll and mousemove handlers.

---

### Q35. What is the difference between debounce and throttle?

Debounce runs **after** activity pauses. Throttle runs at regular intervals **during** continuous activity.

---

### Q36. What is a memory leak in JavaScript?

A memory leak occurs when objects are no longer needed by an application but remain reachable from the root, preventing the garbage collector from reclaiming their memory.

---

### Q37. What is Mark-and-Sweep garbage collection?

An algorithm that starts from root objects, traverses all reachable references, marks them as active, and sweeps unmarked (unreachable) objects from memory.

---

### Q38. What is the difference between shallow copy and deep copy?

A shallow copy duplicates only the top-level container, sharing references to nested objects. A deep copy recursively duplicates both outer and all nested objects (e.g., using \`structuredClone()\`).

---

### Q39. What is destructuring?

A syntax that unpacks values from arrays or properties from objects directly into distinct variables.

---

### Q40. What are spread and rest operators?

Spread (\`...\`) expands an iterable or object into individual elements. Rest (\`...\`) collects multiple arguments or remaining elements into an array.

---

### Q41. What is optional chaining (?.)?

A safe access operator that returns \`undefined\` instead of throwing a \`TypeError\` if an intermediate property is \`null\` or \`undefined\`.

---

### Q42. What is nullish coalescing (??)?

An operator that returns the right-hand operand only when the left-hand operand is \`null\` or \`undefined\`, preserving falsy values like \`0\`, \`false\`, and \`""\`.

---

### Q43. What is the difference between for...of and for...in?

\`for...of\` iterates over the **values** of an iterable (Arrays, Sets, Maps). \`for...in\` iterates over the **enumerable keys** of an object and its prototype chain.

---

### Q44. What is the difference between slice() and splice()?

\`slice()\` returns a new shallow copy of a portion of an array without mutating the original. \`splice()\` modifies the original array by adding, removing, or replacing elements.

---

### Q45. What is the difference between map() and forEach()?

\`map()\` transforms elements and returns a **new array**. \`forEach()\` executes a function for side effects and returns \`undefined\`.

---

### Q46. What is reduce()?

An array method that executes an accumulator function on each element to reduce an array to a single output value (number, object, array).

---

### Q47. Compare localStorage, sessionStorage, and cookies.

\`localStorage\` persists indefinitely (~5–10MB). \`sessionStorage\` clears when the tab closes (~5MB). Cookies have smaller capacity (~4KB), can be set with expiration dates, and are sent with HTTP requests.

---

### Q48. What is Cross-Site Scripting (XSS)?

A vulnerability where attackers inject malicious scripts into a web application. Prevent it by sanitizing input, using \`textContent\` instead of \`innerHTML\`, and setting a Content Security Policy (CSP).

---

### Q49. What is Cross-Origin Resource Sharing (CORS)?

A browser security mechanism that restricts cross-origin HTTP requests unless the server explicitly includes headers like \`Access-Control-Allow-Origin\`.

---

### Q50. How should you explain JavaScript on your resume in an interview?

**Weak answer**

"I know JavaScript."

**Strong answer**

"I use modern JavaScript (ES6+) for interactive frontend engineering and Node.js backend development. I understand execution contexts, closures, prototypes, asynchronous patterns with async/await, and the event loop. I optimize client-side performance using debouncing, throttling, and event delegation, and I handle client storage and secure API integration."

---

### 18.2 Part 2 Recap

You have completed all 50 JavaScript interview questions, covering the language from core syntax to runtime internals, asynchronous architecture, and performance optimization. Proceed to Module 19 for revision sheets, common traps, resume checklists, and project blueprints.`,
    quiz: [
      {
        q: "What does Promise.allSettled() return?",
        options: [
          "An array of resolved values only",
          "An array of objects describing the outcome of each promise ({ status, value/reason })",
          "A single merged string",
          "A rejected error",
        ],
        answer: 1,
        explanation: "Promise.allSettled returns an array of status objects for all input promises.",
      },
      {
        q: "What operator should be used if 0 and empty strings are valid values?",
        options: ["||", "??", "&&", "?."],
        answer: 1,
        explanation: "?? checks only for null or undefined, preserving 0 and empty strings.",
      },
      {
        q: "What is the key difference between map() and forEach()?",
        options: [
          "map returns a new array; forEach returns undefined",
          "forEach is faster",
          "map mutates the array; forEach does not",
          "There is no difference",
        ],
        answer: 0,
        explanation: "map transforms and returns a new array; forEach returns undefined.",
      },
      {
        q: "Does slice() modify the original array?",
        options: [
          "Yes, always",
          "No, it returns a shallow copy of a portion of the array",
          "Only in strict mode",
          "Only on numeric arrays",
        ],
        answer: 1,
        explanation: "slice is non-mutating; splice modifies the array in place.",
      },
      {
        q: "Which browser storage sends its data with every matching HTTP request?",
        options: ["localStorage", "sessionStorage", "Cookies", "IndexedDB"],
        answer: 2,
        explanation: "Cookies matching domain and path settings are sent automatically in HTTP request headers.",
      },
    ],
    drill: [
      "Implement a debounce function from memory.",
      "Compare Promise.all vs Promise.allSettled with a rejected promise.",
      "Differentiate slice vs splice in code.",
      "Deliver your 60-second JavaScript resume pitch out loud.",
      "Conduct a mock interview on Questions Q26–Q50.",
    ],
  },
  {
    id: "js-m19",
    number: 19,
    title: "Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "📋",
    summary: "Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 19: Quick Revision, Common Traps, Resume Checklist, and Projects

### 19.1 Module Overview

This final module consolidates your JavaScript knowledge into a quick revision reference, highlights the 7 most common traps that fail interviews, outlines a 4-level resume readiness checklist, and provides project blueprints you can build and defend.

---

### 19.2 Learning Map

\`\`\`text
JavaScript Fundamentals & Execution
   ↓
Variables, Scope & Temporal Dead Zone
   ↓
Data Types, Coercion & Equality
   ↓
Operators, Control Flow & Loops
   ↓
Functions, Closures & Encapsulation
   ↓
Objects, 'this' & Explicit Binding
   ↓
Prototypes & Prototypal Inheritance
   ↓
Arrays & Higher-Order Methods
   ↓
Modern ES6+ Syntax & Modules
   ↓
DOM Manipulation & Event Delegation
   ↓
Asynchronous JS, Promises & async/await
   ↓
Event Loop, Microtasks & Macrotasks
   ↓
Error Handling & Web APIs
   ↓
Performance, Debouncing & Memory
   ↓
50 Interview Questions Mastery
\`\`\`

---

### 19.3 Quick Revision Sheet

**\`var\` vs \`let\` vs \`const\`**

- \`var\`: Function scope, hoisted and initialized to \`undefined\`, re-declarable. Avoid.
- \`let\`: Block scope, hoisted in TDZ, reassignable. Use when reassignment is needed.
- \`const\`: Block scope, hoisted in TDZ, cannot be reassigned. Default choice.

**Array Methods at a Glance**

- **Pure / Non-Mutating**: \`map()\`, \`filter()\`, \`reduce()\`, \`slice()\`, \`concat()\`, \`flat()\`
- **Mutating**: \`push()\`, \`pop()\`, \`shift()\`, \`unshift()\`, \`splice()\`, \`sort()\`, \`reverse()\`

**Event Loop Sequence**

1. Execute all synchronous code on the Call Stack.
2. Drain the entire Microtask Queue (Promises, \`queueMicrotask\`).
3. Render DOM updates if scheduled.
4. Process one task from the Macrotask Queue (\`setTimeout\`, I/O).
5. Repeat.

---

### 19.4 The 7 Common JavaScript Traps

**Trap 1: Losing \`this\` in Callbacks**

\`\`\`javascript
// Bad: 'this' is lost inside regular function
setTimeout(function () { console.log(this.name); }, 100);

// Fix: Use an arrow function to preserve lexical this
setTimeout(() => { console.log(this.name); }, 100);
\`\`\`

**Trap 2: \`var\` in Asynchronous Loops**

\`\`\`javascript
// Bad: Prints 3, 3, 3 because var is function-scoped
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

// Fix: Use block-scoped let to bind i per iteration (prints 0, 1, 2)
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
\`\`\`

**Trap 3: Numeric \`sort()\` without a Comparator**

\`\`\`javascript
// Bad: [10, 2, 33].sort() evaluates as strings: [10, 2, 33]
// Fix: Always provide a numeric comparator:
[10, 2, 33].sort((a, b) => a - b); // [2, 10, 33]
\`\`\`

**Trap 4: Using \`innerHTML\` with Untrusted Input**

\`\`\`javascript
// Bad: Open to XSS attacks
element.innerHTML = userInput;

// Fix: Safe text insertion
element.textContent = userInput;
\`\`\`

**Trap 5: Assuming \`await\` Blocks the Entire Runtime**

\`await\` pauses only the enclosing \`async\` function, yielding control back to the event loop so other tasks and UI rendering continue normally.

**Trap 6: Using \`||\` when \`0\` or \`""\` is Valid**

\`\`\`javascript
const quantity = 0;
const finalQty = quantity || 1; // Evaluates to 1!

// Fix: Use nullish coalescing:
const correctQty = quantity ?? 1; // Evaluates to 0
\`\`\`

**Trap 7: Forgetting to Clear Timers**

Always save timer IDs and call \`clearInterval(id)\` or \`clearTimeout(id)\` when components unmount to prevent memory leaks.

---

### 19.5 Resume Readiness Checklist

**Level 1: Familiar**

- Variables, operators, conditionals, and loops.
- Arrays, strings, and plain objects.
- Functions and basic DOM element selection.
- Basic event listeners.

**Level 2: Working Knowledge**

- Scope, hoisting, and closures.
- Arrow functions, destructuring, spread/rest, and template literals.
- Higher-order array methods: \`map\`, \`filter\`, \`reduce\`, \`find\`.
- Promises, \`async/await\`, and \`fetch()\`.
- Event handling and form validation.

**Level 3: Proficient (Resume-Ready)**

- Event loop, microtask vs macrotask execution order.
- Prototypes and prototypal inheritance.
- Debouncing and throttling implementations.
- Identifying and fixing memory leaks.
- Client storage strategies and security considerations (XSS, CORS).
- End-to-end frontend or full-stack application development.

**Level 4: Interview-Validated**

- Score 80%+ on JavaScript assessments.
- Confidently explain closures, prototypes, and the event loop verbally.
- Solve medium-difficulty algorithmic tasks using idiomatic JavaScript.
- Defend architecture and performance decisions in technical mock interviews.

---

### 19.6 Recommended Portfolio Project: Interactive To-Do List

**Key Features**

1. Add, edit, and delete tasks.
2. Mark tasks as completed with visual indicators.
3. Filter tasks: All, Active, Completed.
4. Persist task state in \`localStorage\`.
5. Event delegation on the parent list container.

**Concepts Demonstrated**

- DOM manipulation and dynamic element rendering.
- Event delegation on parent containers.
- Clean state updates using immutable array methods (\`map\`, \`filter\`).
- Serialization with \`localStorage\` and JSON.
- Separation of concerns between state and UI rendering.

**Resume Bullet Example**

> Built a responsive, accessible JavaScript task management application featuring dynamic DOM rendering, event delegation, client-side persistence via localStorage, and category filtering.

---

### 19.7 Final Study Plan

1. Review Modules 1–8 and test all code examples in a browser console or Node.js.
2. Review Modules 9–13, focusing on modern syntax, the DOM, Promises, and the Event Loop.
3. Review Modules 14–16 for debugging, storage, and performance optimization.
4. Practice answering all 50 interview questions in Modules 17–18 out loud without notes.
5. Build the To-Do List project and practice explaining its architecture.

---

### 19.8 Module Recap

In this module, you reviewed:

- A quick revision reference for variables, array methods, and the event loop.
- The 7 most common JavaScript traps and how to avoid them.
- A 4-level resume readiness assessment.
- Architecture and resume talking points for an interactive portfolio project.`,
    quiz: [
      {
        q: "Why does for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); } print 3 three times?",
        options: [
          "var is block-scoped",
          "var is function-scoped, so all callbacks share the single closure-bound variable i after the loop finishes",
          "setTimeout has a bug",
          "Arrow functions cannot read i",
        ],
        answer: 1,
        explanation:
          "var creates a single variable for the entire loop, which reaches 3 before any setTimeout callback runs.",
      },
      {
        q: "What is the recommended fix for the loop timer trap?",
        options: [
          "Replace var with let",
          "Use while loops instead",
          "Increase the timer to 1000ms",
          "Remove setTimeout",
        ],
        answer: 0,
        explanation: "let binds a fresh variable i to each loop iteration.",
      },
      {
        q: "What comparator must be passed to sort() for correct ascending numeric order?",
        options: ["(a, b) => a - b", "(a, b) => a + b", "(a, b) => a === b", "No comparator needed"],
        answer: 0,
        explanation:
          "(a, b) => a - b subtracts b from a, returning negative, zero, or positive for correct numerical ordering.",
      },
      {
        q: "Which property access protects against XSS when inserting user input into the DOM?",
        options: ["innerHTML", "outerHTML", "textContent", "document.write"],
        answer: 2,
        explanation: "textContent treats all input as literal text, preventing script injection.",
      },
      {
        q: "What should always be done with intervals before removing components?",
        options: [
          "Set them to null",
          "Call clearInterval(intervalId) to prevent memory leaks",
          "Reload the page",
          "Run a while loop",
        ],
        answer: 1,
        explanation: "Calling clearInterval stops the background timer and allows referenced memory to be reclaimed.",
      },
    ],
    drill: [
      "Fix the var loop timer bug using let.",
      "Sort an array of numbers correctly using a comparator.",
      "Implement the To-Do application with event delegation.",
      "Review and verify all 7 traps in code.",
      "Deliver your 60-second JavaScript resume pitch out loud.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const javascriptLearningModules = javascriptCourseModules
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

export const javascriptQaParts = javascriptCourseModules
  .filter((m) => m.number === 17 || m.number === 18)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:17|18)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `js-q${match[1]}`,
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

export const javascriptInterviewQuestions = javascriptQaParts.flatMap((part) => part.questions);

// Backward compatibility alias exports
export const jsCourseModules = javascriptCourseModules;
export const jsLearningModules = javascriptLearningModules;
export const jsQaParts = javascriptQaParts;
export const jsInterviewQuestions = javascriptInterviewQuestions;

// Catalog representation; the JavaScript workspace also retains quizzes and drills above.
export const javascriptCourse = {
  slug: "javascript",
  name: "JavaScript",
  category: "Programming languages",
  modules: javascriptLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: javascriptInterviewQuestions.map(({ number, title, content }) => ({
    number,
    question: title,
    answer: content,
  })),
};

export const jsCourse = javascriptCourse;
