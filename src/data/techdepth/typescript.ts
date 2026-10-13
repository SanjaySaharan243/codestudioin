// Independent TechDepth TypeScript content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const typescriptCourseModules: CourseModule[] = [
  {
    id: "ts-m1",
    number: 1,
    title: "Module 1: TypeScript Fundamentals, Tooling, and tsconfig",
    emoji: "🔷",
    summary: "Module 1: TypeScript Fundamentals, Tooling, and tsconfig",
    content: `## Module 1 – TypeScript Fundamentals, Tooling, and tsconfig

### 1.1 Module Overview

TypeScript is a strongly typed superset of JavaScript developed by Microsoft. It adds optional static types, interfaces, generics, enums, and advanced type-level capabilities to JavaScript, compiling down to clean, idiomatic JavaScript that executes anywhere JavaScript runs.

By the end of this module, you should be able to:

- Explain what TypeScript is and how it differs from JavaScript.
- Understand the compilation pipeline and type erasure.
- Initialize, configure, and compile a project with \`tsconfig.json\`.
- Configure strict compiler flags (\`strict: true\`, \`noImplicitAny\`, \`strictNullChecks\`).

---

### 1.2 The TypeScript Mental Model

TypeScript code does not run directly in browsers or standard Node.js runtimes. It is type-checked and compiled to JavaScript:

\`\`\`text
TypeScript code (.ts / .tsx)
        ↓
Type checking during development & build (tsc)
        ↓
Type Erasure (types, interfaces, and annotations are completely removed)
        ↓
Plain JavaScript code (.js)
        ↓
Runs in Browser or Node.js / Bun / Deno
\`\`\`

**Key Insight:** TypeScript types exist purely at compile time. They add zero runtime overhead and do **not** perform runtime data validation by themselves.

---

### 1.3 First TypeScript Program

\`\`\`typescript
const platform: string = "CodeStudio";
const students: number = 12000;
const isLive: boolean = true;

console.log(platform, students, isLive);
\`\`\`

---

### 1.4 Installation and Setup

\`\`\`bash
# Initialize npm project
npm init -y

# Install TypeScript as a development dependency
npm install --save-dev typescript

# Generate initial tsconfig.json
npx tsc --init

# Compile project
npx tsc

# Compile with watch mode
npx tsc --watch
\`\`\`

---

### 1.5 Essential \`tsconfig.json\` Configuration

\`\`\`json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"]
}
\`\`\`

**Core Compiler Options Explained**

| Option | Purpose |
|---|---|
| \`strict: true\` | Enables the full suite of strict type-checking behaviors |
| \`noImplicitAny: true\` | Throws errors on expressions and declarations with implied \`any\` type |
| \`strictNullChecks: true\` | Forces explicit handling of \`null\` and \`undefined\` |
| \`target\` | Determines the ECMAScript JavaScript output target version |
| \`moduleResolution\` | Configures how TypeScript resolves module specifiers (\`Bundler\`, \`NodeNext\`) |
| \`outDir\` | Destination directory for emitted JavaScript files |

---

### 1.6 Practice Exercises

1. Initialize a new TypeScript project with \`npx tsc --init\` and enable \`strict: true\`.
2. Inspect the emitted JavaScript output of a TypeScript file and verify type erasure.
3. Observe how \`noImplicitAny: true\` prevents untyped function arguments.
4. Set up an \`src/\` and \`dist/\` compilation pipeline with watch mode.

---

### 1.7 Module Recap

In this module, you learned:

- TypeScript adds development-time static typing to JavaScript.
- Types are erased during compilation, adding zero runtime performance overhead.
- How to set up and manage modern compiler options inside \`tsconfig.json\`.`,
    quiz: [
      {
        q: "What happens to TypeScript type annotations during compilation?",
        options: [
          "They are converted to runtime typeof checks",
          "They are erased completely, leaving plain JavaScript",
          "They are packed into WebAssembly",
          "They run as polyfills",
        ],
        answer: 1,
        explanation:
          "TypeScript performs type erasure during compilation, producing clean JavaScript without any type annotations.",
      },
      {
        q: "What does enabling 'strictNullChecks: true' enforce in tsconfig.json?",
        options: [
          "Disables all null values entirely",
          "Requires explicit handling of possible null and undefined values",
          "Converts null to undefined automatically",
          "Disables optional chaining",
        ],
        answer: 1,
        explanation:
          "With strictNullChecks enabled, null and undefined are not automatically permitted in other types.",
      },
      {
        q: "Which command generates an initial tsconfig.json file in a project?",
        options: ["tsc --new", "npx tsc --init", "npm ts-init", "typescript create"],
        answer: 1,
        explanation: "'npx tsc --init' initializes a tsconfig.json file with default options.",
      },
      {
        q: "Do TypeScript types validate external API responses at runtime by default?",
        options: [
          "Yes, TypeScript validates all incoming JSON",
          "No, TypeScript types are compile-time only and do not validate runtime network data",
          "Only in strict mode",
          "Only with Node.js",
        ],
        answer: 1,
        explanation:
          "TypeScript types exist only during compilation; runtime data from external APIs requires schema validation tools like Zod.",
      },
      {
        q: "What compiler option reports an error whenever TypeScript cannot infer a type and defaults to any?",
        options: ["allowAny: false", "noImplicitAny: true", "strictTypes: true", "checkAny: true"],
        answer: 1,
        explanation: "'noImplicitAny: true' raises compile-time errors on unannotated expressions inferred as any.",
      },
    ],
    drill: [
      "Initialize a TypeScript project with npx tsc --init and configure strict mode.",
      "Compile a file using npx tsc and verify that emitted .js files have no types.",
      "Observe the compilation error triggered by an unannotated function parameter under noImplicitAny.",
      "Run npx tsc --watch to test automatic rebuilds on file change.",
      "Explain type erasure in 60 seconds.",
    ],
  },
  {
    id: "ts-m2",
    number: 2,
    title: "Module 2: Basic Types, Type Inference, 'unknown', and 'never'",
    emoji: "🎯",
    summary: "Module 2: Basic Types, Type Inference, 'unknown', and 'never'",
    content: `## Module 2: Basic Types, Type Inference, 'unknown', and 'never'

### 2.1 Module Overview

TypeScript mirrors JavaScript's primitive types while introducing essential type-system constructs: intelligent type inference, the safe \`unknown\` type, \`void\` for functions without return values, and the \`never\` type for unreachable branches.

By the end of this module, you should be able to:

- Annotate primitives: \`string\`, \`number\`, \`boolean\`, \`symbol\`, \`bigint\`.
- Rely on automatic type inference without unnecessary over-annotation.
- Contrast \`any\` with \`unknown\`.
- Use \`void\` and \`never\` appropriately.

---

### 2.2 Primitive Types and Type Inference

\`\`\`typescript
let name: string = "Sanjay";
let age: number = 21;
let isActive: boolean = true;
let uniqueId: symbol = Symbol("id");
let bigNumber: bigint = 100n;
let nothing: undefined = undefined;
let empty: null = null;
\`\`\`

**Type Inference**

TypeScript automatically infers types from assigned values. Explicit annotations on simple declarations are redundant:

\`\`\`typescript
// Redundant:
const username: string = "Sanjay";

// Idiomatic:
const username = "Sanjay"; // Inferred as string
const score = 95;          // Inferred as number
const isReady = true;      // Inferred as boolean
\`\`\`

---

### 2.3 \`any\` versus \`unknown\`

- **\`any\`**: Completely disables type checking. Allows arbitrary property accesses and method calls without compile-time verification. Can silently propagate bugs.
- **\`unknown\`**: The type-safe counterpart to \`any\`. You can assign any value to an \`unknown\` variable, but TypeScript prevents you from performing operations on it until you **narrow** its type via runtime checks.

\`\`\`typescript
// Unsafe 'any'
let badVal: any = "CodeStudio";
badVal.nonExistentMethod(); // Compiles without error, crashes at runtime!

// Safe 'unknown'
function processValue(val: unknown) {
  // val.toUpperCase(); // Error: Object is of type 'unknown'

  if (typeof val === "string") {
    console.log(val.toUpperCase()); // Narrowed to string
  } else if (typeof val === "number") {
    console.log(val.toFixed(2));    // Narrowed to number
  }
}
\`\`\`

---

### 2.4 \`void\` versus \`never\`

- **\`void\`**: Indicates that a function does not return a useful value (returns \`undefined\`).
- **\`never\`**: Represents values that can **never** occur. Used for functions that always throw an exception, functions with infinite loops, or exhaustive switch default checks.

\`\`\`typescript
function logMessage(message: string): void {
  console.log(message);
}

function throwError(message: string): never {
  throw new Error(message);
}
\`\`\`

---

### 2.5 Practice Exercises

1. Declare variables using primitive types and inspect inferred types in your editor.
2. Refactor a function accepting \`any\` to accept \`unknown\` with \`typeof\` narrowing.
3. Write a function returning \`never\` that handles an unreachable error condition.
4. Verify why callers should not use return values from functions returning \`void\`.

---

### 2.6 Module Recap

In this module, you learned:

- TypeScript infers primitive types automatically.
- \`unknown\` enforces type safety by requiring narrowing, whereas \`any\` disables checks.
- \`void\` indicates no return value; \`never\` represents impossible/unreachable states.`,
    quiz: [
      {
        q: "What is the primary difference between any and unknown?",
        options: [
          "any requires narrowing; unknown does not",
          "unknown requires narrowing before usage; any disables all type checking",
          "unknown is only for strings",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "unknown allows assigning any value but enforces type narrowing before any properties or methods can be accessed.",
      },
      {
        q: "What return type describes a function that throws an error every time it is called?",
        options: ["void", "never", "null", "undefined"],
        answer: 1,
        explanation:
          "Functions that never return a value normally (e.g., always throwing an exception) have return type never.",
      },
      {
        q: "Should obvious variable initializations like 'const name: string = \"Sanjay\";' be annotated explicitly?",
        options: [
          "Yes, explicit types are always required",
          "No, idiomatic TypeScript relies on type inference for simple variable assignments",
          "Only in strict mode",
          "Only for global variables",
        ],
        answer: 1,
        explanation:
          "TypeScript infers literal and primitive assignments automatically, so redundant annotations should generally be avoided.",
      },
      {
        q: "What value does a function with return type void actually return at JavaScript runtime?",
        options: ["null", "undefined", "0", "false"],
        answer: 1,
        explanation: "In JavaScript, functions without an explicit return statement return undefined.",
      },
      {
        q: "Can you assign a variable of type unknown directly to a variable of type string without a type guard?",
        options: [
          "Yes, unknown allows all assignments",
          "No, unknown must be narrowed or asserted before assignment to a specific type",
          "Only if string is optional",
          "Only with Node.js",
        ],
        answer: 1,
        explanation:
          "TypeScript blocks assigning unknown to specific types without prior type narrowing or explicit casting.",
      },
    ],
    drill: [
      "Write a function accepting unknown and narrow it using typeof checks.",
      "Create a function returning never by throwing a custom error.",
      "Observe what happens when trying to invoke a method on unknown vs any.",
      "Rely on type inference to declare an object with primitives.",
      "Explain any versus unknown in 60 seconds.",
    ],
  },
  {
    id: "ts-m3",
    number: 3,
    title: "Module 3: Objects, Arrays, Tuples, and Index Signatures",
    emoji: "📦",
    summary: "Module 3: Objects, Arrays, Tuples, and Index Signatures",
    content: `## Module 3: Objects, Arrays, Tuples, and Index Signatures

### 3.1 Module Overview

Data modeling in TypeScript begins with typed objects, arrays, fixed-length tuples, and dynamic index signatures. Understanding optional properties, \`readonly\` modifiers, and the \`Record<K, V>\` utility helps build robust data structures.

By the end of this module, you should be able to:

- Model object types with required and optional (\`?\`) properties.
- Use \`readonly\` modifiers to prevent property reassignment.
- Define strongly typed arrays and tuples.
- Use index signatures and \`Record<K, V>\` for dynamic key-value dictionaries.

---

### 3.2 Object Types and Optional Properties

\`\`\`typescript
type User = {
  name: string;
  age: number;
  email?: string; // Optional property (string | undefined)
};

const user: User = {
  name: "Sanjay",
  age: 21,
};
\`\`\`

---

### 3.3 The \`readonly\` Modifier

\`readonly\` prevents reassignment of object properties after initialization:

\`\`\`typescript
type AppConfig = {
  readonly apiUrl: string;
  readonly timeout: number;
};

const config: AppConfig = {
  apiUrl: "https://api.codestudio.pro",
  timeout: 5000,
};

// config.apiUrl = "https://other.com"; // Error: Cannot assign to 'apiUrl' because it is a read-only property.
\`\`\`

**Note:** \`readonly\` is a shallow compile-time check. Nested objects remain mutable unless also marked \`readonly\` or frozen.

---

### 3.4 Arrays and Tuples

**Arrays**

\`\`\`typescript
const skills: string[] = ["JavaScript", "TypeScript", "React"];
const scores: Array<number> = [90, 85, 78];

type Student = { name: string; score: number };
const roster: Student[] = [
  { name: "Sanjay", score: 92 },
  { name: "Aman", score: 88 },
];
\`\`\`

**Tuples**

A **tuple** is an array with a fixed length and known, specific types at each index position:

\`\`\`typescript
type Coordinate = [latitude: number, longitude: number];
const coords: Coordinate = [26.9124, 75.7873];

type KeyValuePair = [key: string, value: number];
const entry: KeyValuePair = ["score", 100];
\`\`\`

---

### 3.5 Dynamic Keys: Index Signatures versus \`Record<K, V>\`

When an object has dynamic keys that cannot be known ahead of time, use an index signature or \`Record\`:

\`\`\`typescript
// Index signature
type StudentScores = {
  [studentName: string]: number;
};

// Preferred modern syntax: Record<K, V>
type ScoreRegistry = Record<string, number>;

const grades: ScoreRegistry = {
  Sanjay: 95,
  Aman: 88,
};
\`\`\`

---

### 3.6 Practice Exercises

1. Define a \`Book\` type with \`title\`, \`author\`, optional \`publishedYear\`, and \`readonly isbn\`.
2. Model geographical coordinates as a labeled tuple \`[lat: number, lng: number]\`.
3. Create a dictionary of user settings using \`Record<string, boolean>\`.
4. Try mutating a \`readonly\` property and observe the compile error.

---

### 3.7 Module Recap

In this module, you learned:

- How to define object types with optional (\`?\`) and \`readonly\` properties.
- The difference between homogeneous arrays (\`T[]\`) and fixed-structure tuples (\`[T, U]\`).
- How to model dynamic key-value mappings using \`Record<K, V>\`.`,
    quiz: [
      {
        q: "What does the '?' modifier indicate in an object type property definition?",
        options: [
          "The property must be a boolean",
          "The property is optional and can be undefined",
          "The property is read-only",
          "The property is private",
        ],
        answer: 1,
        explanation: "Property key?: Type indicates that the property is optional on the object.",
      },
      {
        q: "What is a TypeScript tuple?",
        options: [
          "An immutable database record",
          "An array with fixed length and explicit types at specific indices",
          "A set of unique numbers",
          "A key-value dictionary",
        ],
        answer: 1,
        explanation: "Tuples represent arrays with known lengths and predefined types for each positional index.",
      },
      {
        q: "Does the readonly modifier on an object property create deep runtime immutability?",
        options: [
          "Yes, it freezes all nested properties automatically",
          "No, it is a compile-time check and only applies shallowly to that property",
          "Only in Node.js",
          "Only if Object.freeze is not called",
        ],
        answer: 1,
        explanation:
          "readonly prevents compile-time reassignment of the marked property; it does not freeze nested objects at runtime.",
      },
      {
        q: "Which utility type is commonly preferred over index signatures for dynamic key-value maps?",
        options: ["Record<K, V>", "MapType<K, V>", "Dict<K, V>", "KeyValue<K, V>"],
        answer: 0,
        explanation:
          "Record<K, V> provides a clean, standard way to declare an object with keys of type K and values of type V.",
      },
      {
        q: "What error occurs when assigning [1, 'two'] to a variable typed as [number, number]?",
        options: [
          "Runtime TypeError",
          "Compile-time Type 'string' is not assignable to type 'number'",
          "SyntaxError",
          "No error",
        ],
        answer: 1,
        explanation: "TypeScript validates the type at index 1 and catches the mismatch at compile time.",
      },
    ],
    drill: [
      "Define an object type with both optional and readonly properties.",
      "Create and initialize a labeled tuple representing [name: string, age: number].",
      "Model a dictionary of status codes using Record<number, string>.",
      "Verify that array elements can be accessed safely with type checking.",
      "Explain arrays versus tuples in 60 seconds.",
    ],
  },
  {
    id: "ts-m4",
    number: 4,
    title: "Module 4: Functions, Signatures, and Overloads",
    emoji: "⚙️",
    summary: "Module 4: Functions, Signatures, and Overloads",
    content: `## Module 4: Functions, Signatures, and Overloads

### 4.1 Module Overview

Functions are core to JavaScript, and TypeScript enables precise typing of parameters, return types, optional arguments, rest parameters, and function overloads for multiple call signatures.

By the end of this module, you should be able to:

- Annotate function parameters and return types.
- Define reusable function type aliases.
- Use optional and default parameters.
- Type callbacks and higher-order functions.
- Write function overloads with a unified implementation.

---

### 4.2 Function Annotations and Type Aliases

\`\`\`typescript
// Standard function declaration
function add(a: number, b: number): number {
  return a + b;
}

// Arrow function with inferred or explicit return type
const multiply = (a: number, b: number): number => a * b;

// Reusable function type alias
type MathOperation = (a: number, b: number) => number;

const divide: MathOperation = (a, b) => a / b;
\`\`\`

---

### 4.3 Optional, Default, and Rest Parameters

\`\`\`typescript
// Optional parameter
function greet(name: string, greeting?: string): string {
  return \`\${greeting ?? "Hello"}, \${name}!\`;
}

// Default parameter (type is inferred from default value)
function createUser(name: string, role = "Student") {
  return { name, role };
}

// Rest parameters
function totalSum(...numbers: number[]): number {
  return numbers.reduce((sum, n) => sum + n, 0);
}
\`\`\`

---

### 4.4 Typing Callbacks and Higher-Order Functions

\`\`\`typescript
type FetchCallback = (error: Error | null, data?: string) => void;

function fetchData(callback: FetchCallback): void {
  setTimeout(() => {
    callback(null, "Data payload loaded");
  }, 1000);
}

fetchData((err, data) => {
  if (err) {
    console.error(err.message);
    return;
  }
  console.log(data?.toUpperCase());
});
\`\`\`

---

### 4.5 Function Overloads

When a function accepts different combinations of arguments and returns different types depending on those arguments, use **function overloads**:

\`\`\`typescript
// Overload signatures (describe all valid call shapes)
function formatDate(timestamp: number): string;
function formatDate(dateObject: Date): string;
function formatDate(isoString: string): string;

// Implementation signature (must be compatible with all overload signatures)
function formatDate(value: number | Date | string): string {
  if (typeof value === "number") {
    return new Date(value).toISOString();
  }
  if (value instanceof Date) {
    return value.toISOString();
  }
  return new Date(value).toISOString();
}

console.log(formatDate(Date.now()));
console.log(formatDate(new Date()));
\`\`\`

---

### 4.6 Practice Exercises

1. Define a \`Calculator\` type signature that takes two numbers and an operator string.
2. Write a function that accepts variable string tags using rest parameters.
3. Write an overloaded function \`makeDate\` that can be called with a timestamp or with \`year, month, day\`.
4. Create a higher-order filter function with strongly typed parameters.

---

### 4.7 Module Recap

In this module, you learned:

- How to type function parameters and return values.
- How to define reusable function type aliases.
- How to type callbacks safely.
- How to define overload signatures backed by a single unified implementation.`,
    quiz: [
      {
        q: "Where should optional parameters be placed in a function signature?",
        options: [
          "Before required parameters",
          "After all required parameters",
          "Anywhere in the parameter list",
          "Only as the first parameter",
        ],
        answer: 1,
        explanation:
          "Optional parameters must always follow required parameters in JavaScript and TypeScript signatures.",
      },
      {
        q: "What is the purpose of function overload signatures in TypeScript?",
        options: [
          "To compile separate JavaScript functions with the same name",
          "To define multiple possible call signatures for a single implementation function",
          "To speed up execution",
          "To allow automatic type conversion",
        ],
        answer: 1,
        explanation:
          "Overloads allow callers to see specific argument/return pairs while using a single implementation function behind the scenes.",
      },
      {
        q: "Can the implementation signature of an overloaded function be called directly if it doesn't match an overload signature?",
        options: [
          "Yes, always",
          "No, callers can only call signatures matching one of the overload declarations",
          "Only in non-strict mode",
          "Only in Node.js",
        ],
        answer: 1,
        explanation:
          "TypeScript hides the implementation signature from external callers; only the overload signatures are callable.",
      },
      {
        q: "What type does a rest parameter (...numbers: number[]) arrive as inside the function body?",
        options: ["A tuple", "An array: number[]", "A Set", "An object"],
        answer: 1,
        explanation: "Rest parameters are collected into a standard JavaScript array of the annotated type.",
      },
      {
        q: "What is the default inferred type of a parameter that has a default value like role = 'Student'?",
        options: ["any", "string", "unknown", "'Student' literal only"],
        answer: 1,
        explanation:
          "TypeScript infers the type of a default parameter from its assigned default value (string in this case).",
      },
    ],
    drill: [
      "Write a function with typed optional and default parameters.",
      "Create a reusable function signature type alias and implement it with an arrow function.",
      "Implement a function overload for parsing dates from numbers or strings.",
      "Type a callback receiving an error or a generic data payload.",
      "Explain function overloads in 60 seconds.",
    ],
  },
  {
    id: "ts-m5",
    number: 5,
    title: "Module 5: Interfaces, Type Aliases, and Structural Typing",
    emoji: "📑",
    summary: "Module 5: Interfaces, Type Aliases, and Structural Typing",
    content: `## Module 5: Interfaces, Type Aliases, and Structural Typing

### 5.1 Module Overview

TypeScript provides two primary tools for declaring custom types: \`interface\` and \`type\` aliases. Furthermore, TypeScript's type system is **structural** (often described as compile-time duck typing): compatibility is based on the shape and properties of a value rather than its nominal class name.

By the end of this module, you should be able to:

- Create and extend interfaces using \`extends\`.
- Create and compose type aliases using intersection (\`&\`).
- Explain the key differences between \`interface\` and \`type\`.
- Understand structural typing (duck typing) in TypeScript.

---

### 5.2 Interfaces and Interface Inheritance

\`\`\`typescript
interface Person {
  name: string;
}

interface Student extends Person {
  rollNumber: number;
}

const student: Student = {
  name: "Sanjay",
  rollNumber: 101,
};
\`\`\`

---

### 5.3 Type Aliases and Intersections

\`\`\`typescript
type Person = {
  name: string;
};

type Student = Person & {
  rollNumber: number;
};

type Status = "active" | "inactive" | "banned"; // Unions only possible with type
\`\`\`

---

### 5.4 \`interface\` versus \`type\` Comparison

| Feature | \`interface\` | \`type\` |
|---|---|---|
| **Object shape modeling** | Excellent | Excellent |
| **Extension mechanism** | \`extends\` | Intersection (\`&\`) |
| **Declaration Merging** | **Yes** (merges multiple declarations) | **No** (throws duplicate identifier error) |
| **Union Types** | No | **Yes** (\`"a" \| "b"\`) |
| **Primitives & Tuples** | No | **Yes** (\`type ID = string\`) |
| **Mapped & Conditional Types** | No | **Yes** |
| **Best Used For** | Public APIs, library contracts, object models | Unions, primitives, utility types, complex transformations |

**Declaration Merging Example (Interfaces Only)**

\`\`\`typescript
interface User {
  name: string;
}

interface User {
  age: number;
}

// User now has both 'name' and 'age'
const user: User = { name: "Sanjay", age: 21 };
\`\`\`

---

### 5.5 Structural Typing (Duck Typing)

TypeScript checks whether an object has the **required shape**, regardless of whether it explicitly implemented a named type:

\`\`\`typescript
type Point2D = {
  x: number;
  y: number;
};

const point3D = {
  x: 10,
  y: 20,
  z: 30, // Extra property
};

function logPoint(p: Point2D) {
  console.log(p.x, p.y);
}

logPoint(point3D); // Valid: point3D satisfies the shape of Point2D
\`\`\`

---

### 5.6 Practice Exercises

1. Define an \`Employee\` interface extending a \`Person\` interface.
2. Build a union type alias for application notification states.
3. Demonstrate declaration merging by declaring the same interface twice.
4. Pass an object with extra properties to a function expecting a simpler shape to verify structural compatibility.

---

### 5.7 Module Recap

In this module, you learned:

- \`interface\` is ideal for extensible object contracts and supports declaration merging.
- \`type\` is versatile for unions, primitives, tuples, and advanced type logic.
- Structural typing checks value shapes rather than nominal type names.`,
    quiz: [
      {
        q: "What happens when two interfaces with the same name are declared in the same scope?",
        options: [
          "SyntaxError: Duplicate identifier",
          "Declaration merging combines their properties into a single interface",
          "The second declaration overwrites the first",
          "Compile warning",
        ],
        answer: 1,
        explanation: "TypeScript automatically merges identical interface declarations in the same scope.",
      },
      {
        q: "Can a type alias be declared multiple times to merge properties?",
        options: [
          "Yes, identical to interfaces",
          "No, re-declaring a type alias throws a duplicate identifier error",
          "Only in global scope",
          "Only with unions",
        ],
        answer: 1,
        explanation: "Type aliases cannot be merged; duplicate declarations result in compile-time errors.",
      },
      {
        q: "What is structural typing in TypeScript?",
        options: [
          "Typing based strictly on file system structure",
          "Type compatibility based on the shape and properties of a value rather than its declared class or name",
          "Nominal typing where class names must match explicitly",
          "Runtime validation of JSON structures",
        ],
        answer: 1,
        explanation:
          "Structural typing (duck typing) checks whether an object satisfies the required properties of a target shape.",
      },
      {
        q: "Which construct should you choose when defining a union of string literals?",
        options: ["interface", "type alias", "class", "namespace"],
        answer: 1,
        explanation: "Union types (e.g. type Status = 'open' | 'closed') can only be created using type aliases.",
      },
      {
        q: "How does one type alias combine properties with another type alias?",
        options: ["extends", "Intersection operator (&)", "implements", "merge"],
        answer: 1,
        explanation: "Type aliases use intersections (TypeA & TypeB) to combine object definitions.",
      },
    ],
    drill: [
      "Create a Person interface and extend it into a Developer interface.",
      "Create a Status union type alias and use it in a function.",
      "Demonstrate declaration merging with two User interface declarations.",
      "Pass an object with extra properties to a function and explain structural typing.",
      "Explain interface versus type in 60 seconds.",
    ],
  },
  {
    id: "ts-m6",
    number: 6,
    title: "Module 6: Unions, Literal Types, and Narrowing",
    emoji: "🔀",
    summary: "Module 6: Unions, Literal Types, and Narrowing",
    content: `## Module 6: Unions, Literal Types, and Narrowing

### 6.1 Module Overview

Unions allow values to be one of multiple types. Literal types restrict values to exact specific strings, numbers, or booleans. **Type Narrowing** is the mechanism by which TypeScript analyzes control flow to refine broad types into specific types within code branches.

By the end of this module, you should be able to:

- Create and use union types (\`A | B\`).
- Define exact string and number literal types.
- Narrow types using \`typeof\`, truthiness checks, and equality (\`===\`).
- Narrow object types using the \`in\` operator.
- Narrow class instances using \`instanceof\`.

---

### 6.2 Union and Literal Types

\`\`\`typescript
// Union of primitives
type ID = string | number;

function printId(id: ID) {
  // console.log(id.toUpperCase()); // Error: Property 'toUpperCase' does not exist on type 'number'
}

// String literal union
type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction) {
  console.log(\`Moving \${direction}\`);
}

move("up");
// move("forward"); // Error: Argument is not assignable to parameter of type 'Direction'
\`\`\`

---

### 6.3 Narrowing Techniques

**1. \`typeof\` Type Guards**

\`\`\`typescript
function formatValue(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase(); // Inferred as string
  }
  return value.toFixed(2);      // Inferred as number
}
\`\`\`

**2. Truthiness Narrowing**

\`\`\`typescript
function printName(name?: string | null) {
  if (name) {
    console.log(name.toUpperCase()); // Narrowed to string (null and undefined filtered out)
  }
}
\`\`\`

**3. The \`in\` Operator Narrowing**

\`\`\`typescript
type Bird = { fly: () => void };
type Fish = { swim: () => void };

function moveAnimal(animal: Bird | Fish) {
  if ("fly" in animal) {
    animal.fly(); // Inferred as Bird
  } else {
    animal.swim(); // Inferred as Fish
  }
}
\`\`\`

**4. \`instanceof\` Narrowing**

\`\`\`typescript
class Dog {
  bark() { return "Bark"; }
}

class Cat {
  meow() { return "Meow"; }
}

function makeSound(pet: Dog | Cat) {
  if (pet instanceof Dog) {
    return pet.bark();
  }
  return pet.meow();
}
\`\`\`

---

### 6.4 Practice Exercises

1. Build a function accepting \`string | number | boolean\` and return a formatted display string for each.
2. Narrow an object union of \`Admin | Customer\` using the \`in\` operator.
3. Filter an array containing strings, numbers, and null values down to only strings.
4. Implement a function with literal types for HTTP methods (\`"GET" | "POST" | "PUT" | "DELETE"\`).

---

### 6.5 Module Recap

In this module, you learned:

- Union types represent values that can be one of several types.
- Literal types constrain values to exact strings, numbers, or booleans.
- Control-flow analysis automatically narrows types using \`typeof\`, \`in\`, \`instanceof\`, and equality checks.`,
    quiz: [
      {
        q: "What can you access on an un-narrowed union type 'string | number'?",
        options: [
          "All string methods",
          "All number methods",
          "Only properties and methods common to both string and number",
          "Nothing",
        ],
        answer: 2,
        explanation:
          "Before narrowing, TypeScript only allows accessing members shared by all constituents of the union.",
      },
      {
        q: "Which narrowing operator checks for the presence of a property on an object union?",
        options: ["has", "in", "contains", "typeof"],
        answer: 1,
        explanation: "The 'in' operator checks if a property exists on an object and narrows the union accordingly.",
      },
      {
        q: "What does typeof check accurately at runtime in JavaScript?",
        options: [
          "Custom interfaces",
          "Primitive types ('string', 'number', 'boolean', 'function', etc.)",
          "Type aliases",
          "Generic arguments",
        ],
        answer: 1,
        explanation: "typeof is a JavaScript runtime operator that distinguishes primitives, functions, and objects.",
      },
      {
        q: "Which check filters out both null and undefined from 'string | null | undefined'?",
        options: ["if (val !== undefined)", "if (val)", "if (typeof val === 'object')", "if (val === true)"],
        answer: 1,
        explanation: "Truthiness checks (if (val)) filter out null, undefined, and empty strings.",
      },
      {
        q: "What operator narrows class instances based on their prototype?",
        options: ["typeof", "instanceof", "isClass", "in"],
        answer: 1,
        explanation: "instanceof verifies whether an object has a constructor in its prototype chain.",
      },
    ],
    drill: [
      "Write a function that narrows string | number using typeof.",
      "Narrow a union of two distinct object types using the 'in' operator.",
      "Narrow class instances using instanceof.",
      "Use literal types to restrict an order status to 'pending' | 'shipped' | 'delivered'.",
      "Explain type narrowing in 60 seconds.",
    ],
  },
  {
    id: "ts-m7",
    number: 7,
    title: "Module 7: Type Guards, Type Predicates, and Discriminated Unions",
    emoji: "🛡️",
    summary: "Module 7: Type Guards, Type Predicates, and Discriminated Unions",
    content: `## Module 7: Type Guards, Type Predicates, and Discriminated Unions

### 7.1 Module Overview

When standard narrowing checks are insufficient, custom **type predicates** (\`parameter is Type\`) allow you to build reusable user-defined type guards. Furthermore, **discriminated unions** are the gold standard in TypeScript for modeling state machines, API responses, and reducers safely.

By the end of this module, you should be able to:

- Write custom type guards using type predicates (\`is\`).
- Design discriminated unions with common literal discriminant properties.
- Use exhaustive switch checking with the \`never\` pattern.
- Model application and API state cleanly without invalid boolean combinations.

---

### 7.2 User-Defined Type Guards (\`val is Type\`)

A custom type guard is a function whose return type is a **type predicate**:

\`\`\`typescript
type Student = { kind: "student"; rollNumber: number };
type Teacher = { kind: "teacher"; subject: string };
type Person = Student | Teacher;

// Custom type guard
function isStudent(person: Person): person is Student {
  return person.kind === "student";
}

function display(person: Person) {
  if (isStudent(person)) {
    console.log("Roll number:", person.rollNumber);
  } else {
    console.log("Subject:", person.subject);
  }
}
\`\`\`

---

### 7.3 Discriminated Unions

A **discriminated union** is a union of object types where every member shares a common literal property (the **discriminant**):

\`\`\`typescript
type LoadingState = {
  status: "loading";
};

type SuccessState = {
  status: "success";
  data: string[];
};

type ErrorState = {
  status: "error";
  message: string;
};

type AsyncState = LoadingState | SuccessState | ErrorState;
\`\`\`

**Why this is better than a single object with booleans:**

A single type like \`{ loading: boolean, data?: string[], error?: string }\` permits impossible states (e.g. \`loading: true\` with \`data\` present and \`error\` present). Discriminated unions make invalid states impossible.

---

### 7.4 Exhaustiveness Checking with \`never\`

Using an exhaustive \`switch\` statement guarantees at compile time that all union members are handled:

\`\`\`typescript
function renderState(state: AsyncState): string {
  switch (state.status) {
    case "loading":
      return "Loading...";
    case "success":
      return \`Loaded \${state.data.length} items\`;
    case "error":
      return \`Error: \${state.message}\`;
    default: {
      // If a new status is added to AsyncState and unhandled,
      // TypeScript reports a compile error here!
      const _exhaustive: never = state;
      return _exhaustive;
    }
  }
}
\`\`\`

---

### 7.5 Practice Exercises

1. Write a custom type guard \`isError(obj: unknown): obj is Error\`.
2. Model an e-commerce order status using a discriminated union (\`Pending\`, \`Paid\`, \`Shipped\`, \`Cancelled\`).
3. Implement an exhaustive \`switch\` calculator for geometric shapes (\`Circle\`, \`Square\`, \`Rectangle\`).
4. Refactor a messy component state with 3 booleans into a single clean discriminated union.

---

### 7.6 Module Recap

In this module, you learned:

- Type predicates (\`param is Type\`) define custom runtime type guards.
- Discriminated unions share a literal discriminant property to eliminate impossible states.
- The \`default: const _ex: never = val\` pattern enforces exhaustive compile-time checking.`,
    quiz: [
      {
        q: "What return type signature creates a user-defined type guard?",
        options: ["boolean", "value is TargetType", "asserts TargetType", "TypeGuard<TargetType>"],
        answer: 1,
        explanation:
          "The type predicate syntax 'param is Type' tells the compiler that returning true guarantees the parameter's type.",
      },
      {
        q: "What defines a discriminated union?",
        options: [
          "A union of interfaces that share a common literal property (discriminant)",
          "A union containing any and unknown",
          "An array of strings",
          "A class implementing two interfaces",
        ],
        answer: 0,
        explanation:
          "Discriminated unions share a common literal tag property (e.g., status, kind, type) that allows TypeScript to narrow branches.",
      },
      {
        q: "What happens if a new member is added to a discriminated union that is checked exhaustively with 'const _check: never = val'?",
        options: [
          "TypeScript silently falls through",
          "TypeScript throws a compile-time error because the new unhandled type is not assignable to never",
          "It crashes at runtime only",
          "A warning is logged",
        ],
        answer: 1,
        explanation:
          "Exhaustive checking catches unhandled union variants at compile time because unhandled types cannot be assigned to never.",
      },
      {
        q: "Why is a discriminated union preferred over boolean bags ({ loading: boolean, error?: string })?",
        options: [
          "It takes less memory",
          "It makes invalid states (e.g. loading and error at the same time) impossible to represent",
          "It avoids using switch statements",
          "It compiles faster",
        ],
        answer: 1,
        explanation:
          "Discriminated unions enforce valid state combinations and eliminate inconsistent boolean combinations.",
      },
      {
        q: "Which property acts as the discriminant in { status: 'success'; data: string[] } | { status: 'error'; message: string }?",
        options: ["data", "message", "status", "success"],
        answer: 2,
        explanation: "'status' is the shared literal property with distinct values in each member.",
      },
    ],
    drill: [
      "Write a custom type guard isString(val: unknown): val is string.",
      "Model an asynchronous network state using a discriminated union.",
      "Implement an exhaustive switch statement with a default never check.",
      "Add an unhandled variant to a union and observe the compile-time exhaustiveness error.",
      "Explain discriminated unions in 60 seconds.",
    ],
  },
  {
    id: "ts-m8",
    number: 8,
    title: "Module 8: Generics and Generic Constraints",
    emoji: "🧬",
    summary: "Module 8: Generics and Generic Constraints",
    content: `## Module 8: Generics and Generic Constraints

### 8.1 Module Overview

Generics allow you to write reusable functions, interfaces, and classes that work with a variety of types while preserving complete type safety. Constraints (\`extends\`) ensure that generic type parameters possess specific properties.

By the end of this module, you should be able to:

- Write generic functions and understand type parameter inference.
- Define generic interfaces and type aliases.
- Apply generic constraints with \`T extends Constraint\`.
- Work with multiple generic type parameters.
- Build generic classes and container types.

---

### 8.2 Generic Functions

\`\`\`typescript
function identity<T>(value: T): T {
  return value;
}

// Explicit type argument
const num = identity<number>(42);

// Inferred type argument (idiomatic)
const str = identity("CodeStudio"); // Inferred as string
\`\`\`

**Generic Array Utility**

\`\`\`typescript
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstSkill = firstItem(["JavaScript", "TypeScript"]); // string | undefined
const firstNumber = firstItem([10, 20]);                    // number | undefined
\`\`\`

---

### 8.3 Generic Interfaces

\`\`\`typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

type User = { id: number; name: string };

const userResponse: ApiResponse<User> = {
  success: true,
  data: { id: 1, name: "Sanjay" },
};
\`\`\`

---

### 8.4 Generic Constraints (\`extends\`)

A constraint restricts what types can be passed as a generic parameter:

\`\`\`typescript
type HasId = {
  id: number;
};

// T MUST have at least an 'id: number' property
function findById<T extends HasId>(items: T[], targetId: number): T | undefined {
  return items.find((item) => item.id === targetId);
}

const users = [
  { id: 1, name: "Sanjay" },
  { id: 2, name: "Aman" },
];

const found = findById(users, 1);
// findById(["not", "an", "object"], 1); // Error: Type 'string' does not satisfy constraint 'HasId'
\`\`\`

---

### 8.5 Multiple Generic Type Parameters

\`\`\`typescript
function pair<K, V>(key: K, value: V): [K, V] {
  return [key, value];
}

const entry = pair("rollNumber", 101); // [string, number]
\`\`\`

---

### 8.6 Generic Classes

\`\`\`typescript
class Box<T> {
  private value: T;

  constructor(value: T) {
    this.value = value;
  }

  getValue(): T {
    return this.value;
  }

  setValue(newValue: T): void {
    this.value = newValue;
  }
}

const numberBox = new Box<number>(42);
\`\`\`

---

### 8.7 Practice Exercises

1. Write a generic function \`swap<T, U>(tuple: [T, U]): [U, T]\`.
2. Build an \`ApiResponse<T>\` envelope and type a paginated list response.
3. Write a \`getProperty<T, K extends keyof T>(obj: T, key: K)\` helper.
4. Implement a generic \`Queue<T>\` class with \`enqueue\` and \`dequeue\` methods.

---

### 8.8 Module Recap

In this module, you learned:

- Generics capture and preserve types across function invocations and data structures.
- TypeScript infers generic arguments automatically from call values.
- Generic constraints (\`T extends Constraint\`) restrict inputs to types with required properties.
- Generics power foundational types like \`Array<T>\`, \`Promise<T>\`, and \`Record<K, V>\`.`,
    quiz: [
      {
        q: "What is the purpose of generics in TypeScript?",
        options: [
          "To disable type checking",
          "To create reusable components that work with multiple types while preserving type safety",
          "To generate automatic runtime mocks",
          "To speed up execution",
        ],
        answer: 1,
        explanation: "Generics allow code to operate over multiple types while maintaining complete type fidelity.",
      },
      {
        q: "What does <T extends HasId> enforce?",
        options: [
          "T must be an instance of the HasId class only",
          "T must be an object type containing at least the properties defined in HasId",
          "T cannot have any other properties",
          "T is optional",
        ],
        answer: 1,
        explanation:
          "Generic constraints require that the type argument satisfies the structural contract of the constraint.",
      },
      {
        q: "Does TypeScript usually require explicit type arguments when calling generic functions (e.g., identity<string>('hello'))?",
        options: [
          "Yes, always required",
          "No, TypeScript typically infers the generic type argument from the input parameters",
          "Only in strict mode",
          "Only with arrays",
        ],
        answer: 1,
        explanation: "TypeScript infers generic type parameters from function arguments automatically.",
      },
      {
        q: "How do you constrain a key parameter to only keys that exist on object T?",
        options: ["K in T", "K extends keyof T", "K of T", "K is keyof T"],
        answer: 1,
        explanation: "K extends keyof T restricts K to the union of keys that exist on object type T.",
      },
      {
        q: "Which built-in JavaScript/TypeScript types use generics?",
        options: ["Array<T> and Promise<T>", "number and string", "boolean and null", "any and unknown"],
        answer: 0,
        explanation: "Arrays, Promises, Sets, and Maps all take generic type arguments.",
      },
    ],
    drill: [
      "Write an identity function and call it with inferred type arguments.",
      "Build a generic ApiResponse<T> interface.",
      "Implement a generic function constrained by an object with an id field.",
      "Implement a generic Queue<T> data structure class.",
      "Explain generics in 60 seconds.",
    ],
  },
  {
    id: "ts-m9",
    number: 9,
    title: "Module 9: Utility Types and Type Transformations",
    emoji: "🛠️",
    summary: "Module 9: Utility Types and Type Transformations",
    content: `## Module 9: Utility Types and Type Transformations

### 9.1 Module Overview

TypeScript includes a powerful set of built-in utility types that transform existing types without manual duplication. Deriving new types from existing models ensures that data models stay in sync across an application.

By the end of this module, you should be able to:

- Use \`Partial<T>\`, \`Required<T>\`, and \`Readonly<T>\`.
- Use \`Pick<T, K>\` and \`Omit<T, K>\` for model projections.
- Construct dictionaries using \`Record<K, V>\`.
- Extract function signatures using \`ReturnType<T>\` and \`Parameters<T>\`.
- Strip nullish values with \`NonNullable<T>\`.

---

### 9.2 Property Modifiers: \`Partial\`, \`Required\`, and \`Readonly\`

\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
  bio?: string;
};

// Partial<T>: Makes all properties optional
type UpdateUserDto = Partial<User>;

// Required<T>: Makes all properties mandatory (including optional bio)
type StrictUser = Required<User>;

// Readonly<T>: Makes all properties read-only
type ImmutableUser = Readonly<User>;
\`\`\`

---

### 9.3 Selection Utilities: \`Pick\` and \`Omit\`

\`\`\`typescript
type FullUser = {
  id: number;
  name: string;
  email: string;
  passwordHash: string;
};

// Pick<T, K>: Selects specific keys
type PublicProfile = Pick<FullUser, "id" | "name" | "email">;

// Omit<T, K>: Removes specific keys
type SafeUser = Omit<FullUser, "passwordHash">;
\`\`\`

---

### 9.4 Key-Value Maps: \`Record<K, V>\`

\`\`\`typescript
type Role = "admin" | "editor" | "viewer";

// Maps every role to an array of permission strings
type RolePermissions = Record<Role, string[]>;

const permissions: RolePermissions = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};
\`\`\`

---

### 9.5 Function Introspection: \`ReturnType\` and \`Parameters\`

\`\`\`typescript
function createUser(name: string, age: number) {
  return {
    id: Date.now(),
    name,
    age,
    createdAt: new Date(),
  };
}

// Extracts the returned object shape automatically
type CreatedUser = ReturnType<typeof createUser>;

// Extracts argument types as a tuple: [name: string, age: number]
type CreateUserArgs = Parameters<typeof createUser>;
\`\`\`

---

### 9.6 Nullability Filtering: \`NonNullable<T>\`

\`\`\`typescript
type MaybeString = string | null | undefined;

type DefiniteString = NonNullable<MaybeString>; // string
\`\`\`

---

### 9.7 Practice Exercises

1. Derive an \`UpdateProfileInput\` type from a \`UserProfile\` model using \`Partial\` and \`Omit\`.
2. Extract the return type of an asynchronous database fetch function using \`Awaited<ReturnType<typeof fn>>\`.
3. Construct a navigation permission map using \`Record<string, boolean>\`.
4. Filter out \`null\` and \`undefined\` from a union type using \`NonNullable\`.

---

### 9.8 Module Recap

In this module, you learned:

- \`Partial\`, \`Required\`, and \`Readonly\` transform property mutability and presence.
- \`Pick\` and \`Omit\` create targeted subsets of models.
- \`Record<K, V>\` defines strongly typed key-value structures.
- \`ReturnType\` and \`Parameters\` derive types directly from functions, avoiding duplicate type definitions.`,
    quiz: [
      {
        q: "What does Partial<User> do to an interface with required fields?",
        options: [
          "Deletes half the fields",
          "Marks every property on User as optional (?)",
          "Makes all fields read-only",
          "Turns all properties into null",
        ],
        answer: 1,
        explanation: "Partial<T> transforms all properties of T into optional properties.",
      },
      {
        q: "Which utility type removes specified keys from a type?",
        options: ["Exclude<T, K>", "Omit<T, K>", "Pick<T, K>", "Delete<T, K>"],
        answer: 1,
        explanation: "Omit<T, K> constructs a type by removing keys K from type T.",
      },
      {
        q: "What is the difference between Pick and Omit?",
        options: [
          "Pick includes only specified keys; Omit excludes specified keys",
          "Pick is for unions; Omit is for objects",
          "Pick mutates; Omit does not",
          "There is no difference",
        ],
        answer: 0,
        explanation: "Pick selects desired properties, while Omit strips unwanted properties.",
      },
      {
        q: "How do you extract the return type of a function named getUser()?",
        options: ["ReturnType<getUser>", "ReturnType<typeof getUser>", "typeof getUser.return", "Return<getUser>"],
        answer: 1,
        explanation: "ReturnType takes a type, so typeof getUser must be passed: ReturnType<typeof getUser>.",
      },
      {
        q: "What does NonNullable<string | null | undefined> evaluate to?",
        options: ["string", "string | null", "never", "void"],
        answer: 0,
        explanation: "NonNullable strips null and undefined from the provided union type.",
      },
    ],
    drill: [
      "Create a Partial update type for a User entity.",
      "Use Pick and Omit on a database schema interface.",
      "Construct a permissions dictionary with Record<Role, boolean>.",
      "Extract the return type of a function using ReturnType<typeof fn>.",
      "Explain Pick versus Omit in 60 seconds.",
    ],
  },
  {
    id: "ts-m10",
    number: 10,
    title: "Module 10: Classes, Access Modifiers, and OOP",
    emoji: "🏛️",
    summary: "Module 10: Classes, Access Modifiers, and OOP",
    content: `## Module 10: Classes, Access Modifiers, and OOP

### 10.1 Module Overview

TypeScript enhances JavaScript ES6 classes with static access modifiers (\`public\`, \`private\`, \`protected\`), concise parameter properties, abstract classes, and explicit interface implementations.

By the end of this module, you should be able to:

- Use \`public\`, \`private\`, and \`protected\` access modifiers.
- Use concise constructor parameter properties.
- Create and extend abstract classes.
- Implement interfaces on classes using \`implements\`.
- Understand compile-time \`private\` versus ECMAScript private fields (\`#private\`).

---

### 10.2 Access Modifiers and Parameter Properties

TypeScript provides three access modifiers:

- \`public\`: Accessible from anywhere (default).
- \`private\`: Accessible only within the declaring class.
- \`protected\`: Accessible within the declaring class and its subclasses.

**Concise Parameter Properties**

Prefixing constructor arguments with an access modifier automatically declares and initializes the property in one step:

\`\`\`typescript
class Student {
  // Concise: declares and assigns this.name and this.rollNumber
  constructor(
    public name: string,
    public rollNumber: number,
    private email: string
  ) {}

  introduce(): string {
    return \`I am \${this.name}, roll \${this.rollNumber}\`;
  }
}

const s = new Student("Sanjay", 101, "sanjay@example.com");
console.log(s.name);
// console.log(s.email); // Error: Property 'email' is private
\`\`\`

---

### 10.3 TypeScript \`private\` versus ECMAScript Private Fields (\`#\`)

- \`private x\`: Compile-time check only. Erased in emitted JavaScript.
- \`#x\`: Hard runtime privacy enforced by the JavaScript engine itself.

\`\`\`typescript
class BankAccount {
  #internalBalance: number; // Native JS private field

  constructor(initial: number) {
    this.#internalBalance = initial;
  }

  getBalance(): number {
    return this.#internalBalance;
  }
}
\`\`\`

---

### 10.4 Abstract Classes

Abstract classes serve as base classes that cannot be instantiated directly and can define abstract methods that subclasses must implement:

\`\`\`typescript
abstract class Shape {
  abstract area(): number;

  describe(): string {
    return \`Calculated area: \${this.area()}\`;
  }
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

const c = new Circle(5);
console.log(c.describe());
// new Shape(); // Error: Cannot create an instance of an abstract class.
\`\`\`

---

### 10.5 Implementing Interfaces

A class can implement one or more interfaces to satisfy API contracts:

\`\`\`typescript
interface PaymentProcessor {
  process(amount: number): Promise<boolean>;
}

class UPIPayment implements PaymentProcessor {
  async process(amount: number): Promise<boolean> {
    return amount > 0;
  }
}
\`\`\`

---

### 10.6 Practice Exercises

1. Build a \`BankAccount\` class using constructor parameter properties and private balance state.
2. Create an abstract \`DatabaseAdapter\` with an abstract \`connect()\` method and concrete subclass implementations.
3. Implement a class satisfying two distinct interfaces (\`Serializable\` and \`Auditable\`).
4. Compare access to a \`protected\` property from a subclass versus from an outside instance.

---

### 10.7 Module Recap

In this module, you learned:

- \`public\`, \`private\`, and \`protected\` control member visibility.
- Parameter properties remove repetitive \`this.field = field\` constructor boilerplate.
- Abstract classes provide base functionality with enforced abstract method implementations.
- \`implements\` ensures classes adhere to interface contracts.`,
    quiz: [
      {
        q: "What does the 'protected' access modifier do in a TypeScript class?",
        options: [
          "Makes a member accessible only in the current file",
          "Allows access within the declaring class and its derived subclasses",
          "Makes the member completely public at runtime",
          "Freezes the property",
        ],
        answer: 1,
        explanation: "protected allows visibility inside the declaring class and any classes that inherit from it.",
      },
      {
        q: "What does declaring constructor(public name: string) do?",
        options: [
          "Throws a syntax error",
          "Automatically declares the class property 'name' and assigns the argument to it",
          "Creates a global variable",
          "Requires manual assignment inside the body",
        ],
        answer: 1,
        explanation: "Parameter properties automatically declare and assign class instance fields in one concise step.",
      },
      {
        q: "Can an abstract class be instantiated directly using 'new AbstractClass()'?",
        options: [
          "Yes, always",
          "No, abstract classes cannot be instantiated directly",
          "Only if all methods are implemented",
          "Only in Node.js",
        ],
        answer: 1,
        explanation:
          "TypeScript prevents instantiating abstract classes; they must be extended by concrete subclasses.",
      },
      {
        q: "What is the difference between TypeScript's 'private' keyword and JavaScript's '#' prefix?",
        options: [
          "They are identical",
          "'private' is enforced only at compile time; '#' is enforced by the JavaScript engine at runtime",
          "'#' only works in TypeScript",
          "'private' cannot be used in classes",
        ],
        answer: 1,
        explanation:
          "TypeScript's private modifier is erased at compile time, whereas # private fields provide runtime privacy.",
      },
      {
        q: "Which keyword connects a class to an interface contract in TypeScript?",
        options: ["extends", "implements", "inherits", "satisfies"],
        answer: 1,
        explanation: "Classes use 'implements' to declare adherence to interface specifications.",
      },
    ],
    drill: [
      "Create a class using constructor parameter properties.",
      "Implement an abstract Shape class with a Circle subclass.",
      "Enforce an interface contract on a service class using implements.",
      "Compare compile-time private with ECMAScript #private fields.",
      "Explain parameter properties in 60 seconds.",
    ],
  },
  {
    id: "ts-m11",
    number: 11,
    title: "Module 11: Advanced Types – Intersections, keyof, Mapped, and 'satisfies'",
    emoji: "🔮",
    summary: "Module 11: Advanced Types – Intersections, keyof, Mapped, and 'satisfies'",
    content: `## Module 11: Advanced Types – Intersections, keyof, Mapped, and 'satisfies'

### 11.1 Module Overview

TypeScript's type system is Turing-complete. Advanced type-level operators like intersections (\`&\`), \`keyof\`, indexed access types, mapped types, conditional types, and the \`satisfies\` operator enable expressive, type-safe library code and domain models.

By the end of this module, you should be able to:

- Combine types with intersection operators (\`&\`).
- Extract object keys with \`keyof\`.
- Look up property types using indexed access types (\`T[K]\`).
- Write mapped types and conditional types.
- Use the modern \`satisfies\` operator to validate conformity without type widening.

---

### 11.2 Intersections and \`keyof\`

**Intersection Types (\`&\`)**

Combine multiple types into a unified type containing all properties:

\`\`\`typescript
type WithName = { name: string };
type WithAge = { age: number };

type Person = WithName & WithAge;
const p: Person = { name: "Sanjay", age: 21 };
\`\`\`

**The \`keyof\` Operator**

Produces a union of an object type's property keys:

\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
};

type UserKey = keyof User; // "id" | "name" | "email"
\`\`\`

---

### 11.3 Indexed Access Types

Extract property types using bracket notation on types:

\`\`\`typescript
type UserRole = User["id"]; // number
\`\`\`

---

### 11.4 Mapped Types

Transform each property of an existing type systematically:

\`\`\`typescript
type ReadonlyMapped<T> = {
  readonly [K in keyof T]: T[K];
};

type OptionalUser = {
  [K in keyof User]?: User[K];
};
\`\`\`

---

### 11.5 Conditional Types

Choose types conditionally based on type relationships:

\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type A = IsString<string>; // true
type B = IsString<number>; // false
\`\`\`

---

### 11.6 The \`satisfies\` Operator (TypeScript 4.9+)

The \`as\` type assertion forces a type and can hide bugs. Type annotations (\`: Type\`) widen inferred types. The \`satisfies\` operator verifies that a value **conforms to a type contract** while **preserving its specific inferred literal type**:

\`\`\`typescript
type RouteConfig = Record<string, string | number>;

// With 'satisfies': validates shape AND retains literal keys and types
const routes = {
  home: "/",
  port: 3000,
} satisfies RouteConfig;

// routes.home is known to be string (not string | number)
routes.home.toUpperCase(); // Valid!
// routes.port is known to be number
routes.port.toFixed(0);     // Valid!
\`\`\`

---

### 11.7 Practice Exercises

1. Create a mapped type that wraps every property of an object in a \`Promise<T[K]>\`.
2. Extract all string keys from an interface using \`keyof\`.
3. Validate an application theme object using \`satisfies\` to preserve specific hex string literals.
4. Build a conditional type that checks if a type is an Array and extracts its element type using \`infer\`.

---

### 11.8 Module Recap

In this module, you learned:

- \`keyof\` yields a union of an object's keys.
- Indexed access types (\`T[K]\`) query property types.
- Mapped types iterate over keys to build transformed types.
- \`satisfies\` checks contract compliance without widening inferred types.`,
    quiz: [
      {
        q: "What does 'keyof User' produce for 'type User = { id: number; name: string }'?",
        options: ["string", "'id' | 'name'", "number | string", "['id', 'name']"],
        answer: 1,
        explanation: "keyof produces a union of string/number/symbol literal keys of the type.",
      },
      {
        q: "What is the primary benefit of the 'satisfies' operator over a regular type annotation?",
        options: [
          "It adds runtime validation",
          "It validates conformity to a type while preserving the narrower inferred type of the value",
          "It converts the object to JSON",
          "It makes the object immutable",
        ],
        answer: 1,
        explanation: "satisfies checks type compliance without widening property types to the broad annotation type.",
      },
      {
        q: "What is an indexed access type in TypeScript?",
        options: [
          "Accessing array elements at runtime",
          "Looking up the type of a property using Type['property']",
          "Database primary indexing",
          "A type of loop",
        ],
        answer: 1,
        explanation: "Indexed access types (e.g. User['name']) extract property types from an object definition.",
      },
      {
        q: "How do mapped types iterate over object keys?",
        options: ["for (let k of keys)", "[K in keyof T]", "while (k in T)", "map(K => T)"],
        answer: 1,
        explanation: "The mapped type syntax [K in keyof T] iterates over each key in the keyof union.",
      },
      {
        q: "What does 'T extends string ? true : false' represent?",
        options: ["A ternary runtime operator", "A conditional type", "A type assertion", "A generic constraint only"],
        answer: 1,
        explanation: "This is a conditional type that evaluates to true if T is assignable to string, else false.",
      },
    ],
    drill: [
      "Extract a property key union using keyof.",
      "Use indexed access types to extract a nested configuration type.",
      "Write a mapped type that makes all properties nullable.",
      "Validate a configuration object using satisfies and test property autocompletion.",
      "Explain the satisfies operator in 60 seconds.",
    ],
  },
  {
    id: "ts-m12",
    number: 12,
    title: "Module 12: TypeScript with React",
    emoji: "⚛️",
    summary: "Module 12: TypeScript with React",
    content: `## Module 12: TypeScript with React

### 12.1 Module Overview

React and TypeScript are the industry standard for modern frontend web development. Typing props, state, event handlers, and API data boundaries prevents common runtime UI crashes.

By the end of this module, you should be able to:

- Type React component props, default props, and children.
- Type \`useState\` hooks with union states and nullability.
- Type browser events (\`ChangeEvent\`, \`FormEvent\`, \`MouseEvent\`).
- Type form inputs and state management.
- Understand the boundary between compile-time types and runtime API validation.

---

### 12.2 Typed Component Props

\`\`\`tsx
import React from "react";

type ButtonProps = {
  label: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
  children?: React.ReactNode;
};

export function Button({
  label,
  onClick,
  disabled = false,
  variant = "primary",
  children,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={\`btn btn-\${variant}\`}
    >
      {label}
      {children}
    </button>
  );
}
\`\`\`

---

### 12.3 Typed \`useState\`

\`\`\`tsx
import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

export function UserProfile() {
  // Explicit generic type for nullable state
  const [user, setUser] = useState<User | null>(null);

  // Union literal state for async loading
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  return <div>{user ? <p>{user.name}</p> : <p>No user selected</p>}</div>;
}
\`\`\`

---

### 12.4 Typed Events and Forms

\`\`\`tsx
import React, { useState } from "react";

type FormData = {
  name: string;
  email: string;
};

export function ContactForm() {
  const [form, setForm] = useState<FormData>({ name: "", email: "" });

  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("Submitting:", form);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleInputChange} />
      <input name="email" value={form.email} onChange={handleInputChange} />
      <button type="submit">Submit</button>
    </form>
  );
}
\`\`\`

---

### 12.5 Practice Exercises

1. Type a reusable Modal component with \`isOpen\`, \`onClose\`, and \`children: React.ReactNode\`.
2. Type an input field with \`onChange\` handling numeric values.
3. Build a typed form that manages a multi-field state object.
4. Model an asynchronous UI with a discriminated union state in React.

---

### 12.6 Module Recap

In this module, you learned:

- Component props are typed via interfaces or type aliases.
- \`useState<T | null>(null)\` correctly models nullable asynchronous state.
- React synthetic events (\`ChangeEvent\`, \`FormEvent\`) provide typed event targets.
- External API data still requires runtime validation at boundary points.`,
    quiz: [
      {
        q: "What type should be used for props that accept arbitrary JSX children?",
        options: ["string", "React.ReactNode", "JSX.Element only", "React.Child"],
        answer: 1,
        explanation:
          "React.ReactNode covers all renderable children: JSX elements, strings, numbers, fragments, and arrays.",
      },
      {
        q: "How do you type an input change event in React with TypeScript?",
        options: ["event: Event", "event: React.ChangeEvent<HTMLInputElement>", "event: InputEvent", "event: any"],
        answer: 1,
        explanation: "React provides the generic React.ChangeEvent<HTMLInputElement> for input changes.",
      },
      {
        q: "What is the inferred type of useState(null) without a generic argument?",
        options: ["null", "any", "unknown", "never"],
        answer: 0,
        explanation:
          "Without a generic parameter, TypeScript infers null, preventing you from setting actual objects later.",
      },
      {
        q: "How should nullable state for a User object be typed in useState?",
        options: [
          "useState<User>(null)",
          "useState<User | null>(null)",
          "useState(User = null)",
          "useState<any>(null)",
        ],
        answer: 1,
        explanation: "useState<User | null>(null) explicitly permits both User objects and initial null values.",
      },
      {
        q: "What React event type handles form submission?",
        options: ["React.FormEvent<HTMLFormElement>", "React.SubmitEvent", "React.ChangeEvent", "React.MouseEvent"],
        answer: 0,
        explanation: "React.FormEvent<HTMLFormElement> is the standard type for form submission handlers.",
      },
    ],
    drill: [
      "Type a custom Button component with optional variant and onClick props.",
      "Initialize a nullable object state with useState<User | null>(null).",
      "Type a form submit handler using React.FormEvent<HTMLFormElement>.",
      "Build a typed input handler using React.ChangeEvent<HTMLInputElement>.",
      "Explain typing React props in 60 seconds.",
    ],
  },
  {
    id: "ts-m13",
    number: 13,
    title: "Module 13: TypeScript with Node.js, Express, and Environment Variables",
    emoji: "🟢",
    summary: "Module 13: TypeScript with Node.js, Express, and Environment Variables",
    content: `## Module 13: TypeScript with Node.js, Express, and Environment Variables

### 13.1 Module Overview

Using TypeScript on the backend with Node.js and Express provides end-to-end type safety. This module covers typing environment variables, Express routes, request bodies, query params, service functions, and structured API error responses.

By the end of this module, you should be able to:

- Augment global Node.js environment variables (\`process.env\`).
- Type Express route handlers (\`Request\`, \`Response\`).
- Separate request body DTOs and database models using utility types.
- Build structured, typed API responses.

---

### 13.2 Typing Environment Variables (\`process.env\`)

By default, all properties on \`process.env\` are typed as \`string | undefined\`. You can declare global process environment interfaces:

\`\`\`typescript
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      DATABASE_URL?: string;
      JWT_SECRET?: string;
      NODE_ENV?: "development" | "production" | "test";
    }
  }
}

export {}; // Ensures this file is treated as a module
\`\`\`

\`\`\`typescript
const port = Number(process.env.PORT ?? "3000");
\`\`\`

---

### 13.3 Typing Express Request and Response Handlers

\`\`\`typescript
import express, { Request, Response } from "express";

const app = express();
app.use(express.json());

interface CreateUserBody {
  name: string;
  email: string;
}

interface UserResponse {
  id: number;
  name: string;
  email: string;
}

// Request<Params, ResBody, ReqBody, ReqQuery>
app.post(
  "/api/users",
  (
    req: Request<unknown, unknown, CreateUserBody>,
    res: Response<{ success: boolean; data?: UserResponse; message?: string }>
  ) => {
    const { name, email } = req.body;

    if (!name || !email) {
      res.status(400).json({ success: false, message: "Missing required fields" });
      return;
    }

    const newUser: UserResponse = { id: Date.now(), name, email };
    res.status(201).json({ success: true, data: newUser });
  }
);
\`\`\`

---

### 13.4 Layered Service Architecture with Utility Types

\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
};

// DTO for creation excludes server-generated fields
type CreateUserInput = Omit<User, "id" | "createdAt">;

async function createUser(input: CreateUserInput): Promise<User> {
  return {
    id: Date.now(),
    name: input.name,
    email: input.email,
    createdAt: new Date(),
  };
}
\`\`\`

---

### 13.5 Structured Error Handling

\`\`\`typescript
type ApiError = {
  success: false;
  message: string;
};

type ApiSuccess<T> = {
  success: true;
  data: T;
};

type ApiResponse<T> = ApiSuccess<T> | ApiError;

function handleError(error: unknown): ApiError {
  if (error instanceof Error) {
    return { success: false, message: error.message };
  }
  return { success: false, message: "An unexpected error occurred" };
}
\`\`\`

---

### 13.6 Practice Exercises

1. Augment \`NodeJS.ProcessEnv\` with a custom \`DATABASE_URL\` string.
2. Build an Express route handler typed with URL route params (\`req.params.id\`).
3. Create a unified \`ApiResponse<T>\` envelope type for an API service.
4. Separate a database entity type from its API input DTO using \`Omit\`.

---

### 13.7 Module Recap

In this module, you learned:

- How to augment \`process.env\` globally for autocompletion on environment variables.
- How to type Express request bodies and response payloads.
- How to derive input DTOs using \`Omit\` and \`Pick\`.
- How to structure unified, typed API response wrappers.`,
    quiz: [
      {
        q: "What type are properties on process.env by default in Node.js?",
        options: ["string", "string | undefined", "any", "unknown"],
        answer: 1,
        explanation:
          "By default, every key on process.env is typed as string | undefined because variables might not be set in the environment.",
      },
      {
        q: "How can you augment global NodeJS.ProcessEnv across a TypeScript project?",
        options: [
          "Using 'declare global { namespace NodeJS { interface ProcessEnv { ... } } }'",
          "Editing node_modules directly",
          "Re-installing @types/node",
          "Using tsc --env",
        ],
        answer: 0,
        explanation:
          "Declaration merging inside 'declare global { namespace NodeJS { interface ProcessEnv { ... } } }' adds typed properties to process.env.",
      },
      {
        q: "What are the third and fourth generic type parameters of Express's Request type?",
        options: ["ReqBody and ReqQuery", "Headers and Cookies", "Params and Locals", "Session and Flash"],
        answer: 0,
        explanation: "Express defines Request<Params, ResBody, ReqBody, ReqQuery>.",
      },
      {
        q: "Why should API creation DTOs use 'Omit<User, \"id\">' instead of duplicating fields?",
        options: [
          "It runs faster",
          "It keeps DTOs synchronized with changes to the underlying model automatically",
          "Express requires Omit",
          "It enables MongoDB validation",
        ],
        answer: 1,
        explanation:
          "Deriving DTOs with Omit ensures that changes to model properties propagate without manual duplication.",
      },
      {
        q: "What type guard safely handles an unknown caught error in Node.js?",
        options: ["typeof error === 'error'", "error instanceof Error", "error.isError()", "Array.isArray(error)"],
        answer: 1,
        explanation:
          "Checking 'error instanceof Error' narrows caught unknown values to Error instances with .message.",
      },
    ],
    drill: [
      "Augment NodeJS.ProcessEnv with custom environment variables.",
      "Type an Express POST route handler with a typed request body.",
      "Create a typed service layer function returning a Promise<User>.",
      "Narrow caught unknown errors using error instanceof Error.",
      "Explain typing Express requests in 60 seconds.",
    ],
  },
  {
    id: "ts-m14",
    number: 14,
    title: "Module 14: Type Assertions, Safety, and Runtime Validation",
    emoji: "🚦",
    summary: "Module 14: Type Assertions, Safety, and Runtime Validation",
    content: `## Module 14: Type Assertions, Safety, and Runtime Validation

### 14.1 Module Overview

Type assertions (\`as Type\`) override the compiler and declare: "Trust me, I know the type." However, type assertions perform **no runtime checks**. Unsafe assertions on external data (API responses, local storage, form input) can cause runtime crashes in production. This module explains safe versus unsafe assertions and shows how to use schema validation tools like Zod for true runtime type safety.

By the end of this module, you should be able to:

- Understand how type assertions (\`as\`) work and when to avoid them.
- Avoid the non-null assertion operator (\`!\`) anti-pattern.
- Recognize that compile-time types offer no protection against external data.
- Integrate runtime schema validation with Zod.

---

### 14.2 The Danger of Type Assertions

\`\`\`typescript
// Unsafe assertion
const data = JSON.parse('{"name": "Sanjay"}') as { id: number; name: string };

// Compiles with zero errors, but crashes at runtime!
console.log(data.id.toFixed(2)); // TypeError: Cannot read properties of undefined
\`\`\`

**Rule:** Type assertions do **not** convert, parse, or validate values at runtime. They simply silence the compiler.

---

### 14.3 Misusing the Non-Null Assertion Operator (\`!\`)

\`\`\`typescript
// Dangerous: throws runtime error if element is missing
const button = document.querySelector("#submit-btn")!;

// Safe: runtime guard
const submitBtn = document.querySelector("#submit-btn");
if (!submitBtn) {
  throw new Error("Submit button element not found in DOM");
}
\`\`\`

---

### 14.4 True Runtime Validation with Zod

To safely validate external data (APIs, forms, local storage), use a runtime schema validation library such as Zod. Zod validates data at runtime and automatically infers the static TypeScript type:

\`\`\`typescript
import { z } from "zod";

// 1. Define runtime validation schema
const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
});

// 2. Automatically derive static TypeScript type from schema
type User = z.infer<typeof UserSchema>;

// 3. Validate external network payload at runtime
async function fetchUser(url: string): Promise<User> {
  const response = await fetch(url);
  const json = await response.json();

  // Throws if payload doesn't match schema; returns typed User on success
  return UserSchema.parse(json);
}
\`\`\`

---

### 14.5 Practice Exercises

1. Identify an unsafe \`as\` assertion in an existing codebase and replace it with a type guard.
2. Build a Zod schema for login form credentials (\`email\`, \`password\`) and infer its TypeScript type.
3. Replace a non-null assertion on a DOM query with an explicit runtime check.
4. Safely parse JSON from \`localStorage\` using runtime validation.

---

### 14.6 Module Recap

In this module, you learned:

- \`as Type\` is a compile-time override, not runtime data validation.
- Non-null assertions (\`!\`) can lead to runtime crashes if elements are missing.
- Libraries like Zod bridge compile-time types and runtime safety.`,
    quiz: [
      {
        q: "What does the type assertion 'val as string' do at JavaScript runtime?",
        options: [
          "Converts val to a string using .toString()",
          "Validates that val is a string",
          "Nothing; assertions are completely erased at compile time",
          "Throws a TypeError if val is not a string",
        ],
        answer: 2,
        explanation:
          "Type assertions are erased during compilation and do not perform any runtime casting or validation.",
      },
      {
        q: "Why is 'response.json() as Promise<User>' considered unsafe?",
        options: [
          "It is slow",
          "The API could return invalid or unexpected data that does not match the User type, causing runtime crashes",
          "TypeScript rejects the syntax",
          "Fetch doesn't support promises",
        ],
        answer: 1,
        explanation:
          "Type assertions bypass compiler checks without verifying the actual shape of the received network payload.",
      },
      {
        q: "What does the non-null assertion operator (!) tell TypeScript?",
        options: [
          "The value is definitely false",
          "Trust that the value is neither null nor undefined at this point",
          "Delete the variable",
          "Invert the boolean",
        ],
        answer: 1,
        explanation:
          "! tells TypeScript to exclude null and undefined from a variable's type without adding a runtime check.",
      },
      {
        q: "What library feature allows deriving a TypeScript type directly from a Zod schema?",
        options: ["z.typeOf<Schema>", "z.infer<typeof Schema>", "z.extract<Schema>", "z.getType<Schema>"],
        answer: 1,
        explanation:
          "z.infer<typeof Schema> generates the static TypeScript type directly from the runtime schema definition.",
      },
      {
        q: "When is a type assertion ('as') genuinely appropriate?",
        options: [
          "On all incoming API payloads",
          "When you have more specific type information than TypeScript can infer (e.g. narrow element types after checking)",
          "To disable strictNullChecks",
          "Always",
        ],
        answer: 1,
        explanation:
          "Assertions are appropriate only when you have domain knowledge the compiler cannot infer, such as specialized DOM element types.",
      },
    ],
    drill: [
      "Demonstrate why an unchecked 'as' assertion fails at runtime.",
      "Replace a non-null assertion (!) on a DOM query with an if guard.",
      "Create a Zod schema and infer its static TypeScript type with z.infer.",
      "Safely parse an untrusted JSON string using a schema validator.",
      "Explain compile-time vs runtime validation in 60 seconds.",
    ],
  },
  {
    id: "ts-m15",
    number: 15,
    title: "Module 15: Common Anti-Patterns, Traps, and Best Practices",
    emoji: "🚀",
    summary: "Module 15: Common Anti-Patterns, Traps, and Best Practices",
    content: `## Module 15: Common Anti-Patterns, Traps, and Best Practices

### 15.1 Module Overview

Writing professional TypeScript means avoiding common anti-patterns like overuse of \`any\`, unsafe type assertions, complex types built too early, and poor state modeling. This module covers best practices that keep codebases clean and maintainable.

By the end of this module, you should be able to:

- Avoid relying on \`any\` in production code.
- Model application state cleanly with discriminated unions instead of boolean flags.
- Avoid over-typing code when inference is already clear.
- Choose between union literals and numeric/string enums.
- Apply a practical checklist for production TypeScript projects.

---

### 15.2 The 6 Common TypeScript Traps

**Trap 1: Overusing \`any\`**

\`any\` turns off the type checker and spreads through codebases. Replace \`any\` with \`unknown\`, generics, or explicit types.

**Trap 2: Unsafe Type Assertions**

Avoid casting unvalidated API responses with \`as User\`. Validate incoming data with Zod or type guards instead.

**Trap 3: Misusing the Non-Null Assertion Operator (\`!\`)**

Avoid \`document.querySelector("#btn")!\`. Use explicit \`if (!btn)\` checks to handle missing elements gracefully.

**Trap 4: Weak Boolean State Modeling**

Avoid objects with multiple optional booleans:

\`\`\`typescript
// Bad: allows impossible states like { loading: true, error: "Failed" }
type BadState = {
  loading: boolean;
  error?: string;
  data?: string[];
};

// Good: discriminated union enforces one valid state at a time
type GoodState =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };
\`\`\`

**Trap 5: Confusing Compile-Time Types with Runtime Safety**

TypeScript types disappear after compilation. Always validate data from untrusted sources (APIs, forms, local storage) at runtime.

**Trap 6: Overusing Enums**

Traditional numeric or string enums generate extra JavaScript code and have historical quirks. In modern TypeScript, union literals are often preferred:

\`\`\`typescript
// Often preferred in modern TypeScript:
type Role = "student" | "mentor" | "admin";
\`\`\`

---

### 15.3 When NOT to Add Type Annotations

Let TypeScript's inference engine work for you. Avoid redundant type annotations on simple declarations:

\`\`\`typescript
// Unnecessary noise:
const name: string = "Sanjay";
const count: number = 42;

// Clean and idiomatic:
const name = "Sanjay";
const count = 42;
\`\`\`

Add explicit type annotations for:
- Function parameters and public API return types.
- Complex objects where you want to catch missing properties immediately.
- Empty collections that will be populated later (e.g. \`const items: string[] = []\`).

---

### 15.4 Production TypeScript Checklist

- Enable \`"strict": true\` in \`tsconfig.json\`.
- Keep \`"noImplicitAny": true\` and \`"strictNullChecks": true\` turned on.
- Use \`unknown\` instead of \`any\` for dynamic or unvalidated inputs.
- Prefer union literal types over enums for simple string sets.
- Use discriminated unions for complex or multi-step state.
- Validate external API payloads at runtime with schemas.
- Derive new types with utility types (\`Pick\`, \`Omit\`, \`Partial\`) instead of duplicating definitions.

---

### 15.5 Practice Exercises

1. Audit an existing codebase to find and remove unnecessary \`any\` usages.
2. Refactor a multi-boolean component state into a discriminated union.
3. Remove redundant variable annotations that TypeScript infers accurately.
4. Replace a numeric enum with a string union literal type.

---

### 15.6 Module Recap

In this module, you learned:

- Why \`any\` should be replaced with \`unknown\`, generics, or explicit types.
- How discriminated unions prevent invalid state combinations.
- When to rely on type inference rather than adding redundant annotations.
- A comprehensive checklist for building robust, maintainable TypeScript projects.`,
    quiz: [
      {
        q: 'Why is \'type State = | { status: "loading" } | { status: "success"; data: string[] }\' better than using multiple booleans?',
        options: [
          "It uses less memory",
          "It makes invalid states (e.g. loading: true AND error: true) impossible to represent",
          "It is required by React",
          "It compiles faster",
        ],
        answer: 1,
        explanation: "Discriminated unions ensure that mutually exclusive states cannot be active simultaneously.",
      },
      {
        q: "Why are union string literals ('admin' | 'user') often preferred over enums in modern TypeScript?",
        options: [
          "Enums do not compile",
          "Union literals produce clean, zero-runtime JavaScript and integrate naturally with string values",
          "Enums are deprecated",
          "Union literals run faster",
        ],
        answer: 1,
        explanation:
          "Union literals do not generate extra runtime JavaScript objects, have no nominal quirks, and work seamlessly with plain strings.",
      },
      {
        q: "What should you do when assigning an empty array 'const list = [];'?",
        options: [
          "Leave it unannotated",
          "Explicitly annotate the element type: 'const list: Item[] = [];'",
          "Cast it using 'as any[]'",
          "Use a tuple",
        ],
        answer: 1,
        explanation:
          "Empty arrays are inferred as any[] or never[] without an annotation, so specifying the element type upfront is recommended.",
      },
      {
        q: "What does 'as const' do on an array definition 'const roles = ['admin', 'user'] as const'?",
        options: [
          "Makes the array mutable",
          "Makes the array deeply readonly and infers literal string tuple types",
          "Exports the array",
          "Converts it to an enum",
        ],
        answer: 1,
        explanation: "'as const' narrows types to their exact literal values and marks properties/arrays as readonly.",
      },
      {
        q: "Should every local variable declaration have an explicit type annotation in TypeScript?",
        options: [
          "Yes, TypeScript requires explicit types on all declarations",
          "No, TypeScript's type inference should be trusted for obvious local assignments",
          "Only if strict mode is enabled",
          "Only for numbers",
        ],
        answer: 1,
        explanation:
          "Over-annotating adds clutter; idiomatic TypeScript relies on type inference for clear local assignments.",
      },
    ],
    drill: [
      "Refactor a multi-boolean state object into a clean discriminated union.",
      "Replace an enum with a union literal type and an 'as const' array.",
      "Remove redundant primitive type annotations from local variables.",
      "Inspect code for unsafe non-null assertions and replace them with runtime guards.",
      "Explain the top 3 TypeScript best practices in 60 seconds.",
    ],
  },
  {
    id: "ts-m16",
    number: 16,
    title: "Module 16: TypeScript Interview Questions – Part 1 (Q1–Q23)",
    emoji: "❓",
    summary: "Module 16: TypeScript Interview Questions – Part 1 (Q1–Q23)",
    content: `## Module 16: TypeScript Interview Questions – Part 1 (Q1–Q23)

### 16.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is TypeScript and why is it used?

TypeScript is a strongly typed superset of JavaScript developed by Microsoft. It adds optional static types, interfaces, generics, and compile-time verification, then compiles down to plain JavaScript.

**Interview-ready answer**

TypeScript is JavaScript with static types. It improves developer productivity and code reliability by catching type-related bugs during development, enhancing autocomplete, and making large codebases easier to refactor safely. It compiles to plain JavaScript and adds zero runtime overhead.

---

### Q2. How is TypeScript different from JavaScript?

JavaScript is dynamically typed, so type errors typically appear at runtime. TypeScript adds static type checking at compile time. TypeScript introduces interfaces, generics, and utility types that are erased during compilation, emitting plain JavaScript that runs in any standard browser or Node.js environment.

---

### Q3. What is type inference?

Type inference is TypeScript's ability to deduce a value's type automatically without requiring explicit type annotations.

\`\`\`typescript
let platform = "CodeStudio"; // Inferred as string
let score = 95;              // Inferred as number
\`\`\`

---

### Q4. What is structural typing?

Structural typing (often called compile-time duck typing) means TypeScript checks type compatibility based on the **shape and properties** of a value, rather than requiring an explicit declared class name or nominal type.

\`\`\`typescript
type User = { name: string };
const student = { name: "Sanjay", roll: 101 };
const u: User = student; // Valid: student has the required 'name' property
\`\`\`

---

### Q5. What is the difference between interface and type?

Both model object shapes. An \`interface\` supports **declaration merging** and can be extended with \`extends\`. A \`type\` alias is more versatile: it can define union types, primitives, tuples, and mapped types, but cannot be merged.

---

### Q6. What is the difference between any and unknown?

\`any\` disables type checking entirely, allowing arbitrary property and method calls. \`unknown\` is type-safe: you can assign any value to it, but TypeScript requires you to narrow its type (e.g. with \`typeof\` or type guards) before performing operations on it.

---

### Q7. What is never?

\`never\` represents values that can never occur. It is used as the return type for functions that always throw an exception or loop indefinitely, and as the fallback in exhaustive \`switch\` statements.

---

### Q8. What is a union type?

A union type (\`A | B\`) represents a value that can be any one of several types. Callers can only access members shared by all constituents of the union until the type is narrowed.

---

### Q9. What is type narrowing?

Type narrowing is the process where TypeScript refines a broad type into a more specific type within conditional branches using control-flow analysis (via \`typeof\`, \`instanceof\`, \`in\`, or equality checks).

---

### Q10. What is a type guard?

A type guard is a runtime check that helps TypeScript narrow a value to a more specific type. Examples include \`typeof x === "string"\`, \`x instanceof Date\`, and custom type predicates (\`val is Type\`).

---

### Q11. What is a discriminated union?

A discriminated union is a union of object types that share a common literal property (the discriminant). TypeScript uses this shared property to narrow the union in \`if\` or \`switch\` statements.

\`\`\`typescript
type Response =
  | { status: "success"; data: string }
  | { status: "error"; message: string };
\`\`\`

---

### Q12. What are generics?

Generics allow functions, interfaces, and classes to work with multiple types while preserving type safety.

\`\`\`typescript
function identity<T>(arg: T): T {
  return arg;
}
\`\`\`

---

### Q13. What is a generic constraint?

A generic constraint limits which types can be used with a generic parameter using the \`extends\` keyword:

\`\`\`typescript
function logId<T extends { id: number }>(item: T) {
  console.log(item.id);
}
\`\`\`

---

### Q14. What is Partial<T>?

\`Partial<T>\` makes all properties of type \`T\` optional:

\`\`\`typescript
type User = { name: string; age: number };
type UpdateUser = Partial<User>; // { name?: string; age?: number }
\`\`\`

---

### Q15. What is Pick<T, K>?

\`Pick<T, K>\` constructs a new type by selecting a specified set of keys \`K\` from \`T\`:

\`\`\`typescript
type PublicUser = Pick<User, "name">;
\`\`\`

---

### Q16. What is Omit<T, K>?

\`Omit<T, K>\` constructs a new type by picking all properties from \`T\` and removing the specified keys \`K\`:

\`\`\`typescript
type UserWithoutPassword = Omit<User, "passwordHash">;
\`\`\`

---

### Q17. What is Record<K, V>?

\`Record<K, V>\` constructs an object type whose property keys are of type \`K\` and property values are of type \`V\`:

\`\`\`typescript
type RoleMap = Record<"admin" | "user", boolean>;
\`\`\`

---

### Q18. What is readonly?

\`readonly\` is a compile-time modifier that prevents properties or array elements from being reassigned after initialization.

---

### Q19. What is a tuple?

A tuple is an array with a fixed length where each position has a specific, known type:

\`\`\`typescript
type Coords = [number, number];
\`\`\`

---

### Q20. What is an enum, and should you use it?

An \`enum\` defines a set of named constants. In modern TypeScript, union string literal types (\`"admin" | "editor" | "viewer"\`) are often preferred because they produce cleaner JavaScript without generating runtime objects.

---

### Q21. What is a type assertion?

A type assertion (\`val as Type\`) tells the compiler to treat a value as a specific type. It performs no runtime checks or conversions.

---

### Q22. What is the difference between 'as' and 'satisfies'?

\`as Type\` asserts a type, potentially widening or overriding inferred information. \`satisfies Type\` validates that a value conforms to a type contract while **preserving its specific inferred literal type**.

---

### Q23. What is strictNullChecks?

\`strictNullChecks\` is a compiler option that ensures \`null\` and \`undefined\` are not automatically permitted in other types unless explicitly included in a union.

---

### 16.2 Part 1 Recap

You have completed the first 23 core TypeScript interview questions, covering types, inference, narrowing, generics, utility types, and compiler settings. Proceed to Part 2 for questions on advanced types, React, Node.js, and architectural decisions.`,
    quiz: [
      {
        q: "What does structural typing base type compatibility on?",
        options: [
          "Explicit class names and interface declarations only",
          "The shape and properties of a value",
          "File system directory paths",
          "Runtime metadata tags",
        ],
        answer: 1,
        explanation:
          "Structural typing matches types based on whether values satisfy the required shape and properties.",
      },
      {
        q: "What is the return type of a function that always throws an error?",
        options: ["void", "never", "undefined", "null"],
        answer: 1,
        explanation: "Functions that never return normally have the return type never.",
      },
      {
        q: "Which utility type makes all properties of an interface optional?",
        options: ["Optional<T>", "Partial<T>", "Nullable<T>", "Omit<T>"],
        answer: 1,
        explanation: "Partial<T> transforms all properties of T into optional properties.",
      },
      {
        q: "Why is 'unknown' preferred over 'any' for external inputs?",
        options: [
          "It runs faster",
          "It prevents operations on the value until its type is explicitly narrowed",
          "It converts the input to JSON automatically",
          "It is required by strict mode",
        ],
        answer: 1,
        explanation: "unknown forces developers to narrow the value via runtime checks before accessing properties.",
      },
      {
        q: "What does the satisfies operator do?",
        options: [
          "Asserts a type blindly like 'as'",
          "Validates that a value matches a type while preserving its specific inferred type",
          "Converts values at runtime",
          "Freezes objects",
        ],
        answer: 1,
        explanation: "satisfies verifies type compatibility without widening property types.",
      },
    ],
    drill: [
      "Explain the difference between interface and type out loud.",
      "Write an example of a discriminated union with an exhaustive switch.",
      "Demonstrate why unknown is safer than any.",
      "Use Pick and Omit on a sample user model.",
      "Deliver your 60-second summary of structural typing.",
    ],
  },
  {
    id: "ts-m17",
    number: 17,
    title: "Module 17: TypeScript Interview Questions – Part 2 (Q24–Q45)",
    emoji: "🏆",
    summary: "Module 17: TypeScript Interview Questions – Part 2 (Q24–Q45)",
    content: `## Module 17: TypeScript Interview Questions – Part 2 (Q24–Q45)

### 17.1 Overview

Part 2 covers compiler options, advanced types, React integration, Node.js backends, and practical architecture questions.

---

### Q24. What is noImplicitAny?

A compiler flag that raises an error whenever TypeScript cannot infer a type and would otherwise fall back to \`any\`.

---

### Q25. What is the difference between void and undefined?

\`void\` is a return type indicating that a function does not return a useful value. \`undefined\` is an actual JavaScript primitive value.

---

### Q26. What is an abstract class?

A base class that cannot be instantiated directly with \`new\` and can define abstract methods that concrete derived classes must implement.

---

### Q27. What is method overloading in TypeScript?

Defining multiple call signatures for a single function name, backed by one unified implementation that handles all signature variants.

---

### Q28. What is keyof?

The \`keyof\` operator produces a union of string, number, or symbol literal keys belonging to an object type.

---

### Q29. What is an indexed access type?

Looking up a property's type using bracket notation on a type definition:

\`\`\`typescript
type UserName = User["name"]; // string
\`\`\`

---

### Q30. What is a mapped type?

A type that creates new types by iterating over property keys of an existing type using the \`[K in keyof T]\` syntax.

---

### Q31. What is a conditional type?

A type expression that selects one of two possible types based on a condition:

\`\`\`typescript
type IsString<T> = T extends string ? true : false;
\`\`\`

---

### Q32. How do you type an API response?

Wrap the payload in a generic envelope interface:

\`\`\`typescript
type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};
\`\`\`

---

### Q33. Does TypeScript validate API data at runtime?

**No.** TypeScript types are completely erased after compilation. To validate incoming data from external APIs, use a runtime validation library like Zod.

---

### Q34. How do you type React props?

Define a type alias or interface for the component's props:

\`\`\`tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};
\`\`\`

---

### Q35. How do you type React state with useState?

Pass the type as a generic parameter to \`useState\`:

\`\`\`tsx
const [user, setUser] = useState<User | null>(null);
\`\`\`

---

### Q36. How do you type React events?

Use React's synthetic event types:
- \`React.ChangeEvent<HTMLInputElement>\` for inputs
- \`React.FormEvent<HTMLFormElement>\` for form submission
- \`React.MouseEvent<HTMLButtonElement>\` for clicks

---

### Q37. How do you type environment variables in Node.js?

Augment \`NodeJS.ProcessEnv\` using declaration merging:

\`\`\`typescript
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      DATABASE_URL?: string;
    }
  }
}
\`\`\`

---

### Q38. What is declaration merging?

TypeScript's ability to merge multiple declarations of the same interface or namespace into a single unified definition.

---

### Q39. What is unknown used for in real projects?

For handling data whose shape is not guaranteed at compile time: \`JSON.parse()\` results, external API responses before validation, caught error objects, and untyped third-party data.

---

### Q40. What is the difference between type and typeof?

- \`type\`: Declares a new type alias.
- \`typeof\`: Queries and extracts the static type of a JavaScript variable or expression.

---

### Q41. What is the infer keyword?

Used inside conditional types to declare and deduce a type variable dynamically (e.g., extracting an array's element type or a Promise's resolved value).

---

### Q42. What is satisfies in TypeScript?

An operator that checks that an expression conforms to a type without widening its specific inferred literal type.

---

### Q43. What is as const?

A const assertion that makes an object or array deeply \`readonly\` and narrows all primitive values to their exact literal types:

\`\`\`typescript
const roles = ["admin", "editor"] as const;
type Role = (typeof roles)[number]; // "admin" | "editor"
\`\`\`

---

### Q44. What are common TypeScript mistakes?

1. Overusing \`any\`.
2. Relying on unsafe \`as\` type assertions without validation.
3. Trusting external API responses without runtime checking.
4. Misusing non-null assertions (\`!\`).
5. Over-annotating code where inference is already clear.
6. Not enabling strict mode in \`tsconfig.json\`.

---

### Q45. How should you explain TypeScript on your resume in an interview?

**Weak answer**

"I know TypeScript."

**Strong answer**

"I use TypeScript to build type-safe React and Node.js applications. I use type inference, interfaces, discriminated unions for state management, generics, and utility types. I understand that TypeScript provides compile-time checking rather than runtime validation, so I use Zod for validating external API responses and form inputs."

**If you built a project**

"I built a type-safe task management system using React, Node.js, and TypeScript. I modeled async request states with discriminated unions, shared API response types between client and server, and validated incoming payloads with Zod."

---

### 17.2 Part 2 Recap

You have completed all 45 TypeScript interview questions, covering language fundamentals, compiler configuration, advanced type transformations, React and Node.js patterns, and architectural decision-making. Continue to Module 18 for quick revision sheets, common traps, resume checklists, and project blueprints.`,
    quiz: [
      {
        q: "What does 'as const' do to an array ['admin', 'viewer']?",
        options: [
          "Freezes it in browser memory with Object.freeze",
          "Marks it as deeply readonly and infers a readonly tuple of literal types ['admin', 'viewer']",
          "Converts it to an enum",
          "Throws an error",
        ],
        answer: 1,
        explanation: "'as const' narrows elements to their literal string types and marks the collection as readonly.",
      },
      {
        q: "Which keyword extracts an unknown type inside a conditional type expression?",
        options: ["extract", "infer", "typeOf", "keyof"],
        answer: 1,
        explanation: "The 'infer' keyword introduces a type variable within the extends clause of a conditional type.",
      },
      {
        q: "Why should API responses be validated at runtime even in a 100% TypeScript project?",
        options: [
          "TypeScript types are erased at compile time and cannot verify network payloads",
          "TypeScript is too slow for network calls",
          "Express requires validation",
          "Fetch doesn't work with TypeScript",
        ],
        answer: 0,
        explanation:
          "Because types are erased during build, external runtime data must be validated with tools like Zod.",
      },
      {
        q: "What does the typeof operator do when used in a type position?",
        options: [
          "Runs JavaScript typeof at runtime",
          "Extracts the compile-time type of a value or variable",
          "Converts an object to JSON",
          "Checks if a variable is defined",
        ],
        answer: 1,
        explanation: "In type positions, 'typeof value' queries and returns the static TypeScript type of that value.",
      },
      {
        q: "How do you type a React input change event?",
        options: ["React.InputEvent", "React.ChangeEvent<HTMLInputElement>", "React.FormEvent", "Event"],
        answer: 1,
        explanation: "React.ChangeEvent<HTMLInputElement> is the standard type for input change handlers.",
      },
    ],
    drill: [
      "Use 'as const' to derive a union type from an array.",
      "Extract a return type using ReturnType<typeof fn>.",
      "Write a conditional type using infer to extract an array's item type.",
      "Deliver your 60-second TypeScript resume elevator pitch.",
      "Conduct a mock interview on Questions Q24–Q45.",
    ],
  },
  {
    id: "ts-m18",
    number: 18,
    title: "Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "📋",
    summary: "Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects

### 18.1 Module Overview

This final module brings together your TypeScript knowledge into a quick revision reference, highlights the 6 most common traps that fail technical interviews, provides a 4-level resume readiness checklist, and details project implementations you can build and defend.

---

### 18.2 Learning Map

\`\`\`text
TypeScript Fundamentals & Setup
   ↓
Basic Types, Inference, unknown & never
   ↓
Objects, Tuples & Record<K, V>
   ↓
Functions & Overload Signatures
   ↓
Interfaces vs Type Aliases
   ↓
Unions, Literals & Narrowing
   ↓
Type Guards & Discriminated Unions
   ↓
Generics & Constraints
   ↓
Utility Types (Partial, Pick, Omit...)
   ↓
Classes & Access Modifiers
   ↓
Advanced Types (keyof, mapped, satisfies)
   ↓
React + TypeScript
   ↓
Node.js + TypeScript
   ↓
45 Interview Questions Mastery
\`\`\`

---

### 18.3 Quick Revision Sheet

**\`any\` vs \`unknown\`**

- \`any\`: Disables type checking. Avoid in production code.
- \`unknown\`: Type-safe; requires narrowing before use. Preferred for unvalidated data.

**\`interface\` vs \`type\`**

- \`interface\`: Supports declaration merging and \`extends\`. Ideal for extensible object models.
- \`type\`: Supports unions, primitives, tuples, and mapped types. Cannot be merged.

**Narrowing Operators**

- \`typeof\`: Primitives (\`"string"\`, \`"number"\`, etc.).
- \`instanceof\`: Class instances and Dates.
- \`in\`: Object properties.
- \`param is Type\`: Custom type guard predicate functions.
- Discriminated union: Matching on a common literal tag property.

**Essential Utility Types**

- \`Partial<T>\`: All properties optional.
- \`Required<T>\`: All properties required.
- \`Readonly<T>\`: All properties read-only.
- \`Pick<T, K>\`: Selects specified properties.
- \`Omit<T, K>\`: Removes specified properties.
- \`Record<K, V>\`: Constructs a dictionary type.
- \`ReturnType<T>\`: Extracts a function's return type.

---

### 18.4 The 6 Common TypeScript Traps

**Trap 1: Overusing \`any\`**

Silences compiler warnings and allows bugs to spread. Use \`unknown\` with narrowing instead.

**Trap 2: Unsafe Type Assertions (\`as\`)**

Casting unvalidated network responses with \`as User\` gives false confidence without runtime verification. Use Zod to validate incoming data.

**Trap 3: Non-Null Assertion Abuse (\`!\`)**

Using \`document.querySelector(...)!\` causes runtime errors if the element is absent. Use runtime \`if\` checks instead.

**Trap 4: Multi-Boolean State Modeling**

Avoid objects with multiple optional booleans (\`{ loading, error, data }\`). Use discriminated unions instead.

**Trap 5: Confusing Compile-Time Types with Runtime Safety**

TypeScript types are erased during compilation. External data must always be validated at runtime.

**Trap 6: Overusing Enums**

Traditional enums generate extra JavaScript and have historical quirks. Use string literal union types instead.

---

### 18.5 Resume Readiness Checklist

**Level 1: Familiar**

- Add basic type annotations for primitives, arrays, and objects.
- Write functions with typed parameters and return types.
- Understand basic type inference and set up a simple \`tsconfig.json\`.

**Level 2: Working Knowledge**

- Use interfaces, type aliases, and union types comfortably.
- Apply narrowing and type guards in control-flow branches.
- Use generic functions and \`ApiResponse<T>\` interfaces.
- Use utility types: \`Partial\`, \`Pick\`, \`Omit\`, and \`Record\`.
- Type React props, state, event handlers, and forms.
- Enable strict mode in \`tsconfig.json\`.

**Level 3: Proficient (Resume-Ready)**

- Explain structural typing and why \`unknown\` is safer than \`any\`.
- Design discriminated unions for complex application and async states.
- Use advanced types: \`keyof\`, indexed access, mapped types, and \`satisfies\`.
- Type Express routes, services, and environment variables.
- Validate external API data with runtime schemas like Zod.
- Build and defend an end-to-end TypeScript application.

**Level 4: Interview-Validated**

- Score 80%+ on technical TypeScript assessments.
- Confidently explain generics, narrowing, and discriminated unions verbally.
- Solve type-level coding exercises and debugging challenges.
- Defend architecture and typing decisions in technical mock interviews.

---

### 18.6 Recommended Portfolio Project: Typed Task Manager

**Key Features**

1. Create, edit, and delete tasks with priority levels.
2. Filter tasks by completion status and priority.
3. Manage async state using a discriminated union (\`idle\`, \`loading\`, \`success\`, \`error\`).
4. Validate API responses and form inputs with Zod.
5. Persist task data in local storage with safe schema parsing.

**TypeScript Concepts Demonstrated**

- Interfaces and type aliases.
- Discriminated unions for application state.
- Generic API response wrappers.
- Utility types (\`Omit\`, \`Partial\`) for task creation and update DTOs.
- Zod runtime validation with inferred static types.
- Typed React components, hooks, and event handlers.

**Resume Bullet Example**

> Built a type-safe React Task Manager using TypeScript discriminated unions for async states, generic API utilities, Zod runtime validation, and typed form/event handling.

---

### 18.7 Final Study Plan

1. Review Modules 1–6 and test all code examples in a TypeScript environment.
2. Review Modules 7–11, focusing on discriminated unions, generics, and utility types.
3. Review Modules 12–15 to understand React and Node.js typing patterns.
4. Practice answering all 45 interview questions in Modules 16–17 out loud without notes.
5. Build the Typed Task Manager project and practice explaining its architecture.

---

### 18.8 Module Recap

In this module, you reviewed:

- A quick revision reference for core types, narrowing tools, and utility types.
- The 6 most common TypeScript traps and how to avoid them.
- A 4-level resume readiness assessment.
- Architecture and resume talking points for an end-to-end portfolio project.`,
    quiz: [
      {
        q: "What is the recommended replacement for 'as Type' assertions on external API data?",
        options: [
          "Runtime schema validation libraries like Zod with z.infer",
          "any",
          "Disabling strict mode",
          "eval()",
        ],
        answer: 0,
        explanation: "Zod validates data at runtime and infers the static TypeScript type automatically.",
      },
      {
        q: "Why should you avoid non-null assertions (!) on DOM queries in production?",
        options: [
          "They slow down the application",
          "If the DOM element is missing, a runtime TypeError crash occurs",
          "They are not supported in React",
          "They compile to null",
        ],
        answer: 1,
        explanation: "! silences the compiler but offers no runtime protection if an element is missing from the DOM.",
      },
      {
        q: "What is the primary advantage of string union literals over TypeScript enums?",
        options: [
          "They generate extra helper functions",
          "They are zero-runtime abstractions that produce no extra JavaScript code and match plain strings naturally",
          "They support declaration merging",
          "They cannot be exported",
        ],
        answer: 1,
        explanation: "Union literals disappear at compile time and work seamlessly with plain JavaScript strings.",
      },
      {
        q: "What does strictNullChecks: true in tsconfig.json help prevent?",
        options: [
          "Infinite loops",
          "Uncaught 'Cannot read properties of undefined' runtime crashes",
          "Syntax errors",
          "Slow compile times",
        ],
        answer: 1,
        explanation: "strictNullChecks forces developers to explicitly handle possible null and undefined values.",
      },
      {
        q: "Which state representation avoids impossible states in an asynchronous UI?",
        options: [
          "{ loading: boolean; error?: string; data?: string[] }",
          "| { status: 'loading' } | { status: 'success'; data: string[] } | { status: 'error'; message: string }",
          "{ state: any }",
          "A plain string",
        ],
        answer: 1,
        explanation: "A discriminated union ensures only one mutually exclusive state can exist at a time.",
      },
    ],
    drill: [
      "Review the quick revision sheet and write out key utility types from memory.",
      "Identify and fix all 6 common TypeScript traps in a sample file.",
      "Evaluate your skill level using the Resume Readiness Checklist.",
      "Build the Typed Task Manager project structure with Zod validation.",
      "Conduct a mock interview on Questions Q1–Q45.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const typescriptLearningModules = typescriptCourseModules
  .filter((m) => m.number !== 16 && m.number !== 17)
  .map((m) =>
    m.number === 18
      ? {
          ...m,
          number: 16,
          title: m.title.replace("Module 18", "Module 16"),
          summary: m.summary.replace("Module 18", "Module 16"),
          content: m.content
            .replace(/Module 18/g, "Module 16")
            .replace(/^(### )18\./gm, (_, heading: string) => `${heading}16.`),
        }
      : m,
  );

export const typescriptQaParts = typescriptCourseModules
  .filter((m) => m.number === 16 || m.number === 17)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:16|17)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `ts-q${match[1]}`,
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

export const typescriptInterviewQuestions = typescriptQaParts.flatMap((part) => part.questions);

// Backward compatibility alias exports
export const tsCourseModules = typescriptCourseModules;
export const tsLearningModules = typescriptLearningModules;
export const tsQaParts = typescriptQaParts;
export const tsInterviewQuestions = typescriptInterviewQuestions;

// Catalog representation; the TypeScript workspace also retains quizzes and drills above.
export const typescriptCourse = {
  slug: "typescript",
  name: "TypeScript",
  category: "Programming languages",
  modules: typescriptLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: typescriptInterviewQuestions.map(({ number, title, content }) => ({
    number,
    question: title,
    answer: content,
  })),
};

export const tsCourse = typescriptCourse;
