import type { TechDepthCourseData } from "./types";

// Edit lesson Markdown and interview answers below. Code uses fenced language blocks.
export const javascriptCourse: TechDepthCourseData = {
  slug: "javascript",
  name: "JavaScript",
  category: "Programming languages",
  introduction: `JavaScript Programming: From Fundamentals to Async Mastery  
JavaScript is the core language of the modern web. It runs in browsers and server environments such as Node.js, supports first-class functions, dynamic typing, prototype-based objects, asynchronous programming, and event-driven execution.  
This TechDepth sheet should not be positioned as “basic JavaScript syntax.” It should be positioned as:  
JavaScript TechDepth: Understand scope, closures, prototypes, the event loop, promises, async/await, DOM, and modern ES6+—and defend every JavaScript skill on your resume.  
\`\`\`text
Level: Beginner → Advanced
Core modules: 16
Interview questions: 50
Code examples: 50+
Practice quizzes: 5
Estimated deep-learning time: 16–22 hours
\`\`\`
\`\`\`text
[Start Learning]   [Quick Revision]   [Practice Interview]
Learning outcomes
After completing this module, a student should be able to:
Explain how JavaScript executes code, including the call stack, event loop, task queue, and microtask queue.
Differentiate var, let, and const.
Explain scope, hoisting, execution context, and the temporal dead zone.
Use functions, arrow functions, closures, higher-order functions, and callbacks confidently.
Explain this, call, apply, bind, prototypes, and prototypal inheritance.
Work with arrays, objects, destructuring, spread/rest operators, and modern ES6+ syntax.
Explain synchronous versus asynchronous JavaScript.
Use callbacks, promises, async/await, error handling, and concurrency helpers.
Understand the DOM, events, event delegation, browser storage, and browser APIs.
Explain debouncing, throttling, garbage collection, memory leaks, and performance optimization.
Build and explain JavaScript projects such as to-do apps, weather apps, quiz apps, form validators, and API-based dashboards.
\`\`\`

Learning map  
\`\`\`text
JavaScript Fundamentals
   ↓
Variables, Scope and Hoisting
   ↓
Data Types and Type Conversion
   ↓
Operators and Control Flow
   ↓
Functions and Closures
   ↓
Objects and \`this\`
   ↓
Prototypes and Inheritance
   ↓
Arrays and Higher-Order Functions
   ↓
ES6+ Modern JavaScript
   ↓
DOM and Browser Events
   ↓
Asynchronous JavaScript
   ↓
Promises and async/await
   ↓
Event Loop and Microtasks
   ↓
Error Handling and Debugging
   ↓
Browser Storage and APIs
   ↓
Performance, Memory and Interview Practice
\`\`\``,
  revision: `JavaScript quick revision sheet  
var, let, const  
Feature  
var  
let  
const  
Scope  
Function  
Block  
Block  
Reassign  
Yes  
Yes  
No  
Redeclare  
Yes  
No  
No  
TDZ  
No  
Yes  
Yes  
Use today  
Avoid  
When reassignment needed  
Default  

Array methods  
Method  
Returns  
Mutates?  
map()  
New array  
No  
filter()  
New array  
No  
reduce()  
Single value  
No  
find()  
First matching item  
No  
some()  
Boolean  
No  
every()  
Boolean  
No  
sort()  
Sorted array  
Yes  
slice()  
New array  
No  
splice()  
Removed items  
Yes  

Promise methods  
Method  
Use  
Promise.all()  
All must succeed  
Promise.allSettled()  
Get every result  
Promise.race()  
First settled result  
Promise.any()  
First fulfilled result  

Event loop order  
\`\`\`text
1. Run synchronous code
2. Drain microtask queue
3. Run next macrotask
4. Drain microtask queue again
5. Repeat
\`\`\``,
  resources: `Premium feature: JavaScript Resume Readiness Checklist  
Level 1: Basic familiarity  
You can write:  
\`\`\`text
JavaScript — Familiar
If you can:
Use variables, operators, conditions, and loops.
Work with arrays, strings, and objects.
Write functions.
Manipulate basic DOM elements.
Add event listeners.
Build a simple interactive page.
Level 2: Working knowledge
You can write:
\`\`\`
\`\`\`text
JavaScript — Working knowledge
If you can also:
Explain scope, hoisting, closures, and this.
Use arrow functions, destructuring, spread/rest, and template literals.
Use array methods such as map, filter, reduce, find, and some.
Fetch data from APIs.
Use promises and async/await.
Build a dynamic frontend project.
Handle basic errors and validate forms.
Level 3: Resume-ready
You can write:
\`\`\`
\`\`\`text
JavaScript — Proficient
If you can also:
Explain the event loop, microtasks, and macrotasks.
Explain prototypes and prototypal inheritance.
Explain closures and memory implications.
Use debouncing and throttling.
Handle async error handling and parallel requests.
Use browser storage appropriately.
Build and explain a meaningful JavaScript project.
Level 4: Interview-validated
Mark JavaScript as interview-validated only when you can:
Score 70% or higher on the JavaScript TechDepth quiz.
Explain closures, prototypes, event loop, promises, and async/await confidently.
Solve 3–5 medium-level JavaScript coding questions.
Build or explain a project using DOM, API calls, and dynamic UI.
Pass a JavaScript-focused mock interview.
\`\`\`

Premium feature: Common JavaScript traps  
Trap 1: this in callbacks  
\`\`\`javascript
const user = {
  name: "Sanjay",

  delayedGreeting() {
    setTimeout(function () {
      console.log(this.name); // undefined in browser
    }, 1000);
  },
};
\`\`\`
Correct:  
\`\`\`javascript
setTimeout(() => {
  console.log(this.name);
}, 1000);
\`\`\`
Trap 2: var inside loops  
\`\`\`javascript
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
\`\`\`
Output:  
\`\`\`text
3
3
3
Correct:
\`\`\`
\`\`\`javascript
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
\`\`\`
Output:  
\`\`\`text
0
1
2
Trap 3: Numeric sort without comparator
\`\`\`
\`\`\`javascript
[10, 2, 33].sort(); // [10, 2, 33]
\`\`\`
Correct:  
\`\`\`javascript
[10, 2, 33].sort((a, b) => a - b); // [2, 10, 33]
\`\`\`
Trap 4: innerHTML with user input  
\`\`\`javascript
element.innerHTML = userInput;
\`\`\`
Use:  
\`\`\`javascript
element.textContent = userInput;
\`\`\`
Trap 5: Assuming await blocks the whole program  
\`\`\`javascript
await fetch("/api/data");
\`\`\`
It pauses only the current async function, not the entire JavaScript runtime.theboringeducation  
Trap 6: Using || when 0 is valid  
\`\`\`javascript
const quantity = 0;

const finalQuantity = quantity || 1; // Wrong intent
\`\`\`
Use:  
\`\`\`javascript
const finalQuantity = quantity ?? 1;
\`\`\`
Trap 7: Not clearing timers  
\`\`\`javascript
setInterval(update, 1000);
\`\`\`
Store the ID and clear it when no longer needed:  
\`\`\`javascript
const intervalId = setInterval(update, 1000);

clearInterval(intervalId);
\`\`\`

Premium feature: JavaScript project ideas  
Project  
Concepts used  
Difficulty  
To-Do List  
DOM, events, local storage  
Beginner  
Calculator  
Events, functions, UI logic  
Beginner  
Quiz App  
Arrays, state, DOM, scoring  
Beginner  
Weather App  
Fetch API, async/await, error handling  
Intermediate  
Expense Tracker  
Local storage, filtering, DOM rendering  
Intermediate  
Infinite Scroll Gallery  
Intersection Observer, API pagination  
Intermediate  
Search with Debounce  
Debouncing, API calls, UI updates  
Intermediate  
Kanban Board  
Drag and drop, local storage, event delegation  
Advanced  
Real-time Chat UI  
WebSockets, async UI, state handling  
Advanced  
Mini Code Editor  
DOM, events, local storage, performance  
Advanced  

Best first project: To-Do List  
Features  
\`\`\`text
Add task
Mark complete
Delete task
Filter all/active/completed
Save tasks in local storage
Clear completed tasks
Concepts demonstrated
\`\`\`
\`\`\`text
DOM manipulation
Event listeners
Event delegation
Arrays
Local storage
Functions
State updates
Resume bullet
Built a JavaScript To-Do application with dynamic task rendering, event delegation, local-storage persistence, filtering, and responsive UI interactions.
\`\`\`

Suggested TechDepth page tabs  
\`\`\`text
Overview
Learn Deeply
Code Lab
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
1. JavaScript basics and variables
2. Scope, hoisting and TDZ
3. Data types and type conversion
4. Functions, arrow functions and closures
5. Objects, this, call/apply/bind
6. Prototypes and inheritance
7. Arrays and higher-order functions
8. ES6+ features
9. DOM and events
10. Async JavaScript and callbacks
11. Promises and async/await
12. Event loop and microtasks
13. Error handling, storage and APIs
14. Performance, memory and common traps
15. 50 interview questions
16. Quizzes, project guide and mock interview
\`\`\``,
  modules: [
    {
      number: 1,
      title: "JavaScript fundamentals",
      summary: "JavaScript fundamentals",
      content: `What is JavaScript?  
JavaScript is a lightweight, dynamically typed, garbage-collected language with first-class functions. It is most widely used to make web pages interactive, but it also runs outside browsers in environments such as Node.js, Deno, and embedded tools. MDN describes JavaScript as a prototype-based, garbage-collected, dynamic language supporting imperative, functional, and object-oriented styles.developer.mozilla  
JavaScript is used for:  
Frontend web development.  
Backend APIs with Node.js.  
Browser automation.  
Mobile apps through React Native.  
Desktop apps through Electron.  
Full-stack development with React, Next.js, Express, and Node.js.  
Chrome extensions and browser tooling.  
First JavaScript program  
\`\`\`javascript
console.log("Hello, CodeStudio!");
\`\`\`
Adding JavaScript to HTML  
Inline script  
xml  
<script>  
  console.log("Hello from inline script");  
</script>  
External script  
xml  
<script src="script.js"></script>  
Deferred script  
xml  
<script src="script.js" defer></script>  
defer downloads the script while HTML parsing continues and executes it after the document is parsed, preserving script order.  
Async script  
xml  
<script src="script.js" async></script>  
async downloads the script without blocking parsing and executes it as soon as it is available. Execution order is not guaranteed for multiple async scripts.  
Running JavaScript  
Browser console  
Open Developer Tools:  
\`\`\`text
Windows/Linux: Ctrl + Shift + I
macOS: Cmd + Option + I
Then open the Console tab.
Node.js
\`\`\`
\`\`\`bash
node script.js
\`\`\``,
    },
    {
      number: 2,
      title: "Variables, scope, and hoisting",
      summary: "Variables, scope, and hoisting",
      content: `var, let, and const  
Feature  
var  
let  
const  
Scope  
Function scope  
Block scope  
Block scope  
Hoisting  
Hoisted and initialized as undefined  
Hoisted but not initialized  
Hoisted but not initialized  
Re-declaration  
Allowed  
Not allowed  
Not allowed  
Re-assignment  
Allowed  
Allowed  
Not allowed  
Modern preference  
Avoid  
Use when value changes  
Default choice  

\`\`\`javascript
var oldStyle = "function scoped";
let changeable = "block scoped";
const fixedReference = "cannot be reassigned";
const does not mean immutable value
const prevents reassignment of the variable binding. It does not make objects or arrays immutable.
\`\`\`
\`\`\`javascript
const user = {
  name: "Sanjay",
};

user.name = "Aman"; // Allowed

/* user = {};  // TypeError: Assignment to constant variable */
\`\`\`
Scope  
Global scope  
\`\`\`javascript
const platform = "CodeStudio";

function showPlatform() {
  console.log(platform);
}

showPlatform();
\`\`\`
Function scope  
\`\`\`javascript
function demo() {
  var functionScoped = "I am function scoped";

  if (true) {
    var alsoFunctionScoped = "var ignores block";
    let blockScoped = "I am block scoped";
  }

  console.log(functionScoped);
  console.log(alsoFunctionScoped);
  /* console.log(blockScoped);  // ReferenceError */
}

demo();
\`\`\`
Block scope  
\`\`\`javascript
if (true) {
  let message = "Inside block";
  console.log(message);
}

/* console.log(message);  // ReferenceError */
\`\`\`
Hoisting  
Hoisting means declarations are processed before code execution.  
\`\`\`javascript
console.log(username); // undefined

var username = "Sanjay";
\`\`\`
With let and const:  
\`\`\`javascript
/* console.log(age);  // ReferenceError */

let age = 21;
let and const are hoisted, but they remain uninitialized until their declaration is evaluated. The period between entering scope and initialization is called the temporal dead zone.
\`\`\`
Temporal dead zone  
\`\`\`javascript
function demo() {
  /* console.log(score);  // ReferenceError */

  let score = 90;

  console.log(score); // 90
}
\`\`\`
Lexical scope  
Lexical scope means inner functions can access variables from their outer scope based on where the function is written in the source code.  
\`\`\`javascript
function outer() {
  const message = "Hello";

  function inner() {
    console.log(message);
  }

  inner();
}
\`\`\`

outer(); // Hello  `,
    },
    {
      number: 3,
      title: "Data types and type conversion",
      summary: "Data types and type conversion",
      content: `Primitive types  
JavaScript has seven primitive types:  
Type  
Example  
string  
"CodeStudio"  
number  
42, 3.14  
boolean  
true, false  
undefined  
undefined  
null  
null  
bigint  
9007199254740993n  
symbol  
Symbol("id")  

Non-primitive type  
Objects include:  
\`\`\`javascript
const user = {
  name: "Sanjay",
};

const skills = ["JavaScript", "React"];

function greet() {
  console.log("Hello");
}
\`\`\`
Functions, arrays, dates, maps, sets, and regular expressions are all objects or object-like built-ins.  
typeof  
\`\`\`javascript
console.log(typeof "Sanjay");       // string
console.log(typeof 42);             // number
console.log(typeof true);           // boolean
console.log(typeof undefined);      // undefined
console.log(typeof null);           // object  // Historical bug
console.log(typeof {});             // object
console.log(typeof []);             // object
console.log(typeof function () {}); // function
\`\`\`
To check arrays:  
\`\`\`javascript
\`\`\`
Array.isArray([1, 2, 3]); // true  
To check null:  
\`\`\`javascript
value === null;
\`\`\`
undefined versus null  
undefined  
null  
Variable declared but not assigned  
Intentional absence of value  
Default value of uninitialized variable  
Usually assigned by developer  
typeof undefined is "undefined"  
typeof null is "object"  

\`\`\`javascript
let value;
console.log(value); // undefined

let user = null;
console.log(user);  // null
\`\`\`
Type coercion  
JavaScript can automatically convert types.  
\`\`\`javascript
console.log("5" + 5);   // "55"
console.log("5" - 5);   // 0
console.log(true + 1);  // 2
console.log(null + 1);  // 1
console.log(undefined + 1); // NaN
\`\`\`
The + operator prefers string concatenation when either operand is a string.  
== versus ===  
Operator  
Meaning  
==  
Loose equality; performs type coercion  
===  
Strict equality; checks value and type  

\`\`\`javascript
console.log(5 == "5");   // true
console.log(5 === "5");  // false

console.log(null == undefined);  // true
console.log(null === undefined); // false
\`\`\`
Use === and !== by default.  
Truthy and falsy values  
Falsy values:  
\`\`\`javascript
\`\`\`
false  
0  
-0  
0n  
""  
null  
undefined  
NaN  
Everything else is truthy.  
\`\`\`javascript
if ("") {
  console.log("This will not run");
}

if ("CodeStudio") {
  console.log("This will run");
}
\`\`\``,
    },
    {
      number: 4,
      title: "Operators and control flow",
      summary: "Operators and control flow",
      content: `Arithmetic operators  
\`\`\`javascript
console.log(10 + 3);   // 13
console.log(10 - 3);   // 7
console.log(10 * 3);   // 30
console.log(10 / 3);   // 3.3333333333333335
console.log(10 % 3);   // 1
console.log(2 ** 10);  // 1024
\`\`\`
Assignment operators  
\`\`\`javascript
let score = 10;

score += 5;  // 15
score -= 3;  // 12
\`\`\`
score *= 2;  // 24  
score /= 4;  // 6  
score %= 4;  // 2  
Comparison operators  
\`\`\`javascript
console.log(10 > 5);
console.log(10 >= 10);
console.log(10 < 5);
console.log(10 === 10);
console.log(10 !== "10");
\`\`\`
Logical operators  
\`\`\`javascript
const isLoggedIn = true;
const hasPermission = false;

console.log(isLoggedIn && hasPermission); // false
console.log(isLoggedIn || hasPermission); // true
console.log(!isLoggedIn);                 // false
\`\`\`
Short-circuit evaluation  
\`\`\`javascript
const name = null;
const displayName = name || "Guest";

console.log(displayName); // Guest
\`\`\`
Nullish coalescing operator  
\`\`\`javascript
const score = 0;

console.log(score || 100);   // 100
console.log(score ?? 100);   // 0
\`\`\`
Use ?? when 0, "", or false are valid values.  
Optional chaining  
\`\`\`javascript
const user = {
  profile: {
    name: "Sanjay",
  },
};

console.log(user?.profile?.name);       // Sanjay
console.log(user?.account?.email);      // undefined
\`\`\`
if, else if, and else  
\`\`\`javascript
const score = 85;

if (score >= 90) {
  console.log("Excellent");
} else if (score >= 75) {
  console.log("Good");
} else {
  console.log("Needs improvement");
}
\`\`\`
switch  
\`\`\`javascript
const role = "admin";

switch (role) {
  case "admin":
    console.log("Full access");
    break;

  case "editor":
    console.log("Can edit content");
    break;

  default:
    console.log("Limited access");
}
\`\`\`
Loops  
for  
\`\`\`javascript
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
\`\`\`
while  
\`\`\`javascript
let count = 1;

while (count <= 5) {
  console.log(count);
  count++;
}
\`\`\`
do...while  
\`\`\`javascript
let attempt = 0;

do {
  attempt++;
  console.log(attempt);
} while (attempt < 3);
\`\`\`
for...of  
Used for iterable values such as arrays, strings, maps, and sets.  
\`\`\`javascript
const skills = ["JavaScript", "React", "Node.js"];

for (const skill of skills) {
  console.log(skill);
}
\`\`\`
for...in  
Used for enumerable object keys.  
\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
};

for (const key in user) {
  console.log(key, user[key]);
}
\`\`\`
Avoid for...in for arrays when order and array-specific behavior matter; use for...of or array methods instead.  `,
    },
    {
      number: 5,
      title: "Functions and closures",
      summary: "Functions and closures",
      content: `Function declaration  
\`\`\`javascript
function add(a, b) {
  return a + b;
}

console.log(add(10, 20));
\`\`\`
Function expression  
\`\`\`javascript
const multiply = function (a, b) {
  return a * b;
};
\`\`\`
Arrow function  
\`\`\`javascript
const subtract = (a, b) => a - b;

const square = (number) => number * number;

const greet = () => console.log("Hello, CodeStudio!");
\`\`\`
Default parameters  
\`\`\`javascript
function greet(name = "Student") {
  return \`Hello, \${name}!\`;
}

console.log(greet());
console.log(greet("Sanjay"));
\`\`\`
Rest parameters  
\`\`\`javascript
function total(...numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(total(1, 2, 3, 4)); // 10
\`\`\`
Higher-order function  
A higher-order function either takes a function as an argument or returns a function.  
\`\`\`javascript
function repeat(times, action) {
  for (let i = 0; i < times; i++) {
    action(i);
  }
}

repeat(3, (index) => {
  console.log(\`Running \${index + 1}\`);
});
\`\`\`
Callback function  
A callback is a function passed to another function to be executed later.  
\`\`\`javascript
function processUser(name, callback) {
  console.log(\`Processing \${name}\`);
  callback(name);
}

processUser("Sanjay", (name) => {
  console.log(\`Welcome, \${name}\`);
});
\`\`\`
Closures  
A closure is a function combined with the lexical environment in which it was declared. It allows an inner function to access variables from its outer function even after the outer function has returned. MDN defines a closure as the combination of a function and the lexical environment where it was declared.developer.mozilla  
\`\`\`javascript
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
\`\`\`
Practical closure: private state  
\`\`\`javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      if (amount <= 0) {
        throw new Error("Deposit must be positive");
      }

      balance += amount;
      return balance;
    },

    withdraw(amount) {
      if (amount > balance) {
        throw new Error("Insufficient balance");
      }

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
\`\`\``,
    },
    {
      number: 6,
      title: "Objects and this",
      summary: "Objects and this",
      content: `Creating objects  
Object literal  
\`\`\`javascript
const student = {
  name: "Sanjay",
  rollNumber: 101,
  skills: ["JavaScript", "React"],

  introduce() {
    return \`I am \${this.name}\`;
  },
};
\`\`\`
Constructor function  
\`\`\`javascript
function Student(name, rollNumber) {
  this.name = name;
  this.rollNumber = rollNumber;
}

const student = new Student("Sanjay", 101);
\`\`\`
Class  
\`\`\`javascript
class Student {
  constructor(name, rollNumber) {
    this.name = name;
    this.rollNumber = rollNumber;
  }

  introduce() {
    return \`I am \${this.name}\`;
  }
}
\`\`\`
Accessing properties  
\`\`\`javascript
console.log(student.name);
console.log(student["rollNumber"]);
\`\`\`
Adding, updating, deleting  
\`\`\`javascript
student.email = "sanjay@example.com";
student.rollNumber = 102;

delete student.email;
\`\`\`
Object methods  
\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
};

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));
\`\`\`
this  
The value of this depends on how a function is called.  
Context  
this usually refers to  
Global context  
window in browsers, {} in Node.js modules depending on context  
Object method  
The object before the dot  
Constructor with new  
Newly created object  
Event handler  
Element that received the event, depending on handler style  
Arrow function  
Lexical this from surrounding scope  
call, apply, bind  
Explicitly provided object  

\`\`\`javascript
const user = {
  name: "Sanjay",

  regularFunction() {
    console.log(this.name);
  },

  arrowFunction: () => {
    /* this does not refer to user */
  },
};
\`\`\`

user.regularFunction(); // Sanjay  
Arrow functions and this  
Arrow functions do not have their own this. They inherit this from the enclosing lexical scope.  
\`\`\`javascript
const user = {
  name: "Sanjay",

  delayedGreeting() {
    setTimeout(() => {
      console.log(\`Hello, \${this.name}\`);
    }, 1000);
  },
};
\`\`\`

user.delayedGreeting(); // Hello, Sanjay  
call, apply, and bind  
\`\`\`javascript
function introduce(city, country) {
  return \`\${this.name} lives in \${city}, \${country}\`;
}

const user = { name: "Sanjay" };

console.log(introduce.call(user, "Abu", "India"));
console.log(introduce.apply(user, ["Abu", "India"]));

const boundIntro = introduce.bind(user);
console.log(boundIntro("Abu", "India"));
\`\`\`
Method  
Invocation  
Arguments  
call()  
Immediately  
Individual arguments  
apply()  
Immediately  
Array-like argument list  
bind()  
Returns new function  
Individual arguments  `,
    },
    {
      number: 7,
      title: "Prototypes and inheritance",
      summary: "Prototypes and inheritance",
      content: `Prototype chain  
Every JavaScript object has an internal link to another object called its prototype. When a property is not found on an object, JavaScript searches its prototype chain.  
\`\`\`javascript
const user = {
  name: "Sanjay",
};

console.log(user.toString()); // Inherited from Object.prototype
\`\`\`
__proto__ versus prototype  
Term  
Meaning  
__proto__  
Actual prototype link of an object  
prototype  
Property of constructor functions/classes used when creating objects with new  

\`\`\`javascript
function Student(name) {
  this.name = name;
}

Student.prototype.introduce = function () {
  return \`I am \${this.name}\`;
};

const student = new Student("Sanjay");

console.log(student.introduce());
console.log(student.__proto__ === Student.prototype); // true
\`\`\`
Prototypal inheritance  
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

console.log(dog.eat());  // Eating food
console.log(dog.bark()); // Bark
\`\`\`
Class inheritance  
\`\`\`javascript
class Animal {
  constructor(name) {
    this.name = name;
  }

  sound() {
    return "Generic sound";
  }
}

class Dog extends Animal {
  sound() {
    return "Bark";
  }
}

const dog = new Dog("Rocky");

console.log(dog.name);  // Rocky
console.log(dog.sound()); // Bark
super()
\`\`\`
\`\`\`javascript
class Person {
  constructor(name) {
    this.name = name;
  }
}

class Student extends Person {
  constructor(name, rollNumber) {
    super(name);
    this.rollNumber = rollNumber;
  }
}
\`\`\``,
    },
    {
      number: 8,
      title: "Arrays and higher-order functions",
      summary: "Arrays and higher-order functions",
      content: `Creating arrays  
\`\`\`javascript
const skills = ["JavaScript", "React", "Node.js"];

const numbers = new Array(1, 2, 3);

const repeated = new Array(3).fill(0); // [0, 0, 0]
\`\`\`
Accessing and modifying  
\`\`\`javascript
const skills = ["JavaScript", "React"];

console.log(skills[0]); // JavaScript

skills.push("Node.js");
skills.pop();
skills.unshift("HTML");
skills.shift();
\`\`\`
Useful array methods  
Method  
Purpose  
Changes original?  
push()  
Add to end  
Yes  
pop()  
Remove from end  
Yes  
unshift()  
Add to beginning  
Yes  
shift()  
Remove from beginning  
Yes  
slice()  
Copy portion  
No  
splice()  
Add/remove at position  
Yes  
map()  
Transform each item  
No  
filter()  
Select matching items  
No  
reduce()  
Reduce to one value  
No  
find()  
Find first matching item  
No  
findIndex()  
Find index of first match  
No  
includes()  
Check whether value exists  
No  
some()  
Check whether at least one item matches  
No  
every()  
Check whether all items match  
No  
sort()  
Sort array  
Yes  
flat()  
Flatten nested arrays  
No  
join()  
Convert array to string  
No  

map()  
\`\`\`javascript
const numbers = [1, 2, 3, 4];

const squares = numbers.map((number) => number * number);

console.log(squares); // [1, 4, 9, 16]
filter()
\`\`\`
\`\`\`javascript
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter((number) => number % 2 === 0);

console.log(evenNumbers); // [2, 4, 6]
reduce()
\`\`\`
\`\`\`javascript
const numbers = [1, 2, 3, 4];

const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(total); // 10
find() and findIndex()
\`\`\`
\`\`\`javascript
const students = [
  { name: "Sanjay", score: 85 },
  { name: "Aman", score: 92 },
];

const topper = students.find((student) => student.score > 90);

console.log(topper); // { name: 'Aman', score: 92 }

const index = students.findIndex((student) => student.name === "Aman");

console.log(index); // 1
some() and every()
\`\`\`
\`\`\`javascript
const scores = [80, 90, 70];

console.log(scores.some((score) => score > 85));  // true
console.log(scores.every((score) => score >= 70)); // true
sort()
\`\`\`
\`\`\`javascript
const numbers = [10, 2, 33, 4];

numbers.sort((a, b) => a - b);

console.log(numbers); // [2, 4, 10, 33]
\`\`\`
Default sort() converts values to strings, so numeric sorting needs a comparator.  
Destructuring  
\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
  address: {
    city: "Abu",
  },
};

const { name, role, address: { city } } = user;

console.log(name, role, city);
\`\`\`
Array destructuring:  
\`\`\`javascript
const [first, second] = ["JavaScript", "React"];
\`\`\`
Spread and rest  
Spread:  
\`\`\`javascript
const frontend = ["HTML", "CSS"];
const backend = ["Node.js", "MongoDB"];

const fullStack = [...frontend, "JavaScript", ...backend];
\`\`\`
Rest:  
\`\`\`javascript
function show(first, ...others) {
  console.log(first);
  console.log(others);
}

show("A", "B", "C");
\`\`\``,
    },
    {
      number: 9,
      title: "Modern ES6+ features",
      summary: "Modern ES6+ features",
      content: `Template literals  
\`\`\`javascript
const name = "Sanjay";
const score = 92.456;

console.log(\`Student: \${name}, Score: \${score.toFixed(2)}\`);
\`\`\`
Optional chaining  
\`\`\`javascript
const user = {};

console.log(user?.profile?.email); // undefined
\`\`\`
Nullish coalescing  
\`\`\`javascript
const input = 0;

console.log(input ?? "Default"); // 0
console.log(input || "Default"); // Default
\`\`\`
Logical assignment operators  
\`\`\`javascript
let user = { name: "" };

user.name ||= "Guest";
user.role ??= "Student";
Array.at()
\`\`\`
\`\`\`javascript
const skills = ["JavaScript", "React", "Node.js"];

console.log(skills.at(-1)); // Node.js
Object.entries(), fromEntries()
\`\`\`
\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
};

const entries = Object.entries(user);

const copied = Object.fromEntries(entries);
structuredClone()
\`\`\`
\`\`\`javascript
const original = {
  name: "Sanjay",
  skills: ["JavaScript"],
};

const deepCopy = structuredClone(original);
\`\`\`
Modules  
\`\`\`javascript
// utils.js
export function add(a, b) {
  return a + b;
}

export default function greet(name) {
  return \`Hello, \${name}\`;
}
\`\`\`
\`\`\`javascript
// main.js
import greet, { add } from "./utils.js";

console.log(greet("Sanjay"));
console.log(add(10, 20));
\`\`\``,
    },
    {
      number: 10,
      title: "DOM and browser events",
      summary: "DOM and browser events",
      content: `What is DOM?  
DOM stands for Document Object Model. It is the browser’s in-memory representation of an HTML document, which JavaScript can read and modify.  
xml  
<h1 id="title">CodeStudio</h1>  
\`\`\`javascript
const title = document.getElementById("title");

title.textContent = "Welcome to CodeStudio";
\`\`\`
Selecting elements  
\`\`\`javascript
document.getElementById("title");

document.querySelector(".card");
document.querySelector("#submit-btn");

document.querySelectorAll(".card");
\`\`\`
Creating and inserting elements  
\`\`\`javascript
const button = document.createElement("button");

button.textContent = "Click Me";
button.className = "primary-btn";

document.body.appendChild(button);
\`\`\`
Changing styles and classes  
\`\`\`javascript
const box = document.querySelector(".box");

box.style.backgroundColor = "blue";
box.classList.add("active");
box.classList.remove("hidden");
box.classList.toggle("dark-mode");
\`\`\`
Event listeners  
\`\`\`javascript
const button = document.querySelector("#submit-btn");

button.addEventListener("click", () => {
  console.log("Button clicked");
});
\`\`\`
Event object  
\`\`\`javascript
button.addEventListener("click", (event) => {
  console.log(event.target);
  console.log(event.type);
});
\`\`\`
Event bubbling and capturing  
Events move through phases:  
\`\`\`text
Capturing phase
      ↓
Target phase
      ↓
Bubbling phase
By default, listeners run during the bubbling phase.
\`\`\`
\`\`\`javascript
document.querySelector("#parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.querySelector("#child").addEventListener("click", () => {
  console.log("Child clicked");
});
\`\`\`
Clicking the child prints:  
\`\`\`text
Child clicked
Parent clicked
Event delegation
Event delegation attaches one listener to a parent instead of adding listeners to every child.
\`\`\`
\`\`\`javascript
document.querySelector("#todo-list").addEventListener("click", (event) => {
  if (event.target.matches(".delete-btn")) {
    event.target.closest("li").remove();
  }
});
\`\`\`
This works even for dynamically added list items.  `,
    },
    {
      number: 11,
      title: "Asynchronous JavaScript",
      summary: "Asynchronous JavaScript",
      content: `Why JavaScript needs asynchronous code  
JavaScript is single-threaded. Long-running operations such as API requests, timers, file reads, and user events must not block the main thread.  
\`\`\`javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer finished");
}, 1000);

console.log("End");
\`\`\`
Output:  
\`\`\`text
Start
End
Timer finished
Callbacks
\`\`\`
\`\`\`javascript
function getUser(callback) {
  setTimeout(() => {
    callback({ name: "Sanjay" });
  }, 1000);
}

getUser((user) => {
  console.log(user.name);
});
\`\`\`
Callback hell  
\`\`\`javascript
getUser((user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});
\`\`\`
Promises and async/await reduce this nesting.  `,
    },
    {
      number: 12,
      title: "Promises and async/await",
      summary: "Promises and async/await",
      content: `What is a Promise?  
A Promise represents the eventual completion or failure of an asynchronous operation. It can be:  
\`\`\`text
pending → fulfilled
pending → rejected
MDN defines a Promise as an object representing the eventual completion or failure of an asynchronous operation.theboringeducation
Creating a Promise
\`\`\`
\`\`\`javascript
function wait(seconds) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(\`Waited \${seconds} seconds\`), seconds * 1000);
  });
}

wait(1).then((message) => console.log(message));
\`\`\`
Promise chaining  
\`\`\`javascript
fetch("https://api.example.com/user")
  .then((response) => response.json())
  .then((user) => console.log(user))
  .catch((error) => console.error(error))
  .finally(() => console.log("Request completed"));
\`\`\`
async/await  
\`\`\`javascript
async function getUser() {
  try {
    const response = await fetch("https://api.example.com/user");

    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }

    const user = await response.json();

    return user;
  } catch (error) {
    console.error("Failed to fetch user:", error);
    throw error;
  }
}
await pauses only the current async function; it does not block the entire JavaScript thread. Other asynchronous work can continue while the awaited promise is pending.theboringeducation
\`\`\`
Error handling with async/await  
\`\`\`javascript
async function loadData() {
  try {
    const response = await fetch("https://api.example.com/data");
    const data = await response.json();

    return data;
  } catch (error) {
    console.error(error);
    return null;
  }
}
\`\`\`
Sequential versus parallel execution  
Sequential  
\`\`\`javascript
async function loadSequentially() {
  const user = await fetch("/api/user");
  const posts = await fetch("/api/posts");

  return { user, posts };
}
\`\`\`
Parallel  
\`\`\`javascript
async function loadInParallel() {
  const [userResponse, postsResponse] = await Promise.all([
    fetch("/api/user"),
    fetch("/api/posts"),
  ]);

  const user = await userResponse.json();
  const posts = await postsResponse.json();

  return { user, posts };
}
\`\`\`
Promise helpers  
Method  
Behavior  
Promise.all()  
Resolves when all promises resolve; rejects if any rejects  
Promise.allSettled()  
Waits for all promises; returns fulfilled/rejected results  
Promise.race()  
Settles as soon as the first promise settles  
Promise.any()  
Resolves with the first fulfilled promise  

\`\`\`javascript
const results = await Promise.allSettled([
  Promise.resolve("Success"),
  Promise.reject(new Error("Failed")),
]);
\`\`\``,
    },
    {
      number: 13,
      title: "Event loop and microtasks",
      summary: "Event loop and microtasks",
      content: `JavaScript execution model  
JavaScript has:  
\`\`\`text
Call stack
Task queue / macrotask queue
Microtask queue
Event loop
Web APIs / Node.js APIs
The event loop enables asynchronous programming in JavaScript while the language remains single-threaded. After a task finishes and the call stack is empty, microtasks are drained before the next task runs.developer.mozilla
Example
\`\`\`
\`\`\`javascript
console.log("Script start");

setTimeout(() => {
  console.log("setTimeout");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("Script end");
\`\`\`
Output:  
\`\`\`text
Script start
Script end
Promise
setTimeout
Why?
Synchronous code runs first.
setTimeout() callback enters the task queue.
Promise callback enters the microtask queue.
After synchronous execution, microtasks run before the next task.
Therefore, Promise prints before setTimeout.
Promise callbacks are microtasks, whereas setTimeout() callbacks are task-queue callbacks.theboringeducation+1
Microtask starvation
\`\`\`
\`\`\`javascript
function recursiveMicrotask() {
  Promise.resolve().then(recursiveMicrotask);
}

recursiveMicrotask();
\`\`\`
This can keep the microtask queue busy indefinitely and delay rendering or other tasks.  `,
    },
    {
      number: 14,
      title: "Error handling and debugging",
      summary: "Error handling and debugging",
      content: `try...catch  
\`\`\`javascript
try {
  const data = JSON.parse("{ invalid json }");
} catch (error) {
  console.error("Invalid JSON:", error.message);
}
\`\`\`
finally  
\`\`\`javascript
try {
  console.log("Trying operation");
} catch (error) {
  console.error(error);
} finally {
  console.log("Cleanup completed");
}
\`\`\`
Throwing errors  
\`\`\`javascript
function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }

  return a / b;
}
\`\`\`
Custom error class  
\`\`\`javascript
class ValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = "ValidationError";
  }
}

function validateAge(age) {
  if (age < 18) {
    throw new ValidationError("Age must be at least 18");
  }
}
\`\`\`
Debugging tips  
Use console.log() for quick inspection.  
Use console.table() for arrays and objects.  
Use debugger; to pause execution.  
Use browser DevTools breakpoints.  
Read stack traces from bottom to top.  
Check network requests in the Network tab.  
Inspect DOM changes in the Elements tab.  `,
    },
    {
      number: 15,
      title: "Browser storage and APIs",
      summary: "Browser storage and APIs",
      content: `Local storage  
\`\`\`javascript
localStorage.setItem("theme", "dark");

const theme = localStorage.getItem("theme");

localStorage.removeItem("theme");

localStorage.clear();
\`\`\`
Local storage stores strings only.  
\`\`\`javascript
localStorage.setItem("user", JSON.stringify(user));

const user = JSON.parse(localStorage.getItem("user"));
\`\`\`
Session storage  
\`\`\`javascript
sessionStorage.setItem("tempData", "value");
\`\`\`
Session storage is cleared when the tab or session ends.  
Cookies  
\`\`\`javascript
document.cookie = "theme=dark; max-age=3600; path=/";
\`\`\`
For authentication, prefer secure, HTTP-only cookies set by the server rather than storing sensitive tokens in local storage.  
Fetch API  
\`\`\`javascript
async function getUsers() {
  const response = await fetch("https://api.example.com/users");

  if (!response.ok) {
    throw new Error(\`HTTP error: \${response.status}\`);
  }

  return response.json();
}
\`\`\`
Timers  
\`\`\`javascript
setTimeout(() => {
  console.log("Runs once after delay");
}, 1000);

const intervalId = setInterval(() => {
  console.log("Runs repeatedly");
}, 1000);

clearInterval(intervalId);
\`\`\``,
    },
    {
      number: 16,
      title: "Performance, memory, and common bugs",
      summary: "Performance, memory, and common bugs",
      content: `Garbage collection  
JavaScript automatically allocates memory when objects are created and reclaims memory when objects are no longer reachable. Modern engines commonly use mark-and-sweep garbage collection.developer.mozilla  
Memory leaks  
Common causes:  
Forgotten event listeners.  
Timers that are never cleared.  
Global variables holding large data.  
Closures retaining unnecessary references.  
Detached DOM nodes still referenced in JavaScript.  
Unbounded caches.  
\`\`\`javascript
const button = document.querySelector("#btn");

button.addEventListener("click", handler);

/* If button is removed but listener/reference remains, cleanup may be needed */
\`\`\`
Debouncing  
Debouncing delays execution until activity stops.  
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

const search = debounce((query) => {
  console.log("Searching:", query);
}, 500);

search("J");
search("Ja");
search("JavaScript");
\`\`\`
Only the final call runs after 500 ms.  
Throttling  
Throttling ensures a function runs at most once in a given interval.  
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
\`\`\`

window.addEventListener(  
  "scroll",  
  throttle(() => {  
    console.log("Scroll event handled");  
  }, 300)  
);  
Debounce versus throttle  
Feature  
Debounce  
Throttle  
Runs when?  
After activity stops  
At fixed intervals  
Best for  
Search input, resize end  
Scroll, mousemove, button spam  
Example  
Search API call after typing stops  
Scroll progress update every 300 ms  `,
    },
  ],
  questions: [
    {
      number: 1,
      question: "What is JavaScript?",
      answer: `JavaScript is a lightweight, dynamically typed, garbage-collected programming language with first-class functions. It is mainly used to make web pages interactive, but it also runs in server environments such as Node.js.  
Interview-ready answer:  
JavaScript is a high-level, dynamically typed, prototype-based language used for web development and server-side programming. It supports functional, object-oriented, and event-driven programming, and it executes asynchronously through the event loop.  `,
    },
    {
      number: 2,
      question: "What is the difference between var, let, and const?",
      answer: `\`\`\`javascript
var oldVariable = "function scoped";
let changeable = "block scoped";
const fixed = "cannot be reassigned";
\`\`\`
Feature  
var  
let  
const  
Scope  
Function  
Block  
Block  
Hoisting  
Initialized as undefined  
Temporal dead zone  
Temporal dead zone  
Redeclaration  
Allowed  
Not allowed  
Not allowed  
Reassignment  
Allowed  
Allowed  
Not allowed  

Use const by default. Use let only when the variable must be reassigned. Avoid var in modern JavaScript.  `,
    },
    {
      number: 3,
      question: "What is hoisting?",
      answer: `Hoisting means JavaScript processes declarations before executing code.  
\`\`\`javascript
console.log(username); // undefined

var username = "Sanjay";
\`\`\`
\`\`\`javascript
/* console.log(age);  // ReferenceError */

let age = 21;
var declarations are hoisted and initialized as undefined. let and const are hoisted but remain uninitialized until their declaration executes, creating a temporal dead zone.
\`\`\``,
    },
    {
      number: 4,
      question: "What is the temporal dead zone?",
      answer: `The temporal dead zone is the period between entering a block and initializing a let or const variable.  
\`\`\`javascript
function demo() {
  /* console.log(score);  // ReferenceError */

  let score = 90;

  console.log(score);
}
\`\`\`
Accessing score before its declaration causes a ReferenceError.  `,
    },
    {
      number: 5,
      question: "What is the difference between == and ===?",
      answer: `== compares values after type coercion.  
=== compares both value and type.  
\`\`\`javascript
console.log(5 == "5");   // true
console.log(5 === "5");  // false

console.log(null == undefined);  // true
console.log(null === undefined); // false
\`\`\`
Use === and !== in modern JavaScript.  `,
    },
    {
      number: 6,
      question: "What are truthy and falsy values?",
      answer: `Falsy values are:  
\`\`\`javascript
\`\`\`
false  
0  
-0  
0n  
""  
null  
undefined  
NaN  
All other values are truthy.  
\`\`\`javascript
if ("") {
  console.log("Not printed");
}

if ("CodeStudio") {
  console.log("Printed");
}
\`\`\``,
    },
    {
      number: 7,
      question: "What is the difference between null and undefined?",
      answer: `undefined means a variable has been declared but not assigned a value.  
\`\`\`javascript
let value;
console.log(value); // undefined
\`\`\`
null is an intentional absence of value.  
\`\`\`javascript
let user = null;
\`\`\`
typeof null returns "object" due to a historical JavaScript implementation quirk.  `,
    },
    {
      number: 8,
      question: "What is a closure?",
      answer: `A closure is a function that retains access to variables from its outer lexical scope even after the outer function has returned.  
\`\`\`javascript
function makeCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();

console.log(counter()); // 1
console.log(counter()); // 2
\`\`\`
Closures are useful for data privacy, function factories, callbacks, memoization, and event handlers.  `,
    },
    {
      number: 9,
      question: "Give a practical use of closures.",
      answer: `\`\`\`javascript
function createBankAccount(initialBalance) {
  let balance = initialBalance;

  return {
    deposit(amount) {
      balance += amount;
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
\`\`\`
balance cannot be accessed directly from outside, but the returned methods can access it through closure.  `,
    },
    {
      number: 10,
      question: "What is the difference between function declaration and function expression?",
      answer: `Function declaration  
\`\`\`javascript
function greet() {
  console.log("Hello");
}
\`\`\`
It is hoisted, so it can be called before its definition.  
Function expression  
\`\`\`javascript
const greet = function () {
  console.log("Hello");
};
\`\`\`
It is not available before its definition in the same way.  `,
    },
    {
      number: 11,
      question: "What is an arrow function?",
      answer: `An arrow function is a shorter function syntax introduced in ES6.  
\`\`\`javascript
const add = (a, b) => a + b;
\`\`\`
Arrow functions:  
Do not have their own this.  
Do not have their own arguments object.  
Cannot be used as constructors with new.  
Are useful for callbacks and short functions.  `,
    },
    {
      number: 12,
      question: "What is the difference between regular functions and arrow functions?",
      answer: `Feature  
Regular function  
Arrow function  
Own this  
Yes  
No; inherits lexical this  
arguments object  
Yes  
No  
Constructor with new  
Yes  
No  
Best for methods needing own this  
Yes  
Not ideal  
Best for callbacks  
Sometimes  
Often  

\`\`\`javascript
const user = {
  name: "Sanjay",

  regular() {
    console.log(this.name);
  },

  arrow: () => {
    /* this is not user */
  },
};
\`\`\``,
    },
    {
      number: 13,
      question: "What is this in JavaScript?",
      answer: `this refers to the context in which a function is executed.  
\`\`\`javascript
const user = {
  name: "Sanjay",

  greet() {
    console.log(this.name);
  },
};
\`\`\`

user.greet(); // Sanjay  
Its value depends on how the function is called, not only where it is defined.  `,
    },
    {
      number: 14,
      question: "What is the difference between call(), apply(), and bind()?",
      answer: `\`\`\`javascript
function introduce(city, country) {
  return \`\${this.name} lives in \${city}, \${country}\`;
}

const user = { name: "Sanjay" };
\`\`\`
\`\`\`javascript
introduce.call(user, "Abu", "India");
introduce.apply(user, ["Abu", "India"]);

const bound = introduce.bind(user);
bound("Abu", "India");
\`\`\`
call() invokes immediately with individual arguments.  
apply() invokes immediately with an array-like argument list.  
bind() returns a new function with a bound this.  `,
    },
    {
      number: 15,
      question: "What is a prototype?",
      answer: `A prototype is an object from which another object can inherit properties and methods.  
\`\`\`javascript
const animal = {
  eat() {
    return "Eating";
  },
};

const dog = Object.create(animal);

console.log(dog.eat());
\`\`\`
When JavaScript does not find a property on an object, it searches the prototype chain.  `,
    },
    {
      number: 16,
      question: "What is prototypal inheritance?",
      answer: `Prototypal inheritance means objects inherit directly from other objects through prototype links.  
\`\`\`javascript
const parent = {
  greet() {
    return "Hello";
  },
};

const child = Object.create(parent);

console.log(child.greet()); // Hello
\`\`\`
JavaScript classes are syntactic sugar over the existing prototype-based inheritance model.  `,
    },
    {
      number: 17,
      question: "What is the difference between __proto__ and prototype?",
      answer: `prototype is a property of constructor functions and classes.  
__proto__ is the actual internal prototype link of an object.  
\`\`\`javascript
function Student(name) {
  this.name = name;
}

Student.prototype.introduce = function () {
  return \`I am \${this.name}\`;
};

const student = new Student("Sanjay");

console.log(student.__proto__ === Student.prototype); // true
\`\`\``,
    },
    {
      number: 18,
      question: "What is event delegation?",
      answer: `Event delegation means attaching one event listener to a parent element instead of adding separate listeners to every child.  
\`\`\`javascript
document.querySelector("#todo-list").addEventListener("click", (event) => {
  if (event.target.matches(".delete-btn")) {
    event.target.closest("li").remove();
  }
});
\`\`\`
It is efficient and works for dynamically added elements.  `,
    },
    {
      number: 19,
      question: "What is event bubbling?",
      answer: `Event bubbling means an event starts at the target element and moves upward through its ancestors.  
xml  
<div id="parent">  
  <button id="child">Click</button>  
</div>  
\`\`\`javascript
document.querySelector("#parent").addEventListener("click", () => {
  console.log("Parent clicked");
});

document.querySelector("#child").addEventListener("click", () => {
  console.log("Child clicked");
});
\`\`\`
Clicking the button prints:  
\`\`\`text
Child clicked
Parent clicked
\`\`\``,
    },
    {
      number: 20,
      question: "What is event capturing?",
      answer: `Event capturing is the opposite direction of bubbling. The event travels from the outermost ancestor down to the target element.  
\`\`\`javascript
\`\`\`
parent.addEventListener(  
  "click",  
  () => {  
    console.log("Parent capture");  
  },  
  true  
);  
The third argument true enables the capture phase.  `,
    },
    {
      number: 21,
      question: "What is the DOM?",
      answer: `The DOM, or Document Object Model, is the browser’s programming interface for HTML and XML documents. It represents the page as a tree of objects that JavaScript can read and modify.  
\`\`\`javascript
document.querySelector("#title").textContent = "CodeStudio";
\`\`\``,
    },
    {
      number: 22,
      question: "What is the difference between textContent and innerHTML?",
      answer: `\`\`\`javascript
element.textContent = "<b>Hello</b>";
\`\`\`
textContent inserts the text literally.  
\`\`\`javascript
element.innerHTML = "<b>Hello</b>";
\`\`\`
innerHTML parses the string as HTML.  
Avoid innerHTML with untrusted user input because it can create security risks such as XSS.  `,
    },
    {
      number: 23,
      question: "What is asynchronous JavaScript?",
      answer: `Asynchronous JavaScript allows long-running operations to start without blocking the main thread.  
\`\`\`javascript
console.log("Start");

setTimeout(() => {
  console.log("Later");
}, 1000);

console.log("End");
\`\`\`
Output:  
\`\`\`text
Start
End
Later
\`\`\``,
    },
    {
      number: 24,
      question: "What is the event loop?",
      answer: `The event loop is the mechanism that allows JavaScript to handle asynchronous operations while remaining single-threaded.  
It continuously checks whether the call stack is empty. When it is empty, it processes queued microtasks and then takes the next task from the task queue.developer.mozilla  
\`\`\`text
Call stack
   ↓
Microtask queue
   ↓
Task queue
   ↓
Next task
\`\`\``,
    },
    {
      number: 25,
      question: "What is the difference between microtask and macrotask?",
      answer: `Microtask  
Macrotask / task  
Promise callbacks  
setTimeout() callbacks  
queueMicrotask()  
DOM events  
MutationObserver callbacks  
I/O callbacks  
Higher priority  
Lower priority  

\`\`\`javascript
setTimeout(() => console.log("Timeout"), 0);

Promise.resolve().then(() => console.log("Promise"));

console.log("Sync");
\`\`\`
Output:  
\`\`\`text
Sync
Promise
Timeout
\`\`\``,
    },
    {
      number: 26,
      question: "What is a Promise?",
      answer: `A Promise is an object representing the eventual completion or failure of an asynchronous operation.  
It has three states:  
\`\`\`text
pending
fulfilled
rejected
\`\`\`
\`\`\`javascript
const promise = new Promise((resolve, reject) => {
  setTimeout(() => resolve("Success"), 1000);
});

promise.then((result) => console.log(result));
\`\`\``,
    },
    {
      number: 27,
      question: "What is async/await?",
      answer: `async/await is syntax for working with promises in a more readable way.  
\`\`\`javascript
async function getUser() {
  const response = await fetch("/api/user");
  const user = await response.json();

  return user;
}
\`\`\`
An async function always returns a Promise. await waits for a Promise to settle, but it does not block the entire JavaScript thread.theboringeducation  `,
    },
    {
      number: 28,
      question: "How do you handle errors in async/await?",
      answer: `\`\`\`javascript
async function loadData() {
  try {
    const response = await fetch("/api/data");

    if (!response.ok) {
      throw new Error(\`HTTP error: \${response.status}\`);
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}
\`\`\``,
    },
    {
      number: 29,
      question: "What is the difference between sequential and parallel await?",
      answer: `Sequential:  
\`\`\`javascript
const user = await fetch("/api/user");
const posts = await fetch("/api/posts");
\`\`\`
The second request starts only after the first completes.  
Parallel:  
\`\`\`javascript
const [userResponse, postsResponse] = await Promise.all([
  fetch("/api/user"),
  fetch("/api/posts"),
]);
\`\`\`
Both requests start together.  `,
    },
    {
      number: 30,
      question: "What is Promise.all()?",
      answer: `Promise.all() takes an array of promises and resolves when all promises resolve. If any promise rejects, the whole returned promise rejects.  
\`\`\`javascript
const [user, posts] = await Promise.all([
  fetch("/api/user"),
  fetch("/api/posts"),
]);
\`\`\``,
    },
    {
      number: 31,
      question: "What is the difference between Promise.all(), Promise.allSettled(), Promise.race(), and Promise.any()?",
      answer: `Method  
Behavior  
Promise.all()  
Fails fast if any promise rejects  
Promise.allSettled()  
Waits for every promise and returns all outcomes  
Promise.race()  
Settles with the first promise to settle  
Promise.any()  
Resolves with the first fulfilled promise  

\`\`\`javascript
const results = await Promise.allSettled([
  Promise.resolve("A"),
  Promise.reject(new Error("B failed")),
]);
\`\`\``,
    },
    {
      number: 32,
      question: "What is callback hell?",
      answer: `Callback hell occurs when multiple asynchronous callbacks are nested deeply, making code difficult to read and maintain.  
\`\`\`javascript
getUser((user) => {
  getPosts(user.id, (posts) => {
    getComments(posts[0].id, (comments) => {
      console.log(comments);
    });
  });
});
\`\`\`
Promises and async/await reduce this nesting.  `,
    },
    {
      number: 33,
      question: "What is debouncing?",
      answer: `Debouncing delays a function call until the user stops triggering events for a specified time.  
\`\`\`javascript
function debounce(func, delay) {
  let timeoutId;

  return function (...args) {
    clearTimeout(timeoutId);

    timeoutId = setTimeout(() => func.apply(this, args), delay);
  };
}
\`\`\`
Use it for search inputs, resize handlers, and autocomplete.  `,
    },
    {
      number: 34,
      question: "What is throttling?",
      answer: `Throttling limits how often a function can run during a period of time.  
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
\`\`\`
Use it for scroll, mousemove, resize, and button-click rate limiting.  `,
    },
    {
      number: 35,
      question: "What is the difference between debounce and throttle?",
      answer: `Debounce  
Throttle  
Runs after activity stops  
Runs at most once per interval  
Best for search input  
Best for scroll or mouse movement  
Delays execution  
Controls execution frequency  `,
    },
    {
      number: 36,
      question: "What is a memory leak in JavaScript?",
      answer: `A memory leak occurs when objects remain reachable unintentionally and cannot be garbage-collected.  
Common causes:  
Event listeners never removed.  
Timers never cleared.  
Global caches growing indefinitely.  
Closures retaining large objects.  
Detached DOM nodes referenced by JavaScript.  
JavaScript uses garbage collection to reclaim unreachable memory, but reachable objects are not collected.developer.mozilla  `,
    },
    {
      number: 37,
      question: "What is garbage collection?",
      answer: `Garbage collection is automatic memory management. JavaScript engines identify objects that are no longer reachable and reclaim their memory.  
Modern engines commonly use mark-and-sweep garbage collection.developer.mozilla  `,
    },
    {
      number: 38,
      question: "What is the difference between shallow copy and deep copy?",
      answer: `A shallow copy copies only the top-level object.  
\`\`\`javascript
const original = { profile: { name: "Sanjay" } };

const shallow = { ...original };

shallow.profile.name = "Aman";

console.log(original.profile.name); // Aman
\`\`\`
A deep copy copies nested objects too.  
\`\`\`javascript
const deep = structuredClone(original);

deep.profile.name = "Aman";

console.log(original.profile.name); // Sanjay
\`\`\``,
    },
    {
      number: 39,
      question: "What is destructuring?",
      answer: `Destructuring extracts values from arrays or properties from objects into variables.  
\`\`\`javascript
const user = {
  name: "Sanjay",
  role: "Developer",
};

const { name, role } = user;
\`\`\`
\`\`\`javascript
const [first, second] = ["JavaScript", "React"];
\`\`\``,
    },
    {
      number: 40,
      question: "What are spread and rest operators?",
      answer: `Spread expands iterable values or object properties.  
\`\`\`javascript
const frontend = ["HTML", "CSS"];
const fullStack = [...frontend, "JavaScript"];
\`\`\`
Rest collects remaining values.  
\`\`\`javascript
function show(first, ...others) {
  console.log(first, others);
}

show("A", "B", "C");
\`\`\``,
    },
    {
      number: 41,
      question: "What is optional chaining?",
      answer: `Optional chaining safely accesses nested properties without throwing an error if an intermediate value is null or undefined.  
\`\`\`javascript
const user = {};

console.log(user?.profile?.email); // undefined
\`\`\`
Without optional chaining:  
\`\`\`javascript
console.log(user.profile.email); // TypeError
\`\`\``,
    },
    {
      number: 42,
      question: "What is nullish coalescing?",
      answer: `?? returns the right-hand value only when the left-hand value is null or undefined.  
\`\`\`javascript
const score = 0;

console.log(score || 100);  // 100
console.log(score ?? 100);  // 0
\`\`\`
Use ?? when 0, false, and "" are valid values.  `,
    },
    {
      number: 43,
      question: "What is the difference between for...of and for...in?",
      answer: `for...of iterates over iterable values.  
\`\`\`javascript
for (const skill of ["JS", "React"]) {
  console.log(skill);
}
\`\`\`
for...in iterates over enumerable object keys.  
\`\`\`javascript
const user = { name: "Sanjay", role: "Developer" };

for (const key in user) {
  console.log(key, user[key]);
}
\`\`\`
Use for...of for arrays.  `,
    },
    {
      number: 44,
      question: "What is the difference between slice() and splice()?",
      answer: `slice() returns a new array without modifying the original.  
\`\`\`javascript
const numbers = [1, 2, 3, 4];

const copied = numbers.slice(1, 3);

console.log(copied); // [2, 3]
console.log(numbers); // [1, 2, 3, 4]
\`\`\`
splice() changes the original array.  
\`\`\`javascript
numbers.splice(1, 2);

console.log(numbers); // [1, 4]
\`\`\``,
    },
    {
      number: 45,
      question: "What is the difference between map() and forEach()?",
      answer: `map()  
forEach()  
Returns a new array  
Returns undefined  
Used for transformation  
Used for side effects  
Chainable  
Not chainable  

\`\`\`javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => number * 2);

numbers.forEach((number) => console.log(number));
\`\`\``,
    },
    {
      number: 46,
      question: "What is reduce()?",
      answer: `reduce() combines array elements into a single value.  
\`\`\`javascript
const numbers = [1, 2, 3, 4];

const total = numbers.reduce((sum, number) => sum + number, 0);

console.log(total); // 10
\`\`\`
It can also build objects, group data, flatten arrays, and calculate aggregates.  `,
    },
    {
      number: 47,
      question: "What is the difference between localStorage, sessionStorage, and cookies?",
      answer: `Storage  
Lifetime  
Size  
Sent with requests?  
Local storage  
Until manually cleared  
Around 5–10 MB, browser-dependent  
No  
Session storage  
Until tab/session ends  
Around 5 MB, browser-dependent  
No  
Cookies  
Configurable expiry  
Small, usually around 4 KB  
Yes, based on path/domain/settings  

Do not store sensitive tokens in local storage if XSS risk is significant. Prefer secure HTTP-only cookies for authentication when appropriate.  `,
    },
    {
      number: 48,
      question: "What is XSS?",
      answer: `XSS stands for Cross-Site Scripting. It occurs when an attacker injects malicious scripts into a web page.  
Avoid inserting untrusted user input using innerHTML.  
Unsafe:  
\`\`\`javascript
element.innerHTML = userInput;
\`\`\`
Safer:  
\`\`\`javascript
element.textContent = userInput;
\`\`\`
Also validate, sanitize, escape output, and use a strong Content Security Policy.  `,
    },
    {
      number: 49,
      question: "What is CORS?",
      answer: `CORS stands for Cross-Origin Resource Sharing. It is a browser security mechanism that controls whether a web page can request resources from a different origin.  
A request may fail if the server does not return the correct CORS headers.  
Common headers include:  
\`\`\`text
Access-Control-Allow-Origin
Access-Control-Allow-Methods
Access-Control-Allow-Headers
Access-Control-Allow-Credentials
CORS is enforced by browsers, not simply by the server blocking every request.
\`\`\``,
    },
    {
      number: 50,
      question: "How should you explain JavaScript on your resume in an interview?",
      answer: `Avoid saying only:  
“I know JavaScript.”  
A stronger answer:  
“I use JavaScript for interactive frontend development and API-based web applications. I understand variables and scope, closures, arrays and objects, ES6+ features, DOM manipulation, event handling, promises, async/await, and the event loop. I can also explain performance concepts such as debouncing, throttling, memory leaks, and browser storage.”  
If you built a project:  
“I built a JavaScript-based quiz application with dynamic question rendering, score tracking, local storage for progress, API integration, and event delegation for handling dynamically created options.”  
That answer is stronger because it connects concepts, practical implementation, and project decisions.  `,
    },
  ],
};
