import type { CourseModule } from "./courseModuleTypes";

/* eslint-disable no-useless-escape */
export const pythonModules: CourseModule[] = [
  {
    id: "py-m1",
    number: 1,
    title: "Python Basics, Setup, Syntax, Variables & Data Types",
    emoji: "🐍",
    summary:
      "Install Python, understand syntax and indentation, and master variables, data types, casting and I/O.",
    content: `## Module 1 – Python Basics

Understand what Python is, how to install and run it, and how to work with variables, data types, casting, comments and I/O.

---

### 1. Introduction to Python

**Definition:** Python is a high-level, interpreted programming language known for its clear syntax, readability, and wide use in web development, automation, data science, scripting, artificial intelligence, and general-purpose programming.

**Why Python is popular**
- Easy to read and write.
- Great for beginners.
- Large standard library.
- Huge ecosystem of third-party packages.
- Useful in many domains.

**Example use cases**
- Building websites
- Data analysis
- Automation scripts
- Machine learning
- File processing

---

### 2. Installing Python and Running Code

Python can be installed from the official Python website. Once installed, you can run code in the interactive shell, \`.py\` script files, notebooks, or IDEs such as VS Code or PyCharm.

Running a script:

\`\`\`bash
python hello.py
\`\`\`

Example file:

\`\`\`python
print("Hello, World!")
\`\`\`

---

### 3. Hello World

\`\`\`python
print("Hello, World!")
\`\`\`

**Explanation**
- \`print()\` displays output on the screen.
- The text inside quotes is a string.
- This is the simplest Python program.

---

### 4. Syntax and Indentation

Python uses indentation to define code blocks instead of braces.

\`\`\`python
if 5 > 2:
    print("Five is greater than two")
\`\`\`

- The colon \`:\` starts a block.
- The indented line belongs to that block.
- Indentation is **mandatory** in Python.
- Do not mix tabs and spaces in the same block.

---

### 5. Variables

**Definition:** A variable is a named container used to store a value.

\`\`\`python
age = 18
name = "John"
print(name)
\`\`\`

- \`age\` stores an integer.
- \`name\` stores a string.
- Python does not require explicit type declarations.

**Variable naming rules**

| Valid       | Invalid   |
|-------------|-----------|
| \`age\`       | \`1age\`    |
| \`my_name\`   | \`my-name\` |
| \`total1\`    | \`class\`   |
| \`is_active\` |           |

Use meaningful names, prefer lowercase with underscores, and avoid reserved words.

---

### 6. Basic Data Types

Python has several built-in types.

| Type   | Meaning                          |
|--------|----------------------------------|
| str    | text                             |
| int    | integer                          |
| float  | decimal number                   |
| complex| complex number                   |
| bool   | true / false                     |
| list   | ordered, mutable collection      |
| tuple  | ordered, immutable collection    |
| set    | unordered unique collection      |
| dict   | key-value mapping                |
| range  | numeric sequence                 |

---

### 7. Strings, Numbers, Booleans

\`\`\`python
hello = "Hello World"
multi_string = """Multiline
Lorem ipsum dolor sit amet,
consectetur adipiscing elit"""

x = 1          # int
y = 2.8        # float
z = 1j         # complex

my_bool = True
print(bool(0))  # False
print(bool(1))  # True
\`\`\`

---

### 8. Type Checking and Casting

\`\`\`python
x = 1
print(type(x))       # <class 'int'>

x = int("3")
y = float("4.2")
z = str(2)
\`\`\`

- Type checking helps you understand what kind of value a variable contains.
- Casting converts one data type into another.

---

### 9. Comments

\`\`\`python
# This is a single-line comment
print("Hello World")  # inline comment

"""
This is a multi-line comment
used for documentation.
"""
\`\`\`

---

### 10. Input and Output

\`\`\`python
name = input("Enter your name: ")
print("Hello,", name)
\`\`\`

- \`input()\` waits for user input.
- The returned value is always a **string**.

---

### 11. Arithmetic Operations

\`\`\`python
result = 10 + 30    # 40
result = 40 - 10    # 30
result = 50 * 5     # 250
result = 16 / 4     # 4.0 (floating-point division)
result = 16 // 4    # 4   (floor division)
result = 25 % 2     # 1   (remainder)
result = 5 ** 3     # 125 (exponent)
\`\`\`

Compound assignment:

\`\`\`python
counter = 0
counter += 10
message = "Part 1."
message += "Part 2."
\`\`\`

---

### 12. Formatted Output

\`\`\`python
name = "John"
age = 23

# %-style
print("%s is %d years old." % (name, age))

# .format()
print("My name is {}, I'm {}".format(name, age))

# f-strings (preferred)
print(f"My name is {name}, I'm {age}")
num = 10
print(f"{num} + 10 = {num + 10}")
\`\`\`

---

### Module Recap

- What Python is and why it is used.
- How to write and run a simple Python program.
- How indentation controls structure.
- How variables, data types and casting work.
- How to print output and accept input.
- How basic arithmetic and formatting work.
`,
    quiz: [
      {
        q: "Which of these is a valid Python variable name?",
        options: ["1age", "my-name", "my_name", "class"],
        answer: 2,
        explanation: "Variable names must start with a letter or underscore and cannot use reserved words or hyphens.",
      },
      {
        q: "What is the output of `print(16 // 4)`?",
        options: ["4.0", "4", "0.25", "Error"],
        answer: 1,
        explanation: "`//` is floor division; it returns the integer quotient.",
      },
      {
        q: "How do you check the type of `x = 10`?",
        options: ["typeof(x)", "type(x)", "x.type()", "print.type(x)"],
        answer: 1,
        explanation: "`type(x)` returns the class of the value stored in x.",
      },
    ],
    drill: [
      "Install Python and run `python --version` in your terminal.",
      "Write a program that prints your name and age.",
      "Declare an int, float, string and bool and print each type.",
      "Read a number with `input()`, cast it to int and print its square.",
      "Rewrite an `%s`-style print statement using an f-string.",
    ],
  },
  {
    id: "py-m2",
    number: 2,
    title: "Strings, Lists, Tuples, Sets & Dictionaries",
    emoji: "🧩",
    summary: "Text handling and Python's core collections — the building blocks of every program.",
    content: `## Module 2 – Strings & Collections

Master strings, slicing, formatting, lists, tuples, sets and dictionaries — the workhorse data types of Python.

---

### 1. Strings

A string is a sequence of characters in single, double, or triple quotes.

\`\`\`python
hello = "Hello World"
multi = """Multiline
strings"""
\`\`\`

**Indexing**

\`\`\`python
hello = "Hello, World"
print(hello[1])    # e
print(hello[-1])   # d
\`\`\`

**Slicing**

\`\`\`python
msg = "Hello, World!"
print(msg[2:5])    # llo
print(msg[:4])     # Hell
print(msg[-5:-1])  # orld
print(msg[::-1])   # reversed
\`\`\`

**Length, concatenation and repetition**

\`\`\`python
print(len("Hello, World!"))   # 13
print("spam" + "egg")          # spamegg
print("===+" * 4)              # ===+===+===+===+
\`\`\`

**Membership**

\`\`\`python
print("spam" in "I saw spamalot!")     # True
print("spam" not in "The Holy Grail")  # True
\`\`\`

**Formatting recap**

\`\`\`python
name = "John"; age = 23
print("%s is %d years old." % (name, age))
print("My name is {}, I'm {}".format(name, age))
print(f"Hello, {name}")
\`\`\`

**Handy string methods**

\`\`\`python
text = "Hello, World!"
print(text.lower())        # hello, world!
print(text.upper())        # HELLO, WORLD!
print(text.replace(",", ";"))
print(text.split(","))
print("-".join(["a", "b", "c"]))
print(text.startswith("Hel"), text.endswith("!"))
\`\`\`

Strings are **immutable** — methods return new strings.

---

### 2. Lists

An **ordered, mutable** collection of items.

\`\`\`python
mylist = []
mylist.append(1)
mylist.append(2)
print(mylist)              # [1, 2]

fruits = ["apple", "banana", "cherry"]
print(fruits[0])           # apple
fruits[0] = "mango"        # mutate
\`\`\`

**Append vs extend**

\`\`\`python
odd = [1, 3, 5]
odd.append(7)              # [1, 3, 5, 7]
odd.extend([9, 11])        # [1, 3, 5, 7, 9, 11]
\`\`\`

**Slicing, remove, sort, count**

\`\`\`python
a = ['spam', 'egg', 'bacon', 'tomato', 'ham']
print(a[2:5])             # ['bacon', 'tomato', 'ham']
print(a[::-1])            # reversed

li = ['bread', 'butter', 'milk']
li.pop()                  # removes 'milk'
del li[0]                 # removes 'bread'

nums = [3, 1, 3, 2, 5]
nums.sort();     print(nums)    # [1, 2, 3, 3, 5]
nums.reverse();  print(nums)    # [5, 3, 3, 2, 1]
print(nums.count(3))            # 2
\`\`\`

---

### 3. Tuples

Ordered but **immutable**. Great for fixed records or return values.

\`\`\`python
point = (10, 20)
print(point[0], point[1])
# point[0] = 99  -> TypeError
\`\`\`

Tuples support indexing/slicing but not mutation.

---

### 4. Sets

Unordered collection of **unique** items.

\`\`\`python
nums = {1, 2, 2, 3, 4, 4}
print(nums)                # {1, 2, 3, 4}

a = {1, 2, 3}
b = {3, 4, 5}
print(a | b)               # union
print(a & b)               # intersection
print(a - b)               # difference
\`\`\`

Use \`frozenset(...)\` for an immutable set.

---

### 5. Dictionaries

Key-value pairs — the go-to type for labeled data and fast lookup.

\`\`\`python
student = {"name": "Alice", "age": 20, "grade": "A"}
print(student["name"])     # Alice
print(student.keys())
print(student.values())

student.update({"city": "Delhi"})
print(student["city"])
\`\`\`

---

### 6. Comparison Table

| Type       | Ordered | Mutable | Unique |
|------------|---------|---------|--------|
| list       | Yes     | Yes     | No     |
| tuple      | Yes     | No      | No     |
| set        | No      | Yes     | Yes    |
| dictionary | Yes     | Yes     | Keys   |

---

### Module Recap

You can now store text and structured data with the right container for the job, mutate it safely, and format text cleanly using f-strings.
`,
    quiz: [
      {
        q: "Which collection stores unique items with no order?",
        options: ["list", "tuple", "set", "dict"],
        answer: 2,
        explanation: "Sets are unordered collections of unique items.",
      },
      {
        q: "What does `msg[::-1]` do?",
        options: ["Copies the string", "Removes last char", "Reverses the string", "Raises error"],
        answer: 2,
        explanation: "The slice with step -1 walks the sequence in reverse.",
      },
      {
        q: "How do you add a key-value pair to a dictionary `d`?",
        options: ["d.append(...)", "d.push(...)", "d[k] = v", "d.add(k, v)"],
        answer: 2,
        explanation: "Assigning to a new key creates it; `update()` also works.",
      },
    ],
    drill: [
      "Create a string and print its length, upper case, and reverse.",
      "Build a list of five fruits, sort it, then reverse it.",
      "Create a tuple of (x, y) coordinates and try mutating it (observe the error).",
      "Create a set with duplicate numbers and print the deduplicated result.",
      "Build a student dictionary and add a new key using `update()`.",
    ],
  },
  {
    id: "py-m3",
    number: 3,
    title: "Control Flow, Conditions & Loops",
    emoji: "🔀",
    summary: "Make decisions and repeat work with if/elif/else, for/while, and loop-control keywords.",
    content: `## Module 3 – Control Flow

Give your programs logic and repetition with booleans, conditions and loops.

---

### 1. Booleans and Operators

\`\`\`python
print(bool(0))     # False
print(bool(1))     # True

x = 5
print(x < 10 and x > 1)   # True
print(x < 4 or x == 5)    # True
print(not (x == 5))       # False
\`\`\`

Comparison operators: \`==\`, \`!=\`, \`>\`, \`<\`, \`>=\`, \`<=\`.

---

### 2. if / elif / else

\`\`\`python
num = 5

if num > 10:
    print("bigger than 10")
elif num < 10:
    print("smaller than 10")
else:
    print("exactly 10")
\`\`\`

**One-line conditional expression**

\`\`\`python
a, b = 330, 200
r = "a" if a > b else "b"
print(r)
\`\`\`

**\`pass\`** — a do-nothing placeholder:

\`\`\`python
if True:
    pass
\`\`\`

---

### 3. while Loops

\`\`\`python
x = 0
while x < 4:
    print(x)
    x += 1
\`\`\`

Always ensure the loop condition eventually becomes false — otherwise you have an **infinite loop**.

---

### 4. for Loops & range()

\`\`\`python
primes = [2, 3, 5, 7]
for p in primes:
    print(p)

for i in range(4):        # 0 1 2 3
    print(i)

for i in range(4, 10, 2): # 4 6 8
    print(i)
\`\`\`

---

### 5. enumerate() and zip()

\`\`\`python
animals = ["dog", "cat", "mouse"]
for i, a in enumerate(animals):
    print(i, a)

words = ["Mon", "Tue", "Wed"]
nums  = [1, 2, 3]
for w, n in zip(words, nums):
    print(f"{n}:{w}")
\`\`\`

---

### 6. break, continue, else

\`\`\`python
for item in range(6):
    if item == 3:
        break
    print(item)
# 0 1 2

for i in range(3, 8):
    if i == 5:
        continue
    print(i * 10)

for item in range(6):
    if item == 3:
        break
    print(item)
else:
    print("Finally finished!")   # runs only if loop didn't break
\`\`\`

---

### 7. Practical Snippets

**Even numbers**

\`\`\`python
for i in range(10):
    if i % 2 == 0:
        print(i)
\`\`\`

**Grade check**

\`\`\`python
score = 85
if score >= 90:
    print("Excellent")
elif score >= 80:
    print("Very Good")
elif score >= 70:
    print("Good")
else:
    print("Needs Improvement")
\`\`\`

**Menu loop**

\`\`\`python
while True:
    choice = input("Enter q to quit: ")
    if choice == "q":
        break
    print("You entered:", choice)
\`\`\`

---

### Best Practices

- Prefer \`elif\` over deeply nested \`if\` blocks.
- Use \`for\` when the number of iterations is known, \`while\` when it depends on a condition.
- Always update loop counters and provide a clear exit path.
`,
    quiz: [
      {
        q: "Which keyword skips the rest of a loop iteration and moves on to the next?",
        options: ["pass", "break", "continue", "skip"],
        answer: 2,
        explanation: "`continue` jumps to the next iteration; `break` exits the loop entirely.",
      },
      {
        q: "What does `range(4, 10, 2)` produce?",
        options: ["[4,5,6,7,8,9]", "[4,6,8]", "[4,6,8,10]", "[2,4,6,8]"],
        answer: 1,
        explanation: "Start 4, stop before 10, step 2 → 4, 6, 8.",
      },
      {
        q: "Which loop runs its body at least once, even if the condition is false?",
        options: ["for", "while", "do-while", "Python has none"],
        answer: 3,
        explanation: "Python does not have a `do-while` construct — you have to simulate it.",
      },
    ],
    drill: [
      "Classify a number as positive, negative, or zero with if/elif/else.",
      "Print numbers 1 to 10 using a `for` loop and `range()`.",
      "Print only odd numbers between 1 and 20.",
      "Use `enumerate()` on a list of fruits.",
      "Use `zip()` to iterate two lists in parallel and print pairs.",
    ],
  },
  {
    id: "py-m4",
    number: 4,
    title: "Functions, Modules & Advanced Concepts",
    emoji: "🧠",
    summary: "Reusable code with functions, default arguments, *args/**kwargs, lambda, scope, and modules.",
    content: `## Module 4 – Functions & Modules

Organise your code into reusable blocks and tap into Python's massive standard library.

---

### 1. Defining and Calling Functions

\`\`\`python
def hello_world():
    print("Hello, World!")

hello_world()
\`\`\`

**Return values**

\`\`\`python
def add(x, y):
    return x + y

result = add(5, 6)
print(result)   # 11
\`\`\`

---

### 2. Parameters & Arguments

\`\`\`python
def greet(name):
    print("Hello,", name)

greet("Tom")

def introduce(name, age):
    print(f"My name is {name} and I am {age} years old.")

introduce("John", 23)
\`\`\`

---

### 3. Default Arguments

\`\`\`python
def add(x, y=10):
    return x + y

print(add(5))       # 15
print(add(5, 20))   # 25
\`\`\`

---

### 4. Returning Multiple Values

\`\`\`python
def swap(x, y):
    return y, x

a, b = 1, 2
a, b = swap(a, b)
print(a, b)   # 2 1
\`\`\`

---

### 5. *args and **kwargs

\`\`\`python
def varargs(*args):
    return args

print(varargs(1, 2, 3))          # (1, 2, 3)

def kw(**kwargs):
    return kwargs

print(kw(big="foot", loch="ness"))
# {'big': 'foot', 'loch': 'ness'}

def demo(*args, **kwargs):
    print(args)
    print(kwargs)

demo(1, 2, 3, name="Alice", age=20)
\`\`\`

---

### 6. Lambda (anonymous functions)

\`\`\`python
square = lambda x: x * x
print(square(5))            # 25

add = lambda x, y: x + y
print(add(4, 6))            # 10

print((lambda x: x > 2)(3)) # True
\`\`\`

Keep lambdas short — reach for \`def\` when logic grows.

---

### 7. Scope & Namespaces

\`\`\`python
x = "global"

def my_func():
    x = "local"
    print(x)

my_func()   # local
print(x)    # global
\`\`\`

Use \`global\` to modify a global from inside a function (sparingly):

\`\`\`python
x = 10

def change():
    global x
    x = 20

change()
print(x)   # 20
\`\`\`

---

### 8. Modules

A module is a file of Python code. Import to reuse.

\`\`\`python
import math
print(math.sqrt(16))    # 4.0

from math import ceil, floor
print(ceil(3.7))        # 4
print(floor(3.7))       # 3

import math as m
print(m.pi)
\`\`\`

Use \`dir(math)\` to see what a module provides.

---

### 9. Function Design Best Practices

- Give functions clear, descriptive names.
- Keep each function focused on **one task**.
- Prefer parameters over hardcoded values.
- Return results instead of relying on side-effects when possible.
- Avoid very long functions — split them up.

---

### 10. Common Patterns

\`\`\`python
def greet():                 # print-only
    print("Hello!")

def double(n):               # input → output
    return n * 2

def is_even(n):              # validation
    return n % 2 == 0
\`\`\`

---

### Module Recap

You can now define reusable functions, work with variable-length arguments, use lambdas, understand scope, and pull in modules like \`math\` from the standard library.
`,
    quiz: [
      {
        q: "What does `*args` collect inside a function?",
        options: ["Keyword arguments as a dict", "Positional arguments as a tuple", "Only integers", "Nothing"],
        answer: 1,
        explanation: "`*args` gathers extra positional arguments into a tuple; `**kwargs` gathers keyword args into a dict.",
      },
      {
        q: "Which keyword lets you modify a global variable inside a function?",
        options: ["nonlocal", "global", "extern", "outer"],
        answer: 1,
        explanation: "`global x` tells Python to bind assignments to the module-level `x` instead of a new local.",
      },
      {
        q: "Which import gives you only the `sqrt` function from `math`?",
        options: ["import math.sqrt", "from math import sqrt", "import sqrt from math", "get sqrt from math"],
        answer: 1,
        explanation: "`from module import name` brings only that name into the current namespace.",
      },
    ],
    drill: [
      "Write a function that returns the larger of two numbers.",
      "Write a function that uses a default argument.",
      "Use `*args` to sum any number of arguments.",
      "Use `**kwargs` to print student details.",
      "Create a lambda that squares a number and call it three times.",
      "Import `math` and use `sqrt`, `ceil`, and `floor`.",
    ],
  },
  {
    id: "py-m5",
    number: 5,
    title: "File Handling, Exceptions & Generators",
    emoji: "📂",
    summary: "Read/write files, handle errors gracefully, and generate values lazily.",
    content: `## Module 5 – Files, Errors & Generators

Work with the outside world safely — files, error handling, and memory-efficient iteration.

---

### 1. Reading and Writing Files

\`\`\`python
# Write
with open("notes.txt", "w") as f:
    f.write("Hello file!\\n")

# Append
with open("notes.txt", "a") as f:
    f.write("Another line\\n")

# Read
with open("notes.txt", "r") as f:
    contents = f.read()
    print(contents)

# Read line by line
with open("notes.txt") as f:
    for line in f:
        print(line.rstrip())
\`\`\`

Common modes: \`r\` (read), \`w\` (write, truncates), \`a\` (append), \`b\` (binary), \`x\` (create-new).

---

### 2. Exception Handling

\`\`\`python
try:
    n = int(input("Number: "))
    print(10 / n)
except ValueError:
    print("Not a number")
except ZeroDivisionError:
    print("Cannot divide by zero")
else:
    print("Success")
finally:
    print("Runs no matter what")
\`\`\`

**Raising custom errors**

\`\`\`python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("Insufficient funds")
    return balance - amount
\`\`\`

---

### 3. Deleting Files

\`\`\`python
import os
if os.path.exists("notes.txt"):
    os.remove("notes.txt")
\`\`\`

---

### 4. Generators (Lazy Evaluation)

Generators produce values one at a time using \`yield\`.

\`\`\`python
def counter(n):
    i = 0
    while i < n:
        yield i
        i += 1

for x in counter(5):
    print(x)     # 0 1 2 3 4
\`\`\`

Generators use **very little memory** — great for streams and large datasets.

---

### 5. Practical Pattern: Parse a File Safely

\`\`\`python
def read_numbers(path):
    with open(path) as f:
        for line in f:
            try:
                yield int(line.strip())
            except ValueError:
                continue

for n in read_numbers("data.txt"):
    print(n)
\`\`\`

Combines file I/O, exceptions, and generators — a common real-world combo.
`,
    quiz: [
      {
        q: "Which block always runs, even if an exception was raised?",
        options: ["try", "except", "else", "finally"],
        answer: 3,
        explanation: "`finally` runs regardless of whether an exception occurred.",
      },
      {
        q: "What keyword turns a function into a generator?",
        options: ["return", "yield", "async", "def"],
        answer: 1,
        explanation: "`yield` pauses the function and produces a value each time next() is called.",
      },
      {
        q: "Which file mode truncates the file to zero length?",
        options: ["r", "a", "w", "x"],
        answer: 2,
        explanation: "`w` opens for writing and truncates; use `a` to append.",
      },
    ],
    drill: [
      "Write a file called `notes.txt`, then read and print it.",
      "Wrap `int(input())` in try/except to catch a ValueError.",
      "Add an `else` and a `finally` block to a try/except.",
      "Write and use a generator that yields the first N squares.",
      "Combine `os.path.exists` and `os.remove` to clean up a file.",
    ],
  },
  {
    id: "py-m6",
    number: 6,
    title: "Classes, Objects, Inheritance & Advanced Python",
    emoji: "🏗️",
    summary: "OOP in Python — classes, inheritance, polymorphism, and advanced data structures.",
    content: `## Module 6 – Object-Oriented Python

Model real-world entities with classes and objects, and reuse behaviour with inheritance.

---

### 1. Classes and Objects

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age  = age

    def bark(self):
        print(f"{self.name} says woof!")

d = Dog("Rex", 3)
d.bark()          # Rex says woof!
\`\`\`

- \`__init__\` is the constructor.
- \`self\` refers to the current instance.
- Attributes assigned on \`self\` are per-object.

---

### 2. Class vs Instance Variables

\`\`\`python
class Dog:
    species = "Canis familiaris"   # class variable (shared)

    def __init__(self, name):
        self.name = name           # instance variable (per object)
\`\`\`

---

### 3. \`__repr__\` for Nice Printing

\`\`\`python
class Point:
    def __init__(self, x, y):
        self.x, self.y = x, y

    def __repr__(self):
        return f"Point({self.x}, {self.y})"

print(Point(1, 2))    # Point(1, 2)
\`\`\`

---

### 4. Inheritance

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name

    def speak(self):
        print(f"{self.name} makes a sound")

class Cat(Animal):
    def speak(self):                # overriding
        print(f"{self.name} says meow")

c = Cat("Whiskers")
c.speak()   # Whiskers says meow
\`\`\`

**\`super()\`**

\`\`\`python
class Cat(Animal):
    def __init__(self, name, color):
        super().__init__(name)
        self.color = color
\`\`\`

---

### 5. Polymorphism

\`\`\`python
for a in [Cat("Kit"), Animal("Fido")]:
    a.speak()
\`\`\`

Different objects respond to the same interface in their own way.

---

### 6. Custom Exceptions

\`\`\`python
class InsufficientFunds(Exception):
    pass

def withdraw(balance, amt):
    if amt > balance:
        raise InsufficientFunds("Not enough money")
    return balance - amt
\`\`\`

---

### 7. Advanced Data Structures

**heapq (min-heap)**

\`\`\`python
import heapq
h = []
heapq.heappush(h, 3)
heapq.heappush(h, 1)
heapq.heappush(h, 2)
print(heapq.heappop(h))   # 1
\`\`\`

**collections.deque (double-ended queue)**

\`\`\`python
from collections import deque
q = deque([1, 2, 3])
q.appendleft(0)
q.append(4)
print(q)                  # deque([0, 1, 2, 3, 4])
\`\`\`

---

### Module Recap

You can now design classes, inherit and override behaviour, define custom exceptions, and reach for advanced containers like heaps and deques when performance matters.
`,
    quiz: [
      {
        q: "Which method initialises a new object?",
        options: ["__new__", "__init__", "__start__", "constructor"],
        answer: 1,
        explanation: "`__init__` is Python's constructor for instance initialisation.",
      },
      {
        q: "What does `super().__init__(...)` do?",
        options: [
          "Deletes the parent class",
          "Calls the parent class initializer",
          "Creates a new instance",
          "Overrides a method",
        ],
        answer: 1,
        explanation: "`super()` gives access to methods on the parent class — commonly used to run its `__init__`.",
      },
      {
        q: "Which module provides an efficient min-heap?",
        options: ["queue", "heapq", "priority", "bisect"],
        answer: 1,
        explanation: "`heapq` implements a min-heap on top of a regular list.",
      },
    ],
    drill: [
      "Create a `Person` class with name/age and a greet() method.",
      "Add a subclass `Employee` that adds a `salary` attribute and overrides greet().",
      "Implement `__repr__` on your class for nicer prints.",
      "Define a custom exception and raise it from a function.",
      "Use `heapq` to sort five numbers in ascending order via a min-heap.",
      "Use `collections.deque` to add items at both ends and print the result.",
    ],
  },
];
