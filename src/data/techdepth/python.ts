// Independent TechDepth Python content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const pythonCourseModules: CourseModule[] = [
  {
    id: "python-m1",
    number: 1,
    title: "Module 1: Python Fundamentals and Execution Model",
    emoji: "🐍",
    summary: "Module 1: Python Fundamentals and Execution Model",
    content: `## Module 1 – Python Fundamentals and Execution Model

### 1.1 Module Overview

Python is a high-level, dynamically typed, interpreted programming language designed for readability and developer productivity. It supports procedural, object-oriented, and functional programming paradigms.

By the end of this module, you should be able to:

- Explain Python’s execution model (source code to bytecode to PVM).
- Run Python interactively and as standalone scripts.
- Understand how Python scripts execute.
- Use type hints for function signatures.
- Understand the role and mechanics of \`if __name__ == "__main__":\`.
- Describe common real-world domains where Python excels.

---

### 1.2 What is Python?

**Definition**

Python is an interpreted, high-level, multi-paradigm language known for clean syntax, rich standard library support, and dynamic typing.

**Where Python is used**

- Web development (FastAPI, Django, Flask)
- Automation, scripting, and web scraping
- Data analysis and data engineering (Pandas, Polars)
- Machine learning, deep learning, and Generative AI (PyTorch, TensorFlow, Transformers)
- Backend APIs and microservices
- DevOps, infrastructure scripting, and cloud automation
- Desktop tools and CLI utilities

---

### 1.3 Running Python

**Creating a script**

\`\`\`python
# main.py
print("Hello, CodeStudio!")
\`\`\`

**Running via command line**

\`\`\`bash
python main.py
# or
python3 main.py
\`\`\`

**Interactive REPL**

\`\`\`python
>>> 2 + 3
5
>>> name = "Sanjay"
>>> name.upper()
'SANJAY'
\`\`\`

---

### 1.4 Anatomy of a Python Program and Type Hints

\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"


if __name__ == "__main__":
    print(greet("Sanjay"))
\`\`\`

**Output**

\`\`\`text
Hello, Sanjay!
\`\`\`

**Explanation**

- \`def greet(name: str) -> str:\` defines a function with optional type hints.
- Type hints improve readability, static analysis (mypy), and IDE autocompletion, but are not enforced by Python at runtime.
- \`f"Hello, {name}!"\` is an f-string evaluated at runtime.

---

### 1.5 Why \`if __name__ == "__main__":\` Matters

When Python executes a file directly, the interpreter assigns \`"__main__"\` to the special built-in variable \`__name__\`. When the file is imported into another file as a module, \`__name__\` is set to the module's filename (without \`.py\`).

**Example: \`utils.py\`**

\`\`\`python
# utils.py
def helper():
    print("Helper function")


if __name__ == "__main__":
    print("Running utils.py directly")
\`\`\`

**Importing in another file**

\`\`\`python
import utils

utils.helper()
\`\`\`

**Output when importing**

\`\`\`text
Helper function
\`\`\`

The line \`"Running utils.py directly"\` does not print because \`__name__\` was \`"utils"\`, not \`"__main__"\`.

---

### 1.6 Best Practices

- Always guard script entry points with \`if __name__ == "__main__":\`.
- Use descriptive snake_case names for functions and variables.
- Write docstrings for public functions and modules.
- Prefer Python 3.10+ syntax features.

---

### 1.7 Practice Exercises

1. Write a script that prints your name and Python runtime version.
2. Create a module with two utility functions and test direct vs imported execution.
3. Add type hints to a mathematical calculation function.
4. Experiment with the interactive Python REPL.

---

### 1.8 Module Recap

In this module, you learned:

- What Python is and why it dominates modern development.
- How Python compiles source code to bytecode executed by the PVM.
- How to execute scripts and use interactive mode.
- How type hints and entry point guards structure production-grade Python code.`,
    quiz: [
      {
        q: "What is the value of __name__ when a Python file is run directly?",
        options: ["'__init__'", "'__main__'", "'root'", "None"],
        answer: 1,
        explanation: "When run directly, the Python interpreter sets __name__ to '__main__'.",
      },
      {
        q: "Are type hints enforced by default at runtime in Python?",
        options: [
          "Yes, raises TypeError",
          "No, they are for documentation and tooling",
          "Only in Python 3.12+",
          "Only for integers",
        ],
        answer: 1,
        explanation: "Python is dynamically typed and does not enforce type annotations at runtime.",
      },
      {
        q: "What executes Python bytecode?",
        options: ["The OS shell", "Python Virtual Machine (PVM)", "The GCC compiler", "The C preprocessor"],
        answer: 1,
        explanation: "CPython compiles source code into bytecode, which runs on the Python Virtual Machine.",
      },
      {
        q: "Which string formatting syntax is preferred in modern Python?",
        options: ["% formatting", "str.format()", "f-strings (f'...')", "string.Template"],
        answer: 2,
        explanation: "f-strings are concise, readable, and faster than older formatting approaches.",
      },
      {
        q: "Which command runs a Python script in a terminal?",
        options: ["python main.py", "run main.py", "compile main.py", "execute main.py"],
        answer: 0,
        explanation: "'python main.py' passes the script to the interpreter.",
      },
    ],
    drill: [
      "Write a script that displays the current Python version and platform.",
      "Create a reusable module and inspect __name__ when executed vs imported.",
      "Write a function with full type annotations and return an f-string.",
      "Run the Python interactive REPL and test basic arithmetic and string manipulation.",
      "Explain the Python execution model in 60 seconds.",
    ],
  },
  {
    id: "python-m2",
    number: 2,
    title: "Module 2: Variables, Objects, References, and Mutability",
    emoji: "📦",
    summary: "Module 2: Variables, Objects, References, and Mutability",
    content: `## Module 2: Variables, Objects, References, and Mutability

### 2.1 Module Overview

In Python, variables are not memory containers that store values directly. A variable is a **name bound to an object reference**. Understanding object references, mutability, equality versus identity, and copy behavior is critical for writing bug-free Python code and passing technical interviews.

By the end of this module, you should be able to:

- Explain Python’s reference model.
- Differentiate between \`id()\`, \`is\`, and \`==\`.
- Classify types into mutable and immutable.
- Avoid the mutable default argument trap.
- Differentiate between shallow copy and deep copy.

---

### 2.2 Variables as References

\`\`\`python
number = 10
\`\`\`

Here, \`number\` is a label bound to an \`int\` object of value 10 in memory.

\`\`\`python
a = [1, 2, 3]
b = a
b.append(4)

print(a)  # [1, 2, 3, 4]
print(b)  # [1, 2, 3, 4]
\`\`\`

Both \`a\` and \`b\` point to the exact same list object in memory.

---

### 2.3 \`id()\`, \`is\`, and \`==\`

| Tool | Meaning |
|---|---|
| \`id(object)\` | Returns the unique memory identity/address of the object |
| \`is\` | Checks identity: whether two names refer to the exact same object |
| \`==\` | Checks equality: whether the values of two objects are equal |

\`\`\`python
a = [1, 2, 3]
b = [1, 2, 3]

print(a == b)  # True: values are identical
print(a is b)  # False: distinct objects in memory

c = a
print(c is a)  # True: identical reference
\`\`\`

---

### 2.4 Mutable versus Immutable Objects

| Mutable Objects | Immutable Objects |
|---|---|
| \`list\` | \`int\` |
| \`dict\` | \`float\` |
| \`set\` | \`bool\` |
| \`bytearray\` | \`str\` |
| User-defined class instances (default) | \`tuple\` |
| | \`frozenset\` |
| | \`bytes\` |

**Immutable behavior**

\`\`\`python
name = "Code"
name += "Studio"

print(name)  # CodeStudio
\`\`\`

This does not mutate the string in place. It creates a brand-new \`str\` object and rebinds the label \`name\` to it.

---

### 2.5 The Mutable Default Argument Trap

**The Bug**

\`\`\`python
def add_item(item, items=[]):
    items.append(item)
    return items


print(add_item("A"))  # ['A']
print(add_item("B"))  # ['A', 'B']  <-- Shared between calls!
\`\`\`

**Why?**

Default arguments are evaluated **once** when the function definition is executed, not at each call time. The default list object persists across invocations.

**The Solution**

\`\`\`python
def add_item(item, items=None):
    if items is None:
        items = []

    items.append(item)
    return items


print(add_item("A"))  # ['A']
print(add_item("B"))  # ['B']
\`\`\`

---

### 2.6 Shallow Copy versus Deep Copy

**Shallow copy** creates a new outer container but shares references to nested child objects:

\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)

shallow[0].append(99)

print(original)  # [[1, 2, 99], [3, 4]]
print(shallow)   # [[1, 2, 99], [3, 4]]
\`\`\`

**Deep copy** recursively duplicates both the outer container and all nested objects:

\`\`\`python
import copy

original = [[1, 2], [3, 4]]
deep = copy.deepcopy(original)

deep[0].append(99)

print(original)  # [[1, 2], [3, 4]]
print(deep)      # [[1, 2, 99], [3, 4]]
\`\`\`

---

### 2.7 Practice Exercises

1. Demonstrate \`is\` vs \`==\` with two identical lists and two identical strings.
2. Replicate the mutable default argument trap and fix it using \`None\`.
3. Create a nested dictionary and compare shallow copy with deep copy after modifying an inner key.
4. Check \`id()\` of an integer before and after adding 1 to it.

---

### 2.8 Module Recap

In this module, you learned:

- Python variables are names bound to object references.
- \`==\` compares values, while \`is\` checks memory identity.
- Numbers, strings, and tuples are immutable; lists, dictionaries, and sets are mutable.
- Default argument values are evaluated at definition time.
- Shallow copy copies references; deep copy copies nested objects recursively.`,
    quiz: [
      {
        q: "What does `a is b` evaluate in Python?",
        options: [
          "Value equality",
          "Object identity (same memory reference)",
          "Subclass relationship",
          "Type compatibility",
        ],
        answer: 1,
        explanation: "'is' checks whether two variables refer to the exact same object in memory.",
      },
      {
        q: "Which of the following is an immutable data type?",
        options: ["list", "dict", "tuple", "set"],
        answer: 2,
        explanation: "Tuples cannot be modified once created.",
      },
      {
        q: "Why is `def func(lst=[])` dangerous?",
        options: [
          "Causes a syntax error",
          "The default list is created once and shared across calls",
          "Lists cannot be default arguments",
          "It leaks memory instantly",
        ],
        answer: 1,
        explanation:
          "Default parameter objects are created at definition time, so mutations persist across function invocations.",
      },
      {
        q: "What is copied by copy.copy() on a nested list?",
        options: [
          "All child items recursively",
          "Only the outer container; inner references are shared",
          "Nothing",
          "The pointer address only",
        ],
        answer: 1,
        explanation: "Shallow copy creates a new outer container but shares references to inner elements.",
      },
      {
        q: "What happens when you append to a string in Python (`s += 'a'`)?",
        options: [
          "The string is mutated in place",
          "A new string object is created and rebound",
          "A memory error occurs",
          "It converts to a list",
        ],
        answer: 1,
        explanation: "Strings are immutable, so reassignment creates a new string object.",
      },
    ],
    drill: [
      "Demonstrate the difference between 'is' and '==' with custom lists.",
      "Write a function showing the mutable default argument bug and its fix.",
      "Perform both copy.copy() and copy.deepcopy() on a 2D matrix.",
      "Verify the mutability of a list vs the immutability of a tuple in code.",
      "Explain the reference model in 60 seconds.",
    ],
  },
  {
    id: "python-m3",
    number: 3,
    title: "Module 3: Core Data Types and Built-in Collections",
    emoji: "🧩",
    summary: "Module 3: Core Data Types and Built-in Collections",
    content: `## Module 3: Core Data Types and Built-in Collections

### 3.1 Module Overview

Python provides powerful, expressive built-in collections: lists, tuples, dictionaries, sets, and strings. Selecting the appropriate data structure directly affects code clarity and asymptotic performance.

By the end of this module, you should be able to:

- Perform arithmetic and floor division operations.
- Master string manipulation, slicing, and f-strings.
- Work with lists and list methods.
- Understand when and why to use tuples.
- Use dictionaries, dict methods, and key-value operations.
- Use sets for uniqueness and set operations.

---

### 3.2 Numbers and Numeric Operations

\`\`\`python
integer_number = 42
floating_number = 3.14
complex_number = 2 + 3j
boolean_value = True

print(10 / 3)    # 3.3333333333333335 (float division)
print(10 // 3)   # 3 (floor division)
print(10 % 3)    # 1 (modulus)
print(2 ** 10)   # 1024 (exponentiation)
\`\`\`

In Python, \`bool\` is a subtype of \`int\`:

\`\`\`python
print(True + True)  # 2
print(isinstance(True, int))  # True
\`\`\`

---

### 3.3 Strings and Slicing

Strings are immutable sequences of Unicode characters.

\`\`\`python
text = "Python"

print(text[0])     # 'P'
print(text[-1])    # 'n' (negative indexing from the end)
print(text[0:3])   # 'Pyt'
print(text[:3])    # 'Pyt'
print(text[3:])    # 'hon'
print(text[::-1])  # 'nohtyP' (reversing via slicing)
\`\`\`

**Useful string methods**

\`\`\`python
name = "CodeStudio"

print(len(name))                    # 10
print(name.lower())                 # 'codestudio'
print(name.upper())                 # 'CODESTUDIO'
print(name.startswith("Code"))      # True
print(name.endswith("Studio"))      # True
print(name.replace("Code", "Dev"))  # 'DevStudio'
\`\`\`

---

### 3.4 Lists

Lists are mutable, ordered collections of arbitrary objects.

\`\`\`python
skills = ["Python", "JavaScript", "SQL"]
skills.append("React")
skills.insert(0, "HTML")
skills.remove("SQL")

numbers = [5, 1, 4, 2, 3]
numbers.sort()
print(numbers)  # [1, 2, 3, 4, 5]
numbers.reverse()
print(numbers)  # [5, 4, 3, 2, 1]
\`\`\`

---

### 3.5 Tuples

Tuples are ordered, immutable collections.

\`\`\`python
coordinates = (10, 20)
x, y = coordinates  # Tuple unpacking
print(x, y)         # 10 20
\`\`\`

**Why use tuples?**

- Fixed records that should never change.
- Can be used as dictionary keys (if containing only hashable items).
- Multiple return values from functions:

\`\`\`python
def get_student():
    return "Sanjay", 101

name, roll = get_student()
\`\`\`

---

### 3.6 Dictionaries

Dictionaries store key-value pairs with O(1) average lookup time. In modern Python (3.7+), insertion order is guaranteed.

\`\`\`python
student = {
    "name": "Sanjay",
    "roll_number": 101,
    "skills": ["Python", "SQL"]
}

# Safe access with default fallback
email = student.get("email", "Not provided")

# Modifying and deleting
student["roll_number"] = 102
student.pop("skills", None)

for key, value in student.items():
    print(f"{key}: {value}")
\`\`\`

---

### 3.7 Sets

Sets are unordered collections of unique, hashable elements. Membership testing (\`in\`) is O(1) on average.

\`\`\`python
frontend = {"HTML", "CSS", "JavaScript"}
backend = {"Python", "JavaScript", "SQL"}

print(frontend | backend)  # Union
print(frontend & backend)  # Intersection
print(frontend - backend)  # Difference
print(frontend ^ backend)  # Symmetric difference
\`\`\`

---

### 3.8 Practice Exercises

1. Reverse a string using slicing and check if a word is a palindrome.
2. Sort a list of tuples by the second element.
3. Compute the union and intersection of two sets of student hobbies.
4. Count the frequency of each word in a paragraph using a dictionary.

---

### 3.9 Module Recap

In this module, you learned:

- Numeric operations including floor division and complex numbers.
- String slicing notation \`[start:stop:step]\`.
- Lists are ordered and mutable; tuples are ordered and immutable.
- Dictionaries provide O(1) key-value mapping with order preservation.
- Sets provide O(1) uniqueness and mathematical set operations.`,
    quiz: [
      {
        q: "What does the expression 7 // 2 evaluate to in Python?",
        options: ["3.5", "3", "4", "3.0"],
        answer: 1,
        explanation: "// performs floor division and returns an integer quotient for integer operands.",
      },
      {
        q: "What does text[::-1] do for a string?",
        options: ["Reverses the string", "Extracts the last character", "Slices from index 1", "Throws an IndexError"],
        answer: 0,
        explanation: "A step of -1 traverses the string backwards from the end to the start.",
      },
      {
        q: "What is the average time complexity of checking membership ('x in s') in a Python set?",
        options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"],
        answer: 2,
        explanation: "Sets are implemented as hash tables, giving O(1) average lookup.",
      },
      {
        q: "Which method safely retrieves a value from a dictionary without raising KeyError?",
        options: ["dict.fetch()", "dict.get()", "dict.find()", "dict.lookup()"],
        answer: 1,
        explanation: "dict.get(key, default) returns default (or None) if the key is absent.",
      },
      {
        q: "Can a list be used as a dictionary key in Python?",
        options: [
          "Yes, always",
          "No, because lists are mutable and unhashable",
          "Only if empty",
          "Only with tuples inside",
        ],
        answer: 1,
        explanation: "Dictionary keys must be hashable; mutable containers like lists cannot be hashed.",
      },
    ],
    drill: [
      "Write a one-line palindrome checker using slice syntax.",
      "Demonstrate union, intersection, and difference between two sets.",
      "Safely retrieve nested dictionary keys using dict.get().",
      "Sort a list of student records based on numerical score.",
      "Explain the performance difference between list and set lookup in 60 seconds.",
    ],
  },
  {
    id: "python-m4",
    number: 4,
    title: "Module 4: Control Flow and Comprehensions",
    emoji: "🔀",
    summary: "Module 4: Control Flow and Comprehensions",
    content: `## Module 4: Control Flow and Comprehensions

### 4.1 Module Overview

Python's control flow includes standard conditionals, loops, and idiomatic comprehensions that replace verbose looping patterns with concise, expressive expressions.

By the end of this module, you should be able to:

- Write \`if\`, \`elif\`, and \`else\` logic.
- Master truthiness and falsy values.
- Use \`for\` loops, \`while\` loops, \`break\`, and \`continue\`.
- Understand the \`else\` clause on loops.
- Write list, dict, and set comprehensions.

---

### 4.2 Conditionals and Truthiness

\`\`\`python
score = 85

if score >= 90:
    print("Excellent")
elif score >= 75:
    print("Good")
elif score >= 60:
    print("Pass")
else:
    print("Needs improvement")
\`\`\`

**Falsy Values in Python**

In Python, the following values evaluate to \`False\` in boolean contexts:

- \`False\`
- \`None\`
- Numeric zero: \`0\`, \`0.0\`, \`0j\`
- Empty sequences: \`""\`, \`[]\`, \`()\`, \`b""\`
- Empty mappings and collections: \`{}\`, \`set()\`
- Objects whose \`__bool__()\` or \`__len__()\` returns \`False\` or \`0\`

**Idiomatic truthiness check**

\`\`\`python
items = []

if not items:
    print("No items found")
\`\`\`

---

### 4.3 Loops: \`for\`, \`while\`, and Loop \`else\`

\`\`\`python
# range(start, stop, step)
for number in range(1, 6):
    print(number)

count = 1
while count <= 5:
    print(count)
    count += 1
\`\`\`

**The Loop \`else\` Block**

Python loops can include an \`else\` block. It executes **only if the loop finishes normally without encountering a \`break\`**.

\`\`\`python
for number in range(2, 10):
    if number == 7:
        print("Found 7, breaking")
        break
else:
    print("Completed without break")
\`\`\`

---

### 4.4 List, Dictionary, and Set Comprehensions

**List Comprehensions**

\`\`\`python
numbers = [1, 2, 3, 4, 5]

squares = [num ** 2 for num in numbers]
even_squares = [num ** 2 for num in numbers if num % 2 == 0]

print(squares)       # [1, 4, 9, 16, 25]
print(even_squares)  # [4, 16]
\`\`\`

**Dictionary Comprehensions**

\`\`\`python
squares_dict = {num: num ** 2 for num in numbers}
# {1: 1, 2: 4, 3: 9, 4: 16, 5: 25}
\`\`\`

**Set Comprehensions**

\`\`\`python
words = ["python", "code", "python", "developer"]
unique_lengths = {len(w) for w in words}
# {4, 6, 9}
\`\`\`

---

### 4.5 Built-ins: \`zip()\` and \`enumerate()\`

\`\`\`python
names = ["Sanjay", "Aman"]
scores = [95, 90]

for name, score in zip(names, scores):
    print(f"{name}: {score}")

skills = ["Python", "SQL", "React"]
for index, skill in enumerate(skills, start=1):
    print(f"{index}. {skill}")
\`\`\`

---

### 4.6 Practice Exercises

1. Filter all palindromes from a list of words using a list comprehension.
2. Invert a dictionary (swap keys and values) using a dict comprehension.
3. Write a prime number checker using a \`for-else\` loop.
4. Pair names and phone numbers using \`zip()\`.

---

### 4.7 Module Recap

In this module, you learned:

- Truthiness rules and falsy values.
- How \`break\`, \`continue\`, and the loop \`else\` clause operate.
- Concise data transformation with list, dict, and set comprehensions.
- Element indexing and pairing with \`enumerate()\` and \`zip()\`.`,
    quiz: [
      {
        q: "When does the 'else' block of a for loop execute?",
        options: [
          "Always after the loop finishes",
          "Only when the loop terminates without encountering break",
          "When an exception occurs",
          "Only if the loop body was never entered",
        ],
        answer: 1,
        explanation: "The loop 'else' runs only if the loop exhausted all iterations without a break statement.",
      },
      {
        q: "Which of the following is considered truthy in Python?",
        options: ["[]", '""', "0", "[0]"],
        answer: 3,
        explanation: "A non-empty list [0] has length 1 and is truthy, even though 0 itself is falsy.",
      },
      {
        q: "What does `[x for x in range(5) if x % 2 == 0]` produce?",
        options: ["[1, 3]", "[0, 2, 4]", "[2, 4]", "[0, 1, 2, 3, 4]"],
        answer: 1,
        explanation: "0, 2, and 4 are the even integers strictly less than 5.",
      },
      {
        q: "What does enumerate(iterable, start=1) return in each iteration?",
        options: ["(item, index)", "(index, item)", "item only", "index only"],
        answer: 1,
        explanation: "enumerate yields a tuple of (index, item) with the index starting at the specified start value.",
      },
      {
        q: "What happens if zip() is called with iterables of unequal length by default?",
        options: [
          "Raises ValueError",
          "Stops when the shortest iterable is exhausted",
          "Pads with None",
          "Loops infinitely",
        ],
        answer: 1,
        explanation: "zip() stops at the length of the shortest iterable (use itertools.zip_longest for padding).",
      },
    ],
    drill: [
      "Write a for-else search algorithm that finds a target in a list.",
      "Transform a list of temperatures from Celsius to Fahrenheit using a comprehension.",
      "Invert a dictionary's keys and values in one line.",
      "Iterate over two parallel lists using zip() and print formatted output.",
      "Explain the falsy evaluation rules in 60 seconds.",
    ],
  },
  {
    id: "python-m5",
    number: 5,
    title: "Module 5: Functions, Parameters, and Closures",
    emoji: "⚙️",
    summary: "Module 5: Functions, Parameters, and Closures",
    content: `## Module 5: Functions, Parameters, and Closures

### 5.1 Module Overview

Functions in Python are first-class citizens: they can be passed as arguments, assigned to variables, returned from other functions, and stored in collections. Mastering variable scope (LEGB) and closures is foundational for decorators and functional programming.

By the end of this module, you should be able to:

- Use default arguments, keyword arguments, \`*args\`, and \`**kwargs\`.
- Explain Python’s LEGB name resolution rule.
- Use \`global\` and \`nonlocal\` correctly.
- Build and explain closures.
- Use \`lambda\` functions appropriately.

---

### 5.2 Parameter Types and Unpacking

\`\`\`python
def demo(required, default_val=10, *args, **kwargs):
    print("Required:", required)
    print("Default:", default_val)
    print("Args:", args)        # Tuple of extra positional arguments
    print("Kwargs:", kwargs)    # Dict of extra keyword arguments


demo(1, 2, 3, 4, name="Sanjay", role="Developer")
\`\`\`

**Output**

\`\`\`text
Required: 1
Default: 2
Args: (3, 4)
Kwargs: {'name': 'Sanjay', 'role': 'Developer'}
\`\`\`

---

### 5.3 Scope Resolution: The LEGB Rule

Python searches for names in four sequential scopes:

1. **L**ocal — Defined inside the current function.
2. **E**nclosing — Defined in outer enclosing functions (nested scopes).
3. **G**lobal — Defined at the top module level.
4. **B**uilt-in — Built-in Python names (\`len\`, \`range\`, \`ValueError\`).

\`\`\`python
message = "Global"

def outer():
    message = "Enclosing"

    def inner():
        print(message)  # Finds 'Enclosing'

    inner()

outer()
\`\`\`

---

### 5.4 \`global\` and \`nonlocal\`

\`\`\`python
counter = 0

def increment():
    global counter
    counter += 1

def outer():
    count = 0
    def inner():
        nonlocal count
        count += 1
        return count
    return inner
\`\`\`

Use \`global\` and \`nonlocal\` sparingly, as mutable shared state makes debugging and testing difficult.

---

### 5.5 Closures

A closure is an inner function that retains bindings to variables in its enclosing scope, even after the outer function has finished execution and returned.

\`\`\`python
def make_multiplier(factor):
    def multiply(number):
        return number * factor
    return multiply

double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))  # 20
print(triple(10))  # 30
\`\`\`

**Criteria for a closure**

1. Must have a nested function.
2. The nested function must reference a variable in the enclosing scope.
3. The enclosing function must return the nested function.

---

### 5.6 Lambda Functions

\`\`\`python
square = lambda x: x ** 2
print(square(5))  # 25

students = [
    {"name": "Sanjay", "score": 85},
    {"name": "Aman", "score": 92},
]

students.sort(key=lambda s: s["score"], reverse=True)
\`\`\`

---

### 5.7 Practice Exercises

1. Write a function that accepts any number of positional arguments and computes both the mean and median.
2. Create a closure that generates sequential ticket numbers (1001, 1002, 1003...).
3. Sort a list of tuples \`(name, age, salary)\` by salary descending using a lambda.
4. Demonstrate how shadowing a built-in name like \`list\` or \`id\` causes problems.

---

### 5.8 Module Recap

In this module, you learned:

- How \`*args\` collects into a tuple and \`**kwargs\` collects into a dict.
- How the LEGB rule determines variable lookup.
- How \`global\` binds to module scope and \`nonlocal\` binds to enclosing function scope.
- How closures capture and preserve state across invocations.`,
    quiz: [
      {
        q: "What does LEGB stand for in Python scope resolution?",
        options: [
          "Local, Extended, Global, Base",
          "Local, Enclosing, Global, Built-in",
          "Logical, Enclosing, General, Binary",
          "Lexical, Explicit, Global, Built-in",
        ],
        answer: 1,
        explanation: "LEGB represents Local, Enclosing, Global, and Built-in scopes.",
      },
      {
        q: "Which keyword allows modifying a variable in an outer enclosing function?",
        options: ["global", "nonlocal", "outer", "super"],
        answer: 1,
        explanation: "'nonlocal' binds an identifier to the nearest enclosing function scope.",
      },
      {
        q: "What type of object does *args arrive as inside a function?",
        options: ["list", "tuple", "dict", "set"],
        answer: 1,
        explanation: "*args bundles extra positional arguments into an immutable tuple.",
      },
      {
        q: "What is a closure in Python?",
        options: [
          "A function that takes no arguments",
          "An inner function that retains access to variables from its enclosing scope",
          "A function that terminates a loop",
          "A class destructor",
        ],
        answer: 1,
        explanation:
          "A closure captures and remembers lexical variables from its enclosing scope even after the outer function has completed.",
      },
      {
        q: "When should lambda functions be avoided?",
        options: [
          "When passing a simple key to sort()",
          "When the logic is multi-step or requires documentation and testing",
          "In list comprehensions",
          "Always",
        ],
        answer: 1,
        explanation:
          "Complex lambdas harm readability and are difficult to debug; named functions with docstrings should be used instead.",
      },
    ],
    drill: [
      "Implement a function taking (*args, **kwargs) and printing structured arguments.",
      "Build a stateful counter function using a closure and nonlocal.",
      "Sort a collection of dictionary records using a lambda key.",
      "Demonstrate the LEGB lookup sequence in nested code.",
      "Explain closures in 60 seconds.",
    ],
  },
  {
    id: "python-m6",
    number: 6,
    title: "Module 6: Decorators and Metadata Preservation",
    emoji: "🎀",
    summary: "Module 6: Decorators and Metadata Preservation",
    content: `## Module 6: Decorators and Metadata Preservation

### 6.1 Module Overview

Decorators provide a clean, declarative syntax for modifying or extending the behavior of callable objects without altering their underlying code. They are widely used for logging, access control, caching, and measurement.

By the end of this module, you should be able to:

- Understand the decorator syntax \`@decorator\`.
- Write custom wrapper functions.
- Preserve function signatures with \`functools.wraps\`.
- Write decorators that accept configuration arguments.
- Build real-world decorators for timing and logging.

---

### 6.2 What is a Decorator?

A decorator is a callable that takes a function as input and returns a new callable.

\`\`\`python
def logger(func):
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        result = func(*args, **kwargs)
        print(f"Finished {func.__name__}")
        return result
    return wrapper


@logger
def add(a, b):
    return a + b
\`\`\`

The syntax \`@logger\` is syntactic sugar for:

\`\`\`python
add = logger(add)
\`\`\`

---

### 6.3 Preserving Metadata with \`functools.wraps\`

Without \`@functools.wraps\`, the decorated function loses its \`__name__\`, \`__doc__\`, and annotations, adopting the wrapper's attributes instead.

\`\`\`python
import functools

def logger(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@logger
def add(a, b):
    """Adds two integers."""
    return a + b

print(add.__name__)  # 'add' (not 'wrapper')
print(add.__doc__)   # 'Adds two integers.'
\`\`\`

---

### 6.4 Decorators with Arguments

To pass arguments to a decorator, create a three-level nested function:

\`\`\`python
import functools

def repeat(times):
    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(times=3)
def greet():
    print("Hello, CodeStudio!")

greet()
\`\`\`

---

### 6.5 Practical Decorator: Performance Timer

\`\`\`python
import functools
import time

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        end = time.perf_counter()
        print(f"{func.__name__} took {end - start:.4f} seconds")
        return result
    return wrapper

@timer
def heavy_calculation():
    return sum(i * i for i in range(1_000_000))
\`\`\`

---

### 6.6 Practice Exercises

1. Write an \`@authenticated\` decorator that verifies user permission before executing an API handler.
2. Implement an in-memory memoization/caching decorator without using \`functools.lru_cache\`.
3. Create a retry decorator that attempts a failing function up to 3 times before raising the exception.
4. Chain two decorators (e.g., \`@timer\` and \`@logger\`) and trace their execution order.

---

### 6.7 Module Recap

In this module, you learned:

- Decorators wrap callable objects to extend behavior dynamically.
- \`@functools.wraps\` prevents metadata loss on wrapped functions.
- Decorators that accept arguments require an extra outer wrapper layer.
- Decorators are ideal for non-functional concerns like logging, timing, and security checks.`,
    quiz: [
      {
        q: "What is `@my_decorator` shorthand for?",
        options: [
          "func = my_decorator",
          "func = my_decorator(func)",
          "my_decorator.run(func)",
          "func.decorate(my_decorator)",
        ],
        answer: 1,
        explanation:
          "The @ symbol is syntax sugar for reassigning the function to the return value of calling the decorator with the function as an argument.",
      },
      {
        q: "Why is @functools.wraps important in decorators?",
        options: [
          "It makes the function run faster",
          "It preserves the original function's __name__, __doc__, and metadata",
          "It prevents recursion",
          "It enforces type checking",
        ],
        answer: 1,
        explanation:
          "@functools.wraps copies the original function's identity and docstrings onto the wrapper function.",
      },
      {
        q: "How many layers of nested functions are needed for a decorator that takes arguments?",
        options: ["1", "2", "3", "4"],
        answer: 2,
        explanation:
          "Three layers: the outer function taking decorator arguments, the middle function taking the target function, and the inner wrapper function taking runtime arguments.",
      },
      {
        q: "In what order do stacked decorators execute: @dec1 over @dec2?",
        options: [
          "dec1 wraps the result of dec2",
          "dec2 wraps the result of dec1",
          "Simultaneously",
          "Alphabetical order",
        ],
        answer: 0,
        explanation: "Stacked decorators apply bottom-up, meaning dec1(dec2(func)).",
      },
      {
        q: "Which standard library decorator caches function results based on arguments?",
        options: ["@functools.cache", "@functools.memoize", "@itertools.cache", "@sys.cache"],
        answer: 0,
        explanation: "@functools.cache (or @functools.lru_cache) provides built-in memoization.",
      },
    ],
    drill: [
      "Write a basic logger decorator from scratch.",
      "Add @functools.wraps and verify __name__ and __doc__ preservation.",
      "Build a timer decorator using time.perf_counter().",
      "Write a decorator that accepts a 'max_retries' argument.",
      "Explain the decorator pattern in 60 seconds.",
    ],
  },
  {
    id: "python-m7",
    number: 7,
    title: "Module 7: Iterators, Generators, and Lazy Evaluation",
    emoji: "🔄",
    summary: "Module 7: Iterators, Generators, and Lazy Evaluation",
    content: `## Module 7: Iterators, Generators, and Lazy Evaluation

### 7.1 Module Overview

Memory efficiency is a hallmark of professional Python programming. Instead of generating and storing millions of records in RAM simultaneously, generators and iterators stream items one at a time using **lazy evaluation**.

By the end of this module, you should be able to:

- Differentiate between iterables and iterators.
- Implement the iterator protocol (\`__iter__\` and \`__next__\`).
- Write generator functions using \`yield\`.
- Write memory-efficient generator expressions.
- Process large files line-by-line.
- Use \`yield from\` to delegate generator iteration.

---

### 7.2 Iterable versus Iterator

- An **iterable** is any object capable of returning an iterator (implements \`__iter__()\`). Examples: \`list\`, \`str\`, \`dict\`, \`range\`.
- An **iterator** is an object representing a stream of data; it produces elements via \`__next__()\` and raises \`StopIteration\` when exhausted.

\`\`\`python
numbers = [1, 2, 3]
iterator = iter(numbers)

print(next(iterator))  # 1
print(next(iterator))  # 2
print(next(iterator))  # 3
# next(iterator) raises StopIteration
\`\`\`

---

### 7.3 Building a Custom Iterator Class

\`\`\`python
class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration
        val = self.current
        self.current -= 1
        return val


for num in Countdown(3):
    print(num)  # 3, 2, 1
\`\`\`

---

### 7.4 Generators and the \`yield\` Keyword

A generator function contains one or more \`yield\` statements. When called, it returns a generator object without executing the function body immediately.

\`\`\`python
def generate_squares(limit):
    for number in range(1, limit + 1):
        yield number ** 2

for square in generate_squares(5):
    print(square)  # 1, 4, 9, 16, 25
\`\`\`

**How \`yield\` works**

When \`yield\` is encountered, the generator pauses execution, saves its entire execution state (including local variables and instruction pointer), and yields the value. The next call to \`next()\` resumes immediately after the \`yield\`.

---

### 7.5 Generator Expressions

Generator expressions use parenthesis syntax instead of brackets:

\`\`\`python
# List comprehension: builds all 1,000,000 items in RAM immediately
squares_list = [x ** 2 for x in range(1_000_000)]

# Generator expression: computes items on demand, O(1) memory
squares_gen = (x ** 2 for x in range(1_000_000))

print(next(squares_gen))  # 0
print(next(squares_gen))  # 1
\`\`\`

---

### 7.6 Streaming Large Files

\`\`\`python
def read_large_file(path):
    with open(path, "r", encoding="utf-8") as file:
        for line in file:
            yield line.strip()
\`\`\`

This consumes minimal memory regardless of file size (even gigabytes).

---

### 7.7 \`yield from\` Delegation

\`\`\`python
def sub_generator():
    yield 1
    yield 2

def main_generator():
    yield 0
    yield from sub_generator()
    yield 3

print(list(main_generator()))  # [0, 1, 2, 3]
\`\`\`

---

### 7.8 Practice Exercises

1. Build a generator that yields the Fibonacci sequence indefinitely.
2. Implement a custom \`ChunkedIterator\` that yields elements in batches of size \`N\`.
3. Compare the memory consumption of \`sys.getsizeof()\` on a list comprehension vs a generator expression.
4. Flatten a nested list structure using a recursive generator with \`yield from\`.

---

### 7.9 Module Recap

In this module, you learned:

- Iterables provide iterators via \`__iter__()\`; iterators provide values via \`__next__()\`.
- \`yield\` pauses execution and preserves local state between calls.
- Generator expressions provide lazy streams with O(1) memory overhead.
- \`yield from\` delegates iteration cleanly to sub-generators.`,
    quiz: [
      {
        q: "What exception signals the end of an iterator in Python?",
        options: ["IndexError", "StopIteration", "EndOfIteratorError", "ValueError"],
        answer: 1,
        explanation: "StopIteration is raised by __next__() when no further items remain.",
      },
      {
        q: "What does the yield statement do inside a function?",
        options: [
          "Terminates the program",
          "Pauses function execution and returns a value to the caller",
          "Deletes local variables",
          "Throws an exception",
        ],
        answer: 1,
        explanation: "yield yields a value and suspends execution until the next value is requested.",
      },
      {
        q: "What is the memory complexity of a generator expression over N items?",
        options: ["O(N)", "O(1)", "O(N log N)", "O(N^2)"],
        answer: 1,
        explanation: "Generators compute elements on the fly, consuming O(1) auxiliary memory.",
      },
      {
        q: "How do you delegate iteration to another sub-generator in Python 3.3+?",
        options: ["yield sub()", "yield from sub()", "next from sub()", "delegate sub()"],
        answer: 1,
        explanation: "'yield from' delegates generation to an iterable or sub-generator.",
      },
      {
        q: "Which methods must an object implement to satisfy the Python iterator protocol?",
        options: ["__start__ and __next__", "__iter__ and __next__", "__get__ and __set__", "__len__ and __getitem__"],
        answer: 1,
        explanation: "The iterator protocol requires __iter__() returning self and __next__() producing items.",
      },
    ],
    drill: [
      "Implement a custom Countdown iterator class.",
      "Write a generator function for prime numbers up to N.",
      "Create a generator expression and inspect its memory with sys.getsizeof.",
      "Stream a simulated multi-line dataset using yield.",
      "Explain the difference between return and yield in 60 seconds.",
    ],
  },
  {
    id: "python-m8",
    number: 8,
    title: "Module 8: Object-Oriented Programming and Inheritance",
    emoji: "🏛️",
    summary: "Module 8: Object-Oriented Programming and Inheritance",
    content: `## Module 8: Object-Oriented Programming and Inheritance

### 8.1 Module Overview

Python's object-oriented programming paradigm supports classes, instance and class attributes, inheritance, multiple inheritance, properties, encapsulation conventions, and abstract base classes.

By the end of this module, you should be able to:

- Create classes and instantiate objects.
- Understand \`self\` and attribute bindings.
- Distinguish between instance and class attributes.
- Use encapsulation conventions and properties (\`@property\`).
- Apply single and multiple inheritance with \`super()\`.
- Understand Method Resolution Order (MRO) and C3 linearization.
- Define abstract base classes using \`abc.ABC\`.

---

### 8.2 Classes and Instances

\`\`\`python
class Student:
    college = "CodeStudio University"  # Class attribute

    def __init__(self, name: str, roll_number: int):
        self.name = name                # Instance attribute
        self.roll_number = roll_number  # Instance attribute

    def introduce(self) -> str:
        return f"I am {self.name}, roll number {self.roll_number} from {self.college}"


s1 = Student("Sanjay", 101)
print(s1.introduce())
\`\`\`

**Role of \`self\`**

\`self\` refers to the current instance of the class. Calling \`s1.introduce()\` is syntactic sugar for \`Student.introduce(s1)\`.

---

### 8.3 Encapsulation Conventions and Properties

Python does not have private keywords like \`private\` or \`protected\`. Instead, it uses naming conventions:

- \`name\`: Public attribute.
- \`_name\`: Internal/protected convention (developer hint: do not mutate directly).
- \`__name\`: Name mangling (renamed to \`_ClassName__name\` to prevent accidental subclass collisions).

**Properties**

\`\`\`python
class Temperature:
    def __init__(self, celsius: float):
        self._celsius = celsius

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, value: float):
        if value < -273.15:
            raise ValueError("Temperature below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self) -> float:
        return self._celsius * 9 / 5 + 32
\`\`\`

---

### 8.4 Inheritance and \`super()\`

\`\`\`python
class Person:
    def __init__(self, name: str):
        self.name = name

    def describe(self) -> str:
        return f"Person: {self.name}"


class Student(Person):
    def __init__(self, name: str, roll_number: int):
        super().__init__(name)
        self.roll_number = roll_number

    def describe(self) -> str:
        return f"Student: {self.name} (Roll: {self.roll_number})"
\`\`\`

---

### 8.5 Multiple Inheritance and MRO (Method Resolution Order)

Python supports multiple inheritance using the **C3 Linearization** algorithm.

\`\`\`python
class A:
    def show(self): return "A"

class B:
    def show(self): return "B"

class C(A, B):
    pass

print(C().show())  # 'A'
print(C.__mro__)   # (C, A, B, object)
\`\`\`

---

### 8.6 Abstract Base Classes (ABCs)

\`\`\`python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self) -> float:
        pass

class Circle(Shape):
    def __init__(self, radius: float):
        self.radius = radius

    def area(self) -> float:
        return 3.14159 * self.radius ** 2
\`\`\`

Attempting to instantiate an abstract class directly raises \`TypeError\`.

---

### 8.7 Practice Exercises

1. Build a \`BankAccount\` class with deposit, withdraw, and a balance property with negative amount validation.
2. Implement a diamond inheritance hierarchy (\`A -> B, C -> D\`) and inspect \`D.__mro__\`.
3. Create an abstract \`PaymentGateway\` interface with concrete \`Stripe\` and \`PayPal\` implementations.
4. Distinguish instance methods, \`@classmethod\`, and \`@staticmethod\` in a single class.

---

### 8.8 Module Recap

In this module, you learned:

- How classes encapsulate state and behavior via \`self\`.
- \`@property\` provides getter, setter, and validation logic cleanly.
- \`super()\` invokes parent class implementations cooperatively.
- Multiple inheritance resolves attribute lookups through the C3 linearization MRO.
- \`abc.ABC\` and \`@abstractmethod\` enforce subclass interface contracts.`,
    quiz: [
      {
        q: "What does calling `instance.method()` actually pass under the hood?",
        options: [
          "Nothing extra",
          "The instance itself as the first argument (self)",
          "The class type",
          "A copy of globals",
        ],
        answer: 1,
        explanation: "Python automatically passes the instance as the first argument, named 'self' by convention.",
      },
      {
        q: "What algorithm determines Method Resolution Order (MRO) in Python?",
        options: ["Dijkstra's Algorithm", "C3 Linearization", "Depth-First Search", "Binary Search"],
        answer: 1,
        explanation: "Python uses the C3 Linearization algorithm to determine a consistent MRO.",
      },
      {
        q: "What does prefixing an attribute with double underscores (__name) do?",
        options: [
          "Makes it read-only in memory",
          "Applies name mangling (_ClassName__name)",
          "Makes it a class attribute",
          "Throws an error",
        ],
        answer: 1,
        explanation:
          "Name mangling renames __attr to _ClassName__attr to avoid accidental name collisions in subclasses.",
      },
      {
        q: "What decorator transforms a method into a managed attribute getter?",
        options: ["@getter", "@property", "@attribute", "@managed"],
        answer: 1,
        explanation: "@property turns a method into a getter accessed without parentheses.",
      },
      {
        q: "What happens if a concrete subclass fails to implement an @abstractmethod?",
        options: [
          "Compiles but returns None",
          "Instantiation raises a TypeError",
          "Silently ignores the method",
          "Warning is logged",
        ],
        answer: 1,
        explanation:
          "Python prevents instantiation of subclasses that have unimplemented abstract methods, raising TypeError.",
      },
    ],
    drill: [
      "Create a class hierarchy with Animal -> Mammal -> Dog using super().",
      "Write a class with @property and @setter containing input validation.",
      "Inspect the MRO of a multiple-inheritance diamond class.",
      "Create an abstract base class with abc.ABC.",
      "Explain the difference between class attributes and instance attributes in 60 seconds.",
    ],
  },
  {
    id: "python-m9",
    number: 9,
    title: "Module 9: Dunder Methods and Dataclasses",
    emoji: "🪄",
    summary: "Module 9: Dunder Methods and Dataclasses",
    content: `## Module 9: Dunder Methods and Dataclasses

### 9.1 Module Overview

Special methods with double underscores before and after their names (**dunder methods**) define Python's data model. Implementing dunder methods allows your classes to integrate with built-in Python operators (\`+\`, \`==\`, \`len()\`, \`str()\`). Python 3.7+ introduced **dataclasses** to automate repetitive boilerplate for data-centric structures.

By the end of this module, you should be able to:

- Understand the Python Data Model.
- Implement \`__str__\` and \`__repr__\`.
- Overload comparison and arithmetic operators (\`__eq__\`, \`__lt__\`, \`__add__\`).
- Implement container dunders (\`__len__\`, \`__getitem__\`).
- Use \`@dataclass\` with default factories and field configurations.

---

### 9.2 Essential Dunder Methods

| Method | Purpose |
|---|---|
| \`__init__\` | Instance initialization |
| \`__str__\` | Human-readable string (\`str(x)\`, \`print(x)\`) |
| \`__repr__\` | Unambiguous developer string (\`repr(x)\`) |
| \`__len__\` | Length measurement (\`len(x)\`) |
| \`__eq__\` | Equality comparison (\`x == y\`) |
| \`__lt__\` | Ordering (\`x < y\`, sorting) |
| \`__getitem__\` | Key or index access (\`x[key]\`) |
| \`__call__\` | Makes an object callable like a function (\`x()\`) |

---

### 9.3 Implementing a Rich Domain Class

\`\`\`python
class Book:
    def __init__(self, title: str, author: str, price: float):
        self.title = title
        self.author = author
        self.price = price

    def __str__(self) -> str:
        return f"'{self.title}' by {self.author}"

    def __repr__(self) -> str:
        return f"Book(title={self.title!r}, author={self.author!r}, price={self.price})"

    def __eq__(self, other) -> bool:
        if not isinstance(other, Book):
            return NotImplemented
        return self.title == other.title and self.author == other.author

    def __lt__(self, other) -> bool:
        if not isinstance(other, Book):
            return NotImplemented
        return self.price < other.price


b1 = Book("Fluent Python", "Luciano Ramalho", 49.99)
b2 = Book("Fluent Python", "Luciano Ramalho", 49.99)

print(b1 == b2)  # True
print(str(b1))   # 'Fluent Python' by Luciano Ramalho
\`\`\`

---

### 9.4 Dataclasses

Writing \`__init__\`, \`__repr__\`, and \`__eq__\` by hand for simple data holders is repetitive. The \`@dataclass\` decorator generates them automatically based on type annotations.

\`\`\`python
from dataclasses import dataclass, field

@dataclass
class Student:
    name: str
    roll_number: int
    skills: list[str] = field(default_factory=list)


s = Student("Sanjay", 101, ["Python", "SQL"])
print(s)  # Student(name='Sanjay', roll_number=101, skills=['Python', 'SQL'])
\`\`\`

**Note on Mutable Defaults**

Never write \`skills: list[str] = []\` in a dataclass. Always use \`field(default_factory=list)\` to prevent shared mutable instances across objects.

---

### 9.5 Practice Exercises

1. Create a 2D \`Vector\` class implementing \`__add__\`, \`__sub__\`, and \`__repr__\`.
2. Build a custom playlist class that implements \`__len__\` and \`__getitem__\`.
3. Create a frozen (immutable) dataclass for database connection settings.
4. Implement \`__call__\` on an API request cache class.

---

### 9.6 Module Recap

In this module, you learned:

- Dunder methods allow custom classes to hook into Python syntax and built-in functions.
- \`__str__\` targets users, while \`__repr__\` targets developers and debugging.
- Operator overloading is achieved through \`__eq__\`, \`__lt__\`, \`__add__\`, etc.
- \`@dataclass\` eliminates boilerplate for data containers, and \`default_factory\` handles mutable defaults safely.`,
    quiz: [
      {
        q: "What is the primary difference between __str__ and __repr__?",
        options: [
          "__str__ is for developers; __repr__ is for users",
          "__str__ is user-friendly; __repr__ is formal and developer-oriented",
          "__str__ is deprecated in Python 3",
          "There is no difference",
        ],
        answer: 1,
        explanation:
          "__str__ is designed for end-user readability, while __repr__ is unambiguous and developer-focused.",
      },
      {
        q: "Which dunder method enables len(my_object)?",
        options: ["__size__", "__count__", "__len__", "__length__"],
        answer: 2,
        explanation: "len() delegates to the object's __len__() method.",
      },
      {
        q: "How should a mutable default list be specified in a Python dataclass?",
        options: [
          "items: list = []",
          "items: list = field(default_factory=list)",
          "items: list = list()",
          "items: list = None",
        ],
        answer: 1,
        explanation: "field(default_factory=list) ensures a new list instance is created for every new object.",
      },
      {
        q: "Which dunder method allows an instance to be called like a function: obj()?",
        options: ["__invoke__", "__call__", "__run__", "__execute__"],
        answer: 1,
        explanation: "__call__ allows instances to behave as callables.",
      },
      {
        q: "What should __eq__ return if the compared object is of an incompatible type?",
        options: ["False", "TypeError", "NotImplemented", "None"],
        answer: 2,
        explanation: "Returning NotImplemented signals Python to try the reverse comparison or fallback.",
      },
    ],
    drill: [
      "Implement a Vector(x, y) class supporting addition with +.",
      "Write a class with both __str__ and __repr__ implementations.",
      "Build a custom sequence container with __len__ and __getitem__.",
      "Create a dataclass with frozen=True and test immutability.",
      "Explain the dunder data model in 60 seconds.",
    ],
  },
  {
    id: "python-m10",
    number: 10,
    title: "Module 10: Exception Handling and Hierarchy",
    emoji: "⚠️",
    summary: "Module 10: Exception Handling and Hierarchy",
    content: `## Module 10: Exception Handling and Hierarchy

### 10.1 Module Overview

Robust Python code handles errors gracefully using structured exception handling. Python's philosophy is **EAFP** (*Easier to Ask for Forgiveness than Permission*) rather than **LBYL** (*Look Before You Leap*).

By the end of this module, you should be able to:

- Use \`try\`, \`except\`, \`else\`, and \`finally\` blocks effectively.
- Understand why bare \`except:\` is dangerous.
- Navigate Python’s exception hierarchy.
- Raise built-in and custom user-defined exceptions.
- Chain exceptions with \`raise ... from ...\`.

---

### 10.2 Structured Exception Handling

\`\`\`python
try:
    val = int(input("Enter divisor: "))
    result = 100 / val
except ValueError as e:
    print(f"Invalid integer input: {e}")
except ZeroDivisionError:
    print("Cannot divide by zero")
else:
    print(f"Calculation succeeded: {result}")
finally:
    print("Cleanup step executed unconditionally")
\`\`\`

**Block Responsibilities**

- \`try\`: Code that may raise an exception.
- \`except\`: Handles matching exceptions.
- \`else\`: Runs **only** if no exception was raised in \`try\`.
- \`finally\`: Runs **always**, whether an exception occurred or not.

---

### 10.3 The Bare \`except:\` Anti-Pattern

**Dangerous**

\`\`\`python
try:
    risky_operation()
except:  # Catches KeyboardInterrupt, SystemExit, and MemoryError!
    pass
\`\`\`

**Best Practice**

Always catch specific exceptions, or at least \`except Exception:\`:

\`\`\`python
try:
    risky_operation()
except (ValueError, KeyError) as e:
    logger.error("Handled expected error: %s", e)
\`\`\`

---

### 10.4 Python Exception Hierarchy

\`\`\`text
BaseException
 ├── SystemExit
 ├── KeyboardInterrupt
 ├── GeneratorExit
 └── Exception (Standard application errors inherit from here)
      ├── ArithmeticError (ZeroDivisionError, OverflowError)
      ├── LookupError (IndexError, KeyError)
      ├── ValueError
      ├── TypeError
      ├── OSError (FileNotFoundError, PermissionError)
      └── ...
\`\`\`

---

### 10.5 Custom User-Defined Exceptions

\`\`\`python
class InsufficientBalanceError(Exception):
    def __init__(self, required: float, available: float):
        self.required = required
        self.available = available
        super().__init__(
            f"Required ₹{required:.2f}, but only ₹{available:.2f} is available"
        )


def withdraw(balance: float, amount: float) -> float:
    if amount > balance:
        raise InsufficientBalanceError(amount, balance)
    return balance - amount


try:
    withdraw(100.0, 500.0)
except InsufficientBalanceError as err:
    print(err)
\`\`\`

---

### 10.6 Practice Exercises

1. Write a function that safely parses JSON strings and catches specific parsing errors.
2. Build an exception hierarchy for an e-commerce order processing pipeline (\`OrderError -> PaymentError, StockError\`).
3. Chain a low-level \`OSError\` into a high-level \`ConfigurationLoadError\` using \`from\`.
4. Validate bank account input values and raise appropriate custom exceptions.

---

### 10.7 Module Recap

In this module, you learned:

- \`try/except/else/finally\` control error handling and cleanup paths.
- \`else\` executes when no errors occur; \`finally\` executes unconditionally.
- Bare \`except:\` masks critical signals like \`KeyboardInterrupt\`.
- Standard errors inherit from \`Exception\`, beneath \`BaseException\`.
- Custom exceptions should inherit from \`Exception\`.`,
    quiz: [
      {
        q: "When does the 'else' block in a try-except statement execute?",
        options: [
          "When an exception is caught",
          "Only when no exception was raised in try",
          "Always, right before finally",
          "When try encounters a break",
        ],
        answer: 1,
        explanation: "The 'else' block executes only if the 'try' block completed without any exceptions.",
      },
      {
        q: "Why is a bare 'except:' clause discouraged?",
        options: [
          "It slows down Python execution",
          "It catches SystemExit and KeyboardInterrupt, preventing clean termination",
          "It causes syntax errors in Python 3",
          "It disables the finally block",
        ],
        answer: 1,
        explanation:
          "A bare except catches BaseException, swallowing user interrupts (Ctrl+C) and program exit signals.",
      },
      {
        q: "From which base class should user-defined application exceptions inherit?",
        options: ["BaseException", "Exception", "Error", "StandardError"],
        answer: 1,
        explanation: "Application exceptions should inherit from Exception (not BaseException).",
      },
      {
        q: "Which block is guaranteed to execute regardless of whether an exception occurred?",
        options: ["else", "finally", "catch", "defer"],
        answer: 1,
        explanation: "The finally block always executes, making it ideal for resource cleanup.",
      },
      {
        q: "What design philosophy describes Python's preference for try-except over pre-checking?",
        options: [
          "LBYL (Look Before You Leap)",
          "EAFP (Easier to Ask for Forgiveness than Permission)",
          "DRY (Don't Repeat Yourself)",
          "KISS (Keep It Simple)",
        ],
        answer: 1,
        explanation: "EAFP advocates attempting operations directly and handling failure via exceptions.",
      },
    ],
    drill: [
      "Write a complete try/except/else/finally block with logging.",
      "Define a custom application exception with custom payload attributes.",
      "Chain an caught exception into a higher-level exception with 'raise from'.",
      "Demonstrate why bare except is problematic.",
      "Explain EAFP vs LBYL in 60 seconds.",
    ],
  },
  {
    id: "python-m11",
    number: 11,
    title: "Module 11: Context Managers and Resource Management",
    emoji: "🔒",
    summary: "Module 11: Context Managers and Resource Management",
    content: `## Module 11: Context Managers and Resource Management

### 11.1 Module Overview

Managing external resources (open files, database connections, locks, network sockets) requires guaranteed acquisition and release. Context managers automate this using the \`with\` statement.

By the end of this module, you should be able to:

- Use the \`with\` statement for deterministic cleanup.
- Build class-based context managers with \`__enter__\` and \`__exit__\`.
- Suppress or propagate exceptions from context managers.
- Create generator-based context managers using \`contextlib.contextmanager\`.

---

### 11.2 The \`with\` Statement

\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("CodeStudio TechDepth\\n")
\`\`\`

Even if an unhandled exception is raised during file operations, Python guarantees the file descriptor is closed properly.

---

### 11.3 Class-Based Context Manager

A class becomes a context manager by implementing:

- \`__enter__(self)\`: Prepares the resource, returns the target for the \`as\` variable.
- \`__exit__(self, exc_type, exc_val, exc_tb)\`: Cleans up the resource. Returning \`True\` suppresses any caught exception; returning \`False\` (or \`None\`) allows the exception to bubble up.

\`\`\`python
class DatabaseConnection:
    def __enter__(self):
        print("Connecting to database...")
        return self

    def query(self, sql: str):
        print(f"Executing: {sql}")

    def __exit__(self, exc_type, exc_val, exc_tb):
        print("Closing database connection...")
        if exc_type is not None:
            print(f"Handled error during transaction: {exc_val}")
        return False  # Propagate exception


with DatabaseConnection() as db:
    db.query("SELECT * FROM users")
\`\`\`

---

### 11.4 Generator Context Managers with \`contextlib\`

Writing full classes with dunder methods can be verbose for simple tasks. \`@contextmanager\` allows defining a context manager as a generator function with a \`try...yield...finally\` structure:

\`\`\`python
from contextlib import contextmanager
import time

@contextmanager
def timer(label: str):
    start = time.perf_counter()
    try:
        yield
    finally:
        end = time.perf_counter()
        print(f"[{label}] Elapsed: {end - start:.4f} seconds")


with timer("Compute squares"):
    total = sum(x * x for x in range(1_000_000))
\`\`\`

---

### 11.5 Practice Exercises

1. Build a context manager that temporarily redirects \`sys.stdout\` to a string buffer.
2. Implement an atomic file writer that writes to a temporary file and replaces the destination on success.
3. Build a context manager that acquires and releases a thread lock.
4. Suppress specific exceptions conditionally using a custom context manager.

---

### 11.6 Module Recap

In this module, you learned:

- The \`with\` statement guarantees deterministic cleanup of external resources.
- Classes implement context managers via \`__enter__\` and \`__exit__\`.
- Returning \`True\` from \`__exit__\` suppresses exceptions.
- \`contextlib.contextmanager\` enables generator-based context management with clean \`try/finally\` logic.`,
    quiz: [
      {
        q: "Which two methods must an object implement to act as a context manager?",
        options: ["__open__ and __close__", "__enter__ and __exit__", "__start__ and __stop__", "__init__ and __del__"],
        answer: 1,
        explanation: "Context managers require __enter__() and __exit__().",
      },
      {
        q: "What does returning True from __exit__ indicate?",
        options: [
          "An error occurred",
          "The exception is suppressed and should not propagate",
          "The resource failed to close",
          "Execution must restart",
        ],
        answer: 1,
        explanation: "If __exit__ returns True, Python swallows any exception that occurred inside the with block.",
      },
      {
        q: "Where does execution pause in a @contextlib.contextmanager generator function?",
        options: ["At return", "At yield", "At enter", "At while"],
        answer: 1,
        explanation:
          "Execution enters the context manager up to 'yield', runs the with body, and then resumes after 'yield'.",
      },
      {
        q: "Where should resource cleanup happen in a generator context manager?",
        options: ["In the except block only", "In the finally block after yield", "Before yield", "In __del__"],
        answer: 1,
        explanation: "Putting cleanup inside finally ensures it runs whether an exception was raised or not.",
      },
      {
        q: "Can multiple context managers be combined in a single with statement?",
        options: [
          "No, only one at a time",
          "Yes, using commas: with A() as a, B() as b:",
          "Only with nested functions",
          "Only in Python 2",
        ],
        answer: 1,
        explanation: "Python allows 'with expr1 as a, expr2 as b:' to manage multiple resources cleanly.",
      },
    ],
    drill: [
      "Implement a class-based context manager for file management.",
      "Suppress ZeroDivisionError using a custom __exit__ returning True.",
      "Write a timer context manager using @contextlib.contextmanager.",
      "Combine two context managers in a single with statement.",
      "Explain context managers in 60 seconds.",
    ],
  },
  {
    id: "python-m12",
    number: 12,
    title: "Module 12: Modules, Packages, and Environments",
    emoji: "📦",
    summary: "Module 12: Modules, Packages, and Environments",
    content: `## Module 12: Modules, Packages, and Environments

### 12.1 Module Overview

Organizing code into modules, hierarchical packages, and isolated virtual environments is essential for maintainable, production-ready applications.

By the end of this module, you should be able to:

- Create and import modules.
- Understand absolute versus relative imports.
- Use \`__init__.py\` and package namespaces.
- Create and manage virtual environments with \`venv\`.
- Pin and install dependencies using \`pip\` and \`requirements.txt\`.

---

### 12.2 Modules and Imports

A **module** is simply a \`.py\` file containing code.

\`\`\`python
# math_utils.py
def add(a: int, b: int) -> int:
    return a + b
\`\`\`

**Import variations**

\`\`\`python
import math_utils
print(math_utils.add(10, 20))

from math_utils import add
print(add(10, 20))

from math_utils import add as addition
print(addition(10, 20))
\`\`\`

---

### 12.3 Packages and Directory Structure

A **package** is a directory containing modules and an optional \`__init__.py\` file.

\`\`\`text
myapp/
├── main.py
└── utils/
    ├── __init__.py
    ├── strings.py
    └── numbers.py
\`\`\`

\`\`\`python
# Inside main.py
from utils.strings import clean_text
from utils.numbers import add
\`\`\`

**Role of \`__init__.py\`**

- Initializes package-level state.
- Controls what is exported when \`from package import *\` is used (via \`__all__\`).
- Simplifies user imports by exposing submodules directly at the package root.

---

### 12.4 Virtual Environments with \`venv\`

Virtual environments isolate project-specific dependencies to prevent version conflicts across applications on the same machine.

**Creating a virtual environment**

\`\`\`bash
python -m venv venv
\`\`\`

**Activating the environment**

\`\`\`bash
# Windows
venv\\Scripts\\activate

# macOS / Linux
source venv/bin/activate
\`\`\`

**Managing dependencies**

\`\`\`bash
pip install requests
pip freeze > requirements.txt
pip install -r requirements.txt
\`\`\`

---

### 12.5 Practice Exercises

1. Create a multi-file Python package with \`__init__.py\` and expose a unified API.
2. Build an isolated virtual environment and install a test package.
3. Freeze the environment state into \`requirements.txt\` and inspect it.
4. Experiment with \`__all__\` inside a package module.

---

### 12.6 Module Recap

In this module, you learned:

- Modules are single \`.py\` files; packages are directory hierarchies.
- \`__init__.py\` defines package entry points and exports.
- Virtual environments isolate third-party library dependencies.
- \`pip freeze\` and \`requirements.txt\` ensure reproducible installations.`,
    quiz: [
      {
        q: "What defines a Python package on disk?",
        options: [
          "A single .py file",
          "A folder containing Python modules and typically an __init__.py",
          "A .zip archive only",
          "A compiled C extension",
        ],
        answer: 1,
        explanation: "A package is a directory containing Python modules and usually an __init__.py file.",
      },
      {
        q: "What does the command 'python -m venv venv' do?",
        options: [
          "Updates Python",
          "Creates an isolated virtual environment directory",
          "Compiles all .py files",
          "Installs pip globally",
        ],
        answer: 1,
        explanation: "It creates a new virtual environment in the specified directory.",
      },
      {
        q: "How are installed packages locked for project sharing in standard pip workflows?",
        options: ["pip list", "pip freeze > requirements.txt", "pip export", "python lock"],
        answer: 1,
        explanation: "'pip freeze > requirements.txt' outputs pinned versions of all installed packages.",
      },
      {
        q: "What variable in __init__.py defines which names are exported on 'from pkg import *'?",
        options: ["__exports__", "__all__", "__public__", "__modules__"],
        answer: 1,
        explanation: "The __all__ list explicitly defines the names imported by wildcard imports.",
      },
      {
        q: "Why should dependencies never be installed directly to the global Python environment?",
        options: [
          "It slows down the OS",
          "Version conflicts arise between different projects requiring different library versions",
          "Pip will error",
          "Global installs are read-only",
        ],
        answer: 1,
        explanation: "Global installations cause library version conflicts between projects.",
      },
    ],
    drill: [
      "Create a multi-file package with submodules.",
      "Initialize and activate a virtual environment using venv.",
      "Export installed dependencies to requirements.txt.",
      "Configure __all__ in an __init__.py file.",
      "Explain the purpose of virtual environments in 60 seconds.",
    ],
  },
  {
    id: "python-m13",
    number: 13,
    title: "Module 13: File Handling, JSON, and CSV",
    emoji: "📄",
    summary: "Module 13: File Handling, JSON, and CSV",
    content: `## Module 13: File Handling, JSON, and CSV

### 13.1 Module Overview

Data persistence often involves reading and writing text files, structured JSON payloads, and tabular CSV records. Using proper file modes and context managers prevents data corruption and resource leaks.

By the end of this module, you should be able to:

- Read and write text files safely with \`open()\`.
- Understand file modes: \`"r"\`, \`"w"\`, \`"a"\`, \`"b"\`.
- Stream large files line by line.
- Serialize and deserialize JSON data with the \`json\` module.
- Read and write tabular data with the \`csv\` module.

---

### 13.2 File Modes and Operations

\`\`\`python
# Reading entire content
with open("data.txt", "r", encoding="utf-8") as file:
    content = file.read()

# Writing (overwriting)
with open("data.txt", "w", encoding="utf-8") as file:
    file.write("First line\\n")

# Appending
with open("data.txt", "a", encoding="utf-8") as file:
    file.write("Second line\\n")
\`\`\`

**Line-by-Line Iteration (Memory Efficient)**

\`\`\`python
with open("large_log.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())
\`\`\`

Direct file iteration reads on demand, avoiding loading the entire file into memory at once.

---

### 13.3 JSON Serialization and Deserialization

| Python Type | JSON Equivalent |
|---|---|
| \`dict\` | Object (\`{}\`) |
| \`list\`, \`tuple\` | Array (\`[]\`) |
| \`str\` | String |
| \`int\`, \`float\` | Number |
| \`True\` / \`False\` | \`true\` / \`false\` |
| \`None\` | \`null\` |

\`\`\`python
import json

student = {
    "name": "Sanjay",
    "roll_number": 101,
    "skills": ["Python", "SQL"]
}

# Write JSON to file
with open("student.json", "w", encoding="utf-8") as file:
    json.dump(student, file, indent=2)

# Read JSON from file
with open("student.json", "r", encoding="utf-8") as file:
    data = json.load(file)

print(data["name"])  # 'Sanjay'

# String serialization
json_string = json.dumps(student)
obj = json.loads(json_string)
\`\`\`

---

### 13.4 Working with CSV Files

\`\`\`python
import csv

# Writing CSV
with open("students.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Name", "Roll Number", "Score"])
    writer.writerow(["Sanjay", 101, 95])
    writer.writerow(["Aman", 102, 91])

# Reading CSV using DictReader
with open("students.csv", "r", encoding="utf-8") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(f"{row['Name']} scored {row['Score']}")
\`\`\`

---

### 13.5 Practice Exercises

1. Write a script that counts line, word, and character frequencies in a text file.
2. Build a JSON configuration manager that creates a default config if none exists.
3. Convert a CSV file into an array of JSON objects.
4. Process a multi-gigabyte log file without exceeding memory limits.

---

### 13.6 Module Recap

In this module, you learned:

- Always specify \`encoding="utf-8"\` when opening text files.
- Iterating directly over an open file object processes lines with minimal memory usage.
- \`json.dump()\`/\`json.load()\` operate on files, while \`json.dumps()\`/\`json.loads()\` operate on strings.
- \`csv.DictReader\` and \`csv.DictWriter\` map CSV rows directly to Python dictionaries.`,
    quiz: [
      {
        q: "What is the difference between json.dump() and json.dumps()?",
        options: [
          "No difference",
          "dump() writes to a file-like stream; dumps() returns a string",
          "dumps() is asynchronous",
          "dump() is faster",
        ],
        answer: 1,
        explanation: "json.dump(obj, file) serializes to a file stream; json.dumps(obj) serializes to a string.",
      },
      {
        q: "Which file open mode overwrites existing content or creates the file if it does not exist?",
        options: ["'r'", "'w'", "'a'", "'x'"],
        answer: 1,
        explanation: "Mode 'w' truncates (overwrites) existing content or creates a new file.",
      },
      {
        q: "Why is newline='' recommended when opening files with the csv module?",
        options: [
          "Prevents file corruption",
          "Prevents blank lines from being inserted between rows across platforms",
          "Enforces UTF-8",
          "Required by the OS",
        ],
        answer: 1,
        explanation:
          "The csv module handles newline translation internally; newline='' prevents extra blank rows on platforms like Windows.",
      },
      {
        q: "How should large text files be read without exhausting memory?",
        options: ["file.read()", "file.readlines()", "Iterating line by line: 'for line in file:'", "json.load(file)"],
        answer: 2,
        explanation: "Direct iteration streams one line at a time into memory on demand.",
      },
      {
        q: "What does Python's None serialize to in standard JSON format?",
        options: ["undefined", "null", "nil", "None"],
        answer: 1,
        explanation: "Python's None translates to null in JSON.",
      },
    ],
    drill: [
      "Write a dictionary to disk using json.dump with 2-space indentation.",
      "Read a CSV file into a list of dictionaries using csv.DictReader.",
      "Append a timestamped entry to a log file using mode 'a'.",
      "Process a simulated large file line-by-line with a generator.",
      "Explain the difference between load and loads in 60 seconds.",
    ],
  },
  {
    id: "python-m14",
    number: 14,
    title: "Module 14: Memory Management, Garbage Collection, and GIL",
    emoji: "🧠",
    summary: "Module 14: Memory Management, Garbage Collection, and GIL",
    content: `## Module 14: Memory Management, Garbage Collection, and GIL

### 14.1 Module Overview

Python handles memory allocation and deallocation automatically, but understanding its underlying mechanics is crucial for performance optimization, preventing memory leaks, and explaining architecture during interviews.

By the end of this module, you should be able to:

- Explain reference counting in CPython.
- Explain Python's cyclic garbage collection and generations.
- Understand the Global Interpreter Lock (GIL) and its implications.
- Distinguish between CPU-bound and I/O-bound workloads.
- Identify common sources of memory leaks in Python.

---

### 14.2 Reference Counting

In CPython, every object contains a header with:

- Its type indicator.
- A **reference count** tracking how many active references point to it.

When an object’s reference count reaches zero, its memory is deallocated immediately.

\`\`\`python
import sys

x = [1, 2, 3]
print(sys.getrefcount(x))  # Note: getrefcount() adds 1 temporary reference
\`\`\`

---

### 14.3 Cyclic Garbage Collector

Reference counting alone cannot free circular reference loops:

\`\`\`python
class Node:
    def __init__(self):
        self.other = None

a = Node()
b = Node()
a.other = b
b.other = a

del a
del b
# Both objects now have reference count = 1, but are unreachable!
\`\`\`

To handle this, Python includes a **cyclic garbage collector** (the \`gc\` module) that periodically detects and cleans up unreachable reference cycles across three generations (Generation 0, 1, and 2).

---

### 14.4 The GIL (Global Interpreter Lock)

**Definition**

The Global Interpreter Lock is a mutex in CPython that prevents multiple native threads from executing Python bytecode in parallel.

**Consequences**

- **CPU-bound tasks** (e.g., matrix math, image rendering): Multi-threading in CPython provides **no** performance benefit and can even run slower due to lock contention. Use \`multiprocessing\` or native C/C++ extensions instead.
- **I/O-bound tasks** (e.g., HTTP requests, database queries): Multi-threading works well because threads release the GIL while waiting on operating system I/O.

---

### 14.5 CPU-Bound versus I/O-Bound

| Task Type | Examples | Best Approach |
|---|---|---|
| **CPU-Bound** | Heavy math, cryptography, ML training | \`multiprocessing\`, NumPy/native libraries |
| **I/O-Bound** | Network calls, file I/O, database queries | \`asyncio\`, \`threading\` |

---

### 14.6 Memory Leaks in Python

Although Python uses automatic memory management, memory leaks can still happen when objects remain reachable unintentionally:

- Global collections/caches that grow without bounds.
- Class-level lists that store references indefinitely.
- Closures or event listeners that are never removed.
- Circular references with complex finalizers.

---

### 14.7 Practice Exercises

1. Inspect object reference counts using \`sys.getrefcount()\`.
2. Create an isolated reference cycle and force collection with \`gc.collect()\`.
3. Demonstrate that multi-threading does not speed up a heavy CPU loop.
4. Implement an LRU cache to prevent unbounded memory growth.

---

### 14.8 Module Recap

In this module, you learned:

- CPython manages memory primarily through reference counting.
- The cyclic garbage collector handles circular reference loops across generations.
- The GIL limits CPython to running bytecode on one thread at a time.
- I/O-bound tasks benefit from threading and async; CPU-bound tasks require multiprocessing.`,
    quiz: [
      {
        q: "What is the primary mechanism CPython uses for memory deallocation?",
        options: ["Manual free() calls", "Reference counting", "Mark-and-sweep only", "Stack unwinding only"],
        answer: 1,
        explanation: "CPython deallocates objects immediately when their reference count drops to zero.",
      },
      {
        q: "Why is a cyclic garbage collector needed alongside reference counting?",
        options: [
          "To speed up allocation",
          "To detect and collect circular reference cycles where count never hits zero",
          "To clear disk caches",
          "To free string literals",
        ],
        answer: 1,
        explanation:
          "Circular references prevent reference counts from ever reaching zero, requiring a cyclic collector.",
      },
      {
        q: "What does the GIL (Global Interpreter Lock) in CPython enforce?",
        options: [
          "Only one process can run per machine",
          "Only one native thread can execute Python bytecode at a time",
          "Files cannot be opened concurrently",
          "Variables are immutable",
        ],
        answer: 1,
        explanation: "The GIL ensures only one thread executes Python bytecode at any given moment.",
      },
      {
        q: "Which concurrency model is most effective for CPU-bound tasks in Python?",
        options: ["threading", "asyncio", "multiprocessing", "coroutine loops"],
        answer: 2,
        explanation:
          "multiprocessing runs separate Python processes, each with its own GIL, enabling true parallel execution across CPU cores.",
      },
      {
        q: "What is a common cause of memory leaks in Python applications?",
        options: [
          "Using tuples",
          "Unbounded global caches or collections retaining object references",
          "Using too many functions",
          "Using generator expressions",
        ],
        answer: 1,
        explanation:
          "Unbounded caches keep references alive forever, preventing the garbage collector from reclaiming them.",
      },
    ],
    drill: [
      "Check reference counts of variables using sys.getrefcount.",
      "Build a circular reference and inspect gc.collect() return values.",
      "Measure execution times of a CPU task on single thread vs multi-thread.",
      "Profile an unbounded cache growth scenario.",
      "Explain the GIL and reference counting in 60 seconds.",
    ],
  },
  {
    id: "python-m15",
    number: 15,
    title: "Module 15: Concurrency – Threading, Multiprocessing, and Asyncio",
    emoji: "⚡",
    summary: "Module 15: Concurrency – Threading, Multiprocessing, and Asyncio",
    content: `## Module 15: Concurrency – Threading, Multiprocessing, and Asyncio

### 15.1 Module Overview

Python provides three main concurrency models: **Threading** (preemptive, shared memory, GIL-constrained), **Multiprocessing** (preemptive, separate processes, true parallelism), and **Asyncio** (cooperative, single-threaded, event-driven).

By the end of this module, you should be able to:

- Create and synchronize threads using \`threading.Thread\` and \`threading.Lock\`.
- Use \`multiprocessing.Pool\` for parallel CPU workloads.
- Write asynchronous coroutines using \`async\` and \`await\`.
- Run concurrent tasks with \`asyncio.gather()\`.
- Choose the right concurrency model for any workload.

---

### 15.2 Threading for I/O-Bound Tasks

\`\`\`python
import threading
import time

def download_file(name: str):
    print(f"Starting {name}")
    time.sleep(2)  # Simulates network I/O
    print(f"Finished {name}")

threads = [
    threading.Thread(target=download_file, args=(f"File {i}",))
    for i in range(3)
]

for t in threads: t.start()
for t in threads: t.join()

print("All downloads complete.")
\`\`\`

**Thread Synchronization with Locks**

\`\`\`python
counter = 0
counter_lock = threading.Lock()

def safe_increment():
    global counter
    for _ in range(100_000):
        with counter_lock:
            counter += 1
\`\`\`

---

### 15.3 Multiprocessing for CPU-Bound Tasks

\`\`\`python
from multiprocessing import Pool

def compute_square(n: int) -> int:
    return n * n

if __name__ == "__main__":
    with Pool(processes=4) as pool:
        results = pool.map(compute_square, [1, 2, 3, 4, 5])
    print(results)  # [1, 4, 9, 16, 25]
\`\`\`

Each process has its own memory space and interpreter, bypassing the GIL for true parallelism across multiple CPU cores.

---

### 15.4 Asyncio for High-Concurrency I/O

Asyncio uses an **event loop** with cooperative multitasking. Coroutines yield control voluntarily at \`await\` points.

\`\`\`python
import asyncio

async def fetch_api(endpoint: str, delay: int) -> str:
    print(f"Requesting {endpoint}...")
    await asyncio.sleep(delay)  # Non-blocking pause
    print(f"Received {endpoint}")
    return f"Data from {endpoint}"

async def main():
    results = await asyncio.gather(
        fetch_api("Users", 2),
        fetch_api("Orders", 1),
        fetch_api("Products", 3),
    )
    print(results)

if __name__ == "__main__":
    asyncio.run(main())
\`\`\`

---

### 15.5 Concurrency Comparison

| Model | Concurrency Type | Memory | Best Used For |
|---|---|---|---|
| **Threading** | Preemptive | Shared memory | Moderate I/O tasks, legacy interfaces |
| **Multiprocessing** | Parallel processes | Separate address spaces | Heavy CPU computations, data processing |
| **Asyncio** | Cooperative | Single thread / Single memory space | High-volume I/O, WebSockets, APIs, microservices |

---

### 15.6 Practice Exercises

1. Build a concurrent website status checker using \`asyncio\`.
2. Parallelize a CPU-intensive matrix multiplication using \`multiprocessing.Pool\`.
3. Create a thread-safe producer-consumer queue using \`queue.Queue\`.
4. Use \`asyncio.wait_for\` to handle request timeouts.

---

### 15.7 Module Recap

In this module, you learned:

- \`threading\` shares memory and handles I/O-bound tasks well, but is limited by the GIL for CPU tasks.
- \`threading.Lock\` prevents race conditions on shared state.
- \`multiprocessing\` runs separate processes to achieve true multi-core CPU parallelism.
- \`asyncio\` provides cooperative, event-driven concurrency ideal for high-throughput I/O workloads.`,
    quiz: [
      {
        q: "Which keyword defines an asynchronous coroutine function in Python?",
        options: ["coroutine", "async def", "await def", "task"],
        answer: 1,
        explanation: "'async def' declares an asynchronous coroutine function.",
      },
      {
        q: "What does the 'await' keyword do when called on an awaitable object?",
        options: [
          "Blocks the operating system thread",
          "Pauses coroutine execution, allowing the event loop to run other tasks",
          "Throws a TimeoutError",
          "Spawns a new process",
        ],
        answer: 1,
        explanation: "await yields control back to the event loop so other concurrent tasks can make progress.",
      },
      {
        q: "Why is a multiprocessing entry point guarded by 'if __name__ == \"__main__\":'?",
        options: [
          "Stylistic preference",
          "Prevents infinite recursive child process spawns on platforms using spawn/forkserver",
          "Required by pip",
          "Ensures faster execution",
        ],
        answer: 1,
        explanation:
          "Platforms using spawn create a fresh Python interpreter for child processes, re-importing the main module.",
      },
      {
        q: "Which concurrency model is best for handling 10,000 concurrent network socket connections?",
        options: [
          "Threading with 10,000 threads",
          "Asyncio event loop",
          "Multiprocessing with 10,000 processes",
          "Subprocesses",
        ],
        answer: 1,
        explanation: "Asyncio scales to thousands of concurrent network connections without thread overhead.",
      },
      {
        q: "What prevents race conditions when multiple threads update shared memory?",
        options: ["GIL", "threading.Lock", "time.sleep", "pass"],
        answer: 1,
        explanation: "Locks ensure mutually exclusive access to shared data.",
      },
    ],
    drill: [
      "Run multiple I/O downloads concurrently with threading.Thread.",
      "Protect a shared counter variable with threading.Lock.",
      "Parallelize calculations across processes with multiprocessing.Pool.",
      "Fetch multiple endpoints concurrently with asyncio.gather.",
      "Explain Threading vs Multiprocessing vs Asyncio in 60 seconds.",
    ],
  },
  {
    id: "python-m16",
    number: 16,
    title: "Module 16: Python Interview Questions – Part 1 (Q1–Q25)",
    emoji: "🎯",
    summary: "Module 16: Python Interview Questions – Part 1 (Q1–Q25)",
    content: `## Module 16: Python Interview Questions – Part 1 (Q1–Q25)

### 16.1 How to Use This Module

Each question includes a detailed conceptual explanation, code samples, and a concise interview-ready summary.

**Study method**

1. Read the question and answer out loud before looking at the solution.
2. Compare your response with the model answer.
3. Code the accompanying example from memory.
4. Rate your confidence: Low, Medium, or High.
5. Review Low-rated questions the following day.

---

### Q1. What is Python, and why is it popular?

Python is a high-level, dynamically typed, interpreted programming language known for readable syntax, strong standard library support, and a rich ecosystem.

It is popular because it allows rapid development, supports multiple programming paradigms (procedural, object-oriented, and functional), and is widely used across web development, automation, data science, machine learning, backend APIs, testing, and DevOps.

**Interview-ready answer**

Python is a high-level, dynamically typed language that prioritizes readability and developer productivity. It is widely adopted because of its clean syntax, powerful built-in collections, comprehensive standard library, and dominance in data science, AI, web backends, and cloud automation.

---

### Q2. Is Python interpreted or compiled?

Describing Python as strictly interpreted is a simplification.

When you run a \`.py\` file, CPython:

1. Parses source code and checks syntax.
2. Compiles it into bytecode (\`.pyc\` files or in-memory code objects).
3. Executes that bytecode on the Python Virtual Machine (PVM).

So Python includes a compilation step to bytecode, but it does not compile ahead-of-time to native machine code.

**Interview-ready answer**

Python is an interpreted language from a developer's perspective, but under the hood, CPython compiles source code into platform-independent bytecode, which is then executed by the Python Virtual Machine (PVM).

---

### Q3. What is dynamic typing?

Dynamic typing means a variable's type is determined at runtime based on the object bound to it, rather than at compile time.

\`\`\`python
val = 10
print(type(val))  # <class 'int'>

val = "CodeStudio"
print(type(val))  # <class 'str'>
\`\`\`

The variable \`val\` is a label that can be rebound to any object. Python is also **strongly typed**: it will not silently convert incompatible types in operations.

\`\`\`python
# Raises TypeError: can only concatenate str to str
print("10" + 5)
\`\`\`

---

### Q4. What is the difference between mutable and immutable objects?

Mutable objects can be modified in place after creation, while immutable objects cannot.

\`\`\`python
# Mutable: list
numbers = [1, 2, 3]
numbers.append(4)  # Modifies same object in place

# Immutable: string
name = "Code"
name += "Studio"  # Creates a new string object and rebinds 'name'
\`\`\`

- **Mutable**: \`list\`, \`dict\`, \`set\`, \`bytearray\`.
- **Immutable**: \`int\`, \`float\`, \`bool\`, \`str\`, \`tuple\`, \`frozenset\`, \`bytes\`.

---

### Q5. What is the difference between \`is\` and \`==\`?

\`==\` checks **value equality** (whether contents evaluate as equal). \`is\` checks **object identity** (whether both variables refer to the exact same memory address).

\`\`\`python
a = [1, 2, 3]
b = [1, 2, 3]

print(a == b)  # True: values match
print(a is b)  # False: separate list instances

c = a
print(c is a)  # True: same reference
\`\`\`

Always use \`is\` when comparing with singletons like \`None\`:

\`\`\`python
if item is None:
    pass
\`\`\`

---

### Q6. What is a shallow copy and deep copy?

A shallow copy creates a new outer collection but keeps references to nested child objects. A deep copy recursively duplicates both outer and nested objects.

\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
deep = copy.deepcopy(original)

shallow[0].append(99)
print(original)  # [[1, 2, 99], [3, 4]] - affected!

deep[1].append(100)
print(original)  # [[1, 2, 99], [3, 4]] - unaffected!
\`\`\`

---

### Q7. What is the mutable default argument problem?

Default parameter values are evaluated **once** when the function definition is executed, not at each function call.

\`\`\`python
# Buggy
def add_item(item, items=[]):
    items.append(item)
    return items

print(add_item("A"))  # ['A']
print(add_item("B"))  # ['A', 'B']  <-- Shared list!

# Correct
def add_item_safe(item, items=None):
    if items is None:
        items = []
    items.append(item)
    return items
\`\`\`

---

### Q8. What are \`*args\` and \`**kwargs\`?

\`*args\` gathers extra positional arguments into an immutable tuple. \`**kwargs\` gathers extra keyword arguments into a dictionary.

\`\`\`python
def summarize(*args, **kwargs):
    print("Positional:", args)
    print("Keyword:", kwargs)

summarize(1, 2, name="Sanjay", role="Dev")
# Positional: (1, 2)
# Keyword: {'name': 'Sanjay', 'role': 'Dev'}
\`\`\`

---

### Q9. What is the difference between a list and a tuple?

| Feature | List | Tuple |
|---|---|---|
| **Mutability** | Mutable | Immutable |
| **Syntax** | \`[1, 2, 3]\` | \`(1, 2, 3)\` |
| **Dict Key** | Cannot be used as key | Can be key (if items are hashable) |
| **Use Case** | Dynamic collections | Fixed records, multiple returns |
| **Memory** | Slightly higher overhead | More memory-efficient |

---

### Q10. What is the difference between a list and a set?

A list is an ordered sequence that allows duplicate elements and supports index-based access with O(N) membership checking. A set is an unordered collection of unique elements with O(1) average membership checking and set operations (union, intersection).

---

### Q11. What is the difference between a list and a generator?

A list stores all elements in RAM simultaneously. A generator calculates values lazily on demand, storing only its execution state in memory.

\`\`\`python
# List: 1,000,000 items in memory
list_comp = [x * x for x in range(1_000_000)]

# Generator: O(1) memory
gen_exp = (x * x for x in range(1_000_000))
\`\`\`

---

### Q12. What is a generator?

A generator is a function containing \`yield\` statements that produces a sequence of values on demand.

\`\`\`python
def count_up_to(max_val):
    count = 1
    while count <= max_val:
        yield count
        count += 1
\`\`\`

Generators remember their execution state between \`yield\` calls, making them ideal for processing large files or infinite sequences efficiently.

---

### Q13. What is the difference between \`yield\` and \`return\`?

\`return\` sends a value back and terminates function execution completely, destroying local state. \`yield\` returns a value and suspends execution, preserving all local variables so execution can resume on the next call to \`next()\`.

---

### Q14. What is a decorator?

A decorator is a callable that wraps another function to extend or modify its behavior without changing its source code.

\`\`\`python
import functools

def log_call(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@log_call
def greet(name):
    return f"Hello, {name}!"
\`\`\`

---

### Q15. Why is \`functools.wraps\` used in decorators?

\`functools.wraps\` copies the original function's metadata (\`__name__\`, \`__doc__\`, \`__annotations__\`) onto the inner wrapper function. Without it, the decorated function adopts the wrapper's name (\`"wrapper"\`), which impairs debugging, logging, and documentation tooling.

---

### Q16. What is a closure?

A closure is an inner function that retains access to variables from its enclosing scope even after the outer function has finished executing.

\`\`\`python
def make_counter():
    count = 0
    def increment():
        nonlocal count
        count += 1
        return count
    return increment

counter = make_counter()
print(counter())  # 1
print(counter())  # 2
\`\`\`

---

### Q17. What is the GIL?

The Global Interpreter Lock (GIL) is a mutex in CPython that ensures only one native thread executes Python bytecode at any moment.

As a result:

- Multi-threading does not speed up CPU-bound tasks in CPython.
- I/O-bound tasks still benefit from threading because threads release the GIL during I/O waits.
- CPU-bound parallelism requires \`multiprocessing\` or native extensions that release the lock.

---

### Q18. What is the difference between threading, multiprocessing, and asyncio?

- **Threading**: Preemptive concurrency within a single process. Best for basic I/O-bound tasks.
- **Multiprocessing**: Spawns multiple processes across CPU cores. Bypasses the GIL; best for CPU-bound computation.
- **Asyncio**: Cooperative, single-threaded event loop. Best for high-volume, concurrent I/O operations (e.g., thousands of simultaneous network connections).

---

### Q19. What is Python memory management?

Python manages memory using:

1. **Private heap**: Manages all Python objects and data structures.
2. **Reference counting**: Deallocates objects immediately when their reference count reaches zero.
3. **Cyclic garbage collector**: Detects and collects circular reference loops across generations.

---

### Q20. What is a memory leak in Python?

A memory leak occurs when unused objects remain referenced, preventing the garbage collector from reclaiming their memory.

Common causes:

- Growing global collections or caches without eviction policies.
- Unremoved event listeners, callbacks, or signal hooks.
- Circular references with complex custom cleanup logic.

---

### Q21. What are Python namespaces?

A namespace is a dictionary mapping variable names to their corresponding objects.

Python resolves names using the **LEGB** order:

- **L**ocal (function)
- **E**nclosing (outer function)
- **G**lobal (module)
- **B**uilt-in (standard built-ins like \`len\`, \`range\`)

---

### Q22. What is the difference between \`global\` and \`nonlocal\`?

\`global\` binds an identifier to the top-level module scope. \`nonlocal\` binds an identifier to the nearest enclosing (outer) function scope, excluding globals.

---

### Q23. What is \`self\` in Python?

\`self\` represents the current instance of a class. When you call an instance method (\`obj.method()\`), Python automatically passes \`obj\` as the first argument (\`Class.method(obj)\`).

---

### Q24. What is the difference between instance, class, and static methods?

\`\`\`python
class Demo:
    # Instance method: takes self, accesses instance state
    def instance_method(self):
        return "instance"

    # Class method: takes cls, accesses class state
    @classmethod
    def class_method(cls):
        return "class"

    # Static method: no self/cls, independent utility function
    @staticmethod
    def static_method():
        return "static"
\`\`\`

---

### Q25. What is inheritance in Python?

Inheritance allows a class to derive attributes and methods from a parent class to promote code reuse.

\`\`\`python
class Animal:
    def speak(self): return "Sound"

class Dog(Animal):
    def speak(self): return "Bark"
\`\`\`

Python supports single, multiple, multilevel, and hierarchical inheritance.

---

### 16.2 Part 1 Recap

You have covered core Python fundamentals, the object model, collections, decorators, generators, memory management, and initial OOP concepts. Continue with Part 2 for advanced OOP, exception handling, serialization, and interview preparation.`,
    quiz: [
      {
        q: "What does id(obj) return in CPython?",
        options: ["Object type", "Memory address of the object", "Hash value", "Reference count"],
        answer: 1,
        explanation: "In CPython, id(obj) returns the memory address of the object.",
      },
      {
        q: "What is the result of [1, 2] == [1, 2] vs [1, 2] is [1, 2]?",
        options: ["True, True", "True, False", "False, True", "False, False"],
        answer: 1,
        explanation: "Their values are equal (True), but they are two distinct list instances in memory (False).",
      },
      {
        q: "How can default parameter evaluation time be described in Python?",
        options: [
          "At every function call",
          "At function definition time",
          "At compilation only",
          "Lazily on first use",
        ],
        answer: 1,
        explanation: "Default arguments are evaluated once when the function is defined.",
      },
      {
        q: "Which keyword captures arguments in an enclosing function for modification?",
        options: ["global", "nonlocal", "outer", "super"],
        answer: 1,
        explanation: "'nonlocal' binds to the enclosing function's scope.",
      },
      {
        q: "Why does multi-threading not speed up CPU-bound calculations in CPython?",
        options: [
          "Operating system limits",
          "The Global Interpreter Lock (GIL) permits only one thread to run bytecode at a time",
          "Python lacks thread support",
          "Bytecode is single-core only",
        ],
        answer: 1,
        explanation: "The GIL restricts execution of Python bytecode to a single thread at any given moment.",
      },
    ],
    drill: [
      "Answer Q1 to Q10 out loud without notes.",
      "Answer Q11 to Q20 out loud without notes.",
      "Write a thread-safe counter from memory.",
      "Implement a custom decorator with functools.wraps.",
      "Explain the GIL in 90 seconds.",
    ],
  },
  {
    id: "python-m17",
    number: 17,
    title: "Module 17: Python Interview Questions – Part 2 (Q26–Q50)",
    emoji: "🏆",
    summary: "Module 17: Python Interview Questions – Part 2 (Q26–Q50)",
    content: `## Module 17: Python Interview Questions – Part 2 (Q26–Q50)

### 17.1 Overview

Part 2 covers the advanced topics that differentiate senior candidates: Method Resolution Order (MRO), dunder methods, dataclasses, context managers, exception design, serialization, and resume positioning.

---

### Q26. What is method resolution order (MRO)?

MRO defines the order in which Python searches base classes when looking up methods or attributes. Python computes MRO using the **C3 Linearization** algorithm.

\`\`\`python
class A: pass
class B(A): pass
class C(A): pass
class D(B, C): pass

print(D.__mro__)
# (D, B, C, A, object)
\`\`\`

---

### Q27. What is polymorphism in Python?

Polymorphism allows different classes to implement methods with the same name, so they can be used interchangeably through a shared interface.

\`\`\`python
class UPI:
    def pay(self, amount): return f"Paid ₹{amount} via UPI"

class Card:
    def pay(self, amount): return f"Paid ₹{amount} via Card"

for method in [UPI(), Card()]:
    print(method.pay(500))
\`\`\`

---

### Q28. What is duck typing?

"If it walks like a duck and quacks like a duck, it's a duck."

Python focuses on an object's behavior (available methods and attributes) rather than its explicit class inheritance.

\`\`\`python
def make_sound(entity):
    return entity.sound()  # Works with any object providing .sound()
\`\`\`

---

### Q29. What is an abstract class?

An abstract class cannot be instantiated directly and defines common interface methods that subclasses must implement.

\`\`\`python
from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self): pass
\`\`\`

---

### Q30. What are dunder methods?

Dunder (double underscore) methods let your classes integrate with built-in Python operators and operations (\`__init__\`, \`__len__\`, \`__str__\`, \`__getitem__\`).

---

### Q31. What is the difference between \`__str__\` and \`__repr__\`?

- \`__str__\`: Provides a human-readable string representation for end users.
- \`__repr__\`: Provides an unambiguous, developer-focused representation, ideally executable as valid Python code to recreate the object.

---

### Q32. What is a property?

The \`@property\` decorator turns a method into a managed attribute getter, allowing you to add validation, computations, or access restrictions without breaking the public attribute interface.

\`\`\`python
class BankAccount:
    def __init__(self, balance):
        self._balance = balance

    @property
    def balance(self):
        return self._balance
\`\`\`

---

### Q33. What is a dataclass?

Introduced in Python 3.7, \`@dataclass\` auto-generates \`__init__\`, \`__repr__\`, and \`__eq__\` methods based on class type annotations.

\`\`\`python
from dataclasses import dataclass, field

@dataclass
class Item:
    name: str
    price: float
    tags: list[str] = field(default_factory=list)
\`\`\`

---

### Q34. What is exception handling?

Exception handling allows programs to respond gracefully to runtime errors using \`try\`, \`except\`, \`else\`, and \`finally\` blocks rather than crashing unexpectedly.

---

### Q35. What is the difference between \`except Exception\` and bare \`except:\`?

\`except Exception\` catches standard application-level errors while letting critical system signals (\`KeyboardInterrupt\`, \`SystemExit\`) propagate normally. A bare \`except:\` catches \`BaseException\`, intercepting termination signals and making debugging difficult.

---

### Q36. What is a context manager?

An object that manages runtime context using \`__enter__()\` and \`__exit__()\` methods with the \`with\` statement to guarantee deterministic resource setup and teardown.

---

### Q37. What is the difference between \`read()\`, \`readline()\`, and \`readlines()\`?

- \`read()\`: Reads the entire file into a single string.
- \`readline()\`: Reads one line at a time.
- \`readlines()\`: Reads all lines into a list of strings.

---

### Q38. What is JSON serialization and deserialization?

- **Serialization**: Converting a Python dictionary/list to a JSON-formatted string or file (\`json.dump\` / \`json.dumps\`).
- **Deserialization**: Parsing JSON text back into Python objects (\`json.load\` / \`json.loads\`).

---

### Q39. What is a virtual environment?

An isolated directory tree containing a specific Python interpreter and set of installed packages, preventing dependency version conflicts between different projects.

---

### Q40. What is PEP 8?

PEP 8 is Python's official style guide. Key guidelines include:

- 4 spaces per indentation level.
- snake_case for functions and variables.
- PascalCase for class names.
- UPPER_CASE for constants.
- Imports grouped at the top of the file.

---

### Q41. What are list comprehensions?

A concise, readable syntax for generating new lists by applying expressions and optional filters to existing iterables:

\`\`\`python
squares = [x * x for x in range(10) if x % 2 == 0]
\`\`\`

---

### Q42. What are dictionary and set comprehensions?

Comprehensions that construct dictionaries and sets directly:

\`\`\`python
# Dict comprehension
d = {x: x * x for x in range(5)}

# Set comprehension
s = {len(word) for word in ["python", "code", "python"]}
\`\`\`

---

### Q43. What is \`zip()\`?

\`zip()\` aggregates elements from multiple iterables into tuples, stopping when the shortest input iterable is exhausted:

\`\`\`python
names = ["A", "B"]
scores = [90, 85]
list(zip(names, scores))  # [('A', 90), ('B', 85)]
\`\`\`

---

### Q44. What is \`enumerate()\`?

\`enumerate()\` adds a running counter to an iterable, yielding \`(index, item)\` pairs during iteration:

\`\`\`python
for i, item in enumerate(["a", "b"], start=1):
    print(i, item)
\`\`\`

---

### Q45. What is a lambda function?

An anonymous, single-expression function defined with the \`lambda\` keyword:

\`\`\`python
square = lambda x: x ** 2
\`\`\`

---

### Q46. What are \`map()\`, \`filter()\`, and \`reduce()\`?

- \`map(fn, seq)\`: Applies \`fn\` to every element.
- \`filter(fn, seq)\`: Selects elements where \`fn(item)\` is truthy.
- \`functools.reduce(fn, seq)\`: Cumulatively applies \`fn\` to reduce the sequence to a single value.

In modern Python, list comprehensions are generally preferred over \`map\` and \`filter\` for readability.

---

### Q47. What are \`async\` and \`await\`?

\`async def\` defines a coroutine function. \`await\` pauses coroutine execution until an awaitable object completes, yielding control back to the event loop so other tasks can run.

---

### Q48. What is the difference between \`None\`, \`NaN\`, and \`0\`?

- \`None\`: Represents the intentional absence of a value (singleton of \`NoneType\`).
- \`0\`: The integer number zero.
- \`NaN\`: "Not a Number", a floating-point value (\`float("nan")\`) used in numerical computing to represent undefined results.

---

### Q49. What is the difference between \`copy.copy()\` and assignment?

Assignment (\`b = a\`) binds a new name to the **same** underlying object reference. \`copy.copy(a)\` creates a new outer collection, though nested child references are still shared.

---

### Q50. How should you explain Python on your resume in an interview?

**Weak answer**

"I know Python."

**Strong answer**

"I use Python for backend APIs, data pipelines, and automation scripting. I understand Python's object and memory model, including references, mutability, closures, decorators, generators, and OOP. I design clean error handling with context managers, write modular code with virtual environments, and choose appropriately between threading, multiprocessing, and asyncio based on whether a task is CPU-bound or I/O-bound."

**If you built a project**

"I developed a CLI Expense Tracker and data extraction pipeline using Python. It uses dictionaries and list comprehensions for data transformations, custom exceptions and context managers for robust file I/O, and persists analytics outputs to JSON and CSV formats."

---

### 17.2 Part 2 Recap

You have completed all 50 Python interview questions, covering language internals, object-oriented design, performance characteristics, and resume positioning. Review Module 18 for quick revision sheets, common traps, and practical project architectures.`,
    quiz: [
      {
        q: "What algorithm is used to determine MRO in Python?",
        options: ["Breadth-First Search", "C3 Linearization", "Depth-First Search", "QuickSort"],
        answer: 1,
        explanation: "Python uses C3 Linearization to produce a consistent Method Resolution Order.",
      },
      {
        q: "What does duck typing mean?",
        options: [
          "Inheriting from Duck",
          "Relying on object methods/behavior rather than explicit inheritance types",
          "Using static type checkers only",
          "Enforcing strict class hierarchies",
        ],
        answer: 1,
        explanation: "Duck typing focuses on what an object can do rather than what class it inherits from.",
      },
      {
        q: "Which module provides the @dataclass decorator?",
        options: ["classes", "dataclasses", "typing", "collections"],
        answer: 1,
        explanation: "The dataclasses module was introduced in Python 3.7.",
      },
      {
        q: "What does json.loads() take as input?",
        options: ["A file path", "A JSON-formatted string", "A dictionary", "A byte stream"],
        answer: 1,
        explanation: "loads stands for 'load string' and parses a JSON string into Python objects.",
      },
      {
        q: "What does float('nan') == float('nan') evaluate to?",
        options: ["True", "False", "TypeError", "None"],
        answer: 1,
        explanation: "By IEEE 754 floating-point standards, NaN is never equal to anything, including itself.",
      },
    ],
    drill: [
      "Answer Q26 to Q35 out loud.",
      "Answer Q36 to Q50 out loud.",
      "Write a dataclass with default_factory from memory.",
      "Deliver your 60-second Python resume elevator pitch.",
      "Run a mock interview using Modules 16 and 17.",
    ],
  },
  {
    id: "python-m18",
    number: 18,
    title: "Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "🚀",
    summary: "Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 18: Quick Revision, Common Traps, Resume Checklist, and Projects

### 18.1 Module Overview

This final module consolidates your Python knowledge into a quick revision reference, highlights the most common bugs that trap candidates, provides a resume readiness checklist, and details project implementations you can defend in interviews.

---

### 18.2 Learning Map

\`\`\`text
Python Fundamentals & Execution Model
   ↓
Variables, Objects & References
   ↓
Built-in Data Structures & Strings
   ↓
Control Flow & Comprehensions
   ↓
Functions, Closures & Decorators
   ↓
Iterators & Lazy Generators
   ↓
OOP, Dunders & Dataclasses
   ↓
Exception Handling & Context Managers
   ↓
Modules, File I/O, JSON & CSV
   ↓
Memory, Garbage Collection & GIL
   ↓
Concurrency: Threads, Processes, Async
   ↓
Interview Q&A Mastery
\`\`\`

---

### 18.3 Quick Revision Sheet

**Mutability at a Glance**

| Type | Mutable? | Notes |
|---|---|---|
| \`int\`, \`float\`, \`bool\` | No | Primitive numeric types |
| \`str\` | No | String operations create new objects |
| \`tuple\` | No | Immutable ordered sequence |
| \`frozenset\` | No | Immutable set (can be a dict key) |
| \`list\` | Yes | Mutable ordered sequence |
| \`dict\` | Yes | O(1) average key-value mapping |
| \`set\` | Yes | O(1) average lookup, unique items |

**Data Structure Selection Guide**

- **Ordered collection with duplicates**: \`list\`
- **Fixed, immutable record / function return**: \`tuple\`
- **Unique elements & fast membership checks**: \`set\`
- **Key-value associations**: \`dict\`
- **Memory-efficient streaming over large datasets**: generator / iterator

---

### 18.4 Function Parameter Quick Reference

\`\`\`python
def example(
    req,               # Required positional parameter
    default_val=10,    # Default argument (evaluate immutably!)
    *args,             # Variable positional arguments (tuple)
    kw_only,           # Keyword-only parameter
    **kwargs           # Variable keyword arguments (dict)
):
    pass
\`\`\`

---

### 18.5 Common Traps

**Trap 1: Mutable Default Arguments**

\`\`\`python
# Bad
def append_to(element, target=[]):
    target.append(element)
    return target

# Correct
def append_to(element, target=None):
    if target is None:
        target = []
    target.append(element)
    return target
\`\`\`

**Trap 2: Comparing with \`==\` instead of \`is\` for \`None\`**

\`\`\`python
# Bad
if val == None: pass

# Correct
if val is None: pass
\`\`\`

**Trap 3: Modifying a List While Iterating Over It**

\`\`\`python
# Bad: skips elements as indices shift!
for item in items:
    if condition(item):
        items.remove(item)

# Correct: use a comprehension
items = [item for item in items if not condition(item)]
\`\`\`

**Trap 4: Shallow Copying Nested Structures**

\`\`\`python
import copy
# If data contains nested lists/dicts, use deepcopy:
independent_data = copy.deepcopy(nested_data)
\`\`\`

**Trap 5: Broad Bare \`except:\`**

\`\`\`python
# Bad: catches Ctrl+C and system termination
try: do_work()
except: pass

# Correct
try: do_work()
except (ValueError, KeyError) as e:
    handle_error(e)
\`\`\`

**Trap 6: Forgetting to Close File Descriptors**

Always use \`with open(...) as f:\` for automatic file closure.

**Trap 7: Assuming Python Threads Run CPU Tasks in Parallel**

The GIL limits bytecode execution to one thread at a time. Use \`multiprocessing\` for parallel CPU tasks.

**Trap 8: Using Asyncio for Heavy CPU-Bound Work**

\`await\` yields control during I/O waits, not during heavy CPU computation. Use worker processes or thread pools for heavy calculations.

---

### 18.6 Resume Readiness Checklist

**Level 1: Familiar**

- Write variables, operators, conditionals, and loops.
- Work with strings, lists, tuples, and dictionaries.
- Define functions and handle basic file operations.

**Level 2: Working Knowledge**

- Use comprehensions (list, dict, set) comfortably.
- Work with \`*args\`, \`**kwargs\`, and keyword-only arguments.
- Understand mutability, object references, and copy behavior.
- Build classes, handle exceptions, and work with JSON/CSV data.

**Level 3: Proficient (Resume-Ready)**

- Build custom decorators and closures with \`functools.wraps\`.
- Use generators, iterators, and \`yield\` for memory-efficient streaming.
- Use properties, dunder methods, and dataclasses effectively.
- Explain Python memory management, garbage collection, and the GIL.
- Choose appropriately between threading, multiprocessing, and asyncio.
- Build and defend an end-to-end Python project.

**Level 4: Interview-Validated**

- Score 80%+ on technical Python assessments.
- Explain object references and concurrency trade-offs verbally.
- Solve medium-level algorithmic questions in idiomatic Python.
- Confidently defend architecture and design decisions in a mock interview.

---

### 18.7 Recommended Project: CLI Expense Tracker

**Features**

1. Add expense with category, amount, description, and date.
2. View and filter expenses by category or date range.
3. Calculate monthly totals and category breakdowns using comprehensions.
4. Export and import expense records via CSV and JSON.
5. Provide a clean command-line interface with input validation.

**Key Concepts Demonstrated**

- Object-oriented design (\`Expense\`, \`ExpenseTracker\`).
- File handling with context managers and the \`csv\`/\`json\` modules.
- Custom exceptions for validation failures.
- Dataclasses for clean data models.
- Modular code architecture across separate files.

**Resume Bullet Example**

> Built a modular Python CLI Expense Tracker with CSV/JSON persistence, category-based filtering, input validation via custom exceptions, and monthly summary analytics using comprehensions and dataclasses.

---

### 18.8 Final Study Plan

1. Review Modules 1–7 and code each example in an interactive environment.
2. Review Modules 8–11, focusing on OOP, dunder methods, and context managers.
3. Review Modules 12–15 to understand file I/O, memory management, and concurrency.
4. Practice answering all 50 interview questions in Modules 16–17 out loud.
5. Build the CLI Expense Tracker project and practice explaining its architecture.

---

### 18.9 Module Recap

In this module, you reviewed:

- A concise reference sheet for mutability, data structures, and function parameters.
- The 8 most common Python traps and how to avoid them.
- A 4-level resume readiness assessment.
- Architecture and resume talking points for a complete portfolio project.`,
    quiz: [
      {
        q: "What happens when you remove items from a list while iterating over it with a standard for loop?",
        options: [
          "Works as expected",
          "Skips elements because internal indices shift during iteration",
          "Raises a ConcurrentModificationException",
          "Throws a TypeError",
        ],
        answer: 1,
        explanation: "Modifying the list shifts element indices, causing the loop iterator to skip subsequent items.",
      },
      {
        q: "Which copy function should be used for nested data structures?",
        options: ["copy.copy()", "copy.deepcopy()", "list.copy()", "dict.copy()"],
        answer: 1,
        explanation: "copy.deepcopy() recursively copies all nested objects, ensuring complete independence.",
      },
      {
        q: "What should always replace a mutable default argument like `items=[]`?",
        options: ["items=()", "items=None", "items=list()", "items={}"],
        answer: 1,
        explanation: "Use items=None as the default, and initialize items = [] inside the function body.",
      },
      {
        q: "Which concurrency approach is recommended for parallelizing CPU-bound data processing across multiple cores in CPython?",
        options: ["threading", "asyncio", "multiprocessing", "coroutine delegation"],
        answer: 2,
        explanation: "multiprocessing runs separate Python processes with their own GILs across CPU cores.",
      },
      {
        q: "What is the recommended check for None in Python?",
        options: ["if x == None:", "if x is None:", "if x === None:", "if not x:"],
        answer: 1,
        explanation:
          "'x is None' checks identity against the None singleton directly and cannot be overridden by __eq__.",
      },
    ],
    drill: [
      "Write out the quick revision sheet from memory.",
      "Reproduce and fix all 8 common Python traps in code.",
      "Evaluate your skill level using the Resume Readiness Checklist.",
      "Build the CLI Expense Tracker with CSV export.",
      "Complete a mock interview covering the top 10 Python questions.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const pythonLearningModules = pythonCourseModules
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

export const pythonQaParts = pythonCourseModules
  .filter((m) => m.number === 16 || m.number === 17)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:16|17)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `python-q${match[1]}`,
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

export const pythonInterviewQuestions = pythonQaParts.flatMap((part) => part.questions);

// Catalog representation; the Python workspace also retains quizzes and drills above.
export const pythonCourse = {
  slug: "python",
  name: "Python",
  category: "Programming languages",
  modules: pythonLearningModules.map(({ number, title, summary, content }) => ({
    number,
    title,
    summary,
    content,
  })),
  questions: pythonInterviewQuestions.map(({ number, title, content }) => ({
    number,
    question: title,
    answer: content,
  })),
};
