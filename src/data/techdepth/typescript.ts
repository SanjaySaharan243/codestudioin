import type { TechDepthCourseData } from "./types";

// Edit lesson Markdown and interview answers below. Code uses fenced language blocks.
export const typescriptCourse: TechDepthCourseData = {
  slug: "typescript",
  name: "TypeScript",
  category: "Programming languages",
  introduction: `TypeScript: Type-Safe JavaScript for Real Projects  
TypeScript is JavaScript with a static type system added at development time. It does not replace JavaScript; it compiles to JavaScript and helps catch many mistakes before the code runs. TypeScript’s type checking is based on the shape of values—often called structural typing or “duck typing.”typescriptlang  
This TechDepth sheet should be positioned as:  
TypeScript TechDepth: Learn types, interfaces, generics, narrowing, utility types, and real-world type-safe patterns—not just JavaScript with annotations.  
\`\`\`text
Level: Beginner → Advanced
Core modules: 15
Interview questions: 45
Code examples: 45+
Practice quizzes: 4
Estimated deep-learning time: 12–18 hours
Prerequisite: JavaScript fundamentals
\`\`\`
\`\`\`text
[Start Learning]   [Quick Revision]   [Practice Interview]
Learning outcomes
After completing this module, a student should be able to:
Explain what TypeScript is and how it differs from JavaScript.
Set up and configure a TypeScript project with tsconfig.json.
Use primitive types, arrays, tuples, objects, functions, unions, and literals.
Use interfaces, type aliases, optional properties, readonly properties, and index signatures.
Explain type inference, structural typing, type assertions, any, unknown, void, and never.
Use narrowing, type guards, discriminated unions, and exhaustive switch statements.
Write reusable generic functions, classes, interfaces, and constraints.
Use utility types such as Partial, Pick, Omit, Record, Readonly, and ReturnType.
Understand TypeScript in React, Node.js, Express, API responses, forms, and environment variables.
Avoid common TypeScript mistakes such as overusing any, unsafe assertions, wrong generics, and weak API typing.
\`\`\`

Learning map  
\`\`\`text
TypeScript Fundamentals
   ↓
Basic Types and Inference
   ↓
Objects, Arrays and Tuples
   ↓
Functions and Signatures
   ↓
Interfaces and Type Aliases
   ↓
Unions, Literals and Narrowing
   ↓
Type Guards and Discriminated Unions
   ↓
Generics
   ↓
Utility Types
   ↓
Classes and OOP
   ↓
Advanced Types
   ↓
TypeScript with React
   ↓
TypeScript with Node.js and APIs
   ↓
tsconfig and Project Setup
   ↓
Common Bugs and Interview Practice
\`\`\``,
  revision: `TypeScript quick revision sheet  
Basic types  
Type  
Example  
string  
"CodeStudio"  
number  
42  
boolean  
true  
null  
null  
undefined  
undefined  
unknown  
Safe unknown value  
any  
Disables type checking  
void  
No meaningful return value  
never  
Value that cannot occur  

any versus unknown  
Feature  
any  
unknown  
Type checking  
Disabled  
Enabled  
Can assign anything to it  
Yes  
Yes  
Can use directly  
Yes  
No  
Safe default  
No  
Yes  

Interface versus type  
Feature  
Interface  
Type  
Object shape  
Yes  
Yes  
Extends  
extends  
&  
Union  
No  
Yes  
Mapped types  
No  
Yes  
Declaration merging  
Yes  
No  

Narrowing tools  
Tool  
Use  
typeof  
Primitive types  
instanceof  
Class instances  
in  
Property existence  
===  
Literal values  
Type predicate value is Type  
Custom type guard  
Discriminated union  
State and API variants  

Utility types  
Utility  
Purpose  
Partial<T>  
All properties optional  
Required<T>  
All properties required  
Readonly<T>  
All properties read-only  
Pick<T, K>  
Select properties  
Omit<T, K>  
Remove properties  
Record<K, V>  
Key-value map  
ReturnType<T>  
Extract function return type  
Parameters<T>  
Extract function parameter types  
NonNullable<T>  
Remove null and undefined  `,
  resources: `Premium feature: TypeScript Resume Readiness Checklist  
Level 1: Basic familiarity  
You can write:  
\`\`\`text
TypeScript — Familiar
If you can:
Add basic type annotations.
Use string, number, boolean, arrays, and object types.
Use functions with typed parameters and return types.
Understand basic type inference.
Configure a simple TypeScript project.
Level 2: Working knowledge
You can write:
\`\`\`
\`\`\`text
TypeScript — Working knowledge
If you can also:
Use interfaces and type aliases.
Use optional, readonly, and union types.
Use narrowing and type guards.
Use generics in functions and API responses.
Use Partial, Pick, Omit, and Record.
Type React props, state, events, and API calls.
Enable strict mode.
Level 3: Resume-ready
You can write:
\`\`\`
\`\`\`text
TypeScript — Proficient
If you can also:
Explain structural typing.
Explain any, unknown, void, and never.
Use discriminated unions for real application state.
Use mapped, conditional, indexed, and template literal types.
Type Express routes, services, and environment variables.
Use runtime validation for external data.
Build and explain a TypeScript-based React or Node.js project.
Level 4: Interview-validated
Mark TypeScript as interview-validated only when you can:
Score 70% or higher on the TypeScript TechDepth quiz.
Explain generics, narrowing, discriminated unions, and utility types confidently.
Solve type-focused coding exercises.
Build a type-safe React or Node.js feature.
Defend your project’s API and state types in a mock interview.
\`\`\`

Premium feature: Common TypeScript traps  
Trap 1: Using any everywhere  
\`\`\`typescript
function getUser(): any {
  return fetch("/api/user").then((response) => response.json());
}
\`\`\`
Use explicit types and validation instead.  
Trap 2: Unsafe assertion  
\`\`\`typescript
const user = response.json() as User;
\`\`\`
This does not validate the response. Use Zod or another runtime validator.  
Trap 3: Misusing non-null assertion  
\`\`\`typescript
const input = document.querySelector("#email")!;
\`\`\`
Better:  
\`\`\`typescript
const input = document.querySelector("#email");

if (!input) {
  throw new Error("Email input not found");
}
\`\`\`
Trap 4: Weak boolean state modeling  
Bad:  
\`\`\`typescript
type State = {
  loading: boolean;
  error?: string;
  data?: string[];
};
\`\`\`
Better:  
\`\`\`typescript
type State =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };
\`\`\`
Trap 5: Confusing compile-time and runtime safety  
\`\`\`typescript
const user = data as User;
\`\`\`
TypeScript does not check the actual runtime object. Use validation for external data.  
Trap 6: Overusing enums  
Prefer:  
\`\`\`typescript
type Role = "student" | "mentor" | "admin";
\`\`\`
unless you specifically need enum behavior.  

Premium feature: TypeScript project ideas  
Project  
TypeScript concepts  
Difficulty  
Typed To-Do App  
Props, state, local storage, unions  
Beginner  
Quiz App  
Discriminated unions, state, API types  
Beginner  
Weather Dashboard  
API types, async states, error handling  
Intermediate  
Expense Tracker  
Forms, generics, local storage, filtering  
Intermediate  
Blog CMS UI  
React, API models, pagination, forms  
Intermediate  
URL Shortener  
Node.js, Express, database types  
Intermediate  
Resume Analyzer  
File parsing, API response types, validation  
Advanced  
Admin Dashboard  
RBAC, discriminated unions, utility types  
Advanced  
Real-time Chat App  
WebSockets, async types, event models  
Advanced  
E-commerce Frontend  
Product types, cart state, payment flow  
Advanced  

Best project: Typed Task Manager  
Features  
\`\`\`text
Create task
Update task
Delete task
Filter by status
Persist tasks
API integration
Optimistic UI updates
TypeScript concepts demonstrated
\`\`\`
\`\`\`text
Interfaces
Union types
Discriminated unions
Generics
Utility types
API response types
React state typing
Form event typing
Runtime validation
Resume bullet
Built a type-safe React Task Manager using TypeScript discriminated unions for async states, generic API utilities, Zod runtime validation, and typed form/event handling.
\`\`\`

Suggested TechDepth page tabs  
\`\`\`text
Overview
Learn Deeply
Type Lab
Quick Revision
Interview Q&A
Common Traps
React + TypeScript
Node + TypeScript
Projects
Quiz
Mock Interview
My Progress
Recommended publishing sequence
\`\`\`
\`\`\`text
1. TypeScript setup and tsconfig
2. Basic types and inference
3. Objects, arrays and tuples
4. Functions and signatures
5. Interfaces and type aliases
6. Unions, literals and narrowing
7. Type guards and discriminated unions
8. Generics
9. Utility types
10. Classes and OOP
11. Advanced types
12. React + TypeScript
13. Node.js + TypeScript
14. 45 interview questions
15. Quizzes, projects and mock interview
\`\`\``,
  modules: [
    {
      number: 1,
      title: "TypeScript fundamentals",
      summary: "TypeScript fundamentals",
      content: `What is TypeScript?  
TypeScript is a strongly typed superset of JavaScript developed by Microsoft. It adds optional static types, interfaces, generics, enums, and advanced type-level features, then compiles to plain JavaScript.  
TypeScript helps with:  
Catching errors before runtime.  
Improving editor autocomplete.  
Making APIs and data structures clearer.  
Refactoring large codebases safely.  
Improving collaboration in teams.  
Writing maintainable React and Node.js applications.  
Important mental model  
\`\`\`text
TypeScript code (.ts / .tsx)
        ↓
Type checking during development/build
        ↓
JavaScript code (.js)
        ↓
Runs in browser or Node.js
TypeScript types are erased during compilation. They improve development safety, but they do not add runtime validation by themselves.
First TypeScript program
\`\`\`
\`\`\`typescript
const platform: string = "CodeStudio";
const students: number = 12000;
const isLive: boolean = true;

console.log(platform, students, isLive);
\`\`\`
Installation and setup  
\`\`\`bash
npm init -y
npm install --save-dev typescript
npx tsc --init
\`\`\`
Compile:  
\`\`\`bash
npx tsc
\`\`\`
Compile a single file:  
\`\`\`bash
npx tsc main.ts
\`\`\`
Watch mode:  
\`\`\`bash
npx tsc --watch
\`\`\`
Basic tsconfig.json  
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
Recommended settings for modern projects:  
Option  
Why it matters  
strict: true  
Enables the strongest recommended type-checking behavior  
noImplicitAny: true  
Prevents accidental any  
strictNullChecks: true  
Forces handling of null and undefined  
target  
Determines JavaScript version output  
module  
Determines module system  
outDir  
Output folder for compiled JavaScript  `,
    },
    {
      number: 2,
      title: "Basic types and inference",
      summary: "Basic types and inference",
      content: `Primitive types  
\`\`\`typescript
let name: string = "Sanjay";
let age: number = 21;
let isActive: boolean = true;
let uniqueId: symbol = Symbol("id");
let bigNumber: bigint = 100n;
let nothing: undefined = undefined;
let empty: null = null;
\`\`\`
Type inference  
TypeScript can often infer types automatically.  
\`\`\`typescript
let platform = "CodeStudio"; // inferred as string
let score = 95;              // inferred as number
let isReady = true;          // inferred as boolean
\`\`\`
You do not need to write obvious types everywhere:  
\`\`\`typescript
/* Avoid unnecessary annotation */
const username: string = "Sanjay";
\`\`\`
Better:  
\`\`\`typescript
const username = "Sanjay";
\`\`\`
Use annotations when inference is unclear or when you want to define a public API contract.  
any  
any disables type checking for that value.  
\`\`\`typescript
let value: any = "CodeStudio";

value = 42;
value.toUpperCase();
\`\`\`
value.foo.bar(); // No compile-time error  
Avoid any in application code. TypeScript’s documentation notes that any turns off type checking and can spread through code, especially when implicit any is allowed.typescriptlang  
unknown  
unknown is the type-safe alternative to any.  
\`\`\`typescript
function processValue(value: unknown) {
  if (typeof value === "string") {
    console.log(value.toUpperCase());
  } else if (typeof value === "number") {
    console.log(value.toFixed(2));
  } else {
    console.log("Unsupported value");
  }
}
\`\`\`
Anything can be assigned to unknown, but you must narrow it before using it as a specific type. TypeScript describes unknown as the type-safe counterpart of any.typescriptlang  
void  
void is commonly used for functions that do not return a meaningful value.  
\`\`\`typescript
function logMessage(message: string): void {
  console.log(message);
}
\`\`\`
never  
never represents a value that should never occur.  
Common uses:  
A function that always throws.  
A function with an infinite loop.  
Exhaustiveness checking in unions.  
\`\`\`typescript
function throwError(message: string): never {
  throw new Error(message);
}
\`\`\``,
    },
    {
      number: 3,
      title: "Objects, arrays, and tuples",
      summary: "Objects, arrays, and tuples",
      content: `Object types  
\`\`\`typescript
type User = {
  name: string;
  age: number;
  email?: string;
};

const user: User = {
  name: "Sanjay",
  age: 21,
};
\`\`\`
email?: string means the property is optional.  
readonly  
\`\`\`typescript
type Config = {
  readonly apiUrl: string;
  readonly timeout: number;
};

const config: Config = {
  apiUrl: "https://api.codestudio.pro",
  timeout: 5000,
};

/* config.apiUrl = "other";  // Error */
\`\`\`
readonly prevents reassignment through that type, but it does not make nested objects deeply immutable.  
Arrays  
\`\`\`typescript
const skills: string[] = ["JavaScript", "TypeScript", "React"];

const scores: Array<number> = [90, 85, 78];
\`\`\`
Array of objects  
\`\`\`typescript
type Student = {
  name: string;
  score: number;
};

const students: Student[] = [
  { name: "Sanjay", score: 92 },
  { name: "Aman", score: 88 },
];
\`\`\`
Tuples  
A tuple is an array with a fixed length and known types at each position.  
\`\`\`typescript
type Coordinate = [number, number];

const location: Coordinate = [26.9124, 75.7873];
\`\`\`
\`\`\`typescript
type ApiResponse = [boolean, string];

const response: ApiResponse = [true, "Data loaded"];
\`\`\`
Index signatures  
Use index signatures when keys are dynamic.  
\`\`\`typescript
type Scores = {
  [studentName: string]: number;
};

const scores: Scores = {
  Sanjay: 92,
  Aman: 88,
};
\`\`\`
For safer key-value maps, prefer Record:  
\`\`\`typescript
type Scores = Record<string, number>;
\`\`\``,
    },
    {
      number: 4,
      title: "Functions and signatures",
      summary: "Functions and signatures",
      content: `Function types  
\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}
\`\`\`
Arrow function  
\`\`\`typescript
const multiply = (a: number, b: number): number => a * b;
\`\`\`
Function type alias  
\`\`\`typescript
type MathOperation = (a: number, b: number) => number;

const divide: MathOperation = (a, b) => a / b;
\`\`\`
Optional parameters  
\`\`\`typescript
function greet(name: string, greeting?: string): string {
  return \`\${greeting ?? "Hello"}, \${name}!\`;
}

console.log(greet("Sanjay"));
console.log(greet("Sanjay", "Hi"));
\`\`\`
Default parameters  
\`\`\`typescript
function createUser(name: string, role: string = "Student") {
  return { name, role };
}
\`\`\`
Rest parameters  
\`\`\`typescript
function total(...numbers: number[]): number {
  return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(total(1, 2, 3, 4)); // 10
\`\`\`
void return type  
\`\`\`typescript
function handleClick(): void {
  console.log("Button clicked");
}
\`\`\`
Callback types  
\`\`\`typescript
type FetchCallback = (error: Error | null, data?: string) => void;

function fetchData(callback: FetchCallback): void {
  setTimeout(() => {
    callback(null, "Data loaded");
  }, 1000);
}

fetchData((error, data) => {
  if (error) {
    console.error(error.message);
    return;
  }

  console.log(data);
});
\`\`\`
Function overloads  
Function overloads define multiple possible call signatures for one function.  
\`\`\`typescript
function formatDate(value: string | Date): string;

function formatDate(value: string | Date): string {
  const date = typeof value === "string" ? new Date(value) : value;

  return date.toISOString();
}
\`\`\``,
    },
    {
      number: 5,
      title: "Interfaces and type aliases",
      summary: "Interfaces and type aliases",
      content: `Interface  
\`\`\`typescript
interface Student {
  name: string;
  rollNumber: number;
  email?: string;
}

const student: Student = {
  name: "Sanjay",
  rollNumber: 101,
};
\`\`\`
Extending interfaces  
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
Type alias  
\`\`\`typescript
type User = {
  name: string;
  age: number;
};
\`\`\`
Union type alias  
\`\`\`typescript
type Status = "active" | "inactive" | "banned";

let userStatus: Status = "active";
\`\`\`
Interface versus type alias  
Feature  
interface  
type  
Object shape  
Excellent  
Excellent  
Extension  
extends  
Intersection &  
Declaration merging  
Yes  
No  
Union types  
No  
Yes  
Primitive aliases  
No  
Yes  
Mapped/conditional types  
No  
Yes  
Preferred for  
Public object contracts  
Unions, utilities, complex types  

Rule of thumb:  
Use interface for object shapes that may be extended.  
Use type for unions, primitives, tuples, mapped types, and advanced type utilities.  
TypeScript’s structural type system means compatibility depends on an object’s members and shape, not merely its declared name.typescriptlang  `,
    },
    {
      number: 6,
      title: "Unions, literals, and narrowing",
      summary: "Unions, literals, and narrowing",
      content: `Union types  
A union means a value can be one of several types.  
\`\`\`typescript
type ID = string | number;

function printId(id: ID) {
  console.log(id);
}

printId(101);
printId("CS-101");
\`\`\`
TypeScript’s handbook defines union types as values that can be one of several types, separated by |. typescriptlang  
Literal types  
\`\`\`typescript
type Direction = "up" | "down" | "left" | "right";

function move(direction: Direction) {
  console.log(\`Moving \${direction}\`);
}

move("up");
/* move("forward");  // Error */
\`\`\`
Narrowing  
Narrowing is TypeScript’s process of refining a broad type into a more specific type based on runtime checks and control flow.typescriptlang  
\`\`\`typescript
function formatValue(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return value.toFixed(2);
}
\`\`\`
Truthiness narrowing  
\`\`\`typescript
function printName(name?: string | null) {
  if (name) {
    console.log(name.toUpperCase());
  }
}
\`\`\`
in operator narrowing  
\`\`\`typescript
type Bird = {
  fly: () => void;
};

type Fish = {
  swim: () => void;
};

function moveAnimal(animal: Bird | Fish) {
  if ("fly" in animal) {
    animal.fly();
  } else {
    animal.swim();
  }
}
\`\`\`
instanceof narrowing  
\`\`\`typescript
class Dog {
  bark() {
    return "Bark";
  }
}

class Cat {
  meow() {
    return "Meow";
  }
}

function makeSound(animal: Dog | Cat) {
  if (animal instanceof Dog) {
    return animal.bark();
  }

  return animal.meow();
}
\`\`\``,
    },
    {
      number: 7,
      title: "Type guards and discriminated unions",
      summary: "Type guards and discriminated unions",
      content: `User-defined type guard  
A user-defined type guard uses a type predicate:  
\`\`\`typescript
type Student = {
  kind: "student";
  rollNumber: number;
};

type Teacher = {
  kind: "teacher";
  subject: string;
};

type Person = Student | Teacher;

function isStudent(person: Person): person is Student {
  return person.kind === "student";
}
\`\`\`
\`\`\`typescript
function showDetails(person: Person) {
  if (isStudent(person)) {
    console.log(person.rollNumber);
  } else {
    console.log(person.subject);
  }
}
\`\`\`
TypeScript documentation explains that a type predicate takes the form parameterName is Type, allowing TypeScript to narrow the parameter in the relevant branch.typescriptlang  
Discriminated unions  
A discriminated union is a union of object types that share a common literal property, called the discriminant.  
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

type AppState = LoadingState | SuccessState | ErrorState;

function renderApp(state: AppState) {
  switch (state.status) {
    case "loading":
      return "Loading...";

    case "success":
      return \`Loaded \${state.data.length} items\`;

    case "error":
      return state.message;

    default: {
      const exhaustiveCheck: never = state;
      return exhaustiveCheck;
    }
  }
}
\`\`\`
Discriminated unions are one of the most important TypeScript patterns for API responses, form states, async states, and reducer logic. TypeScript recognizes checks on a common literal property and narrows the union accordingly.typescriptlang+1  
Exhaustiveness checking  
The never pattern ensures that a new union member cannot be silently ignored.  
\`\`\`typescript
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;

    case "square":
      return shape.side ** 2;

    default: {
      const _exhaustive: never = shape;
      return _exhaustive;
    }
  }
}
\`\`\`
If you add:  
\`\`\`typescript
| { kind: "rectangle"; width: number; height: number }
\`\`\`
TypeScript will report an error until you handle the new case.  `,
    },
    {
      number: 8,
      title: "Generics",
      summary: "Generics",
      content: `What are generics?  
Generics let you write reusable code that works with many types while preserving type safety.  
\`\`\`typescript
function identity<T>(value: T): T {
  return value;
}

const numberValue = identity<number>(42);
const stringValue = identity<string>("CodeStudio");
\`\`\`
TypeScript can usually infer the type argument:  
\`\`\`typescript
const value = identity("CodeStudio"); // string
\`\`\`
TypeScript often infers type arguments from the call, so explicit type arguments are not always necessary.typescriptlang  
Generic array function  
\`\`\`typescript
function firstItem<T>(items: T[]): T | undefined {
  return items[0];
}

const firstSkill = firstItem(["JavaScript", "TypeScript"]); // string | undefined
const firstNumber = firstItem([10, 20]); // number | undefined
\`\`\`
Generic interface  
\`\`\`typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

const userResponse: ApiResponse<{ name: string }> = {
  success: true,
  data: {
    name: "Sanjay",
  },
};
\`\`\`
Generic constraints  
\`\`\`typescript
type HasId = {
  id: number;
};

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}
\`\`\`
\`\`\`typescript
const users = [
  { id: 1, name: "Sanjay" },
  { id: 2, name: "Aman" },
];

const user = findById(users, 1);
\`\`\`
Multiple type parameters  
\`\`\`typescript
function pair<K, V>(key: K, value: V): [K, V] {
  return [key, value];
}

const studentPair = pair("rollNumber", 101);
\`\`\`
Generic class  
\`\`\`typescript
class Box<T> {
  private value: T;

  constructor(value: T) {
    this.value = value;
  }

  getValue(): T {
    return this.value;
  }

  setValue(value: T): void {
    this.value = value;
  }
}

const numberBox = new Box<number>(42);
\`\`\``,
    },
    {
      number: 9,
      title: "Utility types",
      summary: "Utility types",
      content: `Partial<T>  
Makes all properties optional.  
\`\`\`typescript
type User = {
  name: string;
  age: number;
  email: string;
};

type UserUpdate = Partial<User>;

const update: UserUpdate = {
  age: 22,
};
\`\`\`
Required<T>  
Makes all properties required.  
\`\`\`typescript
type DraftUser = {
  name?: string;
  email?: string;
};

type CompleteUser = Required<DraftUser>;
\`\`\`
Readonly<T>  
Makes properties read-only.  
\`\`\`typescript
type User = {
  name: string;
};

type ReadonlyUser = Readonly<User>;

const user: ReadonlyUser = {
  name: "Sanjay",
};

/* user.name = "Aman";  // Error */
\`\`\`
Pick<T, K>  
Selects specific properties.  
\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type PublicUser = Pick<User, "id" | "name" | "email">;
\`\`\`
Omit<T, K>  
Removes specific properties.  
\`\`\`typescript
type SafeUser = Omit<User, "password">;
\`\`\`
Record<K, V>  
Creates an object type with specified keys and value type.  
\`\`\`typescript
type Roles = "admin" | "editor" | "viewer";

type Permissions = Record<Roles, string[]>;

const permissions: Permissions = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};
\`\`\`
ReturnType<T>  
Extracts the return type of a function type.  
\`\`\`typescript
function createUser() {
  return {
    id: 1,
    name: "Sanjay",
  };
}

type User = ReturnType<typeof createUser>;
\`\`\`
Parameters<T>  
Extracts the parameter types of a function type.  
\`\`\`typescript
function createPost(title: string, body: string) {
  return { title, body };
}

type CreatePostArgs = Parameters<typeof createPost>;
// [title: string, body: string]
\`\`\`
NonNullable<T>  
Removes null and undefined from a type.  
\`\`\`typescript
type MaybeName = string | null | undefined;

type Name = NonNullable<MaybeName>; // string
\`\`\``,
    },
    {
      number: 10,
      title: "Classes and OOP",
      summary: "Classes and OOP",
      content: `Basic class  
\`\`\`typescript
class Student {
  name: string;
  rollNumber: number;

  constructor(name: string, rollNumber: number) {
    this.name = name;
    this.rollNumber = rollNumber;
  }

  introduce(): string {
    return \`I am \${this.name}, roll number \${this.rollNumber}\`;
  }
}
\`\`\`
Parameter properties  
\`\`\`typescript
class Student {
  constructor(
    public name: string,
    public rollNumber: number
  ) {}

  introduce(): string {
    return \`I am \${this.name}\`;
  }
}
\`\`\`
Access modifiers  
Modifier  
Meaning  
public  
Accessible anywhere  
private  
Accessible only inside the class  
protected  
Accessible inside class and subclasses  
readonly  
Cannot be reassigned after initialization  

\`\`\`typescript
class BankAccount {
  private balance: number;

  constructor(private readonly owner: string, initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    if (amount <= 0) {
      throw new Error("Deposit must be positive");
    }

    this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}
\`\`\`
Inheritance  
\`\`\`typescript
class Animal {
  constructor(protected name: string) {}

  sound(): string {
    return "Generic sound";
  }
}

class Dog extends Animal {
  sound(): string {
    return "Bark";
  }
}
\`\`\`
Abstract classes  
\`\`\`typescript
abstract class Shape {
  abstract area(): number;

  describe(): string {
    return \`Area is \${this.area()}\`;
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
\`\`\`
Implementing interfaces  
\`\`\`typescript
interface PaymentProcessor {
  process(amount: number): Promise<boolean>;
}

class UPIPayment implements PaymentProcessor {
  async process(amount: number): Promise<boolean> {
    return amount > 0;
  }
}
\`\`\``,
    },
    {
      number: 11,
      title: "Advanced types",
      summary: "Advanced types",
      content: `Intersection types  
\`\`\`typescript
type Name = {
  name: string;
};

type Age = {
  age: number;
};

type Person = Name & Age;

const person: Person = {
  name: "Sanjay",
  age: 21,
};
\`\`\`
keyof  
\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
};

type UserKey = keyof User; // "id" | "name" | "email"
\`\`\`
Indexed access types  
\`\`\`typescript
type UserName = User["name"]; // string
\`\`\`
Mapped types  
\`\`\`typescript
type OptionalUser = {
  [K in keyof User]?: User[K];
};
\`\`\`
Conditional types  
\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type Result1 = IsString<string>; // true
type Result2 = IsString<number>; // false
\`\`\`
Template literal types  
\`\`\`typescript
type EventName = "click" | "focus";

type EventHandler = \`on\${Capitalize<EventName>}\`;
// "onClick" | "onFocus"
\`\`\`
satisfies  
\`\`\`typescript
type Config = Record<string, string | number>;

const config = {
  apiUrl: "https://api.codestudio.pro",
  timeout: 5000,
} satisfies Config;
\`\`\`
satisfies checks that a value matches a type while preserving the narrower inferred type.  `,
    },
    {
      number: 12,
      title: "TypeScript with React",
      summary: "TypeScript with React",
      content: `Typed props  
\`\`\`tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
\`\`\`
Typed state  
\`\`\`tsx
import { useState } from "react";

type User = {
  name: string;
  email: string;
};

function Profile() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <div>
      {user ? <p>{user.name}</p> : <p>No user</p>}
    </div>
  );
}
\`\`\`
Typed events  
\`\`\`tsx
function SearchInput() {
  const [query, setQuery] = useState("");

  return (
    <input
      value={query}
      onChange={(event: React.ChangeEvent<HTMLInputElement>) =>
        setQuery(event.target.value)
      }
    />
  );
}
\`\`\`
Typed forms  
\`\`\`tsx
type FormData = {
  name: string;
  email: string;
};

function ContactForm() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  return (
    <form>
      <input name="name" value={form.name} onChange={handleChange} />
      <input name="email" value={form.email} onChange={handleChange} />
    </form>
  );
}
\`\`\`
Typed API response  
\`\`\`tsx
type ApiUser = {
  id: number;
  name: string;
  email: string;
};

async function fetchUsers(): Promise<ApiUser[]> {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}
\`\`\`
Important: TypeScript does not validate runtime API data. Use runtime validation, such as Zod, when data comes from an external source.  `,
    },
    {
      number: 13,
      title: "TypeScript with Node.js and APIs",
      summary: "TypeScript with Node.js and APIs",
      content: `Typed environment variables  
\`\`\`typescript
interface Env {
  PORT: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
}

declare global {
  namespace NodeJS {
    interface ProcessEnv extends Env {}
  }
}

export {};
\`\`\`
\`\`\`typescript
const port = process.env.PORT;
\`\`\`
Express request typing  
\`\`\`typescript
import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

interface CreateUserBody {
  name: string;
  email: string;
}
\`\`\`

app.post(  
  "/api/users",  
  (request: Request<unknown, unknown, CreateUserBody>, response: Response) => {  
    const { name, email } = request.body;  

    response.status(201).json({  
      success: true,  
      data: { name, email },  
    });  
  }  
);  
Typed service function  
\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
};

type CreateUserInput = Omit<User, "id">;

async function createUser(input: CreateUserInput): Promise<User> {
  // Database operation
  return {
    id: Date.now(),
    ...input,
  };
}
\`\`\`
Typed error handling  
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
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: false,
    message: "Unknown error occurred",
  };
}
\`\`\``,
    },
    {
      number: 14,
      title: "Type assertions and safety",
      summary: "Type assertions and safety",
      content: `Type assertion  
\`\`\`typescript
const value = "CodeStudio" as unknown as number;
\`\`\`
Avoid unnecessary assertions. They tell TypeScript to trust you, but they do not make the code safe at runtime.  
Common unsafe assertion  
\`\`\`typescript
const responseData = response.json() as Promise<User>;
\`\`\`
This does not verify that the API actually returned a User.  
Safer approach: runtime validation  
\`\`\`typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
});

type User = z.infer<typeof UserSchema>;

async function fetchUser(): Promise<User> {
  const response = await fetch("/api/user");
  const data = await response.json();

  return UserSchema.parse(data);
}
\`\`\`
TypeScript checks compile-time types. External data still needs runtime validation.  `,
    },
    {
      number: 15,
      title: "Common bugs and best practices",
      summary: "Common bugs and best practices",
      content: `Avoid any  
Bad:  
\`\`\`typescript
function getUser(): any {
  return fetch("/api/user").then((response) => response.json());
}
\`\`\`
Better:  
\`\`\`typescript
async function getUser(): Promise<User> {
  const response = await fetch("/api/user");

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
\`\`\`
Avoid unnecessary type assertions  
Bad:  
\`\`\`typescript
const user = data as User;
\`\`\`
Better:  
\`\`\`typescript
const user = UserSchema.parse(data);
\`\`\`
Avoid non-null assertion misuse  
\`\`\`typescript
const button = document.querySelector("#submit")!;
\`\`\`
Better:  
\`\`\`typescript
const button = document.querySelector("#submit");

if (!button) {
  throw new Error("Submit button not found");
}
\`\`\`
Prefer unknown over any  
\`\`\`typescript
function parseJson(text: string): unknown {
  return JSON.parse(text);
}
\`\`\`
Then narrow or validate the result.  
Prefer discriminated unions for state  
Bad:  
\`\`\`typescript
type State = {
  loading: boolean;
  error?: string;
  data?: string[];
};
\`\`\`
Better:  
\`\`\`typescript
type State =
  | { status: "loading" }
  | { status: "success"; data: string[] }
  | { status: "error"; message: string };
\`\`\`
This makes invalid states impossible.  
Do not over-type simple code  
Bad:  
\`\`\`typescript
const name: string = "Sanjay";
const age: number = 21;
\`\`\`
Better:  
\`\`\`typescript
const name = "Sanjay";
const age = 21;
\`\`\``,
    },
  ],
  questions: [
    {
      number: 1,
      question: "What is TypeScript and why is it used?",
      answer: `TypeScript is a strongly typed superset of JavaScript that adds optional static types, interfaces, generics, and advanced type-system features. It compiles to JavaScript and helps catch many errors during development.  
Interview-ready answer:  
TypeScript is JavaScript with static typing. It improves developer productivity by catching type-related errors before runtime, improving autocomplete, making APIs clearer, and making large codebases easier to refactor. TypeScript compiles to JavaScript and runs in browsers or Node.js.  `,
    },
    {
      number: 2,
      question: "How is TypeScript different from JavaScript?",
      answer: `JavaScript  
TypeScript  
Dynamically typed  
Statically typed with optional annotations  
Errors often appear at runtime  
Many errors caught during development  
No interfaces or generics  
Supports interfaces and generics  
Runs directly in browsers/Node.js  
Compiles to JavaScript first  
Less explicit contracts  
Clearer API and data contracts  

TypeScript does not replace JavaScript at runtime; it compiles to JavaScript.  `,
    },
    {
      number: 3,
      question: "What is type inference?",
      answer: `Type inference means TypeScript determines a type automatically from the value or context.  
\`\`\`typescript
let platform = "CodeStudio"; // string
let score = 95;              // number
let isActive = true;         // boolean
\`\`\`
You should avoid unnecessary annotations when TypeScript can infer the type clearly.  `,
    },
    {
      number: 4,
      question: "What is structural typing?",
      answer: `Structural typing means TypeScript checks whether a value has the required shape, rather than checking its declared class or type name.  
\`\`\`typescript
type User = {
  name: string;
};

const student = {
  name: "Sanjay",
  rollNumber: 101,
};

const user: User = student; // Valid
\`\`\`
student is accepted because it has at least the required members of User. TypeScript’s type compatibility is based on structural subtyping.typescriptlang  `,
    },
    {
      number: 5,
      question: "What is the difference between interface and type?",
      answer: `Feature  
interface  
type  
Object shape  
Yes  
Yes  
Extend  
extends  
Intersection &  
Union  
No  
Yes  
Primitive alias  
No  
Yes  
Declaration merging  
Yes  
No  
Mapped/conditional types  
No  
Yes  

Use interface for extensible object contracts. Use type for unions, primitives, tuples, utility types, and advanced type operations.  `,
    },
    {
      number: 6,
      question: "What is the difference between any and unknown?",
      answer: `any disables type checking.  
\`\`\`typescript
let value: any = "CodeStudio";
\`\`\`
value.foo.bar(); // No compile-time error  
unknown requires narrowing before use.  
\`\`\`typescript
let value: unknown = "CodeStudio";

if (typeof value === "string") {
  console.log(value.toUpperCase());
}
\`\`\`
Use unknown for external or uncertain data. TypeScript describes unknown as the type-safe counterpart of any.typescriptlang  `,
    },
    {
      number: 7,
      question: "What is never?",
      answer: `never represents a value that never occurs.  
\`\`\`typescript
function throwError(message: string): never {
  throw new Error(message);
}
\`\`\`
It is also used for exhaustive checking:  
\`\`\`typescript
type Shape =
  | { kind: "circle" }
  | { kind: "square" };

function handle(shape: Shape) {
  switch (shape.kind) {
    case "circle":
      return "Circle";

    case "square":
      return "Square";

    default: {
      const exhaustive: never = shape;
      return exhaustive;
    }
  }
}
\`\`\``,
    },
    {
      number: 8,
      question: "What is a union type?",
      answer: `A union type allows a value to be one of several types.  
\`\`\`typescript
type ID = string | number;

function printId(id: ID) {
  console.log(id);
}
\`\`\`
You can only access properties common to all members of the union unless you narrow the type first.typescriptlang  `,
    },
    {
      number: 9,
      question: "What is narrowing?",
      answer: `Narrowing is the process by which TypeScript understands a more specific type based on runtime checks and code flow.  
\`\`\`typescript
function format(value: string | number) {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  return value.toFixed(2);
}
\`\`\`
Inside the if block, TypeScript knows value is a string. TypeScript uses control-flow analysis and type guards to narrow types.typescriptlang  `,
    },
    {
      number: 10,
      question: "What is a type guard?",
      answer: `A type guard is a runtime check that helps TypeScript narrow a value to a more specific type.  
Examples:  
\`\`\`typescript
\`\`\`
typeof value === "string"  
\`\`\`typescript
\`\`\`
animal instanceof Dog  
\`\`\`typescript
\`\`\`
"fly" in animal  
Custom guard:  
\`\`\`typescript
function isStudent(person: Person): person is Student {
  return person.kind === "student";
}
\`\`\``,
    },
    {
      number: 11,
      question: "What is a discriminated union?",
      answer: `A discriminated union is a union of object types with a shared literal property used to distinguish them.  
\`\`\`typescript
type Result =
  | { status: "success"; data: string }
  | { status: "error"; message: string };

function handle(result: Result) {
  if (result.status === "success") {
    console.log(result.data);
  } else {
    console.log(result.message);
  }
}
\`\`\`
It is one of the best patterns for API responses, async states, forms, and reducers.  `,
    },
    {
      number: 12,
      question: "What are generics?",
      answer: `Generics allow functions, interfaces, and classes to work with multiple types while preserving type safety.  
\`\`\`typescript
function identity<T>(value: T): T {
  return value;
}

const value = identity("CodeStudio"); // string
\`\`\`
Generics are used in Array<T>, Promise<T>, Record<K, V>, and React components.  `,
    },
    {
      number: 13,
      question: "What is a generic constraint?",
      answer: `A constraint limits which types can be used with a generic.  
\`\`\`typescript
type HasId = {
  id: number;
};

function findById<T extends HasId>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}
\`\`\`
T extends HasId means the type must contain an id: number property.  `,
    },
    {
      number: 14,
      question: "What is Partial<T>?",
      answer: `Partial<T> makes all properties of T optional.  
\`\`\`typescript
type User = {
  name: string;
  age: number;
};

type UserUpdate = Partial<User>;
\`\`\`
\`\`\`typescript
const update: UserUpdate = {
  age: 22,
};
\`\`\``,
    },
    {
      number: 15,
      question: "What is Pick<T, K>?",
      answer: `Pick<T, K> creates a new type using selected properties from T.  
\`\`\`typescript
type User = {
  id: number;
  name: string;
  email: string;
  password: string;
};

type PublicUser = Pick<User, "id" | "name" | "email">;
\`\`\``,
    },
    {
      number: 16,
      question: "What is Omit<T, K>?",
      answer: `Omit<T, K> removes selected properties from a type.  
\`\`\`typescript
type SafeUser = Omit<User, "password">;
\`\`\`
This is commonly used to hide sensitive fields from API responses.  `,
    },
    {
      number: 17,
      question: "What is Record<K, V>?",
      answer: `Record<K, V> creates an object type with specified keys and value type.  
\`\`\`typescript
type Role = "admin" | "editor" | "viewer";

type Permissions = Record<Role, string[]>;
\`\`\`
\`\`\`typescript
const permissions: Permissions = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};
\`\`\``,
    },
    {
      number: 18,
      question: "What is readonly?",
      answer: `readonly prevents reassignment of a property.  
\`\`\`typescript
type Config = {
  readonly apiUrl: string;
};

const config: Config = {
  apiUrl: "https://api.codestudio.pro",
};

/* config.apiUrl = "other";  // Error */
\`\`\`
It protects the property reference at the type level but does not deeply freeze nested objects.  `,
    },
    {
      number: 19,
      question: "What is a tuple?",
      answer: `A tuple is an array with fixed length and fixed types at each position.  
\`\`\`typescript
type Coordinate = [number, number];

const location: Coordinate = [26.9124, 75.7873];
\`\`\`
Use tuples for fixed-size records such as coordinates, key-value pairs, or API response tuples.  `,
    },
    {
      number: 20,
      question: "What is an enum, and should you use it?",
      answer: `An enum defines named constants.  
\`\`\`typescript
enum Role {
  Student = "STUDENT",
  Mentor = "MENTOR",
  Admin = "ADMIN",
}
\`\`\`
Modern TypeScript projects often prefer union literal types:  
\`\`\`typescript
type Role = "student" | "mentor" | "admin";
\`\`\`
Union literals are simpler, produce cleaner JavaScript, and integrate better with many modern patterns.  `,
    },
    {
      number: 21,
      question: "What is type assertion?",
      answer: `A type assertion tells TypeScript to treat a value as a specific type.  
\`\`\`typescript
const value = someData as User;
\`\`\`
It does not perform runtime conversion or validation. Use assertions only when you have information TypeScript cannot infer.  `,
    },
    {
      number: 22,
      question: "What is the difference between as and satisfies?",
      answer: `as asserts a type.  
\`\`\`typescript
const user = data as User;
\`\`\`
satisfies checks that a value conforms to a type while preserving its inferred type.  
\`\`\`typescript
const config = {
  apiUrl: "https://api.codestudio.pro",
  timeout: 5000,
} satisfies Config;
\`\`\`
satisfies is often safer because it does not widen or override the inferred type unnecessarily.  `,
    },
    {
      number: 23,
      question: "What is strictNullChecks?",
      answer: `strictNullChecks forces you to handle possible null and undefined values.  
\`\`\`typescript
function printName(name?: string) {
  if (name) {
    console.log(name.toUpperCase());
  }
}
\`\`\`
Without it, TypeScript may allow null or undefined where you expect a real value.  `,
    },
    {
      number: 24,
      question: "What is noImplicitAny?",
      answer: `noImplicitAny reports an error when TypeScript cannot infer a type and would otherwise use implicit any.  
\`\`\`json
{
  "compilerOptions": {
    "noImplicitAny": true
  }
}
\`\`\`
This helps prevent accidental loss of type safety.typescriptlang  `,
    },
    {
      number: 25,
      question: "What is the difference between void and undefined?",
      answer: `void means a function does not return a meaningful value.  
\`\`\`typescript
function log(): void {
  console.log("Hello");
}
\`\`\`
undefined is an actual value.  
\`\`\`typescript
let value: undefined = undefined;
\`\`\`
A function returning void may still technically return undefined, but callers should not rely on its return value.  `,
    },
    {
      number: 26,
      question: "What is an abstract class?",
      answer: `An abstract class cannot be instantiated directly and may contain abstract methods.  
\`\`\`typescript
abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }

  area(): number {
    return Math.PI * this.radius ** 2;
  }
}
\`\`\``,
    },
    {
      number: 27,
      question: "What is method overloading in TypeScript?",
      answer: `Method overloading provides multiple call signatures for one function.  
\`\`\`typescript
function createDate(timestamp: number): Date;
function createDate(day: number, month: number, year: number): Date;

function createDate(a: number, b?: number, c?: number): Date {
  return b !== undefined && c !== undefined
    ? new Date(a, b - 1, c)
    : new Date(a);
}
\`\`\``,
    },
    {
      number: 28,
      question: "What is keyof?",
      answer: `keyof creates a union of an object type’s keys.  
\`\`\`typescript
type User = {
  id: number;
  name: string;
};

type UserKey = keyof User; // "id" | "name"
\`\`\``,
    },
    {
      number: 29,
      question: "What is an indexed access type?",
      answer: `An indexed access type extracts the type of a specific property.  
\`\`\`typescript
type UserName = User["name"]; // string
\`\`\``,
    },
    {
      number: 30,
      question: "What is a mapped type?",
      answer: `A mapped type transforms each property of an existing type.  
\`\`\`typescript
type OptionalUser = {
  [K in keyof User]?: User[K];
};
\`\`\`
This is conceptually how Partial<T> works.  `,
    },
    {
      number: 31,
      question: "What is a conditional type?",
      answer: `A conditional type chooses a type based on a condition.  
\`\`\`typescript
type IsString<T> = T extends string ? true : false;

type Result = IsString<string>; // true
\`\`\``,
    },
    {
      number: 32,
      question: "How do you type an API response?",
      answer: `\`\`\`typescript
type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

type User = {
  id: number;
  name: string;
};

async function fetchUser(): Promise<ApiResponse<User>> {
  const response = await fetch("/api/user");

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
\`\`\``,
    },
    {
      number: 33,
      question: "Does TypeScript validate API data at runtime?",
      answer: `No. TypeScript types are erased after compilation. They do not validate data received from APIs, forms, local storage, or third-party services.  
Use runtime validation:  
\`\`\`typescript
import { z } from "zod";

const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
});

type User = z.infer<typeof UserSchema>;

const user = UserSchema.parse(data);
\`\`\``,
    },
    {
      number: 34,
      question: "How do you type React props?",
      answer: `\`\`\`tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button onClick={onClick} disabled={disabled}>
      {label}
    </button>
  );
}
\`\`\``,
    },
    {
      number: 35,
      question: "How do you type React state?",
      answer: `\`\`\`tsx
const [user, setUser] = useState<User | null>(null);
\`\`\`
\`\`\`tsx
const [items, setItems] = useState<string[]>([]);
\`\`\`
\`\`\`tsx
const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
\`\`\``,
    },
    {
      number: 36,
      question: "How do you type React events?",
      answer: `\`\`\`tsx
function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
  console.log(event.target.value);
}
\`\`\`
\`\`\`tsx
function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
}
\`\`\``,
    },
    {
      number: 37,
      question: "How do you type environment variables in Node.js?",
      answer: `\`\`\`typescript
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      DATABASE_URL?: string;
    }
  }
}

export {};
\`\`\`
Then:  
\`\`\`typescript
const port = process.env.PORT ?? "3000";
\`\`\``,
    },
    {
      number: 38,
      question: "What is declaration merging?",
      answer: `Declaration merging allows multiple declarations of the same interface to combine into one interface.  
\`\`\`typescript
interface User {
  name: string;
}

interface User {
  age: number;
}

const user: User = {
  name: "Sanjay",
  age: 21,
};
\`\`\`
This behavior is available for interfaces but not for type aliases.  `,
    },
    {
      number: 39,
      question: "What is unknown used for in real projects?",
      answer: `Use unknown for data whose shape is not guaranteed:  
JSON.parse results.  
API responses before validation.  
Event data.  
Third-party library outputs.  
Error objects.  
\`\`\`typescript
function safeParse(json: string): unknown {
  return JSON.parse(json);
}
\`\`\``,
    },
    {
      number: 40,
      question: "What is the difference between type and typeof?",
      answer: `type defines a type.  
\`\`\`typescript
type User = {
  name: string;
};
\`\`\`
typeof extracts the type of a variable or function.  
\`\`\`typescript
const user = {
  name: "Sanjay",
};

type UserType = typeof user;
\`\`\``,
    },
    {
      number: 41,
      question: "What is infer?",
      answer: `infer extracts a type inside a conditional type.  
\`\`\`typescript
type ElementType<T> = T extends Array<infer U> ? U : never;

type Item = ElementType<string[]>; // string
\`\`\``,
    },
    {
      number: 42,
      question: "What is satisfies in TypeScript?",
      answer: `satisfies validates that an expression conforms to a type while preserving its more specific inferred type.  
\`\`\`typescript
type Routes = Record<string, string>;

const routes = {
  home: "/",
  about: "/about",
} satisfies Routes;
\`\`\``,
    },
    {
      number: 43,
      question: "What is as const?",
      answer: `as const makes a value deeply readonly and infers literal types.  
\`\`\`typescript
const roles = ["admin", "editor", "viewer"] as const;

type Role = (typeof roles)[number];
// "admin" | "editor" | "viewer"
\`\`\``,
    },
    {
      number: 44,
      question: "What are common TypeScript mistakes?",
      answer: `Using any too often.  
Using unsafe as assertions.  
Trusting API data without runtime validation.  
Using ! non-null assertions carelessly.  
Writing overly complex types too early.  
Not enabling strict mode.  
Using enums where union literals are simpler.  
Creating separate duplicate types instead of deriving them with Pick, Omit, or ReturnType.  `,
    },
    {
      number: 45,
      question: "How should you explain TypeScript on your resume in an interview?",
      answer: `Avoid saying only:  
“I know TypeScript.”  
A stronger answer:  
“I use TypeScript to build type-safe React and Node.js applications. I understand type inference, interfaces, unions, generics, narrowing, discriminated unions, utility types, and strict null checks. I also understand that TypeScript does not validate runtime data, so I use validation for API responses and user input.”  
If you built a project:  
“I used TypeScript in a MERN application to type API requests, form state, React props, Express handlers, and MongoDB service functions. I used discriminated unions for async states and Zod validation for external API data.”  
That answer is stronger because it connects language concepts with practical project architecture.  `,
    },
  ],
};
