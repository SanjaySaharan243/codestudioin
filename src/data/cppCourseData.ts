// Auto-generated C++ course modules
import type { CourseModule } from "./courseModuleTypes";

export const cppModules: CourseModule[] = [
  {
    id: "cpp-m1",
    number: 1,
    title: "C++ Basics, Syntax, and I/O",
    emoji: "\ud83d\udcd8",
    summary: "Setup, syntax, types, and I/O \u2014 write and run your first C++ programs.",
    content: `## Module 1 – C++ Basics, Syntax, and I/O

In Module 1, the goal is:
Understand the structure of a simple C++ program
Learn basic types, variables, and constants
Learn how to compile and run code
Use std::cout and std::cin for simple I/O
### 1. Introduction and “Hello World”
Definition (concept):
C++ is a general-purpose, compiled programming language used for system software, game engines, high-performance applications, and teaching programming concepts.wscubetech
Basic program structure:
\`\`\`cpp
#include <iostream>   // Preprocessor directive: include I/O library

int main() {          // Entry point function
    std::cout << "Hello QuickRef\\n";  // Output to the console
    return 0;         // Exit status 0 (success)
}
\`\`\`
#include <iostream> tells the compiler to use the standard input/output stream library.
int main() is the function where program execution begins.
std::cout prints text; << is the “insertion” operator.
Compiling and running (Linux/macOS terminal):
\`\`\`bash
g++ hello.cpp -o hello   // Compile: source -> executable
./hello                  // Run the program
\`\`\`
On Windows with g++ (MinGW), you might do:
\`\`\`bash
g++ hello.cpp -o hello.exe
hello.exe
\`\`\`
This mirrors your cheatsheet’s “Getting Started” section.w3schools+1

### 2. Basic Syntax and Statements
Definition:
A C++ program is made of statements (like std::cout << 5;) grouped into blocks using {}. Each statement ends with a semicolon.
Key syntax rules:
Curly braces {} define a block (like inside main or if).
Each line that does something (print, calculate) ends with ;.
Whitespace and newlines usually don’t matter, but make code readable.
Example:
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Line 1\\n";
    std::cout << "Line 2\\n";  // Each statement ends with ;
}

\`\`\`
### 3. Primitive Data Types and Variables
Definition:
A variable is a named storage location that holds a value of a specific type (like int or double). Types control what kind of data and what range of values can be stored.scribd+1
Common types (as in your cheatsheet):
int – integer numbers (typically 4 bytes, around −2,147,483,648 to 2,147,483,647).
float – single-precision floating point (decimal numbers).
double – double-precision floating point.
char – single character (usually 1 byte).
bool – Boolean: true or false.
void – “no type” (used for functions that don’t return anything).
wchar_t – wide character type (typically 2 or 4 bytes).asgteach
Declaring and initializing variables:
\`\`\`cpp
#include <iostream>
#include <string>  // needed for std::string

int main() {
    int number = 5;       // Integer
    float f = 0.95f;      // Float (note the f suffix is common)
    double PI = 3.14159;  // Double
    char yes = 'Y';       // Character
    std::string s = "ME"; // String
    bool isRight = true;  // Boolean

    std::cout << number << " " << PI << " " << s << "\\n";
}
\`\`\`
Brace initialization (C++11 style):
\`\`\`cpp
int age {25};      // Uniform initialization
std::cout << age;  // Prints 25
\`\`\`
This style helps avoid some subtle bugs and is widely used in modern C++.kdab+1
Constants:
\`\`\`cpp
const float RATE = 0.8f;  // RATE cannot be changed later

\`\`\`
### 4. Operators (Basic Overview)
You already listed many in your cheatsheet; here’s how they look in code.
Arithmetic operators:
\`\`\`cpp
int a = 10, b = 3;
int sum = a + b;   // 13
int diff = a - b;  // 7
int prod = a * b;  // 30
int quot = a / b;  // 3 (integer division)
int rem = a % b;   // 1 (remainder)
\`\`\`
Assignment and compound assignment:
\`\`\`cpp
int x = 5;
x += 2;  // x = x + 2 -> 7
x *= 3;  // x = x * 3 -> 21
\`\`\`
Relational and logical operators:
\`\`\`cpp
int n = 10;
bool isTen = (n == 10);  // true
bool big = (n > 5);      // true
bool ok = (isTen && big); // true
\`\`\`
Ternary operator (from your cheatsheet):
\`\`\`cpp
int x = 3, y = 5;
\`\`\`
int max = (x > y) ? x : y; // Result is the larger of x and y
std::cout << max << "\\n";  // Outputs: 5

### 5. Comments
Comments document code and are ignored by the compiler.
\`\`\`cpp
\`\`\`
// This is a single-line comment

/* This is a
   multi-line comment */
Use comments to explain why you are doing something, especially in longer programs.

### 6. Basic Input and Output
Output with std::cout:
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello QuickRef\\n";
    std::cout << "Number: " << 42 << "\\n";
}
<< chains multiple things into a single output statement.
\`\`\`
Input with std::cin:
\`\`\`cpp
#include <iostream>

int main() {
    int num;
    std::cout << "Type a number: ";
    std::cin >> num;  // Reads from keyboard
    std::cout << "You entered " << num << "\\n";
}
\`\`\`
This matches the “User Input” section of your cheatsheet and is essential for interactive programs.w3schools

We’ve now:
Defined what a C++ program looks like
Compiled and run a simple hello.cpp
Used basic types, variables, and constants
Introduced operators, comments, and simple I/O
`,
    quiz: [
          {
                "q": "Which header is needed for std::cout?",
                "options": [
                      "<string>",
                      "<iostream>",
                      "<cstdio>",
                      "<cmath>"
                ],
                "answer": 1,
                "explanation": "<iostream> provides std::cout, std::cin, std::endl."
          },
          {
                "q": "What does `int a{25};` do?",
                "options": [
                      "Declares an array",
                      "Uniform (brace) initialization",
                      "Syntax error",
                      "Casts to int"
                ],
                "answer": 1,
                "explanation": "C++11 brace initialization creates an int a with value 25."
          },
          {
                "q": "Integer division 10/3 in C++ returns?",
                "options": [
                      "3.33",
                      "3",
                      "4",
                      "Error"
                ],
                "answer": 1,
                "explanation": "Both operands are int, so the result is truncated toward zero \u2192 3."
          }
    ],
    drill: [
          "Write hello.cpp and compile with g++.",
          "Declare an int, float, char, and bool and print them.",
          "Read two numbers with std::cin and print their sum.",
          "Use brace initialization for at least one variable.",
          "Write a `const` and try to reassign it \u2014 observe the compiler error."
    ],
  },
  {
    id: "cpp-m2",
    number: 2,
    title: "Conditionals and Loops (Detailed)",
    emoji: "\ud83d\udd00",
    summary: "Master conditionals, loops, and control flow patterns in C++.",
    content: `## Module 2 – Conditionals and Loops (Detailed)

### 2.1 Concept of Control Flow
Definition:
Control flow is how a program decides which statements to execute and how many times to execute them, based on conditions.cornell+1
There are two main ideas:
Decision making: choose between different branches (if, else if, else, switch).
Looping: repeat a block of code while some condition is true (while, do-while, for).

### 2.2 Conditionals
#### 2.2.1 if Statement
Definition:
An if statement executes a block of code only if a given condition (a boolean expression) is true.nielit.gov+1
Basic syntax:
\`\`\`cpp
if (condition) {
    // statements executed when condition is true
}
condition is something that can be evaluated to true or false, usually using relational or logical operators.
Example 1: Check if a number is positive
\`\`\`
\`\`\`cpp
#include <iostream>

int main() {
    int number;
    std::cout << "Enter a number: ";
    std::cin >> number;

    if (number > 0) {
        std::cout << "Positive\\n";
    }
}
If number > 0 is true, “Positive” is printed; otherwise, nothing happens.
\`\`\`
Example 2: Single-line if without braces (not recommended for beginners):
\`\`\`cpp
if (number > 0)
    std::cout << "Positive\\n";
For safety and clarity, always use {} in real programs.

\`\`\`
#### 2.2.2 if-else Statement
Definition:
if-else allows choosing between two branches: one when the condition is true and one when it is false.cornell
Syntax:
\`\`\`cpp
if (condition) {
    // executed when condition is true
} else {
    // executed when condition is false
}
Example: Even or odd
(from your cheatsheet, but a bit more detailed)
\`\`\`
\`\`\`cpp
#include <iostream>

int main() {
    int number;
    std::cout << "Enter an integer: ";
    std::cin >> number;

    if (number % 2 == 0) {          // remainder of division by 2
        std::cout << "even\\n";
    } else {
        std::cout << "odd\\n";
    }
}
\`\`\`
number % 2 == 0 is the condition.
% (modulo) gives the remainder; even numbers have remainder 0 when divided by 2.

#### 2.2.3 else if Chains
Definition:
else if lets you check multiple conditions in order. Only the first true condition’s block will execute.cornell
Syntax:
\`\`\`cpp
if (condition1) {
    // block1
} else if (condition2) {
    // block2
} else if (condition3) {
    // block3
} else {
    // default block
}
\`\`\`
Example: Grading system (based on your cheatsheet):
\`\`\`cpp
#include <iostream>

int main() {
    int score;
    std::cout << "Enter score (0-100): ";
    std::cin >> score;

    if (score == 100) {
        std::cout << "Superb\\n";
    } else if (score >= 90) {
        std::cout << "Excellent\\n";
    } else if (score >= 80) {
        std::cout << "Very Good\\n";
    } else if (score >= 70) {
        std::cout << "Good\\n";
    } else if (score >= 60) {
        std::cout << "OK\\n";
    } else {
        std::cout << "What?\\n";
    }
}
\`\`\`
Note the important pattern:
In descending order (score >= 90, then >= 80, etc.), so only one branch runs.
The else at the end is a “catch-all” for scores below 60.

#### 2.2.4 switch Statement
Definition:
A switch statement selects a block of code to run based on the value of an expression (often an int or char). It is useful when you have many discrete cases.nielit.gov
Syntax:
\`\`\`cpp
switch (expression) {
\`\`\`
    case value1:
        // block
        break;
    case value2:
        // block
        break;
    // ...
    default:
        // block if no case matches
        break;
}
expression is evaluated once.
Each case value: compares the expression; if equal, that block runs.
break exits the switch. Without break, execution “falls through” to the next case, which is usually not desired for beginners.
Example: Number to word (from your cheatsheet):
\`\`\`cpp
#include <iostream>

int main() {
    int num;
    std::cout << "Enter a digit (0-3): ";
    std::cin >> num;

    switch (num) {
\`\`\`
        case 0:
            std::cout << "Zero\\n";
            break;
        case 1:
            std::cout << "One\\n";
            break;
        case 2:
            std::cout << "Two\\n";
            break;
        case 3:
            std::cout << "Three\\n";
            break;
        default:
            std::cout << "What?\\n";
            break;
    }
}

### 2.3 Operators in Conditionals (Overview)
These are from your cheatsheet; now we show them in context.
#### 2.3.1 Relational Operators
They compare two values and produce true or false.purdue+1
== equal
!= not equal
< less than
> greater than
<= less than or equal
>= greater than or equal
Example:
\`\`\`cpp
int a = 5, b = 10;

bool eq = (a == b);  // false
bool neq = (a != b); // true
bool lt = (a < b);   // true
bool ge = (a >= 5);  // true
\`\`\`
These expressions are used inside if and loop conditions.
#### 2.3.2 Logical Operators
Combine or invert boolean expressions.purdue
&& AND – true if both sides true.
|| OR – true if at least one side true.
! NOT – true if the expression is false.
Example:
\`\`\`cpp
int age = 20;
bool hasId = true;

if (age >= 18 && hasId) {
    std::cout << "Allowed to enter\\n";
}

\`\`\`
### 2.4 Loops
Loops allow you to repeat actions. C++ has three basic loop types: while, do-while, and for.nielit.gov
#### 2.4.1 while Loop
Definition:
A while loop repeatedly executes a block of code as long as its condition is true, checking the condition before each iteration (entry-controlled loop).nielit.gov
Syntax:
\`\`\`cpp
while (condition) {
    // repeated statements
}
\`\`\`
Example: Counting up:
\`\`\`cpp
#include <iostream>

int main() {
    int i = 0;              // initialization
    while (i < 6) {         // condition checked first
        std::cout << i;     // body
        i++;                // update
    }
    // Outputs: 012345
}
\`\`\`
If the condition is false at the start, the body might not execute at all.
Example: Reading until a non-positive number:
\`\`\`cpp
#include <iostream>

int main() {
    int x;
    std::cout << "Enter positive numbers (0 or negative to stop):\\n";

    std::cin >> x;
    while (x > 0) {
        std::cout << "You typed: " << x << "\\n";
        std::cin >> x;
    }

    std::cout << "Stopped.\\n";
}

\`\`\`
#### 2.4.2 do-while Loop
Definition:
A do-while loop executes its body at least once, then keeps repeating it as long as the condition is true. The condition is checked after each iteration (exit-controlled loop).nielit.gov
Syntax:
\`\`\`cpp
do {
    // repeated statements
} while (condition);
\`\`\`
Example: Menu that repeats until user chooses exit:
\`\`\`cpp
#include <iostream>

int main() {
    int choice;
    do {
        std::cout << "1. Say Hello\\n";
        std::cout << "2. Say Bye\\n";
        std::cout << "3. Exit\\n";
        std::cout << "Enter choice: ";
        std::cin >> choice;

        if (choice == 1) {
            std::cout << "Hello!\\n";
        } else if (choice == 2) {
            std::cout << "Bye!\\n";
        }
    } while (choice != 3);  // repeat until user chooses 3

    std::cout << "Program ended.\\n";
}
\`\`\`
Here, the menu prints at least once, even if the condition ends up false later.
The simple example from your cheatsheet:
\`\`\`cpp
int i = 1;
do {
    std::cout << i++;
} while (i <= 5);
// Outputs: 12345

\`\`\`
#### 2.4.3 for Loop
Definition:
A for loop is ideal when you know in advance how many times you want to repeat something. It bundles initialization, condition, and update in one line.nielit.gov
Syntax:
\`\`\`cpp
for (initialization; condition; update) {
    // repeated statements
}
\`\`\`
Example: Printing 0 to 9 (from your cheatsheet):
\`\`\`cpp
#include <iostream>

int main() {
    for (int i = 0; i < 10; i++) {
        std::cout << i << "\\n";
    }
}
\`\`\`
Breaking down the header:
int i = 0 – start value.
i < 10 – loop continues while this is true.
i++ – increment after each iteration.
Example: Sum of first N natural numbers:
\`\`\`cpp
#include <iostream>

int main() {
    int N;
    std::cout << "Enter N: ";
    std::cin >> N;

    int sum = 0;
    for (int i = 1; i <= N; i++) {
        sum += i;  // sum = sum + i
    }

    std::cout << "Sum = " << sum << "\\n";
}

\`\`\`
#### 2.4.4 Several Variations of for
From your cheatsheet:
\`\`\`cpp
for (int i = 0, j = 2; i < 3; i++, j--) {
    std::cout << "i=" << i << ",";
    std::cout << "j=" << j << ";";
}
// Outputs: i=0,j=2;i=1,j=1;i=2,j=0;
\`\`\`
Key ideas:
You can initialize multiple variables in the initialization part.
You can update multiple variables in the update part separated by commas.
Infinite loops using for:
\`\`\`cpp
for (;;) {   // no init, no condition, no update
    std::cout << "infinite loop";
}
\`\`\`
This runs forever unless you use break or some exit condition inside.

#### 2.4.5 break and continue in Loops
break
Immediately exits the nearest loop (for, while, do-while) or switch.nielit.gov
Example: Limit password attempts (your cheatsheet expanded):
\`\`\`cpp
#include <iostream>

int main() {
    int password;
    int times = 0;
    while (true) {
        if (times >= 3) {
            std::cout << "Locked!\\n";
            break;           // exit the while loop
        }
        std::cout << "Password: ";
        std::cin >> password;

        if (password == 1234) {
            std::cout << "Welcome!\\n";
            break;           // exit the loop on success
        }

        times++;             // increase attempts
    }
}
continue
\`\`\`
Skips the rest of the current iteration and starts the next iteration immediately.nielit.gov
Example: Print only odd numbers (from your cheatsheet):
\`\`\`cpp
#include <iostream>

int main() {
    for (int i = 0; i < 10; i++) {
        if (i % 2 == 0) {
            continue;        // skip even numbers
        }
        std::cout << i;      // only prints when i is odd
    }
    // Outputs: 13579
}

\`\`\`
### 2.5 Range-Based for Loop (C++11)
Definition:
A range-based for loop iterates directly over the elements of a container (like an array or string) without manual indexing. It was introduced in C++11.wscubetech
Syntax:
\`\`\`cpp
for (element_type variable : collection) {
    // use variable
}
\`\`\`
Example: Print numbers in a brace-initialized list:
\`\`\`cpp
#include <iostream>

int main() {
    for (int n : {1, 2, 3, 4, 5}) {
        std::cout << n << " ";
    }
    // Outputs: 1 2 3 4 5
}
\`\`\`
Example: Iterate over characters in a string (from your cheatsheet):
\`\`\`cpp
#include <iostream>
#include <string>

int main() {
    std::string hello = "QuickRef.ME";

    for (char c : hello) {
        std::cout << c << " ";
    }
    // Outputs: Q u i c k R e f . M E
}
\`\`\`
This is simpler than using indices like hello[i].

### 2.6 std::for_each with Lambdas (C++11)
You saw this in the loops section of your cheatsheet.
Definition:
std::for_each is an algorithm from <algorithm> that applies a function to every element in a range; lambdas are anonymous functions that make it easy to define behavior inline.kdab+1
Example:
\`\`\`cpp
#include <iostream>
#include <array>
#include <algorithm>  // for std::for_each

int main() {
    auto print = [](int num) { std::cout << num << std::endl; };

    std::array<int, 4> arr = {1, 2, 3, 4};
    std::for_each(arr.begin(), arr.end(), print);
    return 0;
}
auto print = [](int num) { ... }; defines a lambda that prints a number.
arr.begin() and arr.end() mark the range.
std::for_each calls print on each element.
\`\`\`
This is more advanced but shows modern C++ style.
`,
    quiz: [
          {
                "q": "Which loop guarantees at least one execution?",
                "options": [
                      "for",
                      "while",
                      "do-while",
                      "range-for"
                ],
                "answer": 2,
                "explanation": "do-while checks its condition after the body runs once."
          },
          {
                "q": "What does `continue` do inside a loop?",
                "options": [
                      "Exits the loop",
                      "Skips to the next iteration",
                      "Restarts the program",
                      "Nothing"
                ],
                "answer": 1,
                "explanation": "continue jumps to the next iteration, skipping remaining body statements."
          },
          {
                "q": "A switch case without break causes\u2026",
                "options": [
                      "Compile error",
                      "Fall-through",
                      "Infinite loop",
                      "Automatic break"
                ],
                "answer": 1,
                "explanation": "Execution falls through to subsequent case labels until a break is met."
          }
    ],
    drill: [
          "Write an if/else that classifies a number as positive/negative/zero.",
          "Use a switch on a char grade to print a message.",
          "Print numbers 1..N using a for loop.",
          "Rewrite the same loop with while and do-while.",
          "Use break and continue inside a loop with printing."
    ],
  },
  {
    id: "cpp-m3",
    number: 3,
    title: "Arrays, Functions, and References",
    emoji: "\ud83e\udde9",
    summary: "Arrays, functions, references \u2014 reusable code and pass-by patterns.",
    content: `## Module 3 – Arrays, Functions, and References

### 3.1 Arrays
#### 3.1.1 What is an Array?
Definition (concept):
An array is a collection of elements of the same type, stored in contiguous memory, accessed using an index. Arrays are useful when you need to store and process many values (marks, temperatures, etc.) with one name.acsce+1
In your cheatsheet you saw:
\`\`\`cpp
std::array<int, 3> marks; // Definition
marks[0] = 92;
marks[1] = 97;
marks[2] = 98;
\`\`\`
Here, marks is an array of 3 integers.
There are two main ways we’ll use arrays:
C-style arrays: int a[5];
std::array (C++11): std::array<int, 5> a;

#### 3.1.2 Declaring and Initializing Arrays
C-style array declaration:
\`\`\`cpp
int marks[3];      // 3 ints, indices: 0, 1, 2
marks[0] = 92;
marks[1] = 97;
marks[2] = 98;
\`\`\`
Initialization at declaration:
\`\`\`cpp
int marks2[3] = {92, 97, 98};
\`\`\`
If you provide fewer elements than the size, remaining elements are zero-initialized:
\`\`\`cpp
\`\`\`
int marks3[3] = {92, 97};  // marks3[2] becomes 0
Your cheatsheet showed this behavior with std::array:
\`\`\`cpp
std::array<int, 3> marks = {92, 97};
std::cout << marks[2]; // Outputs: 0
\`\`\`
std::array example (C++11):
\`\`\`cpp
#include <iostream>
#include <array>

int main() {
    std::array<int, 3> marks = {92, 97, 98};

    std::cout << marks[0] << "\\n";
    std::cout << marks[1] << "\\n";
    std::cout << marks[2] << "\\n";
}
\`\`\`
std::array behaves like a fixed-size array but is a safer, standard library type.documents.uow.edu

#### 3.1.3 Indexing and Traversing Arrays
Think of an array as a row of numbered boxes:
Elements: 92 97 98 99 98 94
Indices: 0 1 2 3 4 5
From your cheatsheet:
\`\`\`cpp
std::array<int, 6> marks = {92, 97, 98, 99, 98, 94};

// Print first element
std::cout << marks[0];

// Change 2nd element to 99 (index 1)
marks[1] = 99;

// Take input from the user into index 2
std::cin >> marks[2];
\`\`\`
Traversing with a traditional for loop:
\`\`\`cpp
#include <iostream>

int main() {
    int ref[5] = {'R', 'e', 'f', 'C', '+'};

    for (int i = 0; i < 5; ++i) {
        std::cout << static_cast<char>(ref[i]) << " ";
    }
}
\`\`\`
Note: ref is an array of int holding character codes; we cast to char when printing.
Traversing with a range-based for:
\`\`\`cpp
#include <iostream>

int main() {
    char ref[3] = {'R', 'e', 'f'};

    for (char n : ref) {
        std::cout << n;
    }
}
\`\`\`
Your cheatsheet used std::string(1, n) to create a one-character string:
\`\`\`cpp
for (const int &n : ref) {
    std::cout << std::string(1, n);
}

\`\`\`
#### 3.1.4 Multidimensional Arrays
Definition:
A multidimensional array is essentially an array of arrays; a 2D array can be visualized as a table with rows and columns.scribd+1
From your cheatsheet:
\`\`\`cpp
int x[2][6] = {
    {1,2,3,4,5,6},
    {6,5,4,3,2,1}
};
\`\`\`
This is a 2×6 table:
Row 0: 1 2 3 4 5 6
Row 1: 6 5 4 3 2 1
Traversing a 2D array:
\`\`\`cpp
#include <iostream>

int main() {
    int x[2][6] = {
        {1,2,3,4,5,6},
        {6,5,4,3,2,1}
    };

    for (int i = 0; i < 2; ++i) {        // rows
        for (int j = 0; j < 6; ++j) {    // columns
            std::cout << x[i][j] << " ";
        }
        std::cout << "\\n";
    }
}
\`\`\`
This prints:
1 2 3 4 5 6
6 5 4 3 2 1

### 3.2 Functions
#### 3.2.1 What is a Function?
Definition (concept):
A function is a named block of code that performs a specific task. It can take inputs (parameters) and optionally return a result. Functions help you reuse code and organize your program.scribd+1
You already saw a simple example:
\`\`\`cpp
int add(int a, int b) {
    return a + b;
}
\`\`\`
Here:
int – return type (function returns an int).
add – function name.
(int a, int b) – parameters.

#### 3.2.2 Declaring, Defining, and Calling Functions
From your cheatsheet:
\`\`\`cpp
#include <iostream>

void hello(); // Declaring

int main() {  // main function
    hello();  // Calling
}

void hello() { // Defining
    std::cout << "Hello QuickRef!\\n";
}
\`\`\`
Pieces:
Declaration (prototype): tells the compiler the function’s name, parameters, and return type.
Definition: gives the actual body (code between {}) that runs.studocu+1
Call: executes the function.
Another example with return value:
\`\`\`cpp
#include <iostream>

int add(int a, int b);  // declaration

int main() {
    int result = add(10, 20);   // call
    std::cout << result;        // prints 30
}

int add(int a, int b) {         // definition
    return a + b;
}

\`\`\`
#### 3.2.3 Arguments and Return Types
Parameters (arguments):
Inputs that the function uses.
In int add(int a, int b), a and b are parameters of type int.
Return type:
Type of the value the function gives back to the caller.
void means no value is returned.scribd+1
Example: Function returning double:
\`\`\`cpp
#include <iostream>

double areaOfCircle(double radius) {
    const double PI = 3.14159;
    return PI * radius * radius;
}

int main() {
    double r;
    std::cout << "Enter radius: ";
    std::cin >> r;

    double area = areaOfCircle(r);
    std::cout << "Area = " << area << "\\n";
}

\`\`\`
#### 3.2.4 Function Overloading
Definition:
Function overloading means having multiple functions with the same name but different parameter lists. The compiler chooses the right one based on the arguments.faculty.salisbury
From your cheatsheet:
\`\`\`cpp
#include <iostream>
#include <string>

void fun(std::string a, std::string b) {
    std::cout << a + " " + b;
}

void fun(std::string a) {
    std::cout << a;
}

void fun(int a) {
    std::cout << a;
}

int main() {
    fun("Hello");           // calls fun(std::string)
    fun("Hello", "World");  // calls fun(std::string, std::string)
    fun(10);                // calls fun(int)
}
\`\`\`
Key rules:
Parameter types or count must differ.
Return type alone cannot be used to distinguish overloads.

#### 3.2.5 Built-in Functions (Library Functions)
Definition:
Library functions are pre-written functions provided by standard headers, like <cmath>, <algorithm>, <iostream>.documents.uow.edu
From your cheatsheet:
\`\`\`cpp
#include <iostream>
#include <cmath> // import library

int main() {
    std::cout << sqrt(9);  // sqrt is from <cmath>
}
Other examples from <cmath>:
\`\`\`
\`\`\`cpp
double r = sqrt(16.0);   // 4.0
double p = pow(2.0, 3.0); // 8.0
double s = sin(3.14159 / 2); // ~1.0

\`\`\`
### 3.3 References
#### 3.3.1 What is a Reference?
Definition:
A reference in C++ is an alternative name (alias) for an existing variable. It must be initialized when declared and cannot be changed to refer to another variable later.studocu
From your cheatsheet:
\`\`\`cpp
int i = 1;
\`\`\`
int& ri = i; // ri is a reference to i

ri = 2; // i is now changed to 2
std::cout << "i=" << i;

i = 3; // i is now changed to 3
std::cout << "ri=" << ri;
Important points:
int& ri = i; means ri refers to the same memory location as i.
Changing ri changes i, and vice versa.

#### 3.3.2 References vs Normal Variables
Compare:
\`\`\`cpp
int x = 10;
int y = x;    // y gets a copy of x's value

\`\`\`
int& z = x;   // z is a reference (alias) to x
Changing y does not affect x.
Changing z does affect x (because z is another name for x).
Example:
\`\`\`cpp
#include <iostream>

int main() {
    int x = 10;
    int y = x;      // copy
    int& z = x;     // reference

    y = 20;         // x still 10
\`\`\`
    z = 30;         // x becomes 30

    std::cout << "x=" << x << "\\n";  // 30
    std::cout << "y=" << y << "\\n";  // 20
    std::cout << "z=" << z << "\\n";  // 30
}

#### 3.3.3 Using References in Functions (Pass by Reference)
References are very powerful for function parameters, because they allow the function to modify the caller’s variables directly.studocu+1
Example: Using std::swap (from your cheatsheet):
\`\`\`cpp
#include <iostream>
#include <utility>  // for std::swap

int main() {
    int a = 5, b = 10;
    std::swap(a, b); // internally uses references

    std::cout << "a=" << a << ", b=" << b << "\\n"; // a=10, b=5
}
std::swap uses references so it can change a and b directly.
\`\`\`
Example: Custom swap using references:
\`\`\`cpp
#include <iostream>

void mySwap(int& x, int& y) {   // x and y are references
    int temp = x;
    x = y;
    y = temp;
}

int main() {
    int a = 5, b = 10;
    mySwap(a, b);
    std::cout << "a=" << a << ", b=" << b << "\\n"; // a=10, b=5
}
\`\`\`
Here, a and b are modified inside the function because the parameters are references.

In Module 3, you’ve now seen:
How to declare, initialize, and traverse arrays (including 2D arrays).
How to build and use functions (with parameters, return types, and overloading).
How references provide aliases and enable pass-by-reference (like std::swap).
Next, these ideas will combine strongly in Module 4: Classes and Objects, where arrays and functions live inside classes.
Question for you:
Can you describe (in words or code) a function that takes an array of 5 integers and returns the sum of all elements, and say whether you’d pass the array using indices, using std::array, or using a pointer/reference?
`,
    quiz: [
          {
                "q": "Array indices in C++ start at\u2026",
                "options": [
                      "1",
                      "0",
                      "-1",
                      "depends"
                ],
                "answer": 1,
                "explanation": "C-style and std::array indices are zero-based."
          },
          {
                "q": "Pass-by-reference is written as\u2026",
                "options": [
                      "int x",
                      "int* x",
                      "int& x",
                      "ref int x"
                ],
                "answer": 2,
                "explanation": "`int& x` binds to the caller's variable so changes are visible."
          },
          {
                "q": "Function overloading is decided at\u2026",
                "options": [
                      "Runtime",
                      "Compile time",
                      "Link time",
                      "Never"
                ],
                "answer": 1,
                "explanation": "C++ resolves overloads at compile time based on argument types."
          }
    ],
    drill: [
          "Create a std::array<int,5> and print each element.",
          "Write a function `sum(a,b)` and call it in main.",
          "Pass an int by reference and mutate it.",
          "Overload a function `area()` for square and rectangle.",
          "Traverse a string with a range-based for loop."
    ],
  },
  {
    id: "cpp-m4",
    number: 4,
    title: "Classes, Objects, and Basic Object-Oriented Programming (detailed)",
    emoji: "\ud83c\udfd7\ufe0f",
    summary: "Classes, objects, encapsulation, constructors, and basic OOP.",
    content: `## Module 4 — Classes, Objects, and Basic Object-Oriented Programming (detailed)

Direct answer (1–2 sentences)
Module 4 introduces classes and objects, shows how to design and implement encapsulated data types, covers constructors/destructors, member functions, access control, getters/setters, inheritance basics, and simple class examples (with code and explanation). Below is a step-by-step, example-rich, practical treatment you can paste into a coursebook chapter.
Overview and learning goals
Understand what classes and objects are and why OOP helps organize programs.
Learn how to declare classes, define member variables and functions, and create objects.
Master constructors, destructors, and object lifetime.
Learn access control (public/private/protected) and when to use getters/setters.
See basic inheritance and how derived classes reuse base class behavior.
Practice with code examples, small exercises, and a mini project.
### 4.1 What are Classes and Objects
Definition
A class is a programmer-defined type that groups data (attributes) and functions (methods) that operate on that data.
An object is a concrete instance of a class, occupying memory and with its own attribute values.
Why use classes (motivation)
Encapsulation: combine data and behavior in one unit.
Reuse and abstraction: hide internal details, expose a simple interface.
Easier maintenance: logical separation of responsibilities.
Illustration (analogy)
Class = blueprint; Object = house built from the blueprint.
### 4.2 Defining a Simple Class
Definition and minimal example
\`\`\`cpp
#include <iostream>
#include <string>

class MyClass {
\`\`\`
  public:
    int myNum;             // attribute
    std::string myString;  // attribute

    void myMethod() {      // method
        std::cout << myString << " " << myNum << "\\n";
    }
};

int main() {
    MyClass obj;           // create object
    obj.myNum = 15;
    obj.myString = "Hello";
    obj.myMethod();        // prints: Hello 15
}
Explanation (3–5 sentences)
class MyClass { ... }; declares a class.
public: makes members accessible from outside.
MyClass obj; creates an object (automatic/storage on stack).
obj.myMethod() calls the member function that can access the object's own attributes.
### 4.3 Constructors
Definition
A constructor is a special member function invoked automatically when an object is created; it initializes the object.
Types of constructors and examples
Default constructor (no parameters):
\`\`\`cpp
class Point {
\`\`\`
  public:
    int x, y;
    Point() : x(0), y(0) {}  // default constructor using initializer list
};
Parameterized constructor:
\`\`\`cpp
class Point {
\`\`\`
  public:
    int x, y;
    Point(int x_, int y_) : x(x_), y(y_) {}
};
Example using both:
\`\`\`cpp
#include <iostream>

class Person {
\`\`\`
  public:
    std::string name;
    int age;
    Person() : name(""), age(0) {}               // default
    Person(const std::string& n, int a) : name(n), age(a) {} // param
};

int main() {
    Person p1;                 // calls default
    Person p2("Asha", 25);     // calls parameterized
    std::cout << p2.name << " " << p2.age << "\\n";
}
Notes on initializer lists
Prefer initializer lists (after colon) for efficiency and for initializing const or reference members.
### 4.4 Destructors and Object Lifetime
Definition
Destructor (~ClassName) runs automatically when an object goes out of scope or is deleted; it cleans up resources.
Example
\`\`\`cpp
#include <iostream>

class Temp {
\`\`\`
  public:
    Temp() { std::cout << "Created\\n"; }
    ~Temp() { std::cout << "Destroyed\\n"; }
};

int main() {
    {
        Temp t;   // Created
    }           // Destroyed when leaving scope
}
Guidelines
Useful for releasing dynamic memory, closing files, or other cleanup.
For complex resources prefer RAII (Resource Acquisition Is Initialization) patterns.
### 4.5 Member Functions (Methods)
Definition and examples
Member functions operate on an object's data and can be declared inside or outside the class.
Example (definition outside class):
\`\`\`cpp
#include <iostream>

class Rectangle {
\`\`\`
  private:
    int width, height;
  public:
    Rectangle(int w, int h) : width(w), height(h) {}
    int area() const;           // declaration
};

int Rectangle::area() const {  // definition outside class
    return width * height;
}

int main() {
    Rectangle r(4,5);
    std::cout << r.area() << "\\n";  // 20
}
const member functions
Mark methods that don't modify object state with const for clarity and to allow calling on const objects.
### 4.6 Access Specifiers: public, private, protected
Definition and rules
public members are accessible anywhere the object is visible.
private members are accessible only inside class methods (and friends).
protected members are like private but accessible in derived classes.
Example and best practice
\`\`\`cpp
class BankAccount {
\`\`\`
  private:
    double balance;
  public:
    BankAccount(double b) : balance(b) {}
    void deposit(double amount) { balance += amount; }
    double getBalance() const { return balance; }
};
Explanation (3–5 sentences)
Keep data private and expose controlled access through public methods.
This protects invariants and allows changing internals without breaking users of the class.
### 4.7 Getters and Setters (Encapsulation)
Pattern and example
\`\`\`cpp
class Student {
\`\`\`
  private:
    int marks;
  public:
    void setMarks(int m) { if (m >= 0 && m <= 100) marks = m; }
    int getMarks() const { return marks; }
    Student() : marks(0) {}
};
When to use
Use when you need validation, lazy calculation, or read-only access; for trivial direct access in performance-critical code you may expose members, but typically encapsulation is preferred.
### 4.8 Static Members and Methods
Definition
static members belong to the class, not to any instance.
Example
\`\`\`cpp
#include <iostream>

class Counter {
\`\`\`
  public:
    static int count;
    Counter() { ++count; }
};

int Counter::count = 0;

int main() {
    Counter a, b;
    std::cout << Counter::count << "\\n"; // 2
}
Notes
Use static methods for utilities that don’t need object state; access static data through class name.
### 4.9 Friend Functions and Classes (brief)
Definition
friend allows non-member functions or other classes to access private/protected members.
Example
\`\`\`cpp
class Box {
\`\`\`
  private:
    int secret;
  public:
    Box(int s) : secret(s) {}
    friend void reveal(const Box& b);
};

void reveal(const Box& b) {
    std::cout << b.secret << "\\n"; // allowed because friend
}
Use sparingly—friendship breaks encapsulation and should be minimized.
### 4.10 Basic Inheritance (single inheritance)
Definition
Inheritance enables creating a new class (derived) from an existing class (base), reusing attributes/methods.
Example
\`\`\`cpp
#include <iostream>
#include <string>

class Vehicle {
\`\`\`
  public:
    std::string brand;
    void honk() const { std::cout << "Tuut, tuut!\\n"; }
};

class Car : public Vehicle {
  public:
    std::string model;
};

int main() {
    Car myCar;
    myCar.brand = "Ford";
    myCar.model = "Mustang";
    myCar.honk();
    std::cout << myCar.brand << " " << myCar.model << "\\n"; // Ford Mustang
}
Explanation (3–5 sentences)
class Car : public Vehicle means Car inherits public members of Vehicle.
The derived class can add new members or reuse base behavior.
Access specifier public controls how base members are exposed to users of the derived class.
### 4.11 Virtual Functions and Polymorphism (intro)
Definition (brief)
A virtual function allows a derived class to override a base class function and have the correct version called through a base-class pointer/reference (runtime polymorphism).
Example
\`\`\`cpp
#include <iostream>

class Animal {
\`\`\`
  public:
    virtual void speak() const { std::cout << "Animal sound\\n"; }
    virtual ~Animal() = default;  // virtual destructor
};

class Dog : public Animal {
  public:
    void speak() const override { std::cout << "Woof\\n"; }
};

int main() {
    Animal* a = new Dog();
    a->speak();  // prints: Woof (Dog::speak)
    delete a;
}
Key points
Mark base methods virtual when you expect overrides.
Always provide a virtual destructor in polymorphic base classes to ensure proper cleanup.
### 4.12 Copy Constructor and Assignment Operator (Rule of Three)
Definitions
Copy constructor: initialize an object from another object of same type.
Copy assignment operator: assign one object to another after both exist.
If a class manages resources (like dynamic memory), define copy constructor, copy assignment, and destructor (Rule of Three) or use Rule of Five in modern C++.
Example (default is often sufficient)
\`\`\`cpp
class MyString {
\`\`\`
  private:
    char* data;
  public:
    MyString(const char* s);               // constructor
    MyString(const MyString& other);       // copy constructor
    MyString& operator=(const MyString&);  // copy assignment
    ~MyString();                           // destructor
};
Recommendation
Prefer using standard types (std::string, std::vector) so you don’t manually manage resources; then default copy/assign are correct.
### 4.13 Small Class Examples and Exercises
Example 1: BankAccount class
\`\`\`cpp
#include <iostream>
#include <string>

class BankAccount {
\`\`\`
  private:
    std::string owner;
    double balance;
  public:
    BankAccount(const std::string& name, double b=0.0)
      : owner(name), balance(b) {}

    void deposit(double amt) { if (amt > 0) balance += amt; }
    bool withdraw(double amt) {
        if (amt > 0 && amt <= balance) { balance -= amt; return true; }
        return false;
    }
    double getBalance() const { return balance; }
};

int main() {
    BankAccount a("Sanjay", 1000.0);
    a.deposit(500.0);
    a.withdraw(200.0);
    std::cout << a.getBalance() << "\\n"; // 1300
}
Exercise set (3 problems)
Exercise A: Implement a Rectangle class with setters/getters for width/height, and methods area() and perimeter(). Validate non-negative sizes.
Exercise B: Implement a Student class that holds name and vector of marks; provide method average() returning double and addMark(int).
Exercise C: Create a base class Shape with virtual method area(); derive Circle and Rectangle and demonstrate polymorphism with a vector of Shape*.
### 4.14 Mini Project: Address Book (putting it together)
Project brief (3–5 sentences)
Build a simple console AddressBook that stores multiple contacts (name, phone, email). Provide operations: add contact, list contacts, search by name, delete contact. Use a Contact class and an AddressBook class that internally uses std::vector<Contact>.
High-level structure (code sketch)
\`\`\`cpp
class Contact {
\`\`\`
  private:
    std::string name, phone, email;
  public:
    Contact(const std::string& n, const std::string& p, const std::string& e);
    std::string getName() const;
    void print() const;
    // ... other getters
};

class AddressBook {
  private:
    std::vector<Contact> contacts;
  public:
    void add(const Contact& c);
    void list() const;
    int findIndexByName(const std::string& name) const;
    bool removeByName(const std::string& name);
};
Implementation tips
Use std::vector for dynamic array behavior.
Keep user interaction separate from data model methods.
Persisting to disk is optional (file I/O) and good as an advanced exercise.
### 4.15 Best Practices and Style Guidelines
Keep data members private, expose minimal public API.
Prefer const correctness (mark methods const when they don’t modify state).
Use initializer lists for constructors.
Prefer standard containers and RAII instead of raw pointers.
Name classes with PascalCase and methods with camelCase or snake_case consistently.
`,
    quiz: [
          {
                "q": "Members are private by default in a\u2026",
                "options": [
                      "struct",
                      "class",
                      "union",
                      "namespace"
                ],
                "answer": 1,
                "explanation": "Class members are private unless explicitly marked public/protected."
          },
          {
                "q": "A constructor with no arguments is called\u2026",
                "options": [
                      "Default",
                      "Copy",
                      "Move",
                      "Explicit"
                ],
                "answer": 0,
                "explanation": "A parameterless constructor is the default constructor."
          },
          {
                "q": "The `this` pointer refers to\u2026",
                "options": [
                      "The base class",
                      "The current object",
                      "A null pointer",
                      "The class itself"
                ],
                "answer": 1,
                "explanation": "`this` is a pointer to the current instance inside a member function."
          }
    ],
    drill: [
          "Design a `Student` class with name, marks and a print method.",
          "Add a constructor and a destructor and log both.",
          "Expose private data via getters and setters.",
          "Create a `Person` base class and inherit `Employee`.",
          "Instantiate several objects and call member functions."
    ],
  },
  {
    id: "cpp-m5",
    number: 5,
    title: "Advanced OOP & Modern C++",
    emoji: "\ud83d\ude80",
    summary: "Advanced OOP, templates, namespaces, smart pointers, modern C++.",
    content: `## Module 5 – Advanced OOP & Modern C++

### 5.1 Advanced OOP goals
Definition:
Advanced OOP in C++ focuses on writing reusable class hierarchies, controlling object behavior, and using runtime polymorphism correctly.geeksforgeeks+1
This module usually adds:
Virtual functions and abstract classes.
Operator overloading.
Static members and methods.
Multiple inheritance and virtual inheritance.
Modern C++ features such as auto, range-based loops, lambdas, smart pointers, and move semantics.coursera+1

### 5.2 Virtual Functions
Definition
A virtual function is a member function in a base class that can be overridden in a derived class, so the correct function is chosen at runtime through a base pointer or reference.oreilly+1
Why it matters
Without virtual, a base class pointer may call the base version even if it points to a derived object. With virtual, C++ supports runtime polymorphism.
Example
\`\`\`cpp
#include <iostream>

class Animal {
\`\`\`
public:
    virtual void speak() const {
        std::cout << "Animal sound\\n";
    }
    virtual ~Animal() = default;
};

class Dog : public Animal {
public:
    void speak() const override {
        std::cout << "Woof\\n";
    }
};

int main() {
    Animal* a = new Dog();
    a->speak();
    delete a;
}
Key points
virtual enables dynamic dispatch.
override helps catch mistakes at compile time.
A virtual destructor is important in polymorphic base classes.

### 5.3 Abstract Classes and Pure Virtual Functions
Definition
An abstract class is a class that cannot be instantiated directly because it contains at least one pure virtual function.oreilly
A pure virtual function looks like this:
\`\`\`cpp
virtual void draw() const = 0;
Example
\`\`\`
\`\`\`cpp
#include <iostream>

class Shape {
\`\`\`
public:
    virtual double area() const = 0;
    virtual ~Shape() = default;
};

class Circle : public Shape {
    double r;
public:
    Circle(double radius) : r(radius) {}
    double area() const override {
        return 3.14159 * r * r;
    }
};

int main() {
    Circle c(5);
    std::cout << c.area() << "\\n";
}
Why use abstract classes
They define a common interface.
They force derived classes to implement required behavior.
They are useful for designing frameworks and plugin-style systems.

### 5.4 Operator Overloading
Definition
Operator overloading lets you define how operators like +, ==, or << work for your own classes.oreilly
Example: Complex number class
\`\`\`cpp
#include <iostream>

class Complex {
    int real, imag;
\`\`\`
public:
    Complex(int r = 0, int i = 0) : real(r), imag(i) {}

    Complex operator+(const Complex& other) const {
        return Complex(real + other.real, imag + other.imag);
    }

    void display() const {
        std::cout << real << " + " << imag << "i\\n";
    }
};

int main() {
    Complex c1(2, 3), c2(4, 5);
    Complex c3 = c1 + c2;
    c3.display();
}
Notes
Operator overloading should match intuitive behavior.
Do not overload operators in confusing ways.
Common overloads include +, -, ==, <<, and >>.
Stream output example
\`\`\`cpp
#include <iostream>

class Point {
    int x, y;
\`\`\`
public:
    Point(int a, int b) : x(a), y(b) {}

    friend std::ostream& operator<<(std::ostream& os, const Point& p) {
        os << "(" << p.x << ", " << p.y << ")";
        return os;
    }
};

### 5.5 Static Members and Static Methods
Definition
Static class members belong to the class itself, not to any one object.geeksforgeeks+1
Example
\`\`\`cpp
#include <iostream>

class Counter {
\`\`\`
public:
    static int count;
    Counter() { ++count; }
};

int Counter::count = 0;

int main() {
    Counter a;
    Counter b;
    std::cout << Counter::count << "\\n";
}
Static method example
\`\`\`cpp
class MathUtil {
\`\`\`
public:
    static int square(int x) {
        return x * x;
    }
};
Why useful
Shared data across all objects.
Utility functions grouped in a class.
Good for tracking object counts or class-wide settings.

### 5.6 Multiple Inheritance
Definition
Multiple inheritance means a class inherits from more than one base class.oreilly
Example
\`\`\`cpp
#include <iostream>

class Printer {
\`\`\`
public:
    void print() const {
        std::cout << "Printing...\\n";
    }
};

class Scanner {
public:
    void scan() const {
        std::cout << "Scanning...\\n";
    }
};

class AllInOne : public Printer, public Scanner {
};

int main() {
    AllInOne device;
    device.print();
    device.scan();
}
Caution
Multiple inheritance can create ambiguity if base classes have members with the same name.
It should be used carefully.

### 5.7 Virtual Inheritance
Definition
Virtual inheritance solves the “diamond problem” when two classes inherit from the same base and a final class inherits from both.oreilly
Example idea
A is base.
B and C inherit from A.
D inherits from B and C.
Without virtual inheritance, D may contain two copies of A.
Sketch
\`\`\`cpp
class A {};
class B : virtual public A {};
class C : virtual public A {};
class D : public B, public C {};
\`\`\`
This ensures only one shared A subobject exists in D.

### 5.8 Namespaces
Definition
A namespace is a named scope used to avoid name conflicts in larger programs.geeksforgeeks
Example
\`\`\`cpp
#include <iostream>

namespace ns1 {
    int val() { return 5; }
}

int main() {
    std::cout << ns1::val() << "\\n";
}
Using directive
\`\`\`
\`\`\`cpp
using namespace ns1;
using namespace std;
Why namespaces matter
\`\`\`
They prevent collisions between identical names.
They make code organization clearer in large projects.

### 5.9 Templates
Definition
Templates let you write code that works with many data types without rewriting the function or class.coursera+1
Function template example
\`\`\`cpp
#include <iostream>

template <typename T>
T add(T a, T b) {
    return a + b;
}

int main() {
    std::cout << add(2, 3) << "\\n";
    std::cout << add(2.5, 4.1) << "\\n";
}
Class template example
\`\`\`
\`\`\`cpp
template <typename T>
class Box {
    T value;
\`\`\`
public:
    Box(T v) : value(v) {}
    T get() const { return value; }
};
Why useful
Reduces duplicate code.
Powers many standard library containers and algorithms.

### 5.10 Modern C++ Basics
auto
Definition:
auto lets the compiler deduce the variable type from the initializer.coursera+1
\`\`\`cpp
auto x = 10;
auto y = 3.14;
auto name = std::string("C++");
Range-based for
\`\`\`
\`\`\`cpp
#include <iostream>

int main() {
    for (int n : {1, 2, 3, 4}) {
        std::cout << n << " ";
    }
}
Lambdas
\`\`\`
\`\`\`cpp
auto square = [](int x) { return x * x; };
std::cout << square(5) << "\\n";
Why these help
Less boilerplate.
Better readability.
\`\`\`
Safer, cleaner code in many situations.

### 5.11 Smart Pointers
Definition
Smart pointers automatically manage dynamic memory and reduce the risk of leaks.coursera
Common types
std::unique_ptr: exclusive ownership.
std::shared_ptr: shared ownership.
std::weak_ptr: non-owning observer.
Example
\`\`\`cpp
#include <iostream>
#include <memory>

int main() {
    std::unique_ptr<int> p = std::make_unique<int>(42);
    std::cout << *p << "\\n";
}
Why use them
\`\`\`
Avoid manual new and delete in most modern code.
Safer resource management.
Work well with RAII.

### 5.12 Move Semantics
Definition
Move semantics allow resources to be transferred from one object to another instead of copied, improving performance.coursera
Example idea
\`\`\`cpp
std::string a = "Hello";
std::string b = std::move(a);
When it matters
Large objects.
Temporary objects.
Performance-sensitive code.

\`\`\`
### 5.13 Const Correctness
Definition
Const correctness means marking variables, methods, and references as const when they should not be modified.oreilly
Example
\`\`\`cpp
class Test {
    int value;
\`\`\`
public:
    int getValue() const {
        return value;
    }
};
Benefits
Prevents accidental changes.
Makes interfaces clearer.
Helps the compiler catch mistakes.

### 5.14 Exception Safety and RAII
Definition
RAII means tying resource management to object lifetime: acquire resources in constructors and release them in destructors.coursera+1
Example pattern
\`\`\`cpp
class FileHandle {
\`\`\`
public:
    FileHandle() {
        // open resource
    }
    ~FileHandle() {
        // close resource
    }
};
Why important
Helps keep code safe during exceptions.
Makes cleanup automatic.
Strongly recommended in modern C++ design.

### 5.15 Module Exercise Ideas
Create a Shape hierarchy with Circle, Rectangle, and Triangle, each overriding area().
Write a Complex class and overload + and <<.
Build a Logger class using a static counter to track created objects.
Write a template function maxValue(T a, T b).
Use std::unique_ptr in a small program instead of raw pointers.

### 5.16 Module Summary
Module 5 takes you from basic class design to modern, production-style C++. It covers runtime polymorphism, abstraction, operator overloading, templates, namespaces, and memory-safe patterns like smart pointers and RAII.
`,
    quiz: [
          {
                "q": "Virtual functions enable\u2026",
                "options": [
                      "Static dispatch",
                      "Runtime polymorphism",
                      "Templates",
                      "Namespaces"
                ],
                "answer": 1,
                "explanation": "virtual enables dynamic dispatch based on the actual object type."
          },
          {
                "q": "Which smart pointer allows shared ownership?",
                "options": [
                      "unique_ptr",
                      "shared_ptr",
                      "weak_ptr",
                      "auto_ptr"
                ],
                "answer": 1,
                "explanation": "shared_ptr uses reference counting for shared ownership."
          },
          {
                "q": "Templates are resolved at\u2026",
                "options": [
                      "Runtime",
                      "Compile time",
                      "Link time",
                      "Load time"
                ],
                "answer": 1,
                "explanation": "Templates are instantiated at compile time."
          }
    ],
    drill: [
          "Override a virtual function in a derived class.",
          "Overload the `+` operator for a Vector2 class.",
          "Write a function template `max<T>(a,b)`.",
          "Use unique_ptr and shared_ptr and print the values.",
          "Wrap a resource in a small RAII class."
    ],
  },
  {
    id: "cpp-m6",
    number: 6,
    title: "Preprocessor and Practical Utilities",
    emoji: "\ud83d\udee0\ufe0f",
    summary: "Preprocessor, headers, build utilities \u2014 from code to real projects.",
    content: `## Module 6 – Preprocessor and Practical Utilities

### 6.1 Preprocessor basics
Definition:
The preprocessor runs before compilation and handles directives that begin with #, such as #include, #define, and conditional compilation directives.syssrc+1
It is not part of normal C++ syntax execution, but it heavily affects what the compiler sees. Common uses include:
Including headers.
Defining constants and macros.
Compiling different code depending on conditions.
Example:
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello\\n";
}
\`\`\`
#include <iostream> tells the preprocessor to insert the contents needed for input/output support.

### 6.2 #include
Definition:
#include copies the contents of a file into the current source file before compilation.scribd+1
Two common forms:
#include <iostream> for standard library headers.
#include "myheader.h" for your own project headers.
Example:
\`\`\`cpp
#include <iostream>
#include "utils.h"
\`\`\`
Guidelines:
Use angle brackets for system headers.
Use quotes for local headers.
Keep headers small, focused, and reusable.

### 6.3 Header files and source files
Definition:
A header file typically contains declarations, while a source file contains definitions and implementation.syssrc+1
Typical structure:
\`\`\`cpp
// math_utils.h
#pragma once

int add(int a, int b);
\`\`\`
\`\`\`cpp
// math_utils.cpp
#include "math_utils.h"

int add(int a, int b) {
    return a + b;
}
\`\`\`
\`\`\`cpp
// main.cpp
#include <iostream>
#include "math_utils.h"

int main() {
    std::cout << add(2, 3) << "\\n";
}
\`\`\`
Benefits:
Better organization.
Easier reuse.
Faster maintenance in larger projects.

### 6.4 #define and macros
Definition:
#define creates a macro, which is a text substitution performed by the preprocessor.scribd+1
Examples:
\`\`\`cpp
#define PI 3.14159
#define NAME "C++"
\`\`\`
Macro behavior:
The preprocessor replaces occurrences of the macro name with its value.
Macros do not obey type checking like normal variables or functions.
Function-like macro example:
\`\`\`cpp
#define SQUARE(x) ((x) * (x))
\`\`\`
Important caution:
Always use parentheses in macros to avoid precedence problems.
Prefer const, constexpr, or inline functions when possible.

### 6.5 Conditional compilation
Definition:
Conditional compilation lets you include or exclude code depending on compile-time conditions.syssrc+1
Directives commonly used:
#if
#ifdef
#ifndef
#elif
#else
#endif
Example:
\`\`\`cpp
#define DEBUG

int main() {
#ifdef DEBUG
    std::cout << "Debug mode\\n";
#else
    std::cout << "Release mode\\n";
#endif
}
\`\`\`
Use cases:
Debug vs release builds.
Platform-specific code.
Optional features.

### 6.6 #undef, #error, #pragma
Definition:
These directives control macro state, diagnostics, and compiler-specific behavior.scribd+1
Examples:
\`\`\`cpp
#define TEMP 100
#undef TEMP
\`\`\`
\`\`\`cpp
#if VERSION < 2
#error Unsupported version
#endif
\`\`\`
\`\`\`cpp
#pragma once
\`\`\`
Notes:
#pragma once is a common include guard alternative.
#error stops compilation with a custom message.

### 6.7 Macros with token pasting and stringification
Definition:
Token pasting joins tokens using ##, and stringification turns a token into a string using #.syssrc+1
Examples:
\`\`\`cpp
#define JOIN(a, b) a##b
#define STR(x) #x
\`\`\`
Usage:
\`\`\`cpp
\`\`\`
int JOIN(my, Var) = 10;   // becomes myVar
const char* s = STR(Hello); // becomes "Hello"
These are advanced preprocessor techniques, useful in metaprogramming and code generation, but they should be used carefully.

### 6.8 File and line macros
Definition:
Special macros like __FILE__ and __LINE__ expand to the current filename and line number.scribd+1
Example:
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "File: " << __FILE__ << ", Line: " << __LINE__ << "\\n";
}
\`\`\`
These are useful for:
Logging.
Debugging.
Error reporting.

### 6.9 Build process overview
Definition:
C++ programs typically go through preprocessing, compilation, assembly, and linking before producing an executable.syssrc
Simple build example:
\`\`\`bash
g++ main.cpp math_utils.cpp -o app
./app
\`\`\`
What happens:
Preprocessor handles #include and macros.
Compiler translates code to object files.
Linker combines object files into one executable.
Practical advice:
Split large projects into multiple .cpp files.
Keep declarations in headers and implementation in source files.
Rebuild only changed parts when using a build system.

### 6.10 Debug and release ideas
Definition:
Debug builds prioritize easier inspection; release builds prioritize speed and smaller executables.syssrc
Common debug techniques:
std::cout logging.
Assertions with assert.
Compiler debug symbols.
Example:
\`\`\`cpp
#include <cassert>

int main() {
    int x = 5;
    assert(x > 0);
}
\`\`\`
Why it matters:
Helps catch logical errors early.
Makes development and testing more reliable.

### 6.11 Practical project structure
A simple project might look like this:
main.cpp
person.h
person.cpp
utils.h
utils.cpp
Example workflow:
Put class declarations in .h.
Put method definitions in .cpp.
Include only what each file needs.
Compile all source files together.
This is the standard structure used in real C++ applications.

### 6.12 Final course integration
Module 6 also serves as a bridge from learning syntax to building real projects. It connects the earlier modules to practical software organization, reusable headers, conditional compilation, and build commands.scribd+1
By the end of this module, a student should be able to:
Read and write preprocessor directives.
Separate code into headers and implementation files.
Use macros carefully.
Understand how a C++ program is built and linked.
Organize a medium-size project cleanly.
`,
    quiz: [
          {
                "q": "Which directive prevents multiple header inclusion?",
                "options": [
                      "#define",
                      "#pragma once",
                      "#include",
                      "#ifdef"
                ],
                "answer": 1,
                "explanation": "`#pragma once` (or include guards) prevents duplicate inclusion."
          },
          {
                "q": "g++ flag to name the output executable?",
                "options": [
                      "-out",
                      "-o",
                      "-name",
                      "-e"
                ],
                "answer": 1,
                "explanation": "`g++ file.cpp -o app` names the output `app`."
          },
          {
                "q": "Header files usually contain\u2026",
                "options": [
                      "Only main()",
                      "Declarations",
                      "Compiled code",
                      "Assets"
                ],
                "answer": 1,
                "explanation": "Headers hold declarations shared across translation units."
          }
    ],
    drill: [
          "Add include guards or `#pragma once` to a custom header.",
          "Split a class into header + .cpp file and compile with g++.",
          "Use a macro with #define and print the result.",
          "Add conditional compilation with #ifdef DEBUG.",
          "Compile a two-file program using g++ *.cpp -o app."
    ],
  },
];