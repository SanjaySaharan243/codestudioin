// Independent TechDepth C++ content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const cppCourseModules: CourseModule[] = [
  {
    id: "cpp-m1",
    number: 1,
    title: "Module 1: C++ Foundations and Compilation",
    emoji: "⚙️",
    //summary: "Module 1: C++ Foundations and Compilation",
    content: `## Module 1: C++ Foundations and Compilation

### 1.1 Module Overview

This module introduces C++ as a multi-paradigm language that combines low-level control with high-level abstractions. You will write and compile your first program and learn the compiler flags that make you a safer programmer.

By the end of this module, you should be able to:

- Explain what C++ is and where it is used.
- Write, compile, and run a basic C++ program.
- Choose between \`'\\n'\` and \`std::endl\`.
- Compile with warning and sanitizer flags.
- Describe the learning path for the rest of the course.

---

### 1.2 What is C++?

C++ is a compiled, general-purpose language that supports several programming styles in one language:

- Procedural programming
- Object-oriented programming (OOP)
- Generic programming with templates
- Functional-style programming with lambdas and algorithms
- Systems and performance-sensitive programming

C++ is not "C with classes". It combines **low-level control** with **high-level abstractions**, and its most important modern idea is **RAII**: tying resource cleanup to object lifetime.

**Where C++ is used**

- DSA and competitive programming
- Game engines and computer graphics
- Operating systems, browsers, and databases
- Trading systems and high-performance backends
- Embedded systems, robotics, and simulation

---

### 1.3 Your First C++ Program

\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, CodeStudio!\\n";
    return 0;
}
\`\`\`

**Line-by-line**

- \`#include <iostream>\` brings in the input/output stream library.
- \`int main()\` is the entry point. Unlike C, \`main()\` with empty parentheses means "no parameters".
- \`std::cout\` writes to the console.
- \`<<\` is the stream insertion operator.
- \`return 0;\` signals success (optional in \`main\`, but good to show).

**\`'\\n'\` versus \`std::endl\`**

\`\`\`cpp
std::cout << "Hello\\n";          // newline only (preferred)
std::cout << "Hello" << std::endl; // newline AND flush
\`\`\`

\`std::endl\` flushes the output buffer every time, which is slower. Prefer \`'\\n'\` unless you truly need a flush.

---

### 1.4 Compiling a C++ Program

\`\`\`bash
g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o main
./main
\`\`\`

**Useful flags**

- \`-std=c++20\` uses C++20 language features.
- \`-Wall\` enables common warnings.
- \`-Wextra\` enables additional warnings.
- \`-Wpedantic\` warns about non-standard constructs.
- \`-g\` adds debugging information.
- \`-O2\` enables optimization.

**Recommended while learning**

\`\`\`bash
g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o main
\`\`\`

**Catching memory bugs during development**

\`\`\`bash
g++ -std=c++20 -Wall -Wextra -g \\
    -fsanitize=address,undefined main.cpp -o main
\`\`\`

AddressSanitizer and UndefinedBehaviorSanitizer catch many memory errors and undefined behavior at runtime. They are testing tools, not a replacement for correct design.

---

### 1.5 Learning Map

\`\`\`text
C++ Fundamentals
   ↓
Functions, References and Memory
   ↓
Classes and Objects
   ↓
Constructors and Destructors
   ↓
Encapsulation and Static Members
   ↓
Inheritance
   ↓
Polymorphism and Virtual Functions
   ↓
Abstraction and Interfaces
   ↓
Copying, Moving and Resource Ownership
   ↓
STL Containers, Iterators and Algorithms
   ↓
Templates and Generic Programming
   ↓
Exception Handling
   ↓
Modern C++ Features
   ↓
Concurrency Basics
   ↓
Common Bugs and Interview Practice
\`\`\`

---

### 1.6 What You Will Be Able to Do

After this course you should be able to:

- Explain the compilation process and program structure.
- Use classes, constructors, destructors, and encapsulation correctly.
- Explain inheritance, polymorphism, virtual functions, and abstract classes.
- Use pointers, references, and smart pointers appropriately.
- Explain shallow copy, deep copy, and move semantics.
- Apply the Rule of Three, Five, and Zero.
- Use STL containers, iterators, and algorithms.
- Write templates, lambdas, and exception-safe code.
- Avoid object slicing, leaks, dangling references, and undefined behavior.

---

### 1.7 Practice Exercises

1. Compile Hello World with \`-Wall -Wextra -Wpedantic\` and read every warning.
2. Replace \`'\\n'\` with \`std::endl\` and explain the difference.
3. Compile any program with \`-fsanitize=address,undefined\`.
4. Write your name and age on two lines using \`std::cout\`.

---

### 1.8 Module Recap

In this module, you learned:

- C++ is multi-paradigm and gives low-level control with high-level abstractions.
- Compile with warnings turned on and treat them as potential bugs.
- Prefer \`'\\n'\` over \`std::endl\`.
- Use sanitizers during development.`,
    quiz: [
      {
        q: "Which is usually preferred for a newline in C++?",
        options: ["std::endl", "'\\n'", "\\r", "std::flush"],
        answer: 1,
        explanation: "std::endl also flushes the stream, which is an unnecessary cost in most cases.",
      },
      {
        q: "What does -Wall -Wextra -Wpedantic do?",
        options: ["Optimizes code", "Enables helpful warnings", "Adds debug symbols", "Links libraries"],
        answer: 1,
        explanation: "These flags enable common, additional, and standards-pedantic warnings.",
      },
      {
        q: "What do AddressSanitizer and UBSan help catch?",
        options: ["Style issues", "Memory errors and undefined behavior at runtime", "Slow code", "Missing headers"],
        answer: 1,
        explanation: "They are development-time tools for finding memory bugs and undefined behavior.",
      },
      {
        q: "Which describes C++ best?",
        options: ["Only object-oriented", "Only procedural", "Multi-paradigm", "Only functional"],
        answer: 2,
        explanation: "C++ supports procedural, object-oriented, generic, and functional-style programming.",
      },
      {
        q: "What does int main() mean in C++?",
        options: ["Unspecified parameters", "No parameters", "Invalid", "Variadic"],
        answer: 1,
        explanation: "In C++ an empty parameter list means no parameters, unlike in C.",
      },
    ],
    drill: [
      "Compile Hello World with -Wall -Wextra -Wpedantic.",
      "Compile a program with -fsanitize=address,undefined.",
      "Explain endl versus '\\n' in 60 seconds.",
      "List five areas where C++ is used.",
      "Write the learning map from memory.",
    ],
  },
  {
    id: "cpp-m2",
    number: 2,
    title: "Module 2: Variables, Data Types, and References",
    emoji: "📦",
    summary: "Module 2: Variables, Data Types, and References",
    content: `## Module 2: Variables, Data Types, and References

### 2.1 Module Overview

This module covers C++ types, type deduction with auto, const, and references. References and const references are the foundation of efficient, safe parameter passing.

By the end of this module, you should be able to:

- Use the fundamental C++ types.
- Use braced initialization to catch narrowing.
- Use auto appropriately.
- Explain references and how they differ from pointers.
- Choose between pass by value, reference, and const reference.

---

### 2.2 Fundamental Types

- \`bool\` – \`true\` or \`false\`
- \`char\` – a character or small integer
- \`int\` – general integer
- \`long long\` – large integers
- \`float\` – single-precision decimal
- \`double\` – double-precision decimal (preferred for most decimals)
- \`wchar_t\`, \`char8_t\`, \`char16_t\`, \`char32_t\` – character and Unicode types
- \`void\` – no value

\`\`\`cpp
int age = 20;
long long population = 8'000'000'000LL;   // digit separators improve readability
double price = 499.99;
bool is_ready = true;
char grade = 'A';
\`\`\`

Exact type sizes depend on the platform, so use \`sizeof\` when it matters.

---

### 2.3 Braced Initialization

\`\`\`cpp
int a{10};
double b{3.14};
std::string name{"Sanjay"};
\`\`\`

Braces prevent **narrowing conversions**, which turns silent bugs into compile errors.

\`\`\`cpp
int x{3.5};   // error: narrowing conversion from double to int
int y = 3.5;  // compiles, silently truncates to 3
\`\`\`

---

### 2.4 \`auto\`

\`auto\` lets the compiler deduce the type from the initializer.

\`\`\`cpp
auto count = 10;           // int
auto price = 99.99;        // double
auto name = "CodeStudio";  // const char*
\`\`\`

**Use \`auto\` when**

- The type is obvious from the right-hand side.
- The full type would hurt readability.

\`\`\`cpp
std::vector<std::pair<int, std::string>> students;

for (const auto& student : students) {
    // read-only access without copying
}
\`\`\`

**Avoid \`auto\` when** it hides an important conversion or makes the code confusing.

---

### 2.5 \`const\`

\`\`\`cpp
const int max_users = 100;
const std::string platform = "CodeStudio";

// platform = "Other";   // compile error
\`\`\`

A \`const\` object cannot be modified after initialization.

---

### 2.6 References

A reference is an **alias** for an existing object.

\`\`\`cpp
int score = 90;
int& score_ref = score;

score_ref = 95;

std::cout << score << '\\n';   // 95
\`\`\`

**Rules**

- A reference must be initialized when declared.
- It ordinarily cannot be reseated to refer to another object.
- It is used like the original variable (no \`*\` needed).

---

### 2.7 Pass by Value, Reference, and \`const\` Reference

**Pass by value** – the function gets a copy.

\`\`\`cpp
void increase(int value) {
    value++;          // original unchanged
}
\`\`\`

**Pass by reference** – the function can modify the original.

\`\`\`cpp
void increase(int& value) {
    value++;          // original changes
}
\`\`\`

**Pass by \`const\` reference** – no copy, no modification.

\`\`\`cpp
void print_name(const std::string& name) {
    std::cout << name << '\\n';
}
\`\`\`

**Rule of thumb**

- Small types (\`int\`, \`double\`, \`char\`): pass by value.
- Large read-only objects (\`std::string\`, \`std::vector\`): pass by \`const T&\`.
- Objects the function must modify: pass by \`T&\`.

---

### 2.8 Pointer versus Reference

- A pointer stores an address, can be \`nullptr\`, and can be reseated.
- A reference is an alias, normally must refer to a valid object, and cannot be reseated.

\`\`\`cpp
int value = 10;

int* pointer = &value;
int& reference = value;

*pointer = 20;
reference = 30;   // both modify value
\`\`\`

Use a reference when the object is required. Use a pointer when "no object" is a valid state.

---

### 2.9 Practice Exercises

1. Write \`swap(int& a, int& b)\` and test it.
2. Write \`print_all(const std::vector<int>& values)\`.
3. Show the narrowing error with braced initialization.
4. Rewrite a loop using \`const auto&\`.

---

### 2.10 Module Recap

In this module, you learned:

- Prefer braced initialization to catch narrowing.
- Use \`auto\` for clarity, not to hide types.
- Pass large read-only objects by \`const T&\`.
- References are aliases; pointers can be null and reseated.`,
    quiz: [
      {
        q: "Which parameter style is best for a large read-only std::string?",
        options: ["std::string s", "std::string& s", "const std::string& s", "std::string* s"],
        answer: 2,
        explanation: "const T& avoids a copy and prevents modification.",
      },
      {
        q: "What does int x{3.5}; do?",
        options: ["Stores 3", "Compile error (narrowing)", "Stores 4", "Undefined behavior"],
        answer: 1,
        explanation: "Braced initialization rejects narrowing conversions.",
      },
      {
        q: "Can a reference be reseated to another object?",
        options: ["Yes, always", "No, not normally", "Only if const", "Only inside a class"],
        answer: 1,
        explanation: "A reference is an alias bound at initialization.",
      },
      {
        q: "What does auto x = 10; deduce?",
        options: ["double", "int", "long", "unsigned"],
        answer: 1,
        explanation: "An integer literal deduces int.",
      },
      {
        q: "Which can be nullptr?",
        options: ["A reference", "A pointer", "Both", "Neither"],
        answer: 1,
        explanation: "Only pointers can be null; references must refer to a valid object.",
      },
    ],
    drill: [
      "Write swap(int& a, int& b).",
      "Write print_all(const std::vector<int>&).",
      "Show the narrowing error with braces.",
      "Rewrite a loop with const auto&.",
      "Explain pointer versus reference in 60 seconds.",
    ],
  },
  {
    id: "cpp-m3",
    number: 3,
    title: "Module 3: Functions and Overloading",
    emoji: "🧮",
    summary: "Module 3: Functions and Overloading",
    content: `## Module 3: Functions and Overloading

### 3.1 Module Overview

This module explains how to declare and define functions, use default arguments, and overload functions by parameter list. It also clarifies what inline really means in modern C++.

By the end of this module, you should be able to:

- Declare and define functions.
- Use default arguments correctly.
- Overload functions and know the rules.
- Explain what inline means today.
- Return local objects safely.

---

### 3.2 Declaration and Definition

\`\`\`cpp
#include <iostream>

int add(int a, int b);   // declaration

int main() {
    std::cout << add(10, 20) << '\\n';
    return 0;
}

int add(int a, int b) {  // definition
    return a + b;
}
\`\`\`

---

### 3.3 Default Arguments

\`\`\`cpp
#include <iostream>
#include <string>

void greet(const std::string& name = "Student") {
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    greet();
    greet("Sanjay");
}
\`\`\`

**Output**

\`\`\`text
Hello, Student
Hello, Sanjay
\`\`\`

Declare default arguments **once**, normally in the function declaration, not again in the definition.

---

### 3.4 Function Overloading

Overloading means several functions with the **same name but different parameter lists**.

\`\`\`cpp
#include <iostream>
#include <string>

void print(int value) {
    std::cout << "Integer: " << value << '\\n';
}

void print(double value) {
    std::cout << "Double: " << value << '\\n';
}

void print(const std::string& value) {
    std::cout << "String: " << value << '\\n';
}
\`\`\`

The compiler chooses the correct function from the argument types and count. This is **compile-time polymorphism**.

**Return type alone cannot overload a function**

\`\`\`cpp
int get_value();
double get_value();   // invalid: only the return type differs
\`\`\`

---

### 3.5 \`inline\` Functions

\`\`\`cpp
inline int square(int value) {
    return value * value;
}
\`\`\`

\`inline\` does **not** force the compiler to paste the body at the call site. Compilers decide inlining for themselves. In modern C++, \`inline\` mainly allows identical definitions in several translation units (useful for header-defined functions).

---

### 3.6 Returning Values and Avoiding Copies

\`\`\`cpp
std::string make_greeting(const std::string& name) {
    return "Hello, " + name;   // returned efficiently (copy elision / move)
}
\`\`\`

Return local objects **by value**. Never return a reference or pointer to a local variable.

---

### 3.7 Practice Exercises

1. Write three overloads of \`area()\` for circle, rectangle, and square.
2. Add a default argument for a tax rate to a \`price_with_tax()\` function.
3. Explain why \`int f(); double f();\` does not compile.

---

### 3.8 Module Recap

In this module, you learned:

- Overloading is resolved at compile time using parameters, not return type.
- Put default arguments in the declaration only.
- \`inline\` is mostly about linkage, not forced inlining.
- Return local objects by value.`,
    quiz: [
      {
        q: "Can two functions differ only by return type?",
        options: ["Yes", "No", "Only in classes", "Only with templates"],
        answer: 1,
        explanation: "Overloads must differ in parameter lists.",
      },
      {
        q: "Where should a default argument be declared?",
        options: ["In both declaration and definition", "In the declaration only", "In the definition only", "In main"],
        answer: 1,
        explanation: "Declare it once, normally in the declaration.",
      },
      {
        q: "Does inline force the compiler to inline a function?",
        options: ["Yes", "No, it is a hint and affects linkage", "Only at -O3", "Only for templates"],
        answer: 1,
        explanation: "Compilers decide inlining; inline mostly permits identical definitions across translation units.",
      },
      {
        q: "Overloading is resolved at:",
        options: ["Runtime", "Compile time", "Link time", "Load time"],
        answer: 1,
        explanation: "The compiler picks the overload from the arguments.",
      },
      {
        q: "What is safe to return from a function?",
        options: [
          "Reference to a local",
          "Pointer to a local",
          "A local object by value",
          "Address of a parameter copy",
        ],
        answer: 2,
        explanation: "Return local objects by value.",
      },
    ],
    drill: [
      "Write three overloads of print().",
      "Add a default argument to greet().",
      "Explain why int f(); double f(); fails.",
      "Write an inline square() in a header.",
      "Explain overloading in 60 seconds.",
    ],
  },
  {
    id: "cpp-m4",
    number: 4,
    title: "Module 4: Classes, Objects, and Encapsulation",
    emoji: "🏛️",
    summary: "Module 4: Classes, Objects, and Encapsulation",
    content: `## Module 4: Classes, Objects, and Encapsulation

### 4.1 Module Overview

This module introduces classes as types that combine data and behavior. You will use access modifiers, protect invariants with encapsulation, and learn how class differs from struct.

By the end of this module, you should be able to:

- Define classes and create objects.
- Use public, private, and protected correctly.
- Protect invariants with encapsulation.
- Mark non-modifying member functions const.
- Split a class into header and source files.

---

### 4.2 What is a Class?

A class is a user-defined type that combines **data** and the **functions** that operate on that data.

\`\`\`cpp
#include <iostream>
#include <string>

class Student {
public:
    std::string name;
    int roll_number;

    void introduce() const {
        std::cout << "I am " << name
                  << ", roll number " << roll_number << '\\n';
    }
};

int main() {
    Student student;

    student.name = "Sanjay";
    student.roll_number = 101;

    student.introduce();
}
\`\`\`

An **object** is an instance of a class. Here \`Student\` is the class and \`student\` is the object.

---

### 4.3 Access Modifiers

- \`public\` – accessible from anywhere the object is accessible.
- \`private\` – accessible only from member functions and friends of the class.
- \`protected\` – accessible from the class, its friends, and derived classes.

---

### 4.4 Encapsulation

Encapsulation means keeping data and behavior together while **controlling direct access** to internal state.

\`\`\`cpp
#include <iostream>
#include <stdexcept>

class BankAccount {
private:
    double balance;

public:
    explicit BankAccount(double initial_balance)
        : balance(initial_balance) {
        if (initial_balance < 0) {
            throw std::invalid_argument("Balance cannot be negative");
        }
    }

    void deposit(double amount) {
        if (amount <= 0) {
            throw std::invalid_argument("Deposit must be positive");
        }
        balance += amount;
    }

    bool withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }
        balance -= amount;
        return true;
    }

    double get_balance() const {
        return balance;
    }
};
\`\`\`

Outside code cannot write \`account.balance = -1000;\` because the member is private. The class protects its own **invariant**: the balance never becomes invalid through uncontrolled access.

---

### 4.5 \`const\` Member Functions

\`\`\`cpp
double get_balance() const {
    return balance;
}
\`\`\`

A \`const\` after the parameter list promises the function does not modify the object's observable state. It also lets the function be called on \`const\` objects.

---

### 4.6 \`class\` versus \`struct\`

In C++ they are almost identical. The main difference is **default access**.

\`\`\`cpp
struct User {
    int id;   // public by default
};

class Account {
    int id;   // private by default
};
\`\`\`

Also, \`struct\` inherits **publicly** by default and \`class\` inherits **privately** by default.

**Convention**

- Use \`struct\` for simple data-centric types.
- Use \`class\` for types with invariants, encapsulation, and behavior.

---

### 4.7 Separating Declaration and Implementation

\`\`\`cpp
// student.h
#pragma once
#include <string>

class Student {
public:
    Student(const std::string& name, int roll);
    void display() const;

private:
    std::string name_;
    int roll_;
};
\`\`\`

\`\`\`cpp
// student.cpp
#include "student.h"
#include <iostream>

Student::Student(const std::string& name, int roll)
    : name_(name), roll_(roll) {}

void Student::display() const {
    std::cout << name_ << " - " << roll_ << '\\n';
}
\`\`\`

Use the scope operator \`Student::\` to define member functions outside the class. A trailing underscore on private members is a common naming convention.

---

### 4.8 Practice Exercises

1. Create a \`Rectangle\` class with private width and height and a \`const\` \`area()\`.
2. Add validation so width and height must be positive.
3. Split your class into \`.h\` and \`.cpp\` files.
4. Show that a private member cannot be accessed from \`main\`.

---

### 4.9 Module Recap

In this module, you learned:

- A class is a type; an object is an instance.
- Make data private and expose a small, safe public interface.
- Mark non-modifying member functions \`const\`.
- \`class\` and \`struct\` differ mainly in default access.`,
    quiz: [
      {
        q: "What is the default access in a class?",
        options: ["public", "private", "protected", "none"],
        answer: 1,
        explanation: "class members are private by default; struct members are public.",
      },
      {
        q: "What does a const member function promise?",
        options: ["It is faster", "It does not modify observable state", "It is static", "It cannot be called"],
        answer: 1,
        explanation: "It can be called on const objects and must not modify the object.",
      },
      {
        q: "What is an invariant?",
        options: ["A loop counter", "A rule the class always keeps true", "A constant", "A template parameter"],
        answer: 1,
        explanation: "Encapsulation lets the class protect rules such as 'balance is never negative'.",
      },
      {
        q: "What is a class versus an object?",
        options: ["Same thing", "Class is a type, object is an instance", "Object is a type", "Class is a function"],
        answer: 1,
        explanation: "A class is the blueprint; an object is an instance.",
      },
      {
        q: "How do you define a member function outside the class?",
        options: ["Class::function", "Class->function", "Class.function", "function::Class"],
        answer: 0,
        explanation: "Use the scope resolution operator.",
      },
    ],
    drill: [
      "Write a Rectangle class with validation.",
      "Add a const area() function.",
      "Split a class into .h and .cpp.",
      "Show a private member cannot be accessed from main.",
      "Explain encapsulation in 60 seconds.",
    ],
  },
  {
    id: "cpp-m5",
    number: 5,
    title: "Module 5: Constructors, Destructors, and RAII",
    emoji: "🔧",
    summary: "Module 5: Constructors, Destructors, and RAII",
    content: `## Module 5: Constructors, Destructors, and RAII

### 5.1 Module Overview

This module covers how objects are created and destroyed. You will learn initializer lists, explicit constructors, destructors, and RAII, the idea that most of modern C++ is built on.

By the end of this module, you should be able to:

- Write default, parameterized, and copy constructors.
- Use member initializer lists.
- Use explicit to prevent implicit conversions.
- Write destructors.
- Explain and apply RAII.

---

### 5.2 Constructors

A constructor initializes an object when it is created. It has the class name, no return type, and can be overloaded.

\`\`\`cpp
#include <iostream>
#include <string>

class Student {
private:
    std::string name;
    int roll_number;

public:
    Student(const std::string& student_name, int student_roll_number)
        : name(student_name), roll_number(student_roll_number) {
    }

    void display() const {
        std::cout << name << " - " << roll_number << '\\n';
    }
};

int main() {
    Student student("Sanjay", 101);
    student.display();
}
\`\`\`

---

### 5.3 Member Initializer List

\`\`\`cpp
Student(const std::string& student_name, int student_roll_number)
    : name(student_name), roll_number(student_roll_number) {
}
\`\`\`

Members are initialized **directly**, before the constructor body runs. Assigning inside the body means default-construct first, then assign.

**It is mandatory for**

- \`const\` data members
- Reference members
- Base-class construction
- Member objects with no default constructor

Members are initialized in the order they are **declared in the class**, not the order in the initializer list.

---

### 5.4 Default and Parameterized Constructors

\`\`\`cpp
class Counter {
public:
    Counter() : value(0) {}                         // default constructor
    explicit Counter(int initial) : value(initial) {} // parameterized

private:
    int value;
};
\`\`\`

You can also use a default member initializer:

\`\`\`cpp
class Counter {
private:
    int value = 0;
};
\`\`\`

---

### 5.5 Why \`explicit\` Matters

A single-argument constructor allows **implicit conversion**:

\`\`\`cpp
class Score {
public:
    Score(int value) : value(value) {}
private:
    int value;
};

Score score = 95;   // compiles: int silently converts to Score
\`\`\`

Prefer \`explicit\`:

\`\`\`cpp
class Score {
public:
    explicit Score(int value) : value(value) {}
private:
    int value;
};

Score score(95);        // OK
// Score s = 95;        // error
\`\`\`

---

### 5.6 Delegating Constructors

\`\`\`cpp
class Student {
public:
    Student() : Student("Unknown", 0) {}
    Student(const std::string& name, int roll)
        : name(name), roll(roll) {}

private:
    std::string name;
    int roll;
};
\`\`\`

One constructor can call another to avoid repeating initialization logic.

---

### 5.7 Copy Constructor

A copy constructor creates a new object from an existing one.

\`\`\`cpp
class Student {
public:
    Student(const Student& other)
        : name(other.name), roll_number(other.roll_number) {
    }

private:
    std::string name;
    int roll_number;
};
\`\`\`

For classes made of well-behaved standard types, the compiler-generated copy constructor is usually enough.

---

### 5.8 Destructors

A destructor runs automatically when an object's lifetime ends.

\`\`\`cpp
#include <iostream>

class Logger {
public:
    Logger()  { std::cout << "Logger started\\n"; }
    ~Logger() { std::cout << "Logger stopped\\n"; }
};

int main() {
    Logger logger;
}   // destructor runs here automatically
\`\`\`

A destructor has no return type, no parameters, the name \`~ClassName\`, and cannot be overloaded.

---

### 5.9 RAII: Resource Acquisition Is Initialization

RAII is one of the most important ideas in C++.

1. Acquire a resource in the constructor.
2. Release it in the destructor.
3. Let scope control the cleanup.

Resources include heap memory, files, locks, sockets, database connections, and threads.

\`\`\`cpp
#include <fstream>
#include <stdexcept>
#include <string>

void write_message(const std::string& message) {
    std::ofstream file("log.txt");

    if (!file) {
        throw std::runtime_error("Could not open file");
    }

    file << message << '\\n';
}   // file closes automatically, even if an exception was thrown
\`\`\`

RAII guarantees cleanup on early return and during exceptions. Modern C++ expresses ownership with RAII types: containers, strings, file streams, locks, and smart pointers.

---

### 5.10 Constructor and Destructor Comparison

- A constructor initializes; a destructor cleans up.
- Constructors can be overloaded and take parameters; a destructor cannot.
- A class can have many constructors but exactly one destructor.

---

### 5.11 Practice Exercises

1. Create a \`Timer\` class that prints when constructed and destroyed.
2. Write a \`FileGuard\` RAII class that opens a file in the constructor and closes it in the destructor.
3. Show why a \`const\` member requires an initializer list.
4. Make a one-argument constructor \`explicit\` and observe the compile error.

---

### 5.12 Module Recap

In this module, you learned:

- Prefer member initializer lists.
- Mark single-argument constructors \`explicit\`.
- Destructors enable RAII cleanup.
- Design classes so scope handles resource release.`,
    quiz: [
      {
        q: "Which members must be set in an initializer list?",
        options: ["int members", "const and reference members", "static members", "Pointers only"],
        answer: 1,
        explanation: "const and reference members cannot be assigned later.",
      },
      {
        q: "What does explicit do on a constructor?",
        options: ["Makes it faster", "Prevents implicit conversions", "Makes it private", "Makes it virtual"],
        answer: 1,
        explanation: "It stops Score s = 95; from compiling.",
      },
      {
        q: "What does RAII mean?",
        options: [
          "Resource Acquisition Is Initialization",
          "Random Access In Iterators",
          "Reference And Instance Idiom",
          "Runtime Allocation Is Immediate",
        ],
        answer: 0,
        explanation: "Acquire in the constructor, release in the destructor.",
      },
      {
        q: "Can a destructor be overloaded?",
        options: ["Yes", "No", "Only if virtual", "Only in templates"],
        answer: 1,
        explanation: "A class has exactly one destructor with no parameters.",
      },
      {
        q: "When does a local object's destructor run?",
        options: ["At program exit", "When it leaves scope", "Never", "On the next line"],
        answer: 1,
        explanation: "Scope controls lifetime, including during exceptions.",
      },
    ],
    drill: [
      "Create a Timer class that prints on construction and destruction.",
      "Write a FileGuard RAII class.",
      "Make a one-argument constructor explicit and see the error.",
      "Use a delegating constructor.",
      "Explain RAII in 60 seconds.",
    ],
  },
  {
    id: "cpp-m6",
    number: 6,
    title: "Module 6: The this Pointer and Static Members",
    emoji: "📍",
    summary: "Module 6: The this Pointer and Static Members",
    content: `## Module 6: The this Pointer and Static Members

### 6.1 Module Overview

This module covers the implicit this pointer, method chaining, and static data members and functions that belong to the class rather than to individual objects.

By the end of this module, you should be able to:

- Use this to resolve names and chain calls.
- Return *this by reference.
- Define static data members and functions.
- Explain why static functions have no this.
- Count live objects with a static counter.

---

### 6.2 The \`this\` Pointer

Inside a non-static member function, \`this\` points to the current object.

\`\`\`cpp
#include <iostream>
#include <string>

class User {
private:
    std::string name;

public:
    User(const std::string& name)
        : name(name) {
    }

    void print_name() const {
        std::cout << this->name << '\\n';
    }
};
\`\`\`

**Use cases**

- Resolving naming conflicts between parameters and members.
- Returning \`*this\` for method chaining.
- Passing the current object to another function.
- Comparing object identity.

\`this\` is not available in static member functions.

---

### 6.3 Method Chaining

\`\`\`cpp
class Counter {
private:
    int value = 0;

public:
    Counter& increment() {
        ++value;
        return *this;
    }

    Counter& decrement() {
        --value;
        return *this;
    }

    int get_value() const {
        return value;
    }
};
\`\`\`

\`\`\`cpp
Counter counter;
counter.increment().increment().decrement();
\`\`\`

Each call returns a reference to the same object, so calls can be chained.

---

### 6.4 Static Data Members

A static data member belongs to the **class**, not to each object.

\`\`\`cpp
#include <iostream>

class User {
private:
    static int total_users;

public:
    User() {
        total_users++;
    }

    static int get_total_users() {
        return total_users;
    }
};

int User::total_users = 0;

int main() {
    User a;
    User b;

    std::cout << User::get_total_users() << '\\n';   // 2
}
\`\`\`

Since C++17 you can define it inside the class:

\`\`\`cpp
class User {
    static inline int total_users = 0;
};
\`\`\`

---

### 6.5 Static Member Functions

A static member function belongs to the class and has **no \`this\` pointer**.

\`\`\`cpp
class MathUtil {
public:
    static int square(int value) {
        return value * value;
    }
};

int result = MathUtil::square(5);
\`\`\`

It can directly access only static members, because it is not tied to an object.

---

### 6.6 Practice Exercises

1. Add a static counter that tracks live objects (increment in constructor, decrement in destructor).
2. Build a \`Calculator\` class with chainable \`add()\` and \`subtract()\`.
3. Explain why a static function cannot use \`this\`.

---

### 6.7 Module Recap

In this module, you learned:

- \`this\` points to the current object in non-static members.
- Return \`*this\` by reference to enable chaining.
- Static members are shared by all objects of the class.
- Static functions have no \`this\`.`,
    quiz: [
      {
        q: "What is this inside a non-static member function?",
        options: [
          "A reference to the class",
          "A pointer to the current object",
          "A static member",
          "A copy of the object",
        ],
        answer: 1,
        explanation: "this points to the object the function was called on.",
      },
      {
        q: "What should a chainable method return?",
        options: ["void", "*this by reference", "this by value", "a copy"],
        answer: 1,
        explanation: "Returning Counter& lets calls chain.",
      },
      {
        q: "Static data members belong to:",
        options: ["Each object", "The class", "The compiler", "The stack"],
        answer: 1,
        explanation: "They are shared by all objects.",
      },
      {
        q: "Can a static member function use this?",
        options: ["Yes", "No", "Only if const", "Only in templates"],
        answer: 1,
        explanation: "Static functions are not tied to an object.",
      },
      {
        q: "Which keyword defines an in-class static initializer in C++17?",
        options: ["extern", "inline", "constexpr only", "mutable"],
        answer: 1,
        explanation: "static inline int x = 0; defines it in the class.",
      },
    ],
    drill: [
      "Add a live-object counter to a class.",
      "Build a chainable Calculator.",
      "Explain why static functions cannot use this.",
      "Define a static utility class.",
      "Explain static members in 60 seconds.",
    ],
  },
  {
    id: "cpp-m7",
    number: 7,
    title: "Module 7: Inheritance",
    emoji: "🧬",
    summary: "Module 7: Inheritance",
    content: `## Module 7: Inheritance

### 7.1 Module Overview

This module explains how a derived class reuses and extends a base class. You will learn access modes, construction order, name hiding, and when composition is the better choice.

By the end of this module, you should be able to:

- Write derived classes using public inheritance.
- Call base constructors from a derived class.
- Predict constructor and destructor order.
- Explain inheritance access modes.
- Choose between inheritance and composition.

---

### 7.2 What is Inheritance?

Inheritance lets a **derived class** reuse and extend a **base class**.

\`\`\`cpp
#include <iostream>
#include <string>

class Person {
protected:
    std::string name;

public:
    Person(const std::string& name)
        : name(name) {
    }

    void introduce() const {
        std::cout << "Name: " << name << '\\n';
    }
};

class Student : public Person {
private:
    int roll_number;

public:
    Student(const std::string& name, int roll_number)
        : Person(name), roll_number(roll_number) {
    }

    void show_details() const {
        introduce();
        std::cout << "Roll number: " << roll_number << '\\n';
    }
};

int main() {
    Student student("Sanjay", 101);
    student.show_details();
}
\`\`\`

The derived constructor calls the base constructor in its initializer list.

---

### 7.3 Types of Inheritance

- **Single** – one derived class from one base class.
- **Multilevel** – a class inherits from a derived class.
- **Hierarchical** – several derived classes from one base.
- **Multiple** – one class inherits from several bases.
- **Hybrid** – a combination of the above.

---

### 7.4 Inheritance Access Modes

\`\`\`cpp
class Derived : public Base {};
\`\`\`

- **public inheritance:** public stays public, protected stays protected.
- **protected inheritance:** public and protected become protected.
- **private inheritance:** public and protected become private.

Private members of the base are never directly accessible in the derived class.

**Use public inheritance for "is-a" relationships**

- A \`Student\` is a \`Person\`.
- A \`Car\` is a \`Vehicle\`.
- A \`SavingsAccount\` is an \`Account\`.

If the relationship is "has-a" or "implemented in terms of", prefer **composition** (a member object) over inheritance.

---

### 7.5 Constructor and Destructor Order

For a derived object:

1. Base constructor runs first.
2. Derived constructor runs second.
3. Derived destructor runs first.
4. Base destructor runs last.

\`\`\`cpp
#include <iostream>

class Base {
public:
    Base()  { std::cout << "Base constructor\\n"; }
    ~Base() { std::cout << "Base destructor\\n"; }
};

class Derived : public Base {
public:
    Derived()  { std::cout << "Derived constructor\\n"; }
    ~Derived() { std::cout << "Derived destructor\\n"; }
};

int main() {
    Derived d;
}
\`\`\`

**Output**

\`\`\`text
Base constructor
Derived constructor
Derived destructor
Base destructor
\`\`\`

---

### 7.6 Name Hiding

A function in the derived class with the same name as a base function **hides** all base overloads with that name.

\`\`\`cpp
class Base {
public:
    void show(int) {}
};

class Derived : public Base {
public:
    void show(const char*) {}
    using Base::show;   // brings the base overloads back into scope
};
\`\`\`

---

### 7.7 The Diamond Problem

\`\`\`text
      Animal
      /    \\
   Mammal  Winged
      \\    /
        Bat
\`\`\`

Without care, \`Bat\` would contain two \`Animal\` subobjects. Virtual inheritance solves this:

\`\`\`cpp
class Animal {};
class Mammal : virtual public Animal {};
class Winged : virtual public Animal {};
class Bat : public Mammal, public Winged {};
\`\`\`

Multiple inheritance is powerful but complicated. Prefer interfaces and composition when possible.

---

### 7.8 Practice Exercises

1. Build \`Vehicle\` → \`Car\` → \`ElectricCar\` and print constructor/destructor order.
2. Show a case where composition is better than inheritance.
3. Reproduce name hiding and fix it with \`using\`.

---

### 7.9 Module Recap

In this module, you learned:

- Use public inheritance for true "is-a" relationships.
- Base constructors run first, destructors last.
- Prefer composition when the relationship is not "is-a".
- Virtual inheritance addresses the diamond problem.`,
    quiz: [
      {
        q: "Which relationship suits public inheritance?",
        options: ["has-a", "is-a", "uses-a", "knows-a"],
        answer: 1,
        explanation: "Public inheritance models is-a relationships.",
      },
      {
        q: "Which runs first when creating a derived object?",
        options: ["Derived constructor", "Base constructor", "Derived destructor", "Base destructor"],
        answer: 1,
        explanation: "Base is constructed first and destroyed last.",
      },
      {
        q: "What does private inheritance mean?",
        options: ["is-a", "implemented in terms of", "same as public", "invalid"],
        answer: 1,
        explanation: "It is closer to composition than to is-a.",
      },
      {
        q: "Which problem does virtual inheritance solve?",
        options: ["Slicing", "The diamond problem", "Memory leaks", "Name mangling"],
        answer: 1,
        explanation: "It prevents duplicate base subobjects.",
      },
      {
        q: "What does a same-named derived function do to base overloads?",
        options: ["Overrides all", "Hides them", "Merges them", "Deletes them"],
        answer: 1,
        explanation: "Use 'using Base::name;' to bring them back.",
      },
    ],
    drill: [
      "Build Vehicle, Car, and ElectricCar and print construction order.",
      "Show a case where composition beats inheritance.",
      "Reproduce name hiding and fix it with using.",
      "Draw the diamond problem.",
      "Explain is-a versus has-a in 60 seconds.",
    ],
  },
  {
    id: "cpp-m8",
    number: 8,
    title: "Module 8: Polymorphism and Virtual Functions",
    emoji: "🎭",
    summary: "Module 8: Polymorphism and Virtual Functions",
    content: `## Module 8: Polymorphism and Virtual Functions

### 8.1 Module Overview

This module is the heart of C++ OOP. You will use virtual functions, override, abstract classes, and virtual destructors, and learn how object slicing breaks polymorphism.

By the end of this module, you should be able to:

- Explain compile-time versus runtime polymorphism.
- Override virtual functions with override.
- Define abstract classes with pure virtual functions.
- Explain why base classes need virtual destructors.
- Recognize and prevent object slicing.

---

### 8.2 What is Polymorphism?

Polymorphism means "many forms": one interface, different behavior depending on the actual object.

**Compile-time polymorphism** (resolved by the compiler)

- Function overloading
- Operator overloading
- Templates

**Runtime polymorphism** (resolved while the program runs)

- Virtual functions and overriding

---

### 8.3 Virtual Functions and Overriding

A virtual function is declared with \`virtual\` in the base class. When called through a **base pointer or reference**, the version for the actual object type runs.

\`\`\`cpp
#include <iostream>
#include <memory>

class Shape {
public:
    virtual void draw() const {
        std::cout << "Drawing a generic shape\\n";
    }

    virtual ~Shape() = default;
};

class Circle : public Shape {
public:
    void draw() const override {
        std::cout << "Drawing a circle\\n";
    }
};

class Rectangle : public Shape {
public:
    void draw() const override {
        std::cout << "Drawing a rectangle\\n";
    }
};

int main() {
    std::unique_ptr<Shape> shape = std::make_unique<Circle>();
    shape->draw();
}
\`\`\`

**Output**

\`\`\`text
Drawing a circle
\`\`\`

The call is resolved from the actual object (\`Circle\`), not the pointer type (\`Shape\`).

---

### 8.4 Why \`override\` Should Always Be Used

\`\`\`cpp
class Animal {
public:
    virtual void sound() const {
        std::cout << "Animal makes a sound\\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() const override {
        std::cout << "Dog barks\\n";
    }
};
\`\`\`

\`override\` tells the compiler you intend to override a base virtual function. If the signature is wrong, you get a compile error instead of a silent bug.

\`\`\`cpp
class Dog : public Animal {
public:
    void sound(int volume) override {   // error: no matching base virtual
    }
};
\`\`\`

You can also use \`final\` to stop further overriding or inheriting.

---

### 8.5 How Virtual Dispatch Works (Interview Depth)

Most implementations use a **vtable** (virtual table):

- Each class with virtual functions has a table of function pointers.
- Each object holds a hidden **vptr** pointing to its class's table.
- A virtual call looks up the function through the vptr at runtime.

This adds a small cost: one extra pointer per object and an indirect call. The C++ standard does not mandate vtables, but nearly all compilers use them.

---

### 8.6 Pure Virtual Functions and Abstract Classes

\`\`\`cpp
class PaymentProcessor {
public:
    virtual bool process(double amount) = 0;   // pure virtual
    virtual ~PaymentProcessor() = default;
};
\`\`\`

A class with at least one pure virtual function is **abstract**. You cannot create objects of it.

\`\`\`cpp
// PaymentProcessor processor;   // invalid

class CardPaymentProcessor : public PaymentProcessor {
public:
    bool process(double amount) override {
        return amount > 0;
    }
};
\`\`\`

A derived class must implement every pure virtual function to become concrete.

---

### 8.7 Virtual Destructors

If a class is used polymorphically, give it a **virtual destructor**.

**Wrong**

\`\`\`cpp
class Base {
public:
    ~Base() {
        std::cout << "Base destroyed\\n";
    }
};

class Derived : public Base {
public:
    ~Derived() {
        std::cout << "Derived destroyed\\n";
    }
};

Base* object = new Derived();
delete object;   // undefined behavior: Derived destructor may not run
\`\`\`

**Correct**

\`\`\`cpp
class Base {
public:
    virtual ~Base() = default;
};
\`\`\`

Now deleting through a \`Base*\` correctly runs the derived destructor first.

---

### 8.8 Object Slicing

Slicing happens when a derived object is copied into a base object **by value**; the derived part is lost.

\`\`\`cpp
class Animal {
public:
    virtual void sound() const {
        std::cout << "Generic animal\\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() const override {
        std::cout << "Bark\\n";
    }
};

void make_sound(Animal animal) {   // by value: slicing!
    animal.sound();
}

Dog dog;
make_sound(dog);   // prints "Generic animal"
\`\`\`

**Fix: use a reference or pointer**

\`\`\`cpp
void make_sound(const Animal& animal) {
    animal.sound();   // prints "Bark"
}
\`\`\`

---

### 8.9 Calling Virtual Functions in Constructors

During a base-class constructor, the object is still a base object, so virtual calls resolve to the **base** version, not the derived override. Avoid calling virtual functions from constructors and destructors.

---

### 8.10 Overloading versus Overriding

- **Overloading:** same name, different parameters, same scope, resolved at compile time.
- **Overriding:** derived class redefines a base virtual function with the same signature, resolved at runtime.

---

### 8.11 Practice Exercises

1. Build \`Shape\` → \`Circle\`, \`Rectangle\` with a pure virtual \`area()\`.
2. Store shapes in \`std::vector<std::unique_ptr<Shape>>\` and print all areas.
3. Remove \`virtual\` from the destructor and run with AddressSanitizer.
4. Reproduce object slicing and fix it.
5. Add a typo to an override and watch \`override\` catch it.

---

### 8.12 Module Recap

In this module, you learned:

- Virtual functions give runtime polymorphism through base pointers or references.
- Always use \`override\`.
- Polymorphic base classes need virtual destructors.
- Pass polymorphic objects by reference or pointer, never by value.`,
    quiz: [
      {
        q: "Why use the override keyword?",
        options: [
          "Speed",
          "The compiler checks you really override a base virtual",
          "It makes functions static",
          "It allows overloading",
        ],
        answer: 1,
        explanation: "A wrong signature becomes a compile error.",
      },
      {
        q: "What happens deleting a Derived through Base* with a non-virtual destructor?",
        options: ["Works fine", "Undefined behavior", "Compile error", "Only a warning"],
        answer: 1,
        explanation: "The derived destructor may not run.",
      },
      {
        q: "What is an abstract class?",
        options: [
          "One with no members",
          "One with a pure virtual function",
          "One with a template",
          "One that is final",
        ],
        answer: 1,
        explanation: "You cannot instantiate it directly.",
      },
      {
        q: "What is object slicing?",
        options: [
          "Splitting a vector",
          "Copying a derived object into a base object by value",
          "Deleting a pointer",
          "Hiding a member",
        ],
        answer: 1,
        explanation: "The derived part is lost.",
      },
      {
        q: "Typical mechanism for virtual dispatch?",
        options: ["vtable and vptr", "Macros", "Templates", "RTTI only"],
        answer: 0,
        explanation: "Each object holds a hidden vptr to its class's table.",
      },
    ],
    drill: [
      "Build Shape, Circle, Rectangle with virtual area().",
      "Store shapes in vector<unique_ptr<Shape>>.",
      "Remove the virtual destructor and run with ASan.",
      "Reproduce and fix slicing.",
      "Explain virtual dispatch in 60 seconds.",
    ],
  },
  {
    id: "cpp-m9",
    number: 9,
    title: "Module 9: Abstraction, Interfaces, and Friend Functions",
    emoji: "🧩",
    summary: "Module 9: Abstraction, Interfaces, and Friend Functions",
    content: `## Module 9: Abstraction, Interfaces, and Friend Functions

### 9.1 Module Overview

This module shows how to expose essential behavior while hiding details, design interface-style classes, use friend functions sparingly, and overload operators sensibly.

By the end of this module, you should be able to:

- Explain abstraction and how C++ implements it.
- Write interface-style classes with pure virtual functions.
- Use friend functions responsibly.
- Overload operators with natural meaning.
- Depend on abstractions instead of concrete types.

---

### 9.2 Abstraction

Abstraction means exposing **essential behavior** while hiding unnecessary details. A caller writes:

\`\`\`cpp
processor.process(499.0);
\`\`\`

without knowing how networking, validation, logging, or encryption work internally.

In C++, abstraction is built with classes, private members, public methods, abstract classes, and pure virtual functions.

---

### 9.3 Interface-Style Design

C++ has no \`interface\` keyword. A class with **only pure virtual functions** acts as an interface.

\`\`\`cpp
#include <iostream>
#include <string>

class Notifier {
public:
    virtual void send(const std::string& message) = 0;
    virtual ~Notifier() = default;
};

class EmailNotifier : public Notifier {
public:
    void send(const std::string& message) override {
        std::cout << "Email: " << message << '\\n';
    }
};

class SMSNotifier : public Notifier {
public:
    void send(const std::string& message) override {
        std::cout << "SMS: " << message << '\\n';
    }
};

void alert(Notifier& notifier) {
    notifier.send("Server is down");
}
\`\`\`

\`alert()\` depends on the abstract \`Notifier\`, not on a specific delivery method. This is how you write flexible, testable code.

---

### 9.4 Friend Functions

A friend function is **not a member**, but it can access private and protected members.

\`\`\`cpp
#include <iostream>

class Box {
private:
    int width;

public:
    explicit Box(int width)
        : width(width) {
    }

    friend void print_width(const Box& box);
};

void print_width(const Box& box) {
    std::cout << "Width: " << box.width << '\\n';
}
\`\`\`

Friendship deliberately weakens encapsulation. Prefer public methods unless friendship is genuinely needed.

**Valid uses**

- Operator overloading (for example \`operator<<\`)
- Closely related helper functions
- Symmetric operations needing internal access
- Carefully controlled testing

---

### 9.5 Operator Overloading

\`\`\`cpp
#include <iostream>

class Point {
public:
    Point(int x, int y) : x(x), y(y) {}

    Point operator+(const Point& other) const {
        return Point(x + other.x, y + other.y);
    }

    friend std::ostream& operator<<(std::ostream& out, const Point& p) {
        return out << "(" << p.x << ", " << p.y << ")";
    }

private:
    int x, y;
};

int main() {
    Point a(1, 2), b(3, 4);
    std::cout << a + b << '\\n';   // (4, 6)
}
\`\`\`

**Guidelines**

- Overload operators only when the meaning is natural and obvious.
- Keep the usual semantics (\`+\` should not subtract).
- Make non-modifying operators \`const\`.

---

### 9.6 Practice Exercises

1. Define a \`Logger\` interface with \`ConsoleLogger\` and \`FileLogger\` implementations.
2. Overload \`operator==\` and \`operator<<\` for a \`Point\` class.
3. Replace a friend function with a public getter and compare designs.

---

### 9.7 Module Recap

In this module, you learned:

- Abstract classes with pure virtual functions act as interfaces.
- Depend on abstractions, not concrete types.
- Use \`friend\` sparingly.
- Overload operators only when the meaning is obvious.`,
    quiz: [
      {
        q: "What acts as an interface in C++?",
        options: ["A class with only pure virtual functions", "A struct", "A template", "A namespace"],
        answer: 0,
        explanation: "C++ has no interface keyword.",
      },
      {
        q: "What does friend do?",
        options: [
          "Makes a function a member",
          "Lets a non-member access private members",
          "Makes a class final",
          "Adds inheritance",
        ],
        answer: 1,
        explanation: "It weakens encapsulation, so use it sparingly.",
      },
      {
        q: "A good use of friend is:",
        options: ["Everything", "operator<< for a class", "Hiding data", "Replacing getters always"],
        answer: 1,
        explanation: "Stream insertion often needs friendship.",
      },
      {
        q: "Which principle improves flexibility?",
        options: ["Depend on abstractions", "Depend on concrete classes", "Use globals", "Avoid classes"],
        answer: 0,
        explanation: "Code using Notifier works with any implementation.",
      },
      {
        q: "Should + subtract?",
        options: ["Yes", "No, keep operator meaning natural", "Only for ints", "Always"],
        answer: 1,
        explanation: "Overload operators only when the meaning is obvious.",
      },
    ],
    drill: [
      "Define a Logger interface with two implementations.",
      "Overload operator== and operator<< for Point.",
      "Replace a friend with a getter and compare.",
      "Write a Notifier interface.",
      "Explain abstraction in 60 seconds.",
    ],
  },
  {
    id: "cpp-m10",
    number: 10,
    title: "Module 10: Dynamic Memory and Smart Pointers",
    emoji: "🧠",
    summary: "Module 10: Dynamic Memory and Smart Pointers",
    content: `## Module 10: Dynamic Memory and Smart Pointers

### 10.1 Module Overview

This module covers raw new and delete, why they are risky, and how unique_ptr, shared_ptr, and weak_ptr express ownership safely.

By the end of this module, you should be able to:

- Allocate and free memory with new/delete and new[]/delete[].
- Explain the risks of manual ownership.
- Use unique_ptr as the default owner.
- Use shared_ptr only for real shared ownership.
- Break cycles with weak_ptr.

---

### 10.2 Raw Dynamic Memory

\`\`\`cpp
int* value = new int(42);

std::cout << *value << '\\n';

delete value;
value = nullptr;
\`\`\`

For arrays, pair \`new[]\` with \`delete[]\`:

\`\`\`cpp
int* values = new int[10];

delete[] values;
values = nullptr;
\`\`\`

Using plain \`delete\` on an array is a bug:

\`\`\`cpp
int* data = new int[10];
delete data;   // wrong: must be delete[]
\`\`\`

---

### 10.3 Why Raw \`new\` and \`delete\` Are Risky

Manual ownership leads to:

- Memory leaks
- Double deletion
- Use-after-free
- Exception-safety failures
- Confusing ownership
- Dangling pointers

Modern C++ rarely uses raw \`new\`/\`delete\` in application code. Use containers and smart pointers to **express ownership**.

---

### 10.4 \`std::unique_ptr\`: Exclusive Ownership

\`\`\`cpp
#include <iostream>
#include <memory>

class User {
public:
    void greet() const {
        std::cout << "Hello from CodeStudio\\n";
    }
};

int main() {
    auto user = std::make_unique<User>();

    user->greet();

}   // the User object is deleted automatically
\`\`\`

**Key facts**

- Cannot be copied; can be moved.
- Destroys its object automatically when it leaves scope.
- The best default smart pointer for heap ownership.

\`\`\`cpp
auto first = std::make_unique<int>(10);

// auto second = first;            // error: cannot copy
auto second = std::move(first);    // OK: ownership transferred
\`\`\`

After the move, \`first\` no longer owns the object.

---

### 10.5 \`std::shared_ptr\`: Shared Ownership

\`\`\`cpp
#include <memory>

auto first = std::make_shared<int>(42);
auto second = first;                       // both own the object

std::cout << first.use_count() << '\\n';    // 2
\`\`\`

The object stays alive while at least one \`shared_ptr\` owns it. Use it only when ownership is **truly shared**, because it has reference-counting overhead and can create cycles.

---

### 10.6 \`std::weak_ptr\`: Breaking Cycles

\`\`\`cpp
#include <memory>

struct Parent;

struct Child {
    std::weak_ptr<Parent> parent;      // does not own
};

struct Parent {
    std::shared_ptr<Child> child;      // owns
};
\`\`\`

If both held \`shared_ptr\` to each other, their reference counts would never reach zero and the objects would leak. A \`weak_ptr\` observes without owning.

\`\`\`cpp
if (auto locked = child->parent.lock()) {
    // parent is still alive here
}
\`\`\`

---

### 10.7 Ownership Guide

- **Raw pointer \`T*\`** – usually a non-owning observer.
- **Reference \`T&\`** – non-owning alias to a required object.
- **\`unique_ptr<T>\`** – exclusive ownership, move-only. Default choice.
- **\`shared_ptr<T>\`** – shared ownership, copyable.
- **\`weak_ptr<T>\`** – non-owning observer of a shared object.

Use smart pointers to **communicate ownership**, not merely because raw pointers exist.

---

### 10.8 Prefer Containers over Manual Arrays

\`\`\`cpp
std::vector<int> values(10);   // RAII-managed, knows its size
\`\`\`

Instead of \`new int[10]\`, use \`std::vector\`. It cleans up automatically, resizes, and has bounds-checked \`at()\`.

---

### 10.9 Practice Exercises

1. Rewrite a program that uses \`new\`/\`delete\` using \`unique_ptr\`.
2. Create two \`shared_ptr\` to one object and print \`use_count()\`.
3. Build a parent/child pair that leaks with two \`shared_ptr\`, then fix it with \`weak_ptr\`.
4. Replace \`new int[n]\` with \`std::vector<int>\`.

---

### 10.10 Module Recap

In this module, you learned:

- Prefer \`make_unique\` and \`make_shared\`.
- \`unique_ptr\` is the default; \`shared_ptr\` only for genuine sharing.
- \`weak_ptr\` breaks ownership cycles.
- Raw pointers should usually mean "observer", not "owner".`,
    quiz: [
      {
        q: "Which deletes memory from new int[10]?",
        options: ["delete p;", "delete[] p;", "free(p);", "remove(p);"],
        answer: 1,
        explanation: "Array allocations need delete[].",
      },
      {
        q: "What is the default smart pointer for heap ownership?",
        options: ["shared_ptr", "unique_ptr", "weak_ptr", "raw pointer"],
        answer: 1,
        explanation: "It has no overhead and expresses exclusive ownership.",
      },
      {
        q: "Can unique_ptr be copied?",
        options: ["Yes", "No, it is move-only", "Only if const", "Only in functions"],
        answer: 1,
        explanation: "Use std::move to transfer ownership.",
      },
      {
        q: "What does weak_ptr solve?",
        options: ["Slicing", "Reference cycles between shared_ptrs", "Overflow", "Slow copies"],
        answer: 1,
        explanation: "It observes without owning.",
      },
      {
        q: "What should a raw T* usually mean today?",
        options: ["Owner", "Non-owning observer", "Array", "Static data"],
        answer: 1,
        explanation: "Express ownership with smart pointers and containers.",
      },
    ],
    drill: [
      "Rewrite a new/delete program with unique_ptr.",
      "Print use_count for two shared_ptrs.",
      "Create a leaking parent/child and fix it with weak_ptr.",
      "Replace new int[n] with vector.",
      "Explain ownership in 60 seconds.",
    ],
  },
  {
    id: "cpp-m11",
    number: 11,
    title: "Module 11: Copy Semantics, Move Semantics, and Rules of Ownership",
    emoji: "🔄",
    summary: "Module 11: Copy Semantics, Move Semantics, and Rules of Ownership",
    content: `## Module 11: Copy Semantics, Move Semantics, and Rules of Ownership

### 11.1 Module Overview

This module explains shallow versus deep copy, copy and move special member functions, std::move, and the Rules of Three, Five, and Zero for resource-owning types.

By the end of this module, you should be able to:

- Explain shallow versus deep copy.
- Write copy and move constructors and assignments.
- Explain what std::move really does.
- Apply the Rule of Three, Five, and Zero.
- Use = default and = delete.

---

### 11.2 Shallow Copy versus Deep Copy

A **shallow copy** copies member values directly. If a member is a raw pointer, both objects point to the **same** memory.

\`\`\`cpp
class BadArray {
public:
    int* data;

    BadArray(int value)
        : data(new int(value)) {
    }

    ~BadArray() {
        delete data;
    }
};

BadArray first(10);
BadArray second = first;   // copies the pointer, not the int
// Both destructors delete the same memory: double delete!
\`\`\`

A **deep copy** allocates separate memory and copies the content.

\`\`\`cpp
class SafeArray {
private:
    int* data;

public:
    explicit SafeArray(int value)
        : data(new int(value)) {
    }

    SafeArray(const SafeArray& other)
        : data(new int(*other.data)) {
    }

    SafeArray& operator=(const SafeArray& other) {
        if (this != &other) {
            int* new_data = new int(*other.data);
            delete data;
            data = new_data;
        }
        return *this;
    }

    ~SafeArray() {
        delete data;
    }
};
\`\`\`

Modern C++ usually avoids writing this by hand: use \`std::vector\`, \`std::string\`, or \`std::unique_ptr\`.

---

### 11.3 Copy Constructor versus Copy Assignment

\`\`\`cpp
ClassName(const ClassName& other);              // copy constructor
ClassName& operator=(const ClassName& other);   // copy assignment
\`\`\`

\`\`\`cpp
User first("Sanjay");

User second = first;    // copy constructor: new object

User third("Aman");
third = first;          // copy assignment: existing object
\`\`\`

---

### 11.4 Move Semantics

Copying large resources is expensive. **Moving transfers ownership** instead.

- **Copying:** you photocopy every page of a notebook.
- **Moving:** you hand over the notebook and stop owning it.

\`\`\`cpp
ClassName(ClassName&& other) noexcept;              // move constructor
ClassName& operator=(ClassName&& other) noexcept;   // move assignment
\`\`\`

A complete move-aware example:

\`\`\`cpp
#include <utility>

class Buffer {
private:
    int* data;
    std::size_t size;

public:
    explicit Buffer(std::size_t size)
        : data(new int[size]{}), size(size) {}

    ~Buffer() { delete[] data; }

    Buffer(const Buffer& other)
        : data(new int[other.size]), size(other.size) {
        std::copy(other.data, other.data + size, data);
    }

    Buffer& operator=(const Buffer& other) {
        if (this != &other) {
            Buffer temp(other);
            std::swap(data, temp.data);
            std::swap(size, temp.size);
        }
        return *this;
    }

    Buffer(Buffer&& other) noexcept
        : data(other.data), size(other.size) {
        other.data = nullptr;
        other.size = 0;
    }

    Buffer& operator=(Buffer&& other) noexcept {
        if (this != &other) {
            delete[] data;
            data = other.data;
            size = other.size;
            other.data = nullptr;
            other.size = 0;
        }
        return *this;
    }
};
\`\`\`

Mark move operations \`noexcept\`: standard containers such as \`std::vector\` only use them during reallocation when they cannot throw.

---

### 11.5 \`std::move\`

\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
\`\`\`

\`std::move\` does **not** move anything by itself. It casts its argument to an rvalue reference so a move constructor or move assignment can be chosen.

After a move, the source is **valid but in an unspecified state**. Do not rely on its old value.

---

### 11.6 lvalues and rvalues (Quick Mental Model)

- **lvalue** – has a name and an address: \`int x = 5;\` (\`x\` is an lvalue).
- **rvalue** – a temporary: \`5\`, \`x + 1\`, the result of a function returning by value.
- \`T&\` binds to lvalues; \`T&&\` binds to rvalues.

---

### 11.7 Rule of Three

If a class manually defines **any one** of these, it usually needs all three:

- Destructor
- Copy constructor
- Copy assignment operator

### 11.8 Rule of Five

With move semantics, a resource-owning class may need all five:

- Destructor
- Copy constructor
- Copy assignment operator
- Move constructor
- Move assignment operator

### 11.9 Rule of Zero

Best modern practice: design classes so they **do not manage resources manually**. Use RAII members, and the compiler-generated special functions are correct.

\`\`\`cpp
#include <string>
#include <vector>

class Course {
private:
    std::string title;
    std::vector<std::string> topics;
};
// No custom destructor, copy, or move needed.
\`\`\`

---

### 11.10 \`= default\` and \`= delete\`

\`\`\`cpp
class NonCopyable {
public:
    NonCopyable() = default;
    NonCopyable(const NonCopyable&) = delete;
    NonCopyable& operator=(const NonCopyable&) = delete;
};
\`\`\`

\`= delete\` forbids an operation at compile time. \`= default\` asks the compiler to generate the standard version.

---

### 11.11 Practice Exercises

1. Reproduce the double-delete from the shallow copy, then fix it with a deep copy.
2. Convert \`BadArray\` into a class using \`std::vector<int>\` (Rule of Zero).
3. Print messages in each special function to watch when copies and moves happen.
4. Make a class non-copyable using \`= delete\`.

---

### 11.12 Module Recap

In this module, you learned:

- Raw owning pointers force you to write the Rule of Three or Five.
- Moving transfers ownership; copying duplicates.
- \`std::move\` is just a cast.
- Prefer the Rule of Zero.`,
    quiz: [
      {
        q: "What does std::move do?",
        options: ["Moves memory", "Casts to an rvalue reference", "Deletes an object", "Copies deeply"],
        answer: 1,
        explanation: "It only makes a move overload eligible.",
      },
      {
        q: "State of a moved-from object?",
        options: ["Destroyed", "Valid but unspecified", "Always empty", "Invalid"],
        answer: 1,
        explanation: "Do not rely on its old value.",
      },
      {
        q: "What does the Rule of Zero recommend?",
        options: [
          "Write five special functions",
          "Use RAII members and write none",
          "Avoid classes",
          "Use raw pointers",
        ],
        answer: 1,
        explanation: "Let the compiler generate correct special functions.",
      },
      {
        q: "Why mark move operations noexcept?",
        options: [
          "Style",
          "Containers only use them on reallocation if they cannot throw",
          "Required by the compiler",
          "Faster compile",
        ],
        answer: 1,
        explanation: "Otherwise vector falls back to copying.",
      },
      {
        q: "What is the problem with a shallow copy of a raw owning pointer?",
        options: ["Slow", "Double delete", "Compile error", "Nothing"],
        answer: 1,
        explanation: "Both objects delete the same memory.",
      },
    ],
    drill: [
      "Reproduce a double delete and fix it with a deep copy.",
      "Convert BadArray to vector<int> (Rule of Zero).",
      "Print messages in each special member function.",
      "Make a class non-copyable with = delete.",
      "Explain Rule of Five in 60 seconds.",
    ],
  },
  {
    id: "cpp-m12",
    number: 12,
    title: "Module 12: STL Containers, Iterators, and Algorithms",
    emoji: "📚",
    summary: "Module 12: STL Containers, Iterators, and Algorithms",
    content: `## Module 12: STL Containers, Iterators, and Algorithms

### 12.1 Module Overview

This module introduces the standard containers, iterators, and algorithms, with complexity and selection guidance for DSA and real applications.

By the end of this module, you should be able to:

- Choose the right container for a task.
- State container complexities.
- Use iterators and range-based loops.
- Use algorithms and lambdas.
- Avoid iterator invalidation and map insertion traps.

---

### 12.2 What is the STL?

STL stands for **Standard Template Library**. In everyday use, people say "STL" for the standard-library facilities used in DSA and general development.

**Main categories**

- Containers
- Iterators
- Algorithms
- Function objects
- Utilities
- Allocators

---

### 12.3 \`std::vector\`: the Default Container

A vector is a **dynamic array**.

\`\`\`cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers = {10, 20, 30};

    numbers.push_back(40);
    numbers.pop_back();

    std::cout << numbers[0] << '\\n';
    std::cout << numbers.at(0) << '\\n';
}
\`\`\`

**Typical complexity**

- Access by index: O(1)
- \`push_back()\`: amortized O(1)
- \`pop_back()\`: O(1)
- Insert/delete in the middle: O(n)
- Search: O(n)

\`operator[]\` does **not** check bounds. \`at()\` checks bounds and throws \`std::out_of_range\` for an invalid index.

In most application and DSA code, **start with \`std::vector\`** unless you have a specific reason not to.

---

### 12.4 \`std::array\`, \`std::deque\`, \`std::list\`

**\`std::array\`** – a fixed-size array wrapper.

\`\`\`cpp
#include <array>

std::array<int, 3> values = {10, 20, 30};
\`\`\`

**\`std::deque\`** – double-ended queue with efficient insertion and removal at both ends.

\`\`\`cpp
#include <deque>

std::deque<int> values;

values.push_front(10);
values.push_back(20);
\`\`\`

**\`std::list\`** – doubly linked list.

\`\`\`cpp
#include <list>

std::list<int> values = {10, 20, 30};
\`\`\`

A list gives efficient insertion/deletion when you already hold an iterator to the position, but it has no constant-time indexing and usually worse cache locality than a vector.

---

### 12.5 Container Adaptors: \`stack\`, \`queue\`, \`priority_queue\`

**\`std::stack\`** – LIFO.

\`\`\`cpp
#include <stack>

std::stack<int> stack;

stack.push(10);
stack.push(20);

std::cout << stack.top() << '\\n';   // 20
stack.pop();
\`\`\`

**\`std::queue\`** – FIFO.

\`\`\`cpp
#include <queue>

std::queue<int> queue;

queue.push(10);
queue.push(20);

std::cout << queue.front() << '\\n';   // 10
queue.pop();
\`\`\`

**\`std::priority_queue\`** – heap-based, **max-heap by default**.

\`\`\`cpp
#include <queue>
#include <vector>

std::priority_queue<int> max_heap;

max_heap.push(10);
max_heap.push(50);
max_heap.push(20);

std::cout << max_heap.top() << '\\n';   // 50
\`\`\`

**Min-heap**

\`\`\`cpp
std::priority_queue<
    int,
    std::vector<int>,
    std::greater<int>
> min_heap;
\`\`\`

---

### 12.6 \`std::set\` and \`std::unordered_set\`

**\`std::set\`** stores unique, sorted values, usually as a balanced binary search tree.

\`\`\`cpp
#include <set>

std::set<int> values = {30, 10, 20, 20};

for (int value : values) {
    std::cout << value << ' ';
}
\`\`\`

**Output**

\`\`\`text
10 20 30
\`\`\`

Typical operations are O(log n).

**\`std::unordered_set\`** stores unique values using hashing.

\`\`\`cpp
#include <unordered_set>

std::unordered_set<int> values = {30, 10, 20, 20};
\`\`\`

Average lookup, insertion, and deletion are O(1). The worst case can be O(n).

---

### 12.7 \`std::map\` and \`std::unordered_map\`

**\`std::map\`** – sorted key-value pairs, typically O(log n).

\`\`\`cpp
#include <map>
#include <string>

std::map<std::string, int> scores;

scores["Sanjay"] = 95;
scores["Aman"] = 90;
\`\`\`

**\`std::unordered_map\`** – hash-table key-value container, average O(1).

\`\`\`cpp
#include <unordered_map>
#include <string>

std::unordered_map<std::string, int> scores;

scores["Sanjay"] = 95;
\`\`\`

**Caution:** \`scores[key]\` **inserts** a default value if the key is missing. To only check presence, use \`find()\` (or \`contains()\` in C++20).

---

### 12.8 Container Selection Guide

- Dynamic indexed sequence → \`vector\`
- Fixed-size sequence → \`array\`
- Push/pop from both ends → \`deque\`
- LIFO → \`stack\`
- FIFO → \`queue\`
- Highest or lowest priority first → \`priority_queue\`
- Unique sorted values → \`set\`
- Unique values with fast lookup → \`unordered_set\`
- Sorted key-value mapping → \`map\`
- Fast average key-value lookup → \`unordered_map\`

---

### 12.9 Iterators

Iterators provide a generalized way to traverse containers.

\`\`\`cpp
#include <iostream>
#include <vector>

int main() {
    std::vector<int> values = {10, 20, 30};

    for (auto it = values.begin(); it != values.end(); ++it) {
        std::cout << *it << ' ';
    }
}
\`\`\`

**Modern range-based loops**

\`\`\`cpp
for (int value : values) {
    std::cout << value << ' ';
}

for (const auto& value : values) {   // read-only, no copy
    std::cout << value << ' ';
}
\`\`\`

Different containers support different iterator power. A vector offers random-access iterators; a list does not support indexed jumps.

**Iterator invalidation:** inserting into or erasing from a container can invalidate iterators. For example, \`push_back\` on a vector may reallocate and invalidate every iterator.

---

### 12.10 Algorithms

\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<int> values = {4, 1, 5, 2, 3};

std::sort(values.begin(), values.end());
\`\`\`

**Useful algorithms**

- \`sort()\` – sort a range
- \`reverse()\` – reverse a range
- \`find()\` – linear search
- \`binary_search()\` – search a sorted range
- \`lower_bound()\` – first value not less than the target
- \`upper_bound()\` – first value greater than the target
- \`max_element()\` / \`min_element()\` – largest / smallest element
- \`count()\` – count equal values
- \`accumulate()\` – sum or fold values (in \`<numeric>\`)
- \`remove()\` – rearranges elements marked for removal (pair with \`erase\`)
- \`unique()\` – removes consecutive duplicates (sort first)
- \`next_permutation()\` – next lexicographic permutation

**Erase-remove idiom**

\`\`\`cpp
values.erase(std::remove(values.begin(), values.end(), 3), values.end());
\`\`\`

---

### 12.11 Custom Comparators

\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<int> values = {4, 1, 5, 2, 3};

std::sort(values.begin(), values.end(),
          [](int a, int b) {
              return a > b;
          });
\`\`\`

This sorts in **descending** order. The comparator must follow a strict weak ordering (never return \`true\` for equal elements).

---

### 12.12 Complexity Quick Reference

- **vector** – index O(1); end insert/delete amortized O(1); middle O(n); search O(n)
- **deque** – index O(1); both ends O(1); search O(n)
- **list** – no indexing; insert/delete at a known iterator O(1); search O(n)
- **set / map** – O(log n) for lookup, insert, delete
- **unordered_set / unordered_map** – average O(1), worst O(n)
- **priority_queue** – top O(1); push/pop O(log n); no arbitrary lookup

---

### 12.13 Practice Exercises

1. Store 10 numbers in a \`vector\`, sort them, and print them in descending order using a lambda.
2. Count word frequencies using \`unordered_map<string, int>\`.
3. Use \`priority_queue\` as a min-heap to get the 3 smallest values.
4. Remove all even numbers from a vector with the erase-remove idiom.
5. Show that \`map[key]\` inserts a missing key, and fix it with \`find()\`.

---

### 12.14 Module Recap

In this module, you learned:

- Start with \`std::vector\`.
- Use ordered containers when order or range queries matter, and hash containers for fast average lookup.
- Algorithms plus iterators plus lambdas replace most hand-written loops.
- Beware iterator invalidation and the inserting behavior of \`map::operator[]\`.`,
    quiz: [
      {
        q: "Which container should you start with?",
        options: ["list", "vector", "deque", "map"],
        answer: 1,
        explanation: "vector is the best default.",
      },
      {
        q: "Lookup cost in std::map?",
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: 1,
        explanation: "It is a balanced tree.",
      },
      {
        q: "What does map[key] do for a missing key?",
        options: ["Throws", "Inserts a default value", "Returns end()", "Nothing"],
        answer: 1,
        explanation: "Use find() to check presence.",
      },
      {
        q: "priority_queue<int> is by default a:",
        options: ["Min-heap", "Max-heap", "Queue", "Set"],
        answer: 1,
        explanation: "Use std::greater for a min-heap.",
      },
      {
        q: "What does vector::at() do on a bad index?",
        options: ["Undefined behavior", "Throws out_of_range", "Returns 0", "Wraps around"],
        answer: 1,
        explanation: "operator[] does not check bounds.",
      },
    ],
    drill: [
      "Sort a vector in descending order using a lambda.",
      "Count word frequencies with unordered_map.",
      "Get the 3 smallest values with a min-heap.",
      "Use the erase-remove idiom.",
      "Explain map versus unordered_map in 60 seconds.",
    ],
  },
  {
    id: "cpp-m13",
    number: 13,
    title: "Module 13: Templates and Generic Programming",
    emoji: "🧪",
    summary: "Module 13: Templates and Generic Programming",
    content: `## Module 13: Templates and Generic Programming

### 13.1 Module Overview

This module explains how templates generate type-specific code at compile time, how to write function and class templates, and how concepts improve error messages.

By the end of this module, you should be able to:

- Write function and class templates.
- Explain how types are deduced.
- Specialize a template.
- Explain why templates live in headers.
- Constrain templates with concepts.

---

### 13.2 What is a Template?

A template lets you write code that works with **many types**. The compiler generates the right version for each type you use.

---

### 13.3 Function Templates

\`\`\`cpp
#include <iostream>

template <typename T>
T maximum(T first, T second) {
    return (first > second) ? first : second;
}

int main() {
    std::cout << maximum(10, 20) << '\\n';     // T = int
    std::cout << maximum(4.5, 2.3) << '\\n';   // T = double
}
\`\`\`

The compiler **deduces** \`T\` from the arguments. You can also specify it explicitly: \`maximum<double>(3, 4.5)\`.

---

### 13.4 Class Templates

\`\`\`cpp
#include <string>

template <typename T>
class Box {
private:
    T value;

public:
    explicit Box(const T& value)
        : value(value) {
    }

    const T& get() const {
        return value;
    }
};

Box<int> number_box(42);
Box<std::string> text_box("CodeStudio");
\`\`\`

---

### 13.5 Why Templates Matter

Templates power the standard library:

\`\`\`cpp
std::vector<int>
std::vector<std::string>
std::unordered_map<std::string, int>
std::priority_queue<int>
\`\`\`

Templates provide compile-time generic programming, type safety, and **zero-overhead abstractions** when used well.

---

### 13.6 \`typename\` versus \`class\`

In most template parameter lists they are equivalent:

\`\`\`cpp
template <typename T>
template <class T>
\`\`\`

Modern style prefers \`typename\` because it reads as "this is a type parameter".

---

### 13.7 Template Specialization

You can provide a special version for a particular type.

\`\`\`cpp
template <typename T>
std::string describe(const T&) {
    return "generic value";
}

template <>
std::string describe<bool>(const bool& value) {
    return value ? "true" : "false";
}
\`\`\`

---

### 13.8 Templates and Header Files

Template definitions must normally be visible where they are used, so they are usually written **entirely in header files**. The compiler needs the full definition to generate code for each type.

---

### 13.9 Compile-Time Errors in Templates

Template errors can be long and confusing because they are reported when the template is instantiated. Read the **first** error message and look for the line in your own code.

C++20 **concepts** make requirements explicit:

\`\`\`cpp
#include <concepts>

template <std::integral T>
T add(T a, T b) {
    return a + b;
}
\`\`\`

\`add(1, 2)\` compiles; \`add(1.5, 2.5)\` is rejected with a clear message.

---

### 13.10 Practice Exercises

1. Write a template \`swap_values(T& a, T& b)\`.
2. Create a \`Stack<T>\` class template backed by \`std::vector<T>\`.
3. Write a function template \`sum(const std::vector<T>&)\`.
4. Specialize a template for \`bool\`.
5. Constrain a function with \`std::integral\`.

---

### 13.11 Module Recap

In this module, you learned:

- Templates generate type-specific code at compile time.
- Template definitions normally live in headers.
- Specialization customizes behavior for specific types.
- Concepts (C++20) make template requirements readable.`,
    quiz: [
      {
        q: "When are templates instantiated?",
        options: ["Runtime", "Compile time", "Link time only", "Never"],
        answer: 1,
        explanation: "The compiler generates code per used type.",
      },
      {
        q: "typename versus class in a template parameter?",
        options: ["Different", "Equivalent in most contexts", "typename is slower", "class is invalid"],
        answer: 1,
        explanation: "typename reads more clearly.",
      },
      {
        q: "Where do template definitions usually go?",
        options: ["Source files", "Headers", "Both always", "Linker scripts"],
        answer: 1,
        explanation: "The compiler needs the full definition at use.",
      },
      {
        q: "What does a concept like std::integral do?",
        options: [
          "Speeds up code",
          "Constrains a template and gives clear errors",
          "Makes it virtual",
          "Adds inheritance",
        ],
        answer: 1,
        explanation: "It makes requirements explicit.",
      },
      {
        q: "What is template specialization?",
        options: ["Deleting a template", "A custom version for a specific type", "A macro", "A namespace"],
        answer: 1,
        explanation: "For example describe<bool>.",
      },
    ],
    drill: [
      "Write swap_values<T>.",
      "Create Stack<T> using vector<T>.",
      "Specialize a template for bool.",
      "Constrain a function with std::integral.",
      "Explain templates in 60 seconds.",
    ],
  },
  {
    id: "cpp-m14",
    number: 14,
    title: "Module 14: Exception Handling",
    emoji: "🛡️",
    summary: "Module 14: Exception Handling",
    content: `## Module 14: Exception Handling

### 14.1 Module Overview

This module covers try, throw, and catch, standard exception types, RAII and stack unwinding, custom exceptions, and noexcept.

By the end of this module, you should be able to:

- Throw and catch exceptions correctly.
- Use standard exception types.
- Explain stack unwinding and RAII.
- Write custom exception classes.
- Use noexcept, especially on moves.

---

### 14.2 Basic Syntax

\`\`\`cpp
#include <iostream>
#include <stdexcept>

int divide(int numerator, int denominator) {
    if (denominator == 0) {
        throw std::invalid_argument("Cannot divide by zero");
    }

    return numerator / denominator;
}

int main() {
    try {
        std::cout << divide(10, 0) << '\\n';
    } catch (const std::exception& error) {
        std::cerr << "Error: " << error.what() << '\\n';
    }
}
\`\`\`

---

### 14.3 Keywords

- \`try\` – block that may throw an exception.
- \`throw\` – signals an exception.
- \`catch\` – handles an exception.
- \`noexcept\` – states that a function should not throw.

---

### 14.4 Exception Handling Rules

- **Throw by value.**
- **Catch by \`const\` reference.**
- Use standard exception types when appropriate.
- Do not use exceptions for ordinary control flow.
- Prefer RAII so resources are cleaned up automatically during stack unwinding.

\`\`\`cpp
catch (const std::exception& error) {
    std::cerr << error.what() << '\\n';
}
\`\`\`

---

### 14.5 Standard Exception Types

- \`std::exception\` – base class.
- \`std::invalid_argument\` – an argument has an invalid value.
- \`std::out_of_range\` – an index or key is outside the valid range (\`vector::at\`).
- \`std::runtime_error\` – errors detected at runtime.
- \`std::bad_alloc\` – memory allocation failed.

**Order matters:** catch more specific types before general ones.

\`\`\`cpp
try {
    // work
} catch (const std::out_of_range& e) {
    // specific
} catch (const std::exception& e) {
    // general
}
\`\`\`

---

### 14.6 Stack Unwinding and RAII

When an exception is thrown, C++ destroys local objects as it leaves each scope. RAII objects release their resources automatically.

\`\`\`cpp
#include <fstream>
#include <memory>

void process() {
    std::ofstream file("out.txt");          // closed automatically
    auto buffer = std::make_unique<int[]>(1000);   // freed automatically

    throw std::runtime_error("something failed");
}   // file and buffer are cleaned up even though we threw
\`\`\`

This is why RAII and exceptions work so well together, and why raw \`new\`/\`delete\` is risky.

---

### 14.7 Custom Exceptions

\`\`\`cpp
#include <stdexcept>
#include <string>

class InsufficientFunds : public std::runtime_error {
public:
    explicit InsufficientFunds(const std::string& message)
        : std::runtime_error(message) {
    }
};

// throw InsufficientFunds("Balance too low");
\`\`\`

---

### 14.8 \`noexcept\`

\`\`\`cpp
void cleanup() noexcept {
    // This function promises not to throw.
}
\`\`\`

\`noexcept\` matters for correctness and can enable optimization. It is especially important for **move operations** used by containers.

\`\`\`cpp
class Resource {
public:
    Resource(Resource&& other) noexcept {
        // move resource
    }
};
\`\`\`

If a \`noexcept\` function throws anyway, the program calls \`std::terminate\`.

Destructors are implicitly \`noexcept\`. Never let an exception escape a destructor.

---

### 14.9 Practice Exercises

1. Write \`safe_divide\` that throws \`std::invalid_argument\` and catch it in \`main\`.
2. Use \`vector::at()\` with a bad index and catch \`std::out_of_range\`.
3. Create a custom \`InsufficientFunds\` exception for a bank account.
4. Prove with a small RAII class that its destructor runs when an exception is thrown.

---

### 14.10 Module Recap

In this module, you learned:

- Throw by value, catch by \`const\` reference.
- RAII guarantees cleanup during stack unwinding.
- Mark non-throwing functions, especially moves, \`noexcept\`.
- Never throw out of a destructor.`,
    quiz: [
      {
        q: "How should you catch exceptions?",
        options: ["By value", "By const reference", "By pointer", "By rvalue"],
        answer: 1,
        explanation: "Catch by const reference to avoid slicing and copies.",
      },
      {
        q: "What does stack unwinding do?",
        options: [
          "Reverses the stack",
          "Destroys locals as the exception propagates",
          "Frees the heap",
          "Restarts the program",
        ],
        answer: 1,
        explanation: "RAII objects clean up automatically.",
      },
      {
        q: "What happens if a noexcept function throws?",
        options: ["Caught normally", "std::terminate is called", "Ignored", "Rethrown"],
        answer: 1,
        explanation: "It violates the promise.",
      },
      {
        q: "Which exception does vector::at throw?",
        options: ["invalid_argument", "out_of_range", "bad_alloc", "runtime_error"],
        answer: 1,
        explanation: "For indexes outside the valid range.",
      },
      {
        q: "Should exceptions escape destructors?",
        options: ["Yes", "No", "Only std::exception", "Only in debug"],
        answer: 1,
        explanation: "Destructors are implicitly noexcept.",
      },
    ],
    drill: [
      "Write safe_divide throwing invalid_argument.",
      "Use at() and catch out_of_range.",
      "Write a custom InsufficientFunds exception.",
      "Prove a destructor runs during unwinding.",
      "Explain exceptions plus RAII in 60 seconds.",
    ],
  },
  {
    id: "cpp-m15",
    number: 15,
    title: "Module 15: Modern C++ Essentials",
    emoji: "✨",
    summary: "Module 15: Modern C++ Essentials",
    content: `## Module 15: Modern C++ Essentials

### 15.1 Module Overview

This module covers the features that make modern C++ safer and more expressive: nullptr, range-based for, lambdas, constexpr, enum class, optional, variant, string_view, and structured bindings.

By the end of this module, you should be able to:

- Use nullptr, range-based for, and enum class.
- Write lambdas with captures.
- Use constexpr for compile-time values.
- Use optional, variant, and string_view correctly.
- Use structured bindings.

---

### 15.2 \`nullptr\`

Use \`nullptr\` instead of \`NULL\` or \`0\` for null pointers.

\`\`\`cpp
int* ptr = nullptr;
\`\`\`

\`nullptr\` has its own type and avoids overload ambiguity.

---

### 15.3 Range-Based \`for\`

\`\`\`cpp
std::vector<int> values = {10, 20, 30};

for (int value : values) {
    std::cout << value << '\\n';
}
\`\`\`

**Modify elements**

\`\`\`cpp
for (int& value : values) {
    value *= 2;
}
\`\`\`

**Read without copying**

\`\`\`cpp
for (const int& value : values) {
    std::cout << value << '\\n';
}
\`\`\`

---

### 15.4 Lambda Expressions

A lambda is an anonymous function object.

\`\`\`cpp
auto add = [](int a, int b) {
    return a + b;
};

std::cout << add(10, 20) << '\\n';
\`\`\`

**Capture by value**

\`\`\`cpp
int multiplier = 2;

auto multiply = [multiplier](int value) {
    return value * multiplier;
};
\`\`\`

**Capture by reference**

\`\`\`cpp
int count = 0;

auto increment = [&count]() {
    count++;
};
\`\`\`

**Lambda with \`std::sort\`**

\`\`\`cpp
#include <algorithm>
#include <string>
#include <vector>

std::vector<std::string> names = {"Ravi", "Sanjay", "Aman"};

std::sort(names.begin(), names.end(),
          [](const std::string& first,
             const std::string& second) {
              return first.size() < second.size();
          });
\`\`\`

**Warning:** a lambda that captures by reference must not outlive the variables it captures.

---

### 15.5 \`constexpr\`

\`constexpr\` means a value or function **can** be evaluated at compile time when given compile-time inputs.

\`\`\`cpp
constexpr int square(int value) {
    return value * value;
}

constexpr int result = square(5);   // computed at compile time
\`\`\`

---

### 15.6 \`enum class\`

Prefer scoped enumerations.

\`\`\`cpp
enum class Role {
    Student,
    Mentor,
    Admin
};

Role role = Role::Student;
\`\`\`

Names do not leak into the surrounding scope, and implicit conversion to integers is not allowed.

---

### 15.7 \`std::optional\`

Represents a value that may or may not exist.

\`\`\`cpp
#include <optional>
#include <string>

std::optional<std::string> find_user(int id) {
    if (id == 101) {
        return "Sanjay";
    }

    return std::nullopt;
}

int main() {
    if (auto user = find_user(101)) {
        std::cout << *user << '\\n';
    }
}
\`\`\`

---

### 15.8 \`std::variant\`

Represents one value from a fixed set of types.

\`\`\`cpp
#include <string>
#include <variant>

std::variant<int, std::string> value;

value = 42;
value = std::string("CodeStudio");
\`\`\`

Use \`std::get<T>\`, \`std::holds_alternative<T>\`, or \`std::visit\` to access the active value.

---

### 15.9 \`std::string_view\`

A **non-owning** view over character data.

\`\`\`cpp
#include <iostream>
#include <string_view>

void print_title(std::string_view title) {
    std::cout << title << '\\n';
}
\`\`\`

**Use carefully:** it does not own the text, so it must not outlive the source string.

\`\`\`cpp
std::string_view bad() {
    std::string temp = "hello";
    return temp;   // dangling view: temp is destroyed
}
\`\`\`

---

### 15.10 Structured Bindings

\`\`\`cpp
#include <map>
#include <string>

std::map<std::string, int> scores = {{"Sanjay", 95}, {"Aman", 90}};

for (const auto& [name, score] : scores) {
    std::cout << name << ": " << score << '\\n';
}
\`\`\`

---

### 15.11 Practice Exercises

1. Replace every \`NULL\` in a sample program with \`nullptr\`.
2. Sort a vector of strings by length using a lambda.
3. Write a \`constexpr\` factorial and use it for an array size.
4. Convert an old \`enum\` to \`enum class\` and fix the compile errors.
5. Return \`std::optional<int>\` from a search function.
6. Iterate a \`map\` with structured bindings.

---

### 15.12 Module Recap

In this module, you learned:

- Prefer \`nullptr\`, range-based \`for\`, and \`enum class\`.
- Lambdas and \`constexpr\` make code shorter and faster.
- \`optional\` and \`variant\` express absent or alternative values safely.
- \`string_view\` is cheap but non-owning.`,
    quiz: [
      {
        q: "Why prefer nullptr over NULL?",
        options: ["Shorter", "Type-safe and avoids overload ambiguity", "Faster", "Required in C++20"],
        answer: 1,
        explanation: "It has its own type.",
      },
      {
        q: "What is a risk of std::string_view?",
        options: ["Slow", "It does not own data and can dangle", "It copies", "It is immutable"],
        answer: 1,
        explanation: "It must not outlive the source string.",
      },
      {
        q: "What does enum class give you?",
        options: ["Faster enums", "Scoped names without implicit int conversion", "Inheritance", "Templates"],
        answer: 1,
        explanation: "Names do not leak into the surrounding scope.",
      },
      {
        q: "What does [&count] capture?",
        options: ["count by value", "count by reference", "nothing", "all variables"],
        answer: 1,
        explanation: "Do not let the lambda outlive count.",
      },
      {
        q: "What does std::optional represent?",
        options: ["A pointer", "A value that may be absent", "An exception", "A list"],
        answer: 1,
        explanation: "Return std::nullopt when absent.",
      },
    ],
    drill: [
      "Replace NULL with nullptr in a sample program.",
      "Sort strings by length with a lambda.",
      "Write a constexpr factorial.",
      "Return optional<int> from a search.",
      "Explain lambdas in 60 seconds.",
    ],
  },
  {
    id: "cpp-m16",
    number: 16,
    title: "Module 16: Concurrency Basics",
    emoji: "🧵",
    summary: "Module 16: Concurrency Basics",
    content: `## Module 16: Concurrency Basics

### 16.1 Module Overview

This module introduces threads, race conditions, mutexes, lock_guard, atomics, and deadlock avoidance. Learn the concepts first, then deepen later.

By the end of this module, you should be able to:

- Create and join threads.
- Explain race conditions and data races.
- Protect shared data with mutex and lock_guard.
- Use atomics for simple counters.
- Avoid deadlock.

---

### 16.2 Threads

C++ provides standard threading tools.

\`\`\`cpp
#include <iostream>
#include <thread>

void greet() {
    std::cout << "Hello from worker thread\\n";
}

int main() {
    std::thread worker(greet);

    worker.join();
}
\`\`\`

Compile with threads enabled: \`g++ -std=c++20 -pthread main.cpp -o main\`.

---

### 16.3 Key Concepts

- **Thread** – an independent flow of execution within a process.
- **Race condition** – the result depends on uncontrolled timing between threads.
- **Mutex** – a mutual-exclusion lock.
- **Deadlock** – threads wait forever for each other's resources.
- **\`std::lock_guard\`** – RAII wrapper that locks and unlocks a mutex automatically.
- **Atomic** – a type providing indivisible operations.
- **\`join()\`** – wait for a thread to finish.
- **\`detach()\`** – let a thread run independently; use with great care.

A \`std::thread\` that is still joinable when destroyed calls \`std::terminate\`, so always \`join()\` or \`detach()\` it. (\`std::jthread\` in C++20 joins automatically.)

---

### 16.4 Race Condition Example

\`\`\`cpp
int counter = 0;

void increment() {
    for (int i = 0; i < 100000; ++i) {
        counter++;   // data race if two threads run this
    }
}
\`\`\`

\`counter++\` is **read, add, write**. Two threads can interleave and lose updates. A data race is **undefined behavior**.

---

### 16.5 Protecting Data with a Mutex

\`\`\`cpp
#include <iostream>
#include <mutex>
#include <thread>

std::mutex counter_mutex;
int counter = 0;

void increment() {
    std::lock_guard<std::mutex> lock(counter_mutex);
    counter++;
}

int main() {
    std::thread first(increment);
    std::thread second(increment);

    first.join();
    second.join();

    std::cout << counter << '\\n';   // 2
}
\`\`\`

\`std::lock_guard\` follows RAII: it locks at construction and unlocks when it leaves scope, even if an exception is thrown.

---

### 16.6 Atomics

For simple counters, an atomic is lighter than a mutex.

\`\`\`cpp
#include <atomic>

std::atomic<int> counter{0};

void increment() {
    counter++;   // indivisible
}
\`\`\`

---

### 16.7 Avoiding Deadlock

- Always lock mutexes in the **same order**.
- Hold locks for as short a time as possible.
- Use \`std::scoped_lock\` to lock several mutexes safely:

\`\`\`cpp
std::scoped_lock lock(mutex_a, mutex_b);
\`\`\`

---

### 16.8 Practice Exercises

1. Create two threads that each print their id.
2. Reproduce a race on a shared counter, then fix it with \`std::mutex\`.
3. Replace the mutex with \`std::atomic<int>\`.
4. Explain why a joinable \`std::thread\` destructor terminates the program.

---

### 16.9 Module Recap

In this module, you learned:

- Share as little data between threads as possible.
- Protect shared data with RAII locks or atomics.
- Data races are undefined behavior.
- Treat concurrency as a topic to deepen later; learn the concepts first.`,
    quiz: [
      {
        q: "What is a race condition?",
        options: ["A fast loop", "Result depends on uncontrolled thread timing", "A compiler error", "A slow program"],
        answer: 1,
        explanation: "Data races are undefined behavior.",
      },
      {
        q: "What does lock_guard do?",
        options: [
          "Creates threads",
          "Locks a mutex and unlocks it automatically (RAII)",
          "Joins threads",
          "Allocates memory",
        ],
        answer: 1,
        explanation: "It unlocks even if an exception is thrown.",
      },
      {
        q: "What happens if a joinable std::thread is destroyed?",
        options: ["Nothing", "std::terminate is called", "It detaches", "It joins"],
        answer: 1,
        explanation: "Always join or detach.",
      },
      {
        q: "How do you avoid deadlock?",
        options: ["Lock in a consistent order", "Lock randomly", "Never unlock", "Use more threads"],
        answer: 0,
        explanation: "Or use std::scoped_lock for several mutexes.",
      },
      {
        q: "When is std::atomic suitable?",
        options: ["Complex structures", "Simple counters and flags", "Large arrays", "Files"],
        answer: 1,
        explanation: "Atomics provide indivisible operations.",
      },
    ],
    drill: [
      "Create two threads that print their ids.",
      "Reproduce and fix a race with mutex.",
      "Replace the mutex with atomic<int>.",
      "Explain deadlock with an example.",
      "Explain RAII locking in 60 seconds.",
    ],
  },
  {
    id: "cpp-m17",
    number: 17,
    title: "Module 17: C++ Interview Questions – Part 1 (Q1–Q15)",
    emoji: "🎯",
    summary: "Module 17: C++ Interview Questions – Part 1 (Q1–Q15)",
    content: `## Module 17: C++ Interview Questions – Part 1 (Q1–Q15)

### 17.1 How to Use This Module

Each question has a clear answer, a code example where useful, and an interview-ready summary. Part 1 covers C++ basics, OOP, constructors, inheritance, and polymorphism.

**Study method**

1. Read the question and try to answer out loud first.
2. Compare with the model answer.
3. Write the code example from memory.
4. Mark your confidence as Low, Medium, or High.
5. Revisit every Low question the next day.

---

### Q1. What is C++ and how is it different from C?

C++ is a compiled, multi-paradigm language that supports procedural programming, object-oriented programming, generic programming through templates, and modern resource management through RAII.

C++ extends C-style programming with:

- Classes and objects.
- Encapsulation, inheritance, abstraction, and polymorphism.
- Function and operator overloading.
- Templates.
- Exception handling.
- References.
- STL containers and algorithms.
- Smart pointers and move semantics.
- Concurrency support.

**Interview-ready answer**

C++ is a high-performance, statically typed language that supports both low-level memory control and high-level abstractions. Compared with C, it adds object-oriented programming, templates, the standard library, exception handling, RAII, and modern memory-management features such as smart pointers.

---

### Q2. What are the four pillars of OOP?

- **Encapsulation** – bundling data and methods while protecting internal state.
- **Abstraction** – exposing only essential behavior and hiding implementation details.
- **Inheritance** – reusing and extending behavior from a base class.
- **Polymorphism** – using a common interface with different implementations.

\`\`\`cpp
class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
\`\`\`

- Abstraction: \`Shape\` exposes the concept of area.
- Polymorphism: \`Circle\` and \`Rectangle\` implement \`area()\` differently.
- Encapsulation: each class manages its own internal data.
- Inheritance: derived classes inherit from \`Shape\`.

---

### Q3. What is the difference between a class and an object?

A class is a blueprint or user-defined type. An object is an instance of that class.

\`\`\`cpp
class Student {
public:
    std::string name;
    int roll_number;
};

Student student;
\`\`\`

\`Student\` is the class and \`student\` is the object. A class defines what data and behavior objects will have, and each object has its own state.

---

### Q4. What is the difference between \`class\` and \`struct\` in C++?

The main language-level difference is **default access**.

\`\`\`cpp
struct User {
    int id;   // public by default
};

class Account {
    int id;   // private by default
};
\`\`\`

Also, a \`struct\` inherits publicly by default and a \`class\` inherits privately by default.

In practice: use \`struct\` for simple data objects and \`class\` for encapsulated types with behavior and invariants.

---

### Q5. What is a constructor?

A special member function that runs automatically when an object is created and initializes it.

\`\`\`cpp
class Student {
private:
    std::string name;

public:
    explicit Student(const std::string& name)
        : name(name) {
    }
};

Student student("Sanjay");
\`\`\`

Constructors:

- Have the same name as the class.
- Have no return type.
- Can be overloaded.
- Can use member initializer lists.
- Can be default, parameterized, copy, or move constructors.

---

### Q6. Why should member initializer lists be preferred?

A member initializer list initializes members directly before the constructor body executes.

\`\`\`cpp
class Student {
private:
    std::string name;
    const int id;

public:
    Student(const std::string& name, int id)
        : name(name), id(id) {
    }
};
\`\`\`

Benefits:

- Required for \`const\` members.
- Required for reference members.
- Required when a member has no default constructor.
- More efficient for class-type members, which avoids default construction followed by assignment.
- Used to initialize base classes.

---

### Q7. What is a destructor?

A special member function that runs automatically when an object is destroyed.

\`\`\`cpp
class FileLogger {
public:
    ~FileLogger() {
        // release owned resource if necessary
    }
};
\`\`\`

Properties:

- Named \`~ClassName()\`.
- No return type and no parameters.
- Cannot be overloaded.
- Useful for RAII cleanup.

In modern C++, avoid releasing raw resources manually. Use RAII types such as \`std::vector\`, \`std::string\`, smart pointers, and file streams.

---

### Q8. What is the difference between a constructor and a destructor?

- A constructor **initializes** an object; a destructor **cleans it up**.
- A constructor runs when the object is created; a destructor runs when it is destroyed.
- Constructors can be overloaded and take parameters; a destructor cannot.
- A class can have several constructors but only one destructor.

---

### Q9. What is encapsulation?

Combining data and methods in a class and restricting direct access to internal data.

\`\`\`cpp
class BankAccount {
private:
    double balance;

public:
    explicit BankAccount(double initial_balance)
        : balance(initial_balance) {
    }

    void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    double get_balance() const {
        return balance;
    }
};
\`\`\`

\`balance\` is private, so external code cannot modify it directly and the class can enforce rules such as "balance cannot be negative".

---

### Q10. What is abstraction?

Exposing what an object can do while hiding unnecessary implementation details.

\`\`\`cpp
class PaymentProcessor {
public:
    virtual bool process(double amount) = 0;
    virtual ~PaymentProcessor() = default;
};
\`\`\`

Code using \`PaymentProcessor\` only needs to know it can call \`process()\`. It does not need to know how card processing, UPI processing, logging, retries, or validation work internally.

Abstraction is commonly implemented with private members, public methods, and abstract classes.

---

### Q11. What is inheritance?

Inheritance lets one class reuse and extend another.

\`\`\`cpp
class Person {
public:
    void introduce() const {
        std::cout << "I am a person\\n";
    }
};

class Student : public Person {
public:
    void study() const {
        std::cout << "I am studying\\n";
    }
};
\`\`\`

\`Student\` inherits \`introduce()\` from \`Person\` and adds \`study()\`.

Public inheritance should represent an **"is-a"** relationship: a Student is a Person, a Car is a Vehicle, a Manager is an Employee.

---

### Q12. What is the difference between public, protected, and private inheritance?

- **public inheritance:** public stays public, protected stays protected.
- **protected inheritance:** public and protected become protected.
- **private inheritance:** public and protected become private.

For normal "is-a" relationships, use public inheritance:

\`\`\`cpp
class Student : public Person {
};
\`\`\`

Private inheritance means "implemented in terms of", and composition is frequently a clearer alternative.

---

### Q13. What is polymorphism?

Polymorphism allows the same interface to produce different behavior depending on the object.

**Compile-time polymorphism** (resolved by the compiler)

- Function overloading
- Operator overloading
- Templates

**Runtime polymorphism** (resolved through virtual functions)

\`\`\`cpp
class Shape {
public:
    virtual void draw() const {
        std::cout << "Generic shape\\n";
    }
    virtual ~Shape() = default;
};

class Circle : public Shape {
public:
    void draw() const override {
        std::cout << "Circle\\n";
    }
};

Circle circle;
Shape& shape = circle;
shape.draw();   // Circle
\`\`\`

---

### Q14. What is the difference between function overloading and function overriding?

- **Overloading:** same name, different parameters, usually in the same scope, resolved at compile time. Return type alone cannot differ.
- **Overriding:** a derived class redefines a base-class virtual function with a compatible signature, resolved at runtime. Requires inheritance and a \`virtual\` base function.

\`\`\`cpp
void print(int value);      // overloading
void print(double value);

class Base {
public:
    virtual void display() const;
};

class Derived : public Base {
public:
    void display() const override;   // overriding
};
\`\`\`

---

### Q15. What is a virtual function?

A base-class member function declared with \`virtual\`. It enables runtime polymorphism when called through a base pointer or reference.

\`\`\`cpp
class Animal {
public:
    virtual void sound() const {
        std::cout << "Generic sound\\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() const override {
        std::cout << "Bark\\n";
    }
};

Dog dog;
Animal& animal = dog;
animal.sound();   // Bark
\`\`\`

The call is resolved from the actual object type (\`Dog\`), not just the reference type (\`Animal\`).

---

### 17.2 Part 1 Recap

You have now covered C++ basics, the four pillars of OOP, constructors and destructors, inheritance, and the start of polymorphism. Continue with Part 2 for abstract classes, virtual destructors, slicing, pointers, smart pointers, and move semantics.`,
    quiz: [
      {
        q: "Which class members default to private?",
        options: ["struct", "class", "union", "namespace"],
        answer: 1,
        explanation: "class defaults to private; struct to public.",
      },
      {
        q: "Which is runtime polymorphism?",
        options: ["Overloading", "Templates", "Virtual functions", "Operator overloading"],
        answer: 2,
        explanation: "Resolved from the actual object type.",
      },
      {
        q: "Which relationship fits public inheritance?",
        options: ["has-a", "is-a", "uses-a", "owns-a"],
        answer: 1,
        explanation: "Student is a Person.",
      },
      {
        q: "Why prefer initializer lists?",
        options: [
          "Style",
          "Direct initialization; required for const and reference members",
          "Faster compile",
          "Smaller binary",
        ],
        answer: 1,
        explanation: "They also initialize base classes.",
      },
      {
        q: "How many destructors can a class have?",
        options: ["Many", "One", "Two", "None"],
        answer: 1,
        explanation: "Exactly one, with no parameters.",
      },
    ],
    drill: [
      "Answer Q1 to Q8 out loud without notes.",
      "Answer Q9 to Q15 out loud without notes.",
      "Write a virtual-function example from memory.",
      "Explain the four pillars of OOP in 90 seconds.",
      "Mark confidence Low/Medium/High for each question.",
    ],
  },
  {
    id: "cpp-m18",
    number: 18,
    title: "Module 18: C++ Interview Questions – Part 2 (Q16–Q30)",
    emoji: "🎯",
    summary: "Module 18: C++ Interview Questions – Part 2 (Q16–Q30)",
    content: `## Module 18: C++ Interview Questions – Part 2 (Q16–Q30)

### 18.1 Overview

Part 2 covers abstract classes, virtual destructors, object slicing, friend functions, pointers versus references, dynamic memory, smart pointers, copying, and move semantics. These are the questions that separate candidates who memorized OOP definitions from candidates who understand ownership.

---

### Q16. What is a pure virtual function and an abstract class?

A pure virtual function is declared with \`= 0\`.

\`\`\`cpp
class Shape {
public:
    virtual double area() const = 0;
    virtual ~Shape() = default;
};
\`\`\`

A class with at least one pure virtual function is an **abstract class**. You cannot instantiate it directly:

\`\`\`cpp
// Shape shape;   // invalid
\`\`\`

Derived classes must implement the pure virtual function to become concrete:

\`\`\`cpp
class Circle : public Shape {
private:
    double radius;

public:
    explicit Circle(double radius)
        : radius(radius) {
    }

    double area() const override {
        return 3.14159 * radius * radius;
    }
};
\`\`\`

---

### Q17. Why should a base class have a virtual destructor?

If you delete a derived object through a base-class pointer, the base class needs a **virtual destructor** for correct polymorphic cleanup.

**Incorrect**

\`\`\`cpp
class Base {
public:
    ~Base() = default;
};

class Derived : public Base {
public:
    ~Derived() {
        // release derived resource
    }
};

Base* object = new Derived();
delete object;   // undefined behavior: derived destructor may not run
\`\`\`

**Correct**

\`\`\`cpp
class Base {
public:
    virtual ~Base() = default;
};
\`\`\`

**Rule of thumb:** if a class has any virtual function or is meant to be used polymorphically, give it a virtual destructor.

---

### Q18. What is object slicing?

Slicing occurs when a derived object is copied into a base object **by value**, discarding the derived-specific part.

\`\`\`cpp
class Animal {
public:
    virtual void sound() const {
        std::cout << "Animal\\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void sound() const override {
        std::cout << "Bark\\n";
    }
};

void make_sound(Animal animal) {   // by value: slicing
    animal.sound();
}

Dog dog;
make_sound(dog);   // prints "Animal"
\`\`\`

**Correct**

\`\`\`cpp
void make_sound(const Animal& animal) {
    animal.sound();   // prints "Bark"
}
\`\`\`

Use references or pointers for polymorphic objects.

---

### Q19. What is a friend function?

A function that is not a class member but can access that class's private and protected members.

\`\`\`cpp
class Box {
private:
    int width;

public:
    explicit Box(int width)
        : width(width) {
    }

    friend void print_width(const Box& box);
};

void print_width(const Box& box) {
    std::cout << box.width << '\\n';
}
\`\`\`

Use friends carefully because they bypass encapsulation. They are useful for operator overloading and tightly coupled helpers, but public member functions are often preferable.

---

### Q20. What is the \`this\` pointer?

An implicit pointer available inside non-static member functions that points to the current object.

\`\`\`cpp
class User {
private:
    std::string name;

public:
    User(const std::string& name)
        : name(name) {
    }

    void print() const {
        std::cout << this->name << '\\n';
    }
};
\`\`\`

\`this\` is unavailable in static member functions because they are not associated with a specific object.

---

### Q21. What is the difference between a pointer and a reference?

- A pointer **stores an address**; a reference is an **alias** to an existing object.
- A pointer can be \`nullptr\`; a reference normally must refer to a valid object.
- A pointer can be reseated; a reference cannot normally be reseated.
- A pointer needs \`*\` to access the value; a reference is used like the original variable.
- Pointers support arithmetic; references do not.
- A pointer can represent optional access; a reference usually represents required access.

\`\`\`cpp
int value = 10;

int* pointer = &value;
int& reference = value;

*pointer = 20;
reference = 30;   // both modify value
\`\`\`

---

### Q22. What is pass by value, pass by reference, and pass by pointer?

**Pass by value** – copies the argument; the original does not change.

\`\`\`cpp
void increment(int value) {
    value++;
}
\`\`\`

**Pass by reference** – modifies the original object.

\`\`\`cpp
void increment(int& value) {
    value++;
}
\`\`\`

**Pass by pointer** – modifies the original through an address and can represent "no object" with \`nullptr\`.

\`\`\`cpp
void increment(int* value) {
    if (value != nullptr) {
        (*value)++;
    }
}
\`\`\`

Use \`const T&\` for large read-only arguments:

\`\`\`cpp
void print_user(const User& user);
\`\`\`

---

### Q23. What is dynamic memory allocation in C++?

Creating objects at runtime on the free store, commonly called the heap.

\`\`\`cpp
int* value = new int(42);

delete value;
value = nullptr;

int* values = new int[10];

delete[] values;
values = nullptr;
\`\`\`

However, modern C++ prefers containers and smart pointers over manual \`new\` and \`delete\`:

\`\`\`cpp
auto value = std::make_unique<int>(42);
std::vector<int> values(10);
\`\`\`

These use RAII and reduce memory-management errors.

---

### Q24. What is the difference between \`new\`/\`delete\` and \`malloc\`/\`free\`?

- \`new\`/\`delete\` are C++ **operators**; \`malloc\`/\`free\` are C library **functions**.
- \`new\` constructs objects and returns a typed pointer; \`malloc\` only allocates raw bytes.
- \`delete\` calls the destructor; \`free\` does not.
- \`new\` throws \`std::bad_alloc\` on failure by default; \`malloc\` returns \`NULL\`.

\`\`\`cpp
Student* student = new Student("Sanjay", 101);
delete student;
\`\`\`

Never mix the two families:

\`\`\`cpp
// int* p = new int;
// free(p);         // wrong

// int* q = static_cast<int*>(malloc(sizeof(int)));
// delete q;        // wrong
\`\`\`

---

### Q25. What are smart pointers?

RAII objects that manage dynamically allocated memory automatically.

- **\`std::unique_ptr<T>\`** – exclusive ownership.
- **\`std::shared_ptr<T>\`** – shared ownership.
- **\`std::weak_ptr<T>\`** – non-owning observer of a \`shared_ptr\` object.

\`\`\`cpp
auto user = std::make_unique<User>();
\`\`\`

When \`user\` goes out of scope, the \`User\` object is deleted automatically.

The C++ Core Guidelines recommend smart pointers to express ownership: \`unique_ptr\` for exclusive ownership and \`shared_ptr\` only for genuine shared ownership.

---

### Q26. What is the difference between \`unique_ptr\`, \`shared_ptr\`, and \`weak_ptr\`?

- **\`unique_ptr\`** – one owner; move-only; deletes the resource automatically.
- **\`shared_ptr\`** – multiple owners; reference-counted; deletes when the last owner disappears.
- **\`weak_ptr\`** – no ownership; observes a \`shared_ptr\` object without increasing the count.

Use \`unique_ptr\` as the default. Use \`shared_ptr\` only when separate components truly share lifetime ownership. Use \`weak_ptr\` to avoid cycles such as a parent and child holding \`shared_ptr\` to each other.

---

### Q27. What is shallow copy and deep copy?

A **shallow copy** duplicates member values directly. If a member is a raw pointer, both objects point to the same allocation.

\`\`\`cpp
class Bad {
public:
    int* data;

    Bad(int value)
        : data(new int(value)) {
    }
};
\`\`\`

Copying \`Bad\` with the default copy constructor copies the pointer address, not a separate allocation.

A **deep copy** allocates a new resource and copies the content.

\`\`\`cpp
class Good {
private:
    int* data;

public:
    explicit Good(int value)
        : data(new int(value)) {
    }

    Good(const Good& other)
        : data(new int(*other.data)) {
    }

    ~Good() {
        delete data;
    }
};
\`\`\`

In modern C++, prefer \`std::vector\`, \`std::string\`, or smart pointers so manual deep-copy code is usually unnecessary. (A complete class also needs a copy assignment operator, per the Rule of Three.)

---

### Q28. What is a copy constructor?

A copy constructor initializes a **new** object from an existing object.

\`\`\`cpp
class User {
public:
    User(const User& other)
        : name(other.name) {
    }

private:
    std::string name;
};
\`\`\`

It can be called when:

\`\`\`cpp
User second = first;
\`\`\`

or when objects are passed or returned by value, although copy elision may avoid the actual copy in many cases.

---

### Q29. What is the difference between a copy constructor and a copy assignment operator?

- A copy constructor **creates a new object**; assignment **assigns into an existing object**.
- Signatures: \`ClassName(const ClassName&)\` versus \`ClassName& operator=(const ClassName&)\`.
- The constructor runs during initialization; assignment runs after the object already exists.

\`\`\`cpp
User first("Sanjay");

User second = first;   // copy constructor

User third("Aman");
third = first;         // copy assignment operator
\`\`\`

---

### Q30. What is move semantics?

Move semantics allow a resource to be **transferred** rather than copied.

\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
\`\`\`

Instead of copying the internal buffer, \`second\` may take ownership of it.

Moves are especially valuable for objects that manage large buffers, files, sockets, and containers. The standard library uses move semantics broadly in containers and algorithms to avoid unnecessary copying.

---

### 18.2 Part 2 Recap

You can now explain abstract classes, virtual destructors, slicing, pointers versus references, dynamic memory, smart pointers, copying, and moving. Continue with Part 3 for \`std::move\`, the Rules of Three/Five/Zero, RAII, the STL, templates, exceptions, modern C++, and how to present C++ on a resume.`,
    quiz: [
      {
        q: "What makes a class abstract?",
        options: ["Templates", "A pure virtual function", "A static member", "A friend"],
        answer: 1,
        explanation: "It cannot be instantiated.",
      },
      {
        q: "What does slicing break?",
        options: ["Compilation", "Polymorphic behavior", "Linking", "Const"],
        answer: 1,
        explanation: "The derived part is lost on copy by value.",
      },
      {
        q: "What is the default smart pointer?",
        options: ["shared_ptr", "unique_ptr", "weak_ptr", "auto_ptr"],
        answer: 1,
        explanation: "Exclusive ownership with no overhead.",
      },
      {
        q: "Copy constructor versus copy assignment?",
        options: [
          "Same",
          "Constructor creates a new object; assignment targets an existing one",
          "Assignment is faster",
          "Constructor is virtual",
        ],
        answer: 1,
        explanation: "One runs on initialization, the other afterwards.",
      },
      {
        q: "What can new do that malloc cannot?",
        options: ["Allocate", "Construct objects", "Fail", "Return void*"],
        answer: 1,
        explanation: "new calls constructors; delete calls destructors.",
      },
    ],
    drill: [
      "Answer Q16 to Q23 out loud.",
      "Answer Q24 to Q30 out loud.",
      "Write a deep-copy class from memory.",
      "Explain unique, shared and weak pointers in 90 seconds.",
      "Reproduce slicing and fix it.",
    ],
  },
  {
    id: "cpp-m19",
    number: 19,
    title: "Module 19: C++ Interview Questions – Part 3 (Q31–Q45)",
    emoji: "🏆",
    summary: "Module 19: C++ Interview Questions – Part 3 (Q31–Q45)",
    content: `## Module 19: C++ Interview Questions – Part 3 (Q31–Q45)

### 19.1 Overview

Part 3 covers \`std::move\`, special member function rules, RAII, the STL, templates, exceptions, modern C++ features, undefined behavior, and how to talk about C++ on a resume.

---

### Q31. What does \`std::move()\` do?

\`std::move()\` does **not** physically move anything. It casts an expression to an rvalue reference, making a move constructor or move assignment overload eligible.

\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
\`\`\`

After moving:

- \`second\` receives the resource when possible.
- \`first\` remains valid.
- The value inside \`first\` is valid but **unspecified**.

Do not assume \`first\` is empty, even though many implementations leave moved-from strings empty.

---

### Q32. Explain the Rule of Three, Rule of Five, and Rule of Zero.

**Rule of Three** – if a class manually manages a resource and defines one of these, it likely needs all three:

- Destructor
- Copy constructor
- Copy assignment operator

**Rule of Five** – with C++11 move semantics, resource-owning classes may also need:

- Move constructor
- Move assignment operator

**Rule of Zero** – prefer designing classes with RAII members such as \`std::vector\`, \`std::string\`, and smart pointers so the compiler-generated special member functions are correct.

The Rule of Zero is usually the preferred modern design because it avoids manual resource-management mistakes.

---

### Q33. What is RAII?

RAII stands for **Resource Acquisition Is Initialization**. A resource's lifetime is tied to an object's lifetime:

- The resource is acquired in the constructor.
- It is released in the destructor.
- Scope automatically controls cleanup.

**Examples of RAII types**

- \`std::vector\` manages dynamic array memory.
- \`std::string\` manages character storage.
- \`std::unique_ptr\` manages a heap object.
- \`std::lock_guard\` manages a mutex lock.
- \`std::ofstream\` manages a file handle.

RAII ensures cleanup even if a function exits early or throws an exception.

---

### Q34. What is the STL?

The C++ Standard Template Library facilities used for generic programming.

**Major components**

- Containers
- Iterators
- Algorithms
- Function objects
- Utilities

\`\`\`cpp
std::vector<int> values;
std::unordered_map<std::string, int> scores;
std::sort(values.begin(), values.end());
\`\`\`

The standard library uses templates, so its components work with many types while keeping compile-time type checking.

---

### Q35. What is the difference between a C-style array and \`std::vector\`?

- An array has a **fixed size**; a vector has a **dynamic size**.
- An array needs manual size handling; a vector knows its own size.
- An array has limited functionality; a vector has rich member functions.
- Array \`[]\` has no bounds checking; a vector offers checked access with \`at()\`.
- An array is raw memory; a vector is RAII-managed.
- An array cannot easily resize; a vector can grow and shrink.

\`\`\`cpp
int values[3] = {1, 2, 3};

std::vector<int> items = {1, 2, 3};
items.push_back(4);
\`\`\`

For most modern C++ code, use \`std::vector\` instead of manual dynamic arrays.

---

### Q36. What is the difference between \`map\` and \`unordered_map\`?

- \`map\` is usually a balanced tree; \`unordered_map\` is a hash table.
- \`map\` keeps keys **sorted**; \`unordered_map\` has no order.
- \`map\` lookup is O(log n); \`unordered_map\` is average O(1), worst O(n).
- \`map\` supports ordered traversal and range queries (\`lower_bound\`).
- \`map\` uses comparison ordering; \`unordered_map\` uses a hash function and equality.

Use \`map\` when sorted order or predictable logarithmic behavior matters. Use \`unordered_map\` when fast average lookup is the main requirement.

---

### Q37. What is the difference between \`set\` and \`unordered_set\`?

- \`set\` stores sorted unique elements, usually tree-based, with O(log n) operations and ordered range operations.
- \`unordered_set\` stores unique elements in no guaranteed order, hash-based, with average O(1) and worst case O(n).

Choose \`unordered_set\` for fast membership checks, \`set\` when ordering matters.

---

### Q38. What are iterators?

Objects that provide a generalized way to access and traverse elements in containers.

\`\`\`cpp
std::vector<int> values = {10, 20, 30};

for (auto it = values.begin(); it != values.end(); ++it) {
    std::cout << *it << '\\n';
}

std::sort(values.begin(), values.end());
\`\`\`

Different containers support different iterator capabilities. A vector offers random-access iterators, while a linked list does not support direct indexed traversal. Modifying a container can **invalidate** iterators.

---

### Q39. What is a template?

A blueprint for generating generic functions or classes for different types.

\`\`\`cpp
template <typename T>
T maximum(T first, T second) {
    return first > second ? first : second;
}

maximum(10, 20);
maximum(4.5, 2.3);
\`\`\`

Templates support generic programming and power standard types such as \`std::vector<T>\`, \`std::map<Key, Value>\`, and \`std::unique_ptr<T>\`.

---

### Q40. What is exception handling in C++?

A way to signal and handle exceptional errors separately from normal control flow.

\`\`\`cpp
try {
    if (denominator == 0) {
        throw std::invalid_argument("Division by zero");
    }
} catch (const std::exception& error) {
    std::cerr << error.what() << '\\n';
}
\`\`\`

**Best practices**

- Throw by value.
- Catch by \`const\` reference.
- Use standard exception classes when possible.
- Use RAII so all resources are released during stack unwinding.
- Do not use exceptions for common expected conditions such as normal loop termination.

---

### Q41. What is the difference between \`nullptr\`, \`NULL\`, and \`0\`?

- **\`nullptr\`** – the modern null pointer literal with its own type.
- **\`NULL\`** – a legacy macro, historically defined as \`0\` or a null pointer constant.
- **\`0\`** – an integer literal that older code also used as a null pointer constant.

Prefer \`nullptr\` because it is type-safe and avoids overload ambiguity.

\`\`\`cpp
void process(int);
void process(int*);

process(nullptr);   // calls process(int*)
\`\`\`

---

### Q42. What is a lambda expression?

An anonymous function object.

\`\`\`cpp
auto square = [](int value) {
    return value * value;
};
\`\`\`

Lambdas are useful for custom sorting, callbacks, event handlers, algorithm predicates, and local one-time operations.

\`\`\`cpp
std::sort(values.begin(), values.end(),
          [](int a, int b) {
              return a > b;
          });
\`\`\`

The **capture list** controls access to variables from the enclosing scope:

\`\`\`cpp
int multiplier = 2;

auto multiply = [multiplier](int value) {
    return value * multiplier;
};
\`\`\`

---

### Q43. What is const correctness?

Using \`const\` to express and enforce whether an object or function may modify data.

\`\`\`cpp
class Student {
public:
    std::string get_name() const {
        return name;
    }

private:
    std::string name;
};
\`\`\`

The \`const\` after a member function means it does not modify the observable state of the object.

\`\`\`cpp
void print(const std::string& text);   // no copy, no modification
\`\`\`

Const correctness improves API clarity, catches mistakes at compile time, and lets functions work with \`const\` objects.

---

### Q44. What is undefined behavior in C++?

When code violates a rule for which the C++ standard provides no required result.

**Examples**

- Dereferencing a null pointer.
- Accessing an array out of bounds.
- Using an object after it is deleted.
- Signed integer overflow.
- Data races.
- Returning a reference or pointer to a local object.
- Deleting a derived object through a base pointer without a virtual destructor.

It is dangerous because the compiler may optimize under the assumption that undefined behavior never occurs. A program may seem to work in one build and fail in another.

---

### Q45. How should you explain C++ on your resume in an interview?

**Weak answer**

"I know C++."

**Strong answer**

"I use C++ primarily for DSA and object-oriented programming. I understand classes, constructors, destructors, encapsulation, inheritance, polymorphism, virtual functions, abstract classes, pointers and references, STL containers and algorithms, templates, and modern C++ concepts such as smart pointers, RAII, and move semantics. I also understand common issues such as object slicing, memory leaks, dangling pointers, and shallow versus deep copying."

**If you built a project**

"I built a C++ library management system using classes for books and users, encapsulation for data validation, STL containers for record management, file handling for persistence, and exception handling for invalid input."

This answer is stronger because it connects concepts, tools, implementation decisions, and real project usage.

---

### 19.2 Part 3 Recap

You can now explain move semantics, special member rules, RAII, the STL, templates, exceptions, and modern C++, and you know how to present C++ credibly. Use the final module for rapid revision, common traps, resume levels, and project ideas.`,
    quiz: [
      {
        q: "What is the Rule of Zero?",
        options: ["Define five functions", "Use RAII members and define none", "Never copy", "Use raw pointers"],
        answer: 1,
        explanation: "The preferred modern design.",
      },
      {
        q: "map versus unordered_map lookup?",
        options: ["Both O(1)", "O(log n) versus average O(1)", "O(1) versus O(log n)", "Both O(n)"],
        answer: 1,
        explanation: "map is a tree; unordered_map is a hash table.",
      },
      {
        q: "Which is a valid way to explain C++ on a resume?",
        options: ["I know C++", "Concepts plus a project and limitations", "Only syntax", "Only keywords"],
        answer: 1,
        explanation: "Connect concepts, tools, decisions, and projects.",
      },
      {
        q: "What is undefined behavior?",
        options: ["A compile error", "No required result from the standard", "A warning", "A slow path"],
        answer: 1,
        explanation: "Compilers may optimize assuming it never happens.",
      },
      {
        q: "What does const correctness give you?",
        options: ["Slower code", "Clear APIs and compile-time safety", "Smaller binaries", "Nothing"],
        answer: 1,
        explanation: "It also lets functions accept const objects.",
      },
    ],
    drill: [
      "Answer Q31 to Q38 out loud.",
      "Answer Q39 to Q45 out loud.",
      "Prepare your 60-second C++ resume answer.",
      "Run a mock interview using Modules 17 to 19.",
      "Write the Rule of Five from memory.",
    ],
  },
  {
    id: "cpp-m20",
    number: 20,
    title: "Module 20: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "🚀",
    summary: "Module 20: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 20: Quick Revision, Common Traps, Resume Checklist, and Projects

### 20.1 Module Overview

This final module turns knowledge into proof. You will get quick-revision sheets, the eight traps that fail most candidates, a resume checklist that shows what level of C++ you can honestly claim, and project ideas you can defend.

By the end of this module, you should be able to:

- Review OOP, special members, ownership, and STL complexity at a glance.
- Recognize and fix the eight most common C++ traps.
- Choose an honest resume level.
- Pick and plan a project.
- Follow a study plan to interview readiness.

---

### 20.2 Learning Map

\`\`\`text
C++ Fundamentals
   ↓
Functions, References and Memory
   ↓
Classes and Objects
   ↓
Constructors and Destructors
   ↓
Encapsulation and Static Members
   ↓
Inheritance
   ↓
Polymorphism and Virtual Functions
   ↓
Abstraction and Interfaces
   ↓
Copying, Moving and Resource Ownership
   ↓
STL Containers, Iterators and Algorithms
   ↓
Templates and Generic Programming
   ↓
Exception Handling
   ↓
Modern C++ Features
   ↓
Concurrency Basics
   ↓
Common Bugs and Interview Practice
\`\`\`

---

### 20.3 Quick Revision: Core OOP Concepts

- **Encapsulation** – combine data and methods; control access to internals.
- **Abstraction** – show essential behavior and hide implementation details.
- **Inheritance** – build a derived class from a base class.
- **Polymorphism** – same interface, different behavior.
- **Constructor** – initializes an object.
- **Destructor** – runs when object lifetime ends.
- **Virtual function** – enables runtime polymorphism.
- **Pure virtual function** – makes a class abstract.
- **\`override\`** – verifies correct overriding at compile time.
- **Virtual destructor** – required for safe polymorphic deletion.

---

### 20.4 Quick Revision: Special Member Functions

- **Default constructor** – creates a default object.
- **Parameterized constructor** – creates an object from supplied values.
- **Copy constructor** – creates an object from another object.
- **Copy assignment** – assigns into an existing object.
- **Move constructor** – creates an object by transferring a resource.
- **Move assignment** – transfers a resource into an existing object.
- **Destructor** – releases owned resources.

**Rules**

- **Rule of Three** – if managing resources manually, define the destructor, copy constructor, and copy assignment.
- **Rule of Five** – add the move constructor and move assignment.
- **Rule of Zero** – prefer standard RAII types so you define none of them.

---

### 20.5 Quick Revision: Pointer and Ownership Guide

- **\`T*\`** – raw pointer, typically a non-owning observer.
- **\`T&\`** – reference to an existing object.
- **\`const T&\`** – read-only reference without copying.
- **\`std::unique_ptr<T>\`** – exclusive heap ownership.
- **\`std::shared_ptr<T>\`** – shared ownership.
- **\`std::weak_ptr<T>\`** – non-owning observer of a shared object.
- **\`nullptr\`** – the null pointer literal.

---

### 20.6 Quick Revision: STL Complexities

- **vector** – index O(1); end insert/delete amortized O(1); middle O(n); search O(n).
- **deque** – index O(1); both ends O(1); search O(n).
- **list** – no indexing; insert/delete at a known iterator O(1); search O(n).
- **set / map** – O(log n) for lookup, insert, and delete.
- **unordered_set / unordered_map** – average O(1), worst O(n).
- **priority_queue** – top O(1); push/pop O(log n); no arbitrary lookup.

---

### 20.7 Common Trap 1: Missing Virtual Destructor

\`\`\`cpp
class Base {
public:
    ~Base() = default;
};

class Derived : public Base {
public:
    ~Derived() {
        // derived cleanup
    }
};

Base* object = new Derived();
delete object;   // undefined behavior
\`\`\`

**Correct**

\`\`\`cpp
class Base {
public:
    virtual ~Base() = default;
};
\`\`\`

---

### 20.8 Common Trap 2: Object Slicing

\`\`\`cpp
void process(Base object);   // slices a Derived argument
\`\`\`

**Correct**

\`\`\`cpp
void process(const Base& object);
\`\`\`

---

### 20.9 Common Trap 3: Returning a Reference to a Local Object

\`\`\`cpp
const std::string& get_name() {
    std::string name = "CodeStudio";
    return name;   // dangling reference
}
\`\`\`

**Correct**

\`\`\`cpp
std::string get_name() {
    return "CodeStudio";
}
\`\`\`

---

### 20.10 Common Trap 4: Raw Ownership Confusion

\`\`\`cpp
User* user = new User();

/* an exception or early return happens here */

delete user;   // never reached: leak
\`\`\`

**Prefer**

\`\`\`cpp
auto user = std::make_unique<User>();
\`\`\`

---

### 20.11 Common Trap 5: \`delete\` versus \`delete[]\`

\`\`\`cpp
int* values = new int[10];

delete values;   // wrong
\`\`\`

**Correct**

\`\`\`cpp
delete[] values;
\`\`\`

**Better**

\`\`\`cpp
std::vector<int> values(10);
\`\`\`

---

### 20.12 Common Trap 6: Passing Large Objects by Value

\`\`\`cpp
void display(std::vector<int> values);   // copies the whole vector
\`\`\`

**Better**

\`\`\`cpp
void display(const std::vector<int>& values);
\`\`\`

---

### 20.13 Common Trap 7: Using a Moved-From Object

\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);

/* do not assume first still contains "CodeStudio" */
\`\`\`

Moved-from objects remain valid, but their exact content is not guaranteed.

---

### 20.14 Common Trap 8: \`map[key]\` Accidentally Inserts

\`\`\`cpp
std::map<std::string, int> scores;

if (scores["Sanjay"] == 0) {
    // this inserts "Sanjay" if it was missing
}
\`\`\`

**Correct**

\`\`\`cpp
if (scores.find("Sanjay") != scores.end()) {
    // key exists
}
\`\`\`

---

### 20.15 Can You Claim C++ on Your Resume?

**Level 1: write "C++ – Familiar"**

You can:

- Write variables, loops, functions, arrays, and strings.
- Use \`cin\`, \`cout\`, conditions, and loops.
- Solve beginner DSA problems.
- Use \`vector\`, \`stack\`, \`queue\`, and basic \`map\`.

**Level 2: write "C++ – Working knowledge"**

You can additionally:

- Create classes and objects.
- Use constructors and destructors.
- Apply encapsulation.
- Use inheritance and polymorphism.
- Explain references and pointers.
- Use STL containers and common algorithms.
- Use \`const\`, \`auto\`, and range-based loops correctly.

**Level 3: write "C++ – Proficient"**

You can additionally:

- Explain virtual functions, abstract classes, and virtual destructors.
- Explain shallow versus deep copy.
- Explain the copy constructor and assignment operator.
- Use \`unique_ptr\` and understand shared ownership.
- Explain RAII and the Rule of Zero.
- Use templates and lambda expressions.
- Build and explain at least one significant C++ project.

**Level 4: interview-validated**

Mark C++ as interview-validated only when you can:

- Score 70% or more on a C++ assessment.
- Answer OOP and STL questions without memorized wording.
- Explain RAII, smart pointers, copy/move semantics, and virtual destructors.
- Solve 3 to 5 medium-level C++/STL coding tasks.
- Defend a C++ project in a mock interview.

---

### 20.16 Project Ideas

**Beginner**

- **Library Management System** – classes, objects, STL, file handling.
- **Student Record System** – OOP, vectors, searching, file persistence.

**Intermediate**

- **Banking Application** – encapsulation, inheritance, exceptions, files.
- **Parking Lot System** – OOP, inheritance, polymorphism, STL.
- **E-commerce Cart Engine** – classes, templates, STL, file handling.
- **Text Editor** – strings, files, stacks, undo/redo.

**Advanced**

- **Mini File System Simulator** – trees, files, OOP, memory concepts.
- **Multi-threaded Task Scheduler** – threads, mutexes, queues, RAII.
- **LRU Cache** – \`unordered_map\`, \`list\`, smart pointers.
- **Chat Server** – networking, threads, sockets, OOP.

---

### 20.17 Best First Project: Library Management System

**Features**

1. Add a book.
2. Remove a book.
3. Search for a book.
4. Issue and return a book.
5. Register a student.
6. Track issued books.
7. Save and load data.
8. Role-based admin and student actions.

**Concepts demonstrated**

- Classes and objects
- Encapsulation
- Inheritance
- Polymorphism
- STL \`vector\` and \`map\`
- File handling
- Exception handling
- Modular code

**Starter design**

\`\`\`cpp
class Book {
public:
    Book(int id, std::string title, std::string author);
    int id() const;
    bool is_issued() const;
    void issue();
    void give_back();

private:
    int id_;
    std::string title_;
    std::string author_;
    bool issued_ = false;
};

class Library {
public:
    void add_book(Book book);
    bool remove_book(int id);
    const Book* find_book(int id) const;
    void save(const std::string& path) const;
    void load(const std::string& path);

private:
    std::map<int, Book> books_;
};
\`\`\`

**Resume bullet example**

Built a C++ Library Management System using OOP, STL containers, file handling, and exception handling to manage books, users, issuing and return workflows, and persistent records.

---

### 20.18 Suggested Study Plan

1. C++ basics, references, and functions.
2. Classes, objects, and encapsulation.
3. Constructors, destructors, and the \`this\` pointer.
4. Inheritance and polymorphism.
5. Abstract classes, virtual functions, and friend functions.
6. Pointers, references, and dynamic memory.
7. Smart pointers and RAII.
8. Copy constructor, move semantics, and the Rule of Zero.
9. STL containers and algorithms.
10. Templates and lambdas.
11. Exceptions and files.
12. Answer all 45 interview questions aloud.
13. Take the quizzes and a mock interview.
14. Build the Library Management System.

---

### 20.19 Module Recap

In this module, you learned:

- Keep the quick-revision sheets for the night before an interview.
- The eight traps cause most real C++ bugs; know each fix by heart.
- Claim only the resume level you can defend with code and a project.
- Build and explain one project end to end.

Congratulations. You now have the knowledge that separates someone who has typed C++ from someone who understands how it works.`,
    quiz: [
      {
        q: "Which is missing from a safely deletable polymorphic base?",
        options: ["Virtual destructor", "Static member", "Template", "Friend"],
        answer: 0,
        explanation: "Otherwise deleting through Base* is undefined behavior.",
      },
      {
        q: "What is wrong with returning a reference to a local?",
        options: ["Nothing", "It dangles", "It leaks", "It is slow"],
        answer: 1,
        explanation: "The local is destroyed on return.",
      },
      {
        q: "Which label fits someone who can explain RAII, virtual destructors and ship a project?",
        options: ["Familiar", "Working knowledge", "Proficient", "Beginner"],
        answer: 2,
        explanation: "That is the resume-ready level.",
      },
      {
        q: "What is the recommended first project?",
        options: ["Chat server", "Library Management System", "Memory allocator", "Compiler"],
        answer: 1,
        explanation: "It covers OOP, STL, files and exceptions.",
      },
      {
        q: "How should you check if a map key exists?",
        options: ["map[key]", "find()", "at() always", "size()"],
        answer: 1,
        explanation: "operator[] inserts a default value.",
      },
    ],
    drill: [
      "Write the quick-revision sheets from memory.",
      "Reproduce all eight traps and their fixes.",
      "Decide your honest resume level.",
      "Build the Library Management System.",
      "Run a full mock interview.",
    ],
  },
];

// Keep original IDs: existing completion and drill keys remain valid.
export const cppLearningModules = cppCourseModules
  .filter((m) => m.number < 17 || m.number === 20)
  .map((m) =>
    m.number === 20
      ? {
          ...m,
          number: 17,
          title: m.title.replace("Module 20", "Module 17"),
          summary: m.summary.replace("Module 20", "Module 17"),
          content: m.content
            .replace(/Module 20/g, "Module 17")
            .replace(/^(### )20\./gm, (_, heading: string) => `${heading}17.`),
        }
      : m,
  );

export const cppQaParts = cppCourseModules
  .filter((m) => m.number >= 17 && m.number <= 19)
  .map((module) => {
    const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
    const recapStart = module.content.search(/^### (?:17|18|19)\.2 /m);
    const questions = boundaries.map((match, index) => {
      const start = match.index ?? 0;
      const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
      return {
        id: `cpp-q${match[1]}`,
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

export const cppInterviewQuestions = cppQaParts.flatMap((part) => part.questions);
// Catalog representation; the C++ workspace also retains quizzes and drills above.
export const cppCourse = {
  slug: "cpp",
  name: "C++",
  category: "Programming languages",
  modules: cppLearningModules.map(({ number, title, summary, content }) => ({ number, title, summary, content })),
  questions: cppInterviewQuestions.map(({ number, title, content }) => ({ number, question: title, answer: content })),
};
