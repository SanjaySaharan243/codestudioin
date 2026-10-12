import type { TechDepthCourseData } from "./types";

// Edit lesson Markdown and interview answers below. Code uses fenced language blocks.
export const pythonCourse: TechDepthCourseData = {
  slug: "python",
  name: "Python",
  category: "Programming languages",
  introduction: `Python Programming: From Core Concepts to Interview Mastery  
Python is a high-level, dynamically typed, interpreted language known for readable syntax, powerful built-in data structures, and a large standard library. For placement preparation, Python is especially valuable because it supports both beginner-friendly learning and advanced concepts such as object references, mutability, closures, decorators, generators, context managers, OOP, and concurrency.  
This TechDepth sheet should not be positioned as “basic Python syntax.” It should be positioned as:  
Python TechDepth: Understand how Python objects, memory, functions, OOP, iterators, and concurrency actually work—and defend every Python skill on your resume.  
\`\`\`text
Level: Beginner → Advanced
Core modules: 18
Interview questions: 50
Code examples: 50+
Practice quizzes: 5
Estimated deep-learning time: 16–22 hours
\`\`\`
\`\`\`text
[Start Learning]   [Quick Revision]   [Practice Interview]
Learning outcomes
After completing this module, a student should be able to:
Explain Python’s execution model, dynamic typing, and object references.
Differentiate mutable and immutable objects correctly.
Explain shallow copy, deep copy, identity, equality, and reference behavior.
Use lists, tuples, dictionaries, sets, strings, comprehensions, and slicing confidently.
Write functions using default arguments, keyword arguments, *args, **kwargs, closures, and decorators.
Explain iterators, generators, yield, lazy evaluation, and memory efficiency.
Use classes, inheritance, polymorphism, dunder methods, properties, dataclasses, and metaclasses.
Handle exceptions safely with try, except, else, finally, custom exceptions, and context managers.
Explain Python memory management, garbage collection, and the GIL.
Use modules, packages, virtual environments, file handling, and standard-library tools.
Explain async programming, threading, multiprocessing, and when each is appropriate.
Build and explain Python projects such as automation tools, APIs, data-analysis scripts, and CLI applications.
\`\`\`

Learning map  
\`\`\`text
Python Fundamentals
   ↓
Variables, Objects and References
   ↓
Data Types and Built-in Data Structures
   ↓
Strings and Formatting
   ↓
Control Flow and Comprehensions
   ↓
Functions, Scope and Closures
   ↓
Decorators and Functional Tools
   ↓
Iterators and Generators
   ↓
OOP in Python
   ↓
Dunder Methods and Dataclasses
   ↓
Exception Handling and Context Managers
   ↓
Modules, Packages and Environments
   ↓
File Handling and JSON
   ↓
Memory Management and GIL
   ↓
Concurrency: Threads, Multiprocessing, Async
   ↓
Common Bugs and Interview Practice
\`\`\``,
  revision: `Python quick revision sheet  
Mutable versus immutable  
Type  
Mutable?  
int  
No  
float  
No  
bool  
No  
str  
No  
tuple  
No  
frozenset  
No  
bytes  
No  
list  
Yes  
dict  
Yes  
set  
Yes  
bytearray  
Yes  

Data structure selection  
Need  
Best structure  
Ordered collection with duplicates  
list  
Fixed record  
tuple  
Key-value lookup  
dict  
Unique values  
set  
Fast membership checking  
set  
Ordered dictionary behavior  
dict in modern Python  
Immutable key-value mapping  
MappingProxyType or custom design  
Efficient lazy sequence  
generator  

Function parameter types  
Syntax  
Meaning  
def f(a)  
Required positional parameter  
def f(a=10)  
Default parameter  
def f(*args)  
Variable positional arguments  
def f(**kwargs)  
Variable keyword arguments  
def f(*, a)  
Keyword-only parameter  
def f(a, /)  
Positional-only parameter  

Comprehensions  
\`\`\`python
squares = [x ** 2 for x in range(10)]
even_squares = [x ** 2 for x in range(10) if x % 2 == 0]
square_map = {x: x ** 2 for x in range(5)}
unique_lengths = {len(word) for word in words}
lazy_squares = (x ** 2 for x in range(10))
\`\`\`
OOP essentials  
Concept  
Python syntax  
Constructor  
__init__  
String representation  
__str__, __repr__  
Equality  
__eq__  
Length  
__len__  
Index access  
__getitem__  
Callable object  
__call__  
Context manager  
__enter__, __exit__  
Property  
@property  
Static method  
@staticmethod  
Class method  
@classmethod  
Abstract method  
@abstractmethod  `,
  resources: `Premium feature: Python Resume Readiness Checklist  
Level 1: Basic familiarity  
You can write:  
\`\`\`text
Python — Familiar
If you can:
Use variables, operators, conditions, and loops.
Work with strings, lists, dictionaries, and tuples.
Write functions.
Read and write files.
Solve beginner-level coding problems.
Level 2: Working knowledge
You can write:
\`\`\`
\`\`\`text
Python — Working knowledge
If you can also:
Use list, dictionary, and set comprehensions.
Use *args, **kwargs, default arguments, and keyword arguments.
Explain mutable versus immutable objects.
Use classes, inheritance, and basic OOP.
Handle exceptions properly.
Use modules and virtual environments.
Work with JSON, CSV, and common standard-library modules.
Level 3: Resume-ready
You can write:
\`\`\`
\`\`\`text
Python — Proficient
If you can also:
Explain references, identity, shallow copy, and deep copy.
Write decorators and closures.
Use generators and iterators.
Use properties, dunder methods, and dataclasses.
Explain Python memory management and the GIL.
Use threading, multiprocessing, or asyncio appropriately.
Build and explain a meaningful Python project.
Level 4: Interview-validated
Mark Python as interview-validated only when you can:
Score 70% or higher on the Python TechDepth quiz.
Explain mutability, references, closures, decorators, and generators clearly.
Solve 3–5 medium-level Python coding questions.
Explain OOP, exception handling, and concurrency choices.
Defend your Python project in a mock interview.
\`\`\`

Premium feature: Common Python traps  
Trap 1: Mutable default argument  
\`\`\`python
def add_item(item, items=[]):
    items.append(item)
\`\`\`
Correct:  
\`\`\`python
def add_item(item, items=None):
    if items is None:
        items = []
\`\`\`
Trap 2: Confusing is with ==  
\`\`\`python
if value == None:
    pass
\`\`\`
Preferred:  
\`\`\`python
if value is None:
    pass
\`\`\`
Trap 3: Modifying a list while iterating  
\`\`\`python
numbers = [1, 2, 3, 4]

for number in numbers:
    if number % 2 == 0:
        numbers.remove(number)
\`\`\`
This can skip elements.  
Correct:  
\`\`\`python
numbers = [number for number in numbers if number % 2 != 0]
\`\`\`
Trap 4: Copying nested structures incorrectly  
\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
\`\`\`
Use copy.deepcopy() when nested objects must also be independent.  
Trap 5: Using except: broadly  
\`\`\`python
try:
    risky()
except:
    pass
\`\`\`
This hides errors. Catch specific exceptions.  
Trap 6: Not closing files manually  
Instead of:  
\`\`\`python
file = open("data.txt")
file.read()
file.close()
\`\`\`
Use:  
\`\`\`python
with open("data.txt") as file:
    file.read()
\`\`\`
Trap 7: Assuming Python threads give CPU parallelism  
In CPython, threads are useful mainly for I/O-bound work. For CPU-bound work, consider multiprocessing or optimized native libraries.  
Trap 8: Using asyncio for CPU-heavy work  
\`\`\`python
await heavy_cpu_task()
\`\`\`
This does not make CPU-heavy work parallel by itself. Use multiprocessing or a worker pool for CPU-bound tasks.  

Premium feature: Python project ideas  
Project  
Concepts used  
Difficulty  
Expense Tracker CLI  
Files, dictionaries, functions, CSV  
Beginner  
Password Generator  
Random, strings, CLI, validation  
Beginner  
To-Do App  
JSON, file handling, CRUD operations  
Beginner  
Web Scraper  
Requests, BeautifulSoup, error handling  
Intermediate  
Resume Skill Extractor  
Regex, file parsing, dictionaries  
Intermediate  
Telegram/WhatsApp Automation  
APIs, environment variables, scheduling  
Intermediate  
Expense Analytics Dashboard  
Pandas, Matplotlib, CSV  
Intermediate  
URL Shortener API  
Flask/FastAPI, database, validation  
Intermediate  
AI Resume Reviewer  
File parsing, API calls, prompt engineering  
Advanced  
Async Web Crawler  
Asyncio, queues, rate limiting  
Advanced  

Best first project: Expense Tracker CLI  
Features  
\`\`\`text
Add expense
View expenses
Filter by category
Calculate monthly total
Export to CSV
Delete expense
Concepts demonstrated
\`\`\`
\`\`\`text
Functions
Dictionaries
Lists
File handling
CSV
Exception handling
Input validation
Modular code
Resume bullet
Built a Python CLI Expense Tracker with CSV persistence, category-wise filtering, monthly summaries, input validation, and modular file-based data storage.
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
1. Python fundamentals and execution model
2. Variables, references, mutability and copying
3. Lists, tuples, dictionaries, sets and strings
4. Control flow and comprehensions
5. Functions, scope, closures and decorators
6. Iterators and generators
7. OOP, dunder methods and dataclasses
8. Exceptions and context managers
9. Modules, packages, files and JSON
10. Memory management and GIL
11. Concurrency: threading, multiprocessing and asyncio
12. 50 interview questions
13. Quizzes and mock interview
14. Project guide
\`\`\``,
  modules: [
    {
      number: 1,
      title: "Python fundamentals",
      summary: "Python fundamentals",
      content: `What is Python?  
Python is a high-level, general-purpose programming language that emphasizes readability and rapid development. It supports multiple programming styles, including procedural, object-oriented, and functional programming.  
Python is commonly used in:  
Web development.  
Automation and scripting.  
Data analysis.  
Machine learning.  
AI and generative AI.  
Backend APIs.  
Testing.  
DevOps and cloud automation.  
Scientific computing.  
Desktop tools and CLI applications.  
Running Python  
Create a file:  
\`\`\`python
\`\`\`
# main.py  
print("Hello, CodeStudio!")  
Run:  
\`\`\`bash
python main.py
\`\`\`
Or:  
\`\`\`bash
python3 main.py
\`\`\`
Interactive mode  
\`\`\`bash
\`\`\`
\`\`\`python
\`\`\`
\`\`\`python
\`\`\`
>>> 2 + 3  
5  
>>> name = "Sanjay"  
>>> name.upper()  
'SANJAY'  
Basic program  
\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"


if __name__ == "__main__":
    print(greet("Sanjay"))
\`\`\`
Output:  
\`\`\`text
Hello, Sanjay!
Why if __name__ == "__main__":
When Python runs a file directly, the special variable __name__ is set to "__main__".
When the same file is imported as a module, __name__ becomes the module name.
\`\`\`
\`\`\`python
\`\`\`
# utils.py  
def helper():  
    print("Helper function")  


if __name__ == "__main__":  
    print("Running utils.py directly")  
\`\`\`python
import utils

utils.helper()
\`\`\`
The line:  
\`\`\`text
Running utils.py directly
does not print because utils.py was imported, not executed directly.
\`\`\``,
    },
    {
      number: 2,
      title: "Variables, objects, and references",
      summary: "Variables, objects, and references",
      content: `Python variables are references  
In Python, a variable is a name bound to an object. It does not “contain” the object directly.  
\`\`\`python
number = 10
\`\`\`
Here, number refers to an integer object with value 10.  
\`\`\`python
a = [1, 2, 3]
b = a
\`\`\`
Both a and b refer to the same list object.  
\`\`\`python
b.append(4)

print(a)  # [1, 2, 3, 4]
print(b)  # [1, 2, 3, 4]
\`\`\`
id(), is, and ==  
Tool  
Meaning  
id(object)  
Returns the object’s identity  
is  
Checks identity: whether two names refer to the same object  
==  
Checks equality: whether values are considered equal  

\`\`\`python
a = [1, 2, 3]
b = [1, 2, 3]

print(a == b)   # True: values are equal
print(a is b)   # False: different objects
\`\`\`
\`\`\`python
c = a

print(c is a)   # True: same object
\`\`\`
Mutable versus immutable objects  
Python objects are either mutable or immutable.  
Mutable objects  
Immutable objects  
list  
int  
dict  
float  
set  
bool  
bytearray  
str  
User-defined class instances, generally  
tuple  


frozenset  


bytes  

Python’s data model defines mutable objects as objects whose value can change after creation, while immutable objects cannot change once created. Numbers, strings, and tuples are immutable; dictionaries and lists are mutable.docs.python  
Mutable example  
\`\`\`python
numbers = [1, 2, 3]
numbers.append(4)

print(numbers)  # [1, 2, 3, 4]
\`\`\`
Immutable example  
\`\`\`python
name = "Code"
name += "Studio"

print(name)  # CodeStudio
\`\`\`
This does not modify the original string. It creates a new string object and rebinds name to it.  
Mutable default argument trap  
This is one of the most common Python interview questions.  
Wrong:  
\`\`\`python
def add_item(item, items=[]):
    items.append(item)
    return items


print(add_item("A"))  # ['A']
print(add_item("B"))  # ['A', 'B']
\`\`\`
The default list is created once when the function is defined, not every time the function is called.  
Correct:  
\`\`\`python
def add_item(item, items=None):
    if items is None:
        items = []

    items.append(item)
    return items


print(add_item("A"))  # ['A']
print(add_item("B"))  # ['B']
\`\`\`
Shallow copy and deep copy  
Shallow copy  
A shallow copy creates a new outer container but copies references to the inner objects.  
\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
\`\`\`

shallow[0].append(99)  

print(original)  # [[1, 2, 99], [3, 4]]  
print(shallow)   # [[1, 2, 99], [3, 4]]  
Deep copy  
A deep copy recursively copies nested objects too.  
\`\`\`python
import copy

original = [[1, 2], [3, 4]]
deep = copy.deepcopy(original)
\`\`\`

deep[0].append(99)  

print(original)  # [[1, 2], [3, 4]]  
print(deep)      # [[1, 2, 99], [3, 4]]  `,
    },
    {
      number: 3,
      title: "Core data types",
      summary: "Core data types",
      content: `Numbers  
\`\`\`python
integer_number = 42
floating_number = 3.14
complex_number = 2 + 3j
boolean_value = True
\`\`\`
Integer operations  
\`\`\`python
print(10 / 3)    # 3.3333333333333335
print(10 // 3)   # 3
print(10 % 3)    # 1
print(2 ** 10)   # 1024
\`\`\`
/ returns a float.  
// performs floor division.  
% returns remainder.  
** performs exponentiation.  
Boolean  
\`\`\`python
is_active = True
is_admin = False
\`\`\`
In Python, bool is a subtype of int.  
\`\`\`python
print(True + True)  # 2
\`\`\`
Strings  
Strings are immutable sequences of Unicode characters.  
\`\`\`python
name = "CodeStudio"
\`\`\`
Common string operations  
\`\`\`python
name = "CodeStudio"

print(len(name))              # 10
print(name.lower())           # codestudio
print(name.upper())           # CODESTUDIO
print(name.startswith("Code"))  # True
print(name.endswith("Studio"))  # True
print(name.find("Studio"))      # 4
print(name.replace("Code", "Dev"))  # DevStudio
\`\`\`
Slicing  
\`\`\`python
text = "Python"

print(text[0])     # P
print(text[-1])    # n
print(text[0:3])   # Pyt
print(text[:3])    # Pyt
print(text[3:])    # hon
print(text[::-1])  # nohtyP
\`\`\`
f-strings  
\`\`\`python
name = "Sanjay"
score = 92.456

print(f"Student: {name}, Score: {score:.2f}")
\`\`\`
Output:  
\`\`\`text
Student: Sanjay, Score: 92.46
Lists
Lists are ordered, mutable collections.
\`\`\`
\`\`\`python
skills = ["Python", "JavaScript", "SQL"]
skills.append("React")
skills.insert(0, "HTML")
skills.remove("SQL")

print(skills)
\`\`\`
List methods  
\`\`\`python
numbers = [5, 1, 4, 2, 3]

numbers.sort()
print(numbers)  # [1, 2, 3, 4, 5]

numbers.reverse()
print(numbers)  # [5, 4, 3, 2, 1]

print(numbers.count(5))  # 1
print(numbers.index(4))  # 1
\`\`\`
List comprehension  
\`\`\`python
numbers = [1, 2, 3, 4, 5]

squares = [number ** 2 for number in numbers]
even_numbers = [number for number in numbers if number % 2 == 0]

print(squares)       # [1, 4, 9, 16, 25]
print(even_numbers)  # [2, 4]
\`\`\`
Tuples  
Tuples are ordered, immutable collections.  
\`\`\`python
coordinates = (10, 20)

x, y = coordinates

print(x, y)  # 10 20
\`\`\`
Why use tuples?  
Fixed data that should not change.  
Dictionary keys.  
Returning multiple values from functions.  
Slightly clearer intent for fixed records.  
\`\`\`python
def get_student():
    return "Sanjay", 101


name, roll_number = get_student()
\`\`\`
Dictionaries  
Dictionaries store key-value pairs. In modern Python versions, insertion order is preserved.  
\`\`\`python
student = {
    "name": "Sanjay",
    "roll_number": 101,
    "skills": ["Python", "SQL"]
}
\`\`\`
Accessing values  
\`\`\`python
print(student["name"])  # Sanjay
\`\`\`

# Safe access  
print(student.get("email", "Not provided"))  # Not provided  
Updating and deleting  
\`\`\`python
\`\`\`
student["email"] = "sanjay@example.com"  
student["roll_number"] = 102  

del student["email"]  

student.pop("skills", None)  
Iterating  
\`\`\`python
for key, value in student.items():
    print(key, ":", value)
\`\`\`
Dictionary comprehension  
\`\`\`python
numbers = [1, 2, 3, 4]

squares = {number: number ** 2 for number in numbers}

print(squares)
# {1: 1, 2: 4, 3: 9, 4: 16}
\`\`\`
Sets  
Sets store unique, unordered elements.  
\`\`\`python
skills = {"Python", "JavaScript", "Python"}

print(skills)  # {'Python', 'JavaScript'}
\`\`\`
Set operations  
\`\`\`python
frontend = {"HTML", "CSS", "JavaScript"}
backend = {"Python", "JavaScript", "SQL"}

print(frontend | backend)  # Union
print(frontend & backend)  # Intersection
print(frontend - backend)  # Difference
print(frontend ^ backend)  # Symmetric difference
\`\`\``,
    },
    {
      number: 4,
      title: "Control flow",
      summary: "Control flow",
      content: `if, elif, and else  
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
Truthiness  
In Python, these values are falsy:  
\`\`\`python
\`\`\`
False  
None  
0  
0.0  
""  
[]  
{}  
set()  
()  
Everything else is generally truthy.  
\`\`\`python
items = []

if not items:
    print("No items found")
\`\`\`
Loops  
for loop  
\`\`\`python
skills = ["Python", "SQL", "React"]

for skill in skills:
    print(skill)
range()
\`\`\`
\`\`\`python
for number in range(1, 6):
    print(number)
\`\`\`
Output:  
\`\`\`text
1
2
3
4
5
while loop
\`\`\`
\`\`\`python
count = 1

while count <= 5:
    print(count)
    count += 1
\`\`\`
break, continue, and else  
\`\`\`python
for number in range(1, 10):
    if number == 5:
        break

    if number % 2 == 0:
        continue

    print(number)
\`\`\`
Output:  
\`\`\`text
1
3
Python loops can have an else block. It runs when the loop completes without break.
\`\`\`
\`\`\`python
for number in range(2, 10):
    if number == 7:
        break
else:
    print("Loop completed without break")
\`\`\``,
    },
    {
      number: 5,
      title: "Functions",
      summary: "Functions",
      content: `Basic function  
\`\`\`python
def add(a, b):
    return a + b


result = add(10, 20)
print(result)  # 30
\`\`\`
Type hints  
\`\`\`python
def add(a: int, b: int) -> int:
    return a + b
\`\`\`
Type hints improve readability and tooling support, but Python does not enforce them at runtime by default.  
Default arguments  
\`\`\`python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"


print(greet("Sanjay"))
print(greet("Aman", "Hi"))
\`\`\`
Keyword arguments  
\`\`\`python
def create_profile(name, age, city):
    return {"name": name, "age": age, "city": city}


profile = create_profile(age=21, city="Abu", name="Sanjay")
\`\`\`
*args  
*args collects extra positional arguments into a tuple.  
\`\`\`python
def total(*numbers):
    return sum(numbers)


print(total(1, 2, 3, 4))  # 10
\`\`\`
**kwargs  
**kwargs collects extra keyword arguments into a dictionary.  
\`\`\`python
def show_profile(**details):
    for key, value in details.items():
        print(f"{key}: {value}")


show_profile(name="Sanjay", role="Developer", city="Abu")
\`\`\`
Combining parameters  
\`\`\`python
def demo(required, default_value=10, *args, **kwargs):
    print(required)
    print(default_value)
    print(args)
    print(kwargs)


demo(1, 2, 3, 4, name="Sanjay", role="Developer")
\`\`\`
Output:  
\`\`\`text
1
2
(3, 4)
{'name': 'Sanjay', 'role': 'Developer'}
Scope: LEGB
Python resolves names using the LEGB rule:
\`\`\`
\`\`\`text
L — Local
E — Enclosing
G — Global
B — Built-in
\`\`\`
\`\`\`python
message = "Global message"


def outer():
    message = "Enclosing message"

    def inner():
        print(message)

    inner()


outer()
\`\`\`
Output:  
\`\`\`text
Enclosing message
global and nonlocal
\`\`\`
\`\`\`python
counter = 0


def increase_counter():
    global counter
    counter += 1


increase_counter()
print(counter)  # 1
\`\`\`
\`\`\`python
def outer():
    count = 0

    def inner():
        nonlocal count
        count += 1

    inner()
    print(count)
\`\`\`


outer()  # 1  
Use global and nonlocal sparingly because they make functions harder to test and reason about.  
Closures  
A closure is a function that remembers variables from its enclosing scope even after the outer function has finished executing.  
\`\`\`python
def make_multiplier(factor):
    def multiply(number):
        return number * factor

    return multiply


double = make_multiplier(2)
triple = make_multiplier(3)

print(double(10))  # 20
print(triple(10))  # 30
\`\`\``,
    },
    {
      number: 6,
      title: "Decorators",
      summary: "Decorators",
      content: `What is a decorator?  
A decorator is a function that takes another function and returns a modified or wrapped version of it.  
Decorators are commonly used for:  
Logging.  
Timing.  
Authentication.  
Caching.  
Validation.  
Retry logic.  
Access control.  
Basic decorator  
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


print(add(10, 20))
\`\`\`
Output:  
\`\`\`text
Calling add
Finished add
30
This is equivalent to:
\`\`\`
\`\`\`python
add = logger(add)
\`\`\`
Preserving function metadata  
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
    """Adds two numbers."""
    return a + b


print(add.__name__)     # add
print(add.__doc__)      # Adds two numbers.
\`\`\`
Without @functools.wraps, add.__name__ would become wrapper.  
Decorator with arguments  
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
Practical decorator: timing  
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
def slow_task():
    time.sleep(1)


slow_task()
\`\`\``,
    },
    {
      number: 7,
      title: "Iterators and generators",
      summary: "Iterators and generators",
      content: `Iterable versus iterator  
An iterable is an object that can return an iterator.  
An iterator is an object that produces values one at a time using __next__() and raises StopIteration when exhausted.  
\`\`\`python
numbers = [1, 2, 3]

iterator = iter(numbers)

print(next(iterator))  # 1
print(next(iterator))  # 2
print(next(iterator))  # 3
\`\`\`

# next(iterator)  # StopIteration  
Python’s glossary defines an iterator as an object representing a stream of data; repeated calls to next() return successive items, and StopIteration is raised when no more items are available.theboringeducation  
Custom iterator  
\`\`\`python
class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current <= 0:
            raise StopIteration

        value = self.current
        self.current -= 1
        return value


for number in Countdown(3):
    print(number)
\`\`\`
Output:  
\`\`\`text
3
2
1
Generators
A generator is a function that uses yield to produce values lazily.
\`\`\`
\`\`\`python
def generate_squares(limit):
    for number in range(1, limit + 1):
        yield number ** 2


for square in generate_squares(5):
    print(square)
\`\`\`
Output:  
\`\`\`text
1
4
9
16
25
A generator remembers its execution state between yield calls. Each yield pauses the generator and returns a value; when resumed, execution continues from that point.theboringeducation
Generator expression
\`\`\`
\`\`\`python
squares = (number ** 2 for number in range(1, 6))

print(next(squares))  # 1
print(next(squares))  # 4
\`\`\`
Memory efficiency  
\`\`\`python
def read_large_file(path):
    with open(path, "r", encoding="utf-8") as file:
        for line in file:
            yield line.strip()
\`\`\`
This processes one line at a time instead of loading the entire file into memory.  
yield from  
\`\`\`python
def inner_numbers():
    yield 1
    yield 2


def outer_numbers():
    yield 0
    yield from inner_numbers()
    yield 3


print(list(outer_numbers()))
\`\`\`
Output:  
\`\`\`text
[0, 1, 2, 3]
\`\`\``,
    },
    {
      number: 8,
      title: "OOP in Python",
      summary: "OOP in Python",
      content: `Class and object  
\`\`\`python
class Student:
    def __init__(self, name, roll_number):
        self.name = name
        self.roll_number = roll_number

    def introduce(self):
        return f"I am {self.name}, roll number {self.roll_number}"


student = Student("Sanjay", 101)
print(student.introduce())
\`\`\`
self  
self refers to the current instance of the class.  
\`\`\`python
student.introduce()
\`\`\`
is conceptually similar to:  
\`\`\`python
Student.introduce(student)
\`\`\`
Instance attributes versus class attributes  
\`\`\`python
class Student:
    college = "CodeStudio University"  # Class attribute

    def __init__(self, name):
        self.name = name  # Instance attribute
\`\`\`
\`\`\`python
student1 = Student("Sanjay")
student2 = Student("Aman")

print(student1.name)
print(student2.name)

print(student1.college)
print(student2.college)
\`\`\`
Class attributes are shared by all instances unless an instance creates its own attribute with the same name.  
Encapsulation conventions  
Python does not enforce private access as strictly as Java or C++. It uses naming conventions:  
Convention  
Meaning  
name  
Public  
_name  
Internal/protected by convention  
__name  
Name mangling; intended for internal use  

\`\`\`python
class Account:
    def __init__(self, balance):
        self._balance = balance

    def get_balance(self):
        return self._balance
\`\`\`
Properties  
Properties provide controlled access to attributes.  
\`\`\`python
class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Temperature below absolute zero")

        self._celsius = value

    @property
    def fahrenheit(self):
        return self._celsius * 9 / 5 + 32
\`\`\`
\`\`\`python
temperature = Temperature(25)

print(temperature.celsius)      # 25
print(temperature.fahrenheit)   # 77.0

temperature.celsius = 30
print(temperature.fahrenheit)   # 86.0
\`\`\`
Inheritance  
\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "Some generic sound"


class Dog(Animal):
    def sound(self):
        return "Bark"


class Cat(Animal):
    def sound(self):
        return "Meow"
\`\`\`
\`\`\`python
animals = [Dog("Rocky"), Cat("Simba")]

for animal in animals:
    print(f"{animal.name}: {animal.sound()}")
super()
\`\`\`
\`\`\`python
class Person:
    def __init__(self, name):
        self.name = name


class Student(Person):
    def __init__(self, name, roll_number):
        super().__init__(name)
        self.roll_number = roll_number
\`\`\`
super() calls the parent class implementation.  
Polymorphism  
\`\`\`python
class PaymentMethod:
    def pay(self, amount):
        raise NotImplementedError


class UPIPayment(PaymentMethod):
    def pay(self, amount):
        return f"Paid ₹{amount} using UPI"


class CardPayment(PaymentMethod):
    def pay(self, amount):
        return f"Paid ₹{amount} using card"


payments = [UPIPayment(), CardPayment()]

for payment in payments:
    print(payment.pay(499))
\`\`\`
Multiple inheritance and MRO  
Python supports multiple inheritance.  
\`\`\`python
class A:
    def show(self):
        return "A"


class B:
    def show(self):
        return "B"


class C(A, B):
    pass


print(C().show())  # A
\`\`\`
Python determines method resolution order using the C3 linearization algorithm.  
\`\`\`python
print(C.__mro__)
\`\`\`
Abstract base classes  
\`\`\`python
from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self):
        pass


class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2
\`\`\`
\`\`\`python
circle = Circle(5)
print(circle.area())
\`\`\`
You cannot instantiate an abstract class directly.  `,
    },
    {
      number: 9,
      title: "Dunder methods and dataclasses",
      summary: "Dunder methods and dataclasses",
      content: `Dunder methods  
Dunder methods, also called magic methods, begin and end with double underscores.  
Method  
Purpose  
__init__  
Object initialization  
__str__  
User-friendly string representation  
__repr__  
Developer-oriented representation  
__len__  
len(object)  
__eq__  
Equality comparison  
__lt__  
Less-than comparison  
__add__  
Addition using +  
__getitem__  
Index access  
__iter__  
Makes object iterable  
__call__  
Makes object callable  
__enter__, __exit__  
Context manager support  

Example class  
\`\`\`python
class Book:
    def __init__(self, title, author, price):
        self.title = title
        self.author = author
        self.price = price

    def __str__(self):
        return f"{self.title} by {self.author}"

    def __repr__(self):
        return f"Book(title={self.title!r}, author={self.author!r}, price={self.price})"

    def __eq__(self, other):
        if not isinstance(other, Book):
            return NotImplemented

        return (
            self.title == other.title
            and self.author == other.author
        )

    def __lt__(self, other):
        return self.price < other.price
\`\`\`
\`\`\`python
book1 = Book("Python Basics", "Sanjay", 299)
book2 = Book("Python Basics", "Sanjay", 299)

print(book1 == book2)  # True
print(book1)           # Python Basics by Sanjay
\`\`\`
Dataclasses  
Dataclasses reduce boilerplate for data-focused classes.  
\`\`\`python
from dataclasses import dataclass, field


@dataclass
class Student:
    name: str
    roll_number: int
    skills: list[str] = field(default_factory=list)


student = Student("Sanjay", 101, ["Python", "SQL"])

print(student)
\`\`\`
Output:  
\`\`\`text
Student(name='Sanjay', roll_number=101, skills=['Python', 'SQL'])
@dataclass automatically generates:
__init__
__repr__
__eq__
Use field(default_factory=list) instead of skills: list = [] to avoid the mutable default argument issue.
\`\`\``,
    },
    {
      number: 10,
      title: "Exception handling",
      summary: "Exception handling",
      content: `Basic exception handling  
\`\`\`python
try:
    number = int(input("Enter a number: "))
    result = 100 / number
    print(result)
except ValueError:
    print("Please enter a valid number")
except ZeroDivisionError:
    print("Cannot divide by zero")
\`\`\`
else and finally  
\`\`\`python
try:
    file = open("data.txt", "r")
except FileNotFoundError:
    print("File not found")
else:
    print(file.read())
    file.close()
finally:
    print("Execution completed")
\`\`\`
else runs if no exception occurs.  
finally always runs, whether an exception occurs or not.  
Catching multiple exceptions  
\`\`\`python
try:
    value = int("abc")
except (ValueError, TypeError) as error:
    print(f"Invalid input: {error}")
\`\`\`
Raising exceptions  
\`\`\`python
def withdraw(balance, amount):
    if amount > balance:
        raise ValueError("Insufficient balance")

    return balance - amount
\`\`\`
Custom exceptions  
\`\`\`python
class InsufficientBalanceError(Exception):
    def __init__(self, required, available):
        self.required = required
        self.available = available
        super().__init__(
            f"Required ₹{required}, but only ₹{available} is available"
        )


def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientBalanceError(amount, balance)

    return balance - amount
\`\`\`
\`\`\`python
try:
    withdraw(100, 500)
except InsufficientBalanceError as error:
    print(error)
\`\`\`
Exception hierarchy  
Common built-in exceptions:  
Exception  
Common cause  
ValueError  
Correct type but invalid value  
TypeError  
Wrong type or unsupported operation  
KeyError  
Missing dictionary key  
IndexError  
Invalid sequence index  
FileNotFoundError  
File does not exist  
ZeroDivisionError  
Division by zero  
AttributeError  
Missing attribute or method  
StopIteration  
Iterator exhausted  
Exception  
Base class for most non-system-exiting exceptions  

Avoid using a bare except: block. It can hide serious errors and make debugging difficult.  
Bad:  
\`\`\`python
try:
    risky_operation()
except:
    pass
\`\`\`
Better:  
\`\`\`python
try:
    risky_operation()
except (ValueError, KeyError) as error:
    print(f"Handled error: {error}")
\`\`\``,
    },
    {
      number: 11,
      title: "Context managers",
      summary: "Context managers",
      content: `with statement  
The with statement ensures cleanup happens automatically.  
\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("CodeStudio TechDepth\\n")
\`\`\`
Even if an exception occurs inside the block, the file is closed.  
Custom context manager  
\`\`\`python
class DatabaseConnection:
    def __enter__(self):
        print("Connecting to database")
        return self

    def __exit__(self, exception_type, exception_value, traceback):
        print("Closing database connection")

        if exception_type:
            print(f"Exception occurred: {exception_value}")

        return False
\`\`\`
\`\`\`python
with DatabaseConnection() as connection:
    print("Running query")
\`\`\`
Output:  
\`\`\`text
Connecting to database
Running query
Closing database connection
contextlib.contextmanager
\`\`\`
\`\`\`python
from contextlib import contextmanager


@contextmanager
def timer():
    import time

    start = time.perf_counter()

    try:
        yield
    finally:
        end = time.perf_counter()
        print(f"Elapsed: {end - start:.4f} seconds")


with timer():
    total = sum(range(1_000_000))
\`\`\`
Context managers use __enter__() and __exit__() with the with statement; contextlib provides utilities for building them, including generator-based context managers.docs.python+1  `,
    },
    {
      number: 12,
      title: "Modules, packages, and environments",
      summary: "Modules, packages, and environments",
      content: `Module  
A module is a .py file containing Python code.  
\`\`\`python
\`\`\`
# math_utils.py  
def add(a, b):  
    return a + b  
\`\`\`python
\`\`\`
# main.py  
import math_utils  

print(math_utils.add(10, 20))  
Import styles  
\`\`\`python
import math

print(math.sqrt(16))
\`\`\`
\`\`\`python
from math import sqrt

print(sqrt(16))
\`\`\`
\`\`\`python
from math import sqrt as square_root

print(square_root(25))
\`\`\`
Package  
A package is a folder containing modules and usually an __init__.py file.  
\`\`\`text
myapp/
├── main.py
└── utils/
    ├── __init__.py
    ├── strings.py
    └── numbers.py
\`\`\`
\`\`\`python
from utils.strings import clean_text
from utils.numbers import add
\`\`\`
Virtual environments  
A virtual environment isolates project dependencies.  
\`\`\`bash
python -m venv venv
\`\`\`
Activate:  
\`\`\`bash
# Windows
\`\`\`
venv\\Scripts\\activate  

# macOS/Linux  
source venv/bin/activate  
Install dependencies:  
\`\`\`bash
pip install requests
\`\`\`
Save dependencies:  
\`\`\`bash
pip freeze > requirements.txt
\`\`\`
Install from file:  
\`\`\`bash
pip install -r requirements.txt
\`\`\``,
    },
    {
      number: 13,
      title: "File handling and JSON",
      summary: "File handling and JSON",
      content: `Reading a file  
\`\`\`python
with open("notes.txt", "r", encoding="utf-8") as file:
    content = file.read()

print(content)
\`\`\`
Reading line by line  
\`\`\`python
with open("notes.txt", "r", encoding="utf-8") as file:
    for line in file:
        print(line.strip())
\`\`\`
Writing a file  
\`\`\`python
with open("notes.txt", "w", encoding="utf-8") as file:
    file.write("Python TechDepth\\n")
\`\`\`
"w" overwrites the file.  
Appending  
\`\`\`python
with open("notes.txt", "a", encoding="utf-8") as file:
    file.write("New line\\n")
\`\`\`
JSON  
\`\`\`python
import json

student = {
    "name": "Sanjay",
    "roll_number": 101,
    "skills": ["Python", "SQL"]
}

with open("student.json", "w", encoding="utf-8") as file:
    json.dump(student, file, indent=2)
\`\`\`
\`\`\`python
with open("student.json", "r", encoding="utf-8") as file:
    data = json.load(file)

print(data["name"])
\`\`\`
CSV  
\`\`\`python
import csv

with open("students.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)

    writer.writerow(["Name", "Roll Number"])
    writer.writerow(["Sanjay", 101])
    writer.writerow(["Aman", 102])
\`\`\``,
    },
    {
      number: 14,
      title: "Memory management and GIL",
      summary: "Memory management and GIL",
      content: `Reference counting  
Python uses reference counting to track how many references point to an object. When the reference count reaches zero, the object can be deallocated.  
\`\`\`python
import sys

value = [1, 2, 3]

print(sys.getrefcount(value))
\`\`\`
The exact count may be higher than expected because temporary references can exist during the call.  
Garbage collection  
Python also has a cyclic garbage collector to detect and collect unreachable reference cycles.  
\`\`\`python
class Node:
    def __init__(self):
        self.other = None


a = Node()
b = Node()

a.other = b
b.other = a
\`\`\`

del a  
del b  
Even after deleting a and b, the objects may reference each other, so Python’s cyclic collector helps reclaim them. Python performs garbage collection through reference counting plus a cyclic garbage collector.theboringeducation  
GIL: Global Interpreter Lock  
The GIL is a mechanism in CPython that ensures only one thread executes Python bytecode at a time.  
This means:  
CPU-bound Python threads do not run Python bytecode truly in parallel in CPython.  
I/O-bound tasks can still benefit from threading because threads can release the GIL while waiting for I/O.  
CPU-bound parallelism is commonly achieved using multiprocessing or native libraries that release the GIL.  
Python’s glossary describes the GIL as the CPython mechanism that ensures only one thread executes Python bytecode at a time.theboringeducation  
CPU-bound versus I/O-bound  
Task type  
Examples  
Better approach  
CPU-bound  
Image processing, heavy calculations, ML training loops  
Multiprocessing, native libraries, optimized algorithms  
I/O-bound  
API calls, file reads, database queries, network requests  
asyncio, threading, concurrent requests  `,
    },
    {
      number: 15,
      title: "Concurrency",
      summary: "Concurrency",
      content: `Threading  
\`\`\`python
import threading
import time


def download(name):
    print(f"Starting {name}")
    time.sleep(2)
    print(f"Finished {name}")


threads = [
    threading.Thread(target=download, args=("File 1",)),
    threading.Thread(target=download, args=("File 2",)),
]

for thread in threads:
    thread.start()

for thread in threads:
    thread.join()

print("All downloads completed")
\`\`\`
Lock  
\`\`\`python
import threading

counter = 0
counter_lock = threading.Lock()


def increment():
    global counter

    for _ in range(100_000):
        with counter_lock:
            counter += 1


threads = [threading.Thread(target=increment) for _ in range(2)]

for thread in threads:
    thread.start()

for thread in threads:
    thread.join()

print(counter)
\`\`\`
Multiprocessing  
\`\`\`python
from multiprocessing import Pool


def square(number):
    return number ** 2


if __name__ == "__main__":
    with Pool(processes=4) as pool:
        results = pool.map(square, [1, 2, 3, 4, 5])

    print(results)
\`\`\`
Asyncio  
\`\`\`python
import asyncio


async def fetch_data(name, delay):
    print(f"Starting {name}")
    await asyncio.sleep(delay)
    print(f"Finished {name}")
    return name


async def main():
    results = await asyncio.gather(
        fetch_data("API 1", 2),
        fetch_data("API 2", 1),
        fetch_data("API 3", 3),
    )

    print(results)


asyncio.run(main())
async defines a coroutine function and await suspends it until an awaitable completes.
\`\`\`
Use asyncio for I/O-bound concurrency, especially when many tasks spend time waiting for network, database, or file operations.  `,
    },
  ],
  questions: [
    {
      number: 1,
      question: "What is Python, and why is it popular?",
      answer: `Python is a high-level, dynamically typed, interpreted programming language known for readable syntax, strong standard-library support, and a large ecosystem.  
It is popular because it allows rapid development, supports multiple programming paradigms, and is widely used in web development, automation, data science, machine learning, backend APIs, testing, and cloud tooling.  
Interview-ready answer:  
Python is a high-level, dynamically typed language that emphasizes readability and developer productivity. It is popular because it has simple syntax, powerful built-in data structures, extensive libraries, and strong support for automation, data science, AI, web development, and backend development.  `,
    },
    {
      number: 2,
      question: "Is Python interpreted or compiled?",
      answer: `Python is commonly described as an interpreted language, but this is slightly simplified.  
When you run a .py file, CPython typically:  
Reads and parses the source code.  
Compiles it into bytecode.  
Executes the bytecode using the Python virtual machine.  
So Python has a compilation step to bytecode, but it does not produce a standalone machine-code executable in the usual sense.  
Interview-ready answer:  
Python is usually called an interpreted language because source code is executed by the Python interpreter. Internally, CPython compiles source code into bytecode, which is then executed by the Python virtual machine.  `,
    },
    {
      number: 3,
      question: "What is dynamic typing?",
      answer: `Dynamic typing means a variable’s type is determined at runtime based on the object it refers to.  
\`\`\`python
value = 10
print(type(value))  # <class 'int'>

value = "CodeStudio"
print(type(value))  # <class 'str'>
\`\`\`
The variable value is not permanently an int; it is a name that can be rebound to another object.  
Python is strongly typed, however. It does not silently convert incompatible types in many operations.  
\`\`\`python
print("10" + 5)  # TypeError
\`\`\``,
    },
    {
      number: 4,
      question: "What is the difference between mutable and immutable objects?",
      answer: `Mutable objects can change after creation. Immutable objects cannot.  
\`\`\`python
numbers = [1, 2, 3]
numbers.append(4)
print(numbers)  # [1, 2, 3, 4]
\`\`\`
\`\`\`python
name = "Code"
name += "Studio"
print(name)  # CodeStudio
\`\`\`
The string operation creates a new string object; it does not modify the original string in place.  
Python’s documentation states that numbers, strings, and tuples are immutable, while dictionaries and lists are mutable.docs.python  `,
    },
    {
      number: 5,
      question: "What is the difference between is and ==?",
      answer: `== checks value equality.  
is checks object identity.  
\`\`\`python
a = [1, 2, 3]
b = [1, 2, 3]

print(a == b)  # True
print(a is b)  # False
\`\`\`
\`\`\`python
c = a

print(c is a)  # True
\`\`\`
Use is mainly for checking None:  
\`\`\`python
if value is None:
    print("No value")
\`\`\``,
    },
    {
      number: 6,
      question: "What is a shallow copy and deep copy?",
      answer: `A shallow copy creates a new outer container but shares references to nested objects.  
\`\`\`python
import copy

original = [[1, 2], [3, 4]]
shallow = copy.copy(original)
\`\`\`

shallow[0].append(99)  

print(original)  # [[1, 2, 99], [3, 4]]  
A deep copy recursively copies nested objects.  
\`\`\`python
deep = copy.deepcopy(original)
\`\`\`

deep[0].append(100)  

print(original)  # Original remains unchanged  `,
    },
    {
      number: 7,
      question: "What is the mutable default argument problem?",
      answer: `Default mutable arguments are created once when the function is defined, not every time the function is called.  
\`\`\`python
def add_item(item, items=[]):
    items.append(item)
    return items


print(add_item("A"))  # ['A']
print(add_item("B"))  # ['A', 'B']
\`\`\`
Correct:  
\`\`\`python
def add_item(item, items=None):
    if items is None:
        items = []

    items.append(item)
    return items
\`\`\``,
    },
    {
      number: 8,
      question: "What are *args and **kwargs?",
      answer: `*args collects extra positional arguments into a tuple.  
\`\`\`python
def total(*numbers):
    return sum(numbers)


print(total(1, 2, 3))  # 6
\`\`\`
**kwargs collects extra keyword arguments into a dictionary.  
\`\`\`python
def show(**details):
    print(details)


show(name="Sanjay", role="Developer")
# {'name': 'Sanjay', 'role': 'Developer'}
\`\`\``,
    },
    {
      number: 9,
      question: "What is the difference between list and tuple?",
      answer: `list  
tuple  
Mutable  
Immutable  
Uses []  
Uses ()  
Can add, remove, modify elements  
Cannot modify after creation  
Suitable for dynamic collections  
Suitable for fixed records  
Cannot generally be used as dictionary key  
Can be used as dictionary key if it contains hashable values  

\`\`\`python
skills = ["Python", "SQL"]
coordinates = (10, 20)
\`\`\``,
    },
    {
      number: 10,
      question: "What is the difference between list and set?",
      answer: `list  
set  
Ordered  
No guaranteed order  
Allows duplicates  
Stores unique elements  
Index-based access  
No index-based access  
Membership check average O(n)O(n)O(n)  
Membership check average O(1)O(1)O(1)  

\`\`\`python
skills = ["Python", "SQL", "Python"]
unique_skills = set(skills)
\`\`\`
Use a set when uniqueness and fast membership checks matter.  `,
    },
    {
      number: 11,
      question: "What is the difference between list and generator?",
      answer: `A list stores all values in memory.  
\`\`\`python
squares = [x ** 2 for x in range(10)]
\`\`\`
A generator produces values lazily, one at a time.  
\`\`\`python
squares = (x ** 2 for x in range(10))
\`\`\`
Use a generator when processing large data streams or when you do not need all values in memory at once.  `,
    },
    {
      number: 12,
      question: "What is a generator?",
      answer: `A generator is a function that uses yield to produce a sequence of values lazily.  
\`\`\`python
def even_numbers(limit):
    for number in range(limit):
        if number % 2 == 0:
            yield number


for number in even_numbers(10):
    print(number)
\`\`\`
Generators preserve execution state between yield calls. They are useful for memory-efficient iteration, file processing, pipelines, and infinite sequences.theboringeducation  `,
    },
    {
      number: 13,
      question: "What is the difference between yield and return?",
      answer: `return  
yield  
Ends function execution  
Pauses function execution  
Returns one value  
Can produce multiple values over time  
Function state is lost  
Generator remembers state  
Returns normal value  
Returns generator object  

\`\`\`python
def get_number():
    return 10


def generate_numbers():
    yield 10
    yield 20
\`\`\``,
    },
    {
      number: 14,
      question: "What is a decorator?",
      answer: `A decorator is a function that wraps another function to extend or modify its behavior without changing its source code.  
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
    return a + b
\`\`\`
Decorators are commonly used for logging, timing, validation, caching, authentication, retries, and access control.  `,
    },
    {
      number: 15,
      question: "Why is functools.wraps used in decorators?",
      answer: `functools.wraps preserves the original function’s metadata, such as __name__, __doc__, and module information.  
Without it:  
\`\`\`python
print(add.__name__)  # wrapper
\`\`\`
With it:  
\`\`\`python
print(add.__name__)  # add
\`\`\`
This is important for debugging, documentation, introspection, and frameworks that rely on function metadata.  `,
    },
    {
      number: 16,
      question: "What is a closure?",
      answer: `A closure is an inner function that remembers variables from its enclosing function’s scope.  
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
The inner increment() function retains access to count even after make_counter() has returned.  `,
    },
    {
      number: 17,
      question: "What is the GIL?",
      answer: `The GIL, or Global Interpreter Lock, is a CPython mechanism that allows only one thread to execute Python bytecode at a time.  
Implications:  
CPU-bound Python threads do not achieve true parallel execution of Python bytecode in CPython.  
I/O-bound threads can still overlap waiting time.  
CPU-bound parallelism is usually handled with multiprocessing or libraries that release the GIL.  
Python’s documentation describes the GIL as the CPython mechanism that ensures only one thread executes Python bytecode at a time.theboringeducation  `,
    },
    {
      number: 18,
      question: "What is the difference between threading, multiprocessing, and asyncio?",
      answer: `Approach  
Best for  
Example  
Threading  
I/O-bound tasks  
API calls, file operations  
Multiprocessing  
CPU-bound tasks  
Image processing, heavy computation  
Asyncio  
High-concurrency I/O-bound tasks  
Many network requests, websockets  

\`\`\`python
\`\`\`
# Threading  
threading.Thread(target=task).start()  
\`\`\`python
\`\`\`
# Multiprocessing  
Pool().map(task, items)  
\`\`\`python
\`\`\`
# Asyncio  
await asyncio.gather(task1(), task2())  `,
    },
    {
      number: 19,
      question: "What is Python memory management?",
      answer: `Python manages memory automatically through reference counting and garbage collection.  
When an object’s reference count drops to zero, it can be deallocated.  
A cyclic garbage collector detects unreachable reference cycles.  
Developers generally do not manually free memory as in C or C++.  
Python’s data model says objects are not explicitly destroyed; when they become unreachable, they may be garbage-collected.docs.python  `,
    },
    {
      number: 20,
      question: "What is a memory leak in Python?",
      answer: `A memory leak occurs when objects remain reachable unintentionally, preventing garbage collection.  
Common causes:  
Global caches that grow indefinitely.  
Objects stored in class-level lists or dictionaries.  
Closures retaining large objects.  
Circular references with external resources.  
Listeners or callbacks never removed.  
Threads that never terminate.  
Example:  
\`\`\`python
cache = []

def process(item):
    cache.append(item)  # Cache grows forever
\`\`\`
Use bounded caches, weak references where appropriate, or explicit removal policies.  `,
    },
    {
      number: 21,
      question: "What are Python namespaces?",
      answer: `A namespace is a mapping from names to objects.  
Python has several namespaces:  
Local namespace.  
Enclosing namespace.  
Global namespace.  
Built-in namespace.  
Python resolves names using LEGB order:  
\`\`\`text
Local → Enclosing → Global → Built-in
\`\`\`
\`\`\`python
value = "global"


def outer():
    value = "enclosing"

    def inner():
        value = "local"
        print(value)

    inner()
\`\`\`


outer()  # local  `,
    },
    {
      number: 22,
      question: "What is the difference between global and nonlocal?",
      answer: `global modifies a variable defined at module level.  
\`\`\`python
counter = 0


def increase():
    global counter
    counter += 1
\`\`\`
nonlocal modifies a variable from an enclosing function scope.  
\`\`\`python
def outer():
    count = 0

    def inner():
        nonlocal count
        count += 1

    inner()
\`\`\``,
    },
    {
      number: 23,
      question: "What is self in Python?",
      answer: `self refers to the current instance of a class.  
\`\`\`python
class Student:
    def __init__(self, name):
        self.name = name

    def introduce(self):
        return f"I am {self.name}"
\`\`\`
\`\`\`python
student = Student("Sanjay")
student.introduce()
\`\`\`
self is passed automatically when you call an instance method.  `,
    },
    {
      number: 24,
      question: "What is the difference between instance method, class method, and static method?",
      answer: `Instance method  
\`\`\`python
class Student:
    def introduce(self):
        return "I am a student"
\`\`\`
Requires an instance and receives self.  
Class method  
\`\`\`python
class Student:
    college = "CodeStudio"

    @classmethod
    def get_college(cls):
        return cls.college
\`\`\`
Receives the class as cls.  
Static method  
\`\`\`python
class Math:
    @staticmethod
    def square(value):
        return value ** 2
\`\`\`
Does not receive self or cls.  `,
    },
    {
      number: 25,
      question: "What is inheritance in Python?",
      answer: `Inheritance allows a class to reuse and extend another class.  
\`\`\`python
class Animal:
    def sound(self):
        return "Generic sound"


class Dog(Animal):
    def sound(self):
        return "Bark"
\`\`\`
\`\`\`python
print(Dog().sound())  # Bark
\`\`\`
Python supports single, multiple, multilevel, and hierarchical inheritance.  `,
    },
    {
      number: 26,
      question: "What is method resolution order (MRO)?",
      answer: `MRO determines the order in which Python searches classes for a method or attribute in inheritance.  
\`\`\`python
class A:
    def show(self):
        return "A"


class B:
    def show(self):
        return "B"


class C(A, B):
    pass


print(C().show())  # A
print(C.__mro__)
\`\`\`
Python uses C3 linearization to create a consistent MRO.  `,
    },
    {
      number: 27,
      question: "What is polymorphism in Python?",
      answer: `Polymorphism means the same interface can work with different object types.  
\`\`\`python
class Dog:
    def sound(self):
        return "Bark"


class Cat:
    def sound(self):
        return "Meow"


for animal in [Dog(), Cat()]:
    print(animal.sound())
\`\`\`
Python supports duck typing: if an object has the required method or behavior, it can often be used without needing a formal common base class.  `,
    },
    {
      number: 28,
      question: "What is duck typing?",
      answer: `Duck typing means Python cares more about an object’s behavior than its exact type.  
If it walks like a duck and quacks like a duck, treat it like a duck.  
\`\`\`python
def make_sound(entity):
    return entity.sound()


class Dog:
    def sound(self):
        return "Bark"


class Robot:
    def sound(self):
        return "Beep"


print(make_sound(Dog()))
print(make_sound(Robot()))
\`\`\`
Both classes work because both provide a sound() method.  `,
    },
    {
      number: 29,
      question: "What is an abstract class?",
      answer: `An abstract class cannot be instantiated directly and may contain abstract methods that derived classes must implement.  
\`\`\`python
from abc import ABC, abstractmethod


class Shape(ABC):
    @abstractmethod
    def area(self):
        pass


class Circle(Shape):
    def __init__(self, radius):
        self.radius = radius

    def area(self):
        return 3.14159 * self.radius ** 2
\`\`\`
\`\`\`python
\`\`\`
# Shape()  # TypeError  

circle = Circle(5)  
print(circle.area())  `,
    },
    {
      number: 30,
      question: "What are dunder methods?",
      answer: `Dunder methods are special methods with double underscores before and after their names.  
Examples:  
\`\`\`python
class Book:
    def __init__(self, title):
        self.title = title

    def __str__(self):
        return self.title

    def __len__(self):
        return len(self.title)

    def __eq__(self, other):
        return isinstance(other, Book) and self.title == other.title
\`\`\`
\`\`\`python
book = Book("Python")
print(book)
print(len(book))
\`\`\``,
    },
    {
      number: 31,
      question: "What is the difference between __str__ and __repr__?",
      answer: `__str__ returns a user-friendly representation.  
__repr__ returns a developer-oriented, often unambiguous representation.  
\`\`\`python
class Student:
    def __init__(self, name):
        self.name = name

    def __str__(self):
        return f"Student: {self.name}"

    def __repr__(self):
        return f"Student(name={self.name!r})"
\`\`\`
\`\`\`python
student = Student("Sanjay")

print(str(student))   # Student: Sanjay
print(repr(student))  # Student(name='Sanjay')
\`\`\``,
    },
    {
      number: 32,
      question: "What is a property?",
      answer: `A property allows a method to be accessed like an attribute while still allowing validation or computation.  
\`\`\`python
class Temperature:
    def __init__(self, celsius):
        self._celsius = celsius

    @property
    def celsius(self):
        return self._celsius

    @celsius.setter
    def celsius(self, value):
        if value < -273.15:
            raise ValueError("Invalid temperature")

        self._celsius = value
\`\`\`
\`\`\`python
temperature = Temperature(25)
temperature.celsius = 30
\`\`\``,
    },
    {
      number: 33,
      question: "What is a dataclass?",
      answer: `A dataclass automatically generates common methods for data-focused classes.  
\`\`\`python
from dataclasses import dataclass


@dataclass
class Student:
    name: str
    roll_number: int
\`\`\`
\`\`\`python
student = Student("Sanjay", 101)
print(student)
\`\`\`
It automatically generates:  
__init__  
__repr__  
__eq__  
Use field(default_factory=list) for mutable defaults.  `,
    },
    {
      number: 34,
      question: "What is exception handling?",
      answer: `Exception handling lets a program respond to runtime errors without crashing immediately.  
\`\`\`python
try:
    number = int("abc")
except ValueError as error:
    print(f"Invalid number: {error}")
finally:
    print("Cleanup completed")
\`\`\`
Use specific exceptions, avoid silent failures, and clean up resources with finally or context managers.  `,
    },
    {
      number: 35,
      question: "What is the difference between except Exception and bare except:?",
      answer: `\`\`\`python
except Exception as error:
    print(error)
\`\`\`
This catches most normal exceptions but does not catch system-exiting exceptions such as KeyboardInterrupt in the same way.  
\`\`\`python
except:
    print("Caught everything")
\`\`\`
A bare except: catches almost everything, including KeyboardInterrupt and SystemExit, which can hide serious problems.  
Prefer specific exception handling.  `,
    },
    {
      number: 36,
      question: "What is a context manager?",
      answer: `A context manager is an object used with with to guarantee setup and cleanup behavior.  
\`\`\`python
with open("data.txt", "w") as file:
    file.write("Hello")
\`\`\`
The file is automatically closed when the block ends, even if an exception occurs.  
Custom context managers implement __enter__() and __exit__().  `,
    },
    {
      number: 37,
      question: "What is the difference between read(), readline(), and readlines()?",
      answer: `Method  
Behavior  
read()  
Reads entire file content as one string  
readline()  
Reads one line at a time  
readlines()  
Reads all lines into a list  

\`\`\`python
with open("notes.txt") as file:
    content = file.read()
\`\`\`
For large files, iterate directly:  
\`\`\`python
with open("notes.txt") as file:
    for line in file:
        print(line.strip())
\`\`\``,
    },
    {
      number: 38,
      question: "What is JSON serialization and deserialization?",
      answer: `Serialization converts a Python object into JSON text.  
\`\`\`python
import json

student = {"name": "Sanjay", "roll_number": 101}

json_text = json.dumps(student)
\`\`\`
Deserialization converts JSON text into a Python object.  
\`\`\`python
student = json.loads(json_text)
\`\`\`
Python  
JSON  
dict  
Object  
list, tuple  
Array  
str  
String  
int, float  
Number  
True / False  
true / false  
None  
null  `,
    },
    {
      number: 39,
      question: "What is a virtual environment?",
      answer: `A virtual environment is an isolated Python environment with its own installed packages.  
\`\`\`bash
python -m venv venv
source venv/bin/activate
\`\`\`
It prevents dependency conflicts between projects.  
Example:  
Project A needs requests==2.31.0.  
Project B needs another version.  
Each project can have its own virtual environment.  `,
    },
    {
      number: 40,
      question: "What is PEP 8?",
      answer: `PEP 8 is Python’s official style guide.  
Important rules:  
Use 4 spaces for indentation.  
Use snake_case for functions and variables.  
Use PascalCase for classes.  
Use UPPER_CASE for constants.  
Keep lines reasonably short.  
Add meaningful docstrings.  
Use blank lines to separate logical sections.  
\`\`\`python
MAX_USERS = 100


class StudentRecord:
    def get_full_name(self):
        return self.first_name + " " + self.last_name
\`\`\``,
    },
    {
      number: 41,
      question: "What are list comprehensions?",
      answer: `A list comprehension creates a list in a concise expression.  
\`\`\`python
numbers = [1, 2, 3, 4, 5]

squares = [number ** 2 for number in numbers]
\`\`\`
With condition:  
\`\`\`python
even_squares = [
    number ** 2
    for number in numbers
    if number % 2 == 0
]
\`\`\`
Use comprehensions when they remain readable. Use a normal loop when logic becomes complex.  `,
    },
    {
      number: 42,
      question: "What are dictionary and set comprehensions?",
      answer: `Dictionary comprehension:  
\`\`\`python
numbers = [1, 2, 3]

squares = {number: number ** 2 for number in numbers}
\`\`\`
Set comprehension:  
\`\`\`python
words = ["python", "code", "python"]

unique_lengths = {len(word) for word in words}
\`\`\``,
    },
    {
      number: 43,
      question: "What is zip()?",
      answer: `zip() combines multiple iterables element-wise.  
\`\`\`python
names = ["Sanjay", "Aman"]
scores = [95, 90]

for name, score in zip(names, scores):
    print(name, score)
\`\`\`
Output:  
\`\`\`text
Sanjay 95
Aman 90
\`\`\``,
    },
    {
      number: 44,
      question: "What is enumerate()?",
      answer: `enumerate() gives both index and value while looping.  
\`\`\`python
skills = ["Python", "SQL", "React"]

for index, skill in enumerate(skills, start=1):
    print(index, skill)
\`\`\`
Output:  
\`\`\`text
1 Python
2 SQL
3 React
\`\`\``,
    },
    {
      number: 45,
      question: "What is lambda?",
      answer: `A lambda is a small anonymous function.  
\`\`\`python
square = lambda number: number ** 2
\`\`\`
Common use:  
\`\`\`python
students = [
    {"name": "Sanjay", "score": 85},
    {"name": "Aman", "score": 92},
]

students.sort(key=lambda student: student["score"], reverse=True)
\`\`\`
Avoid complex lambdas. Use a named function when logic is longer or needs documentation.  `,
    },
    {
      number: 46,
      question: "What is map(), filter(), and reduce()?",
      answer: `map()  
Applies a function to every item.  
\`\`\`python
numbers = [1, 2, 3]

squares = list(map(lambda number: number ** 2, numbers))
filter()
\`\`\`
Selects items for which the function returns true.  
\`\`\`python
even_numbers = list(filter(lambda number: number % 2 == 0, numbers))
reduce()
\`\`\`
Combines items into a single value.  
\`\`\`python
from functools import reduce

total = reduce(lambda a, b: a + b, numbers)
\`\`\`
In many cases, comprehensions are more readable than map() and filter().  `,
    },
    {
      number: 47,
      question: "What is async and await?",
      answer: `async defines a coroutine function. await pauses the coroutine until an awaitable completes.  
\`\`\`python
import asyncio


async def fetch_data():
    await asyncio.sleep(1)
    return "Data received"


async def main():
    result = await fetch_data()
    print(result)


asyncio.run(main())
\`\`\`
Use async for I/O-bound concurrency, not CPU-heavy computation.  `,
    },
    {
      number: 48,
      question: "What is the difference between None, NaN, and 0?",
      answer: `Value  
Meaning  
None  
Absence of a value  
0  
Numeric zero  
NaN  
“Not a Number,” usually from floating-point operations  

\`\`\`python
value = None

if value is None:
    print("No value")
\`\`\`
NaN is commonly used in numerical and data-science contexts, especially with NumPy and Pandas.  `,
    },
    {
      number: 49,
      question: "What is the difference between copy.copy() and assignment?",
      answer: `Assignment creates another reference to the same object.  
\`\`\`python
a = [1, 2, 3]
b = a

b.append(4)

print(a)  # [1, 2, 3, 4]
\`\`\`
copy.copy() creates a new outer list.  
\`\`\`python
import copy

a = [1, 2, 3]
b = copy.copy(a)

b.append(4)

print(a)  # [1, 2, 3]
print(b)  # [1, 2, 3, 4]
\`\`\``,
    },
    {
      number: 50,
      question: "How should you explain Python on your resume in an interview?",
      answer: `Avoid saying only:  
“I know Python.”  
A stronger answer:  
“I use Python for scripting, automation, backend development, and data-related tasks. I understand Python’s object model, mutability, references, functions, decorators, generators, OOP, exception handling, file handling, and standard-library usage. I can also explain Python memory management, the GIL, and when to use threading, multiprocessing, or asyncio.”  
If you built a project:  
“I built a Python automation tool that reads data from files, processes it using dictionaries and comprehensions, sends API requests, handles errors with custom exceptions, and stores results in JSON or CSV format.”  
That sounds credible because it connects language concepts with practical implementation.  `,
    },
  ],
};
