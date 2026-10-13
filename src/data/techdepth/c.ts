// Independent TechDepth C content. Edit lessons, drills and quizzes here.
import type { CourseModule } from "../courseModuleTypes";

export const cCourseModules: CourseModule[] = [
  {
    id: "c-m1",
    number: 1,
    title: "Module 1 – Introduction to C, Syntax, Variables, and Output",
    emoji: "⚙️",
    summary: "Module 1 – Introduction to C, Syntax, Variables, and Output",
    content: `## Module 1 – Introduction to C, Syntax, Variables, and Output

### 1.1 Module Overview

This module is your starting point. You will learn what C is, how a C program is written, compiled and run, and how to store data in variables and print it on the screen.

By the end of this module, you should be able to:

- Explain what C is and why it still matters.
- Write, compile, and run your first C program.
- Describe the structure of a C program.
- Declare variables and constants.
- Write comments.
- Print text and variables using \`printf()\` and format specifiers.
- Use basic data types and number systems.
- Format output neatly.

---

### 1.2 What is C?

**Definition**

C is a general-purpose, procedural programming language used for system programming, embedded systems, operating systems, and performance-critical applications.

**Why C matters**

- It is fast and efficient.
- It gives direct control over memory.
- It is the foundation for many modern languages.
- It is widely used in embedded and low-level programming.

---

### 1.3 Your First C Program

**Code**

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Hello World!\\n");
    return 0;
}
\`\`\`

**Explanation**

- \`#include <stdio.h>\` includes the standard input/output library.
- \`int main(void)\` is the entry point of the program.
- \`printf()\` prints output to the screen.
- \`\\n\` prints a new line.
- \`return 0;\` indicates successful program execution.

**Compile and Run**

\`\`\`bash
gcc hello.c -o hello
./hello
\`\`\`

**Output**

\`\`\`text
Hello World!
\`\`\`

---

### 1.4 Structure of a C Program

A typical C program has these parts:

1. Preprocessor directives
2. Main function
3. Variable declarations
4. Statements
5. Return statement

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int num = 5;
    printf("%d\\n", num);
    return 0;
}
\`\`\`

---

### 1.5 Variables

**Definition**

A variable is a named storage location used to store data that may change during program execution.

**Example**

\`\`\`c
int myNum = 15;

int myNum2;
myNum2 = 15;

int myNum3 = 15;
myNum3 = 10;
\`\`\`

**Explanation**

- \`myNum\` is initialized immediately.
- \`myNum2\` is declared first and assigned later.
- \`myNum3\` is updated after its initial assignment.

**Naming rules**

- Names may contain letters, digits, and underscores.
- Names cannot start with a digit.
- Names are case-sensitive (\`age\` and \`Age\` are different).
- Keywords such as \`int\` or \`return\` cannot be used as names.

---

### 1.6 Constants

**Definition**

A constant is a value that cannot be changed after initialization.

**Example**

\`\`\`c
const int minutesPerHour = 60;
const float PI = 3.14;
const int BIRTHYEAR = 1980;
\`\`\`

**Best Practice**

Use uppercase names for constants to make them easy to identify.

---

### 1.7 Comments

**Definition**

Comments are notes in the source code that are ignored by the compiler.

**Single-line comment**

\`\`\`c
// this is a comment
printf("Hello World!"); // comment at the end of a line
\`\`\`

**Multi-line comment**

\`\`\`c
/* Multi-line comment,
   print Hello World!
   to the screen, it's awesome */
\`\`\`

---

### 1.8 Printing Text and Variables

**Print text**

\`\`\`c
printf("I am learning C.");
\`\`\`

**Print variables**

\`\`\`c
int testInteger = 5;
printf("Number = %d", testInteger);
\`\`\`

**Common format specifiers**

- \`%d\` for integers
- \`%f\` for float
- \`%lf\` for double
- \`%c\` for character
- \`%s\` for string

---

### 1.9 Data Types

**Definition**

Data types tell the compiler what kind of data a variable can store and how much memory it needs.

**Basic types**

- \`char\`
- \`short\`
- \`int\`
- \`long\`
- \`float\`
- \`double\`
- \`void\`

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int myNum = 5;
    float myFloatNum = 5.99;
    char myLetter = 'D';
    double myDouble = 3.2325467;

    printf("%d\\n", myNum);
    printf("%f\\n", myFloatNum);
    printf("%c\\n", myLetter);
    printf("%lf\\n", myDouble);

    return 0;
}
\`\`\`

---

### 1.10 Number Systems

C can store numbers in different bases.

**Binary** (prefix \`0b\`, supported by GCC/Clang and C23)

\`\`\`c
short a = 0b1010110;
\`\`\`

**Octal** (prefix \`0\`)

\`\`\`c
int b = 02713;
\`\`\`

**Hexadecimal** (prefix \`0x\`)

\`\`\`c
long c = 0X1DAB83;
\`\`\`

**Print in different formats**

\`\`\`c
printf("a=%ho, b=%o, c=%lo\\n", a, b, c);   /* octal */
printf("a=%hd, b=%d, c=%ld\\n", a, b, c);   /* decimal */
printf("a=%hx, b=%x, c=%lx\\n", a, b, c);   /* hex, lowercase */
printf("a=%hX, b=%X, c=%lX\\n", a, b, c);   /* hex, uppercase */
\`\`\`

---

### 1.11 Formatting Output

**Example**

\`\`\`c
int a1 = 20, a2 = 345, a3 = 700;
int b1 = 56720, b2 = 9999, b3 = 20098;

printf("%-9d %-9d %-9d\\n", a1, a2, a3);
printf("%-9d %-9d %-9d\\n", b1, b2, b3);
\`\`\`

**Explanation**

- \`%d\` prints decimal integers.
- \`9\` is the minimum field width.
- \`-\` means left alignment.

**Decimals**

\`\`\`c
printf("%.2f\\n", 3.14159);   /* prints 3.14 */
\`\`\`

---

### 1.12 Best Practices

- Use meaningful variable names.
- Use constants for fixed values.
- Format code properly with consistent indentation.
- Keep comments short and useful.
- Prefer clear, readable output formatting.
- Initialize variables when you declare them.

---

### 1.13 Practice Exercises

1. Write a program to print your name.
2. Write a program to store and print your age.
3. Declare three variables and print their sum.
4. Print a float and a double using correct format specifiers.
5. Print a number in decimal, octal, and hex form.
6. Print a small table of numbers using field widths.

---

### 1.14 Module Recap

In this module, you learned:

- What C is and why it matters.
- How a C program is structured, compiled, and run.
- Variables, constants, comments, and output.
- Data types and format specifiers.
- Different number systems and output formatting.`,
    quiz: [
      {
        q: "Which line is the entry point of a C program?",
        options: ["#include <stdio.h>", "int main(void)", "printf()", "return 0;"],
        answer: 1,
        explanation: "Execution begins in main().",
      },
      {
        q: "Which format specifier prints an int?",
        options: ["%f", "%c", "%d", "%s"],
        answer: 2,
        explanation: "%d prints decimal integers.",
      },
      {
        q: "What does return 0; indicate?",
        options: ["An error", "Successful execution", "A loop end", "A comment"],
        answer: 1,
        explanation: "Returning 0 conventionally means success.",
      },
      {
        q: "Which declares a constant?",
        options: ["int x = 5;", "const int x = 5;", "var x = 5;", "define x 5"],
        answer: 1,
        explanation: "const prevents modification after initialization.",
      },
      {
        q: "What does %-9d mean?",
        options: ["Right-align width 9", "Left-align width 9", "Print 9 digits", "Print minus sign"],
        answer: 1,
        explanation: "The - flag left-aligns within the minimum width.",
      },
    ],
    drill: [
      "Write and compile Hello World without looking.",
      "Declare an int, float, char and double and print each.",
      "Print one number in decimal, octal and hex.",
      "Print a neat two-row table using field widths.",
      "Explain variable versus constant in 60 seconds.",
    ],
  },
  {
    id: "c-m2",
    number: 2,
    title: "Module 2: Operators, Conditions, and Loops",
    emoji: "🔁",
    summary: "Module 2: Operators, Conditions, and Loops",
    content: `## Module 2: Operators, Conditions, and Loops

### 2.1 Module Overview

This module teaches how a C program makes decisions and repeats actions. You will learn operators for calculations and comparisons, conditional statements for decision-making, and loops for repetition. These are some of the most important building blocks in C programming.

By the end of this module, you should be able to:

- Use arithmetic, assignment, comparison, logical, and bitwise operators.
- Write \`if\`, \`if-else\`, \`else if\`, \`switch\`, and ternary expressions.
- Build loops using \`while\`, \`do-while\`, and \`for\`.
- Control loop flow using \`break\` and \`continue\`.
- Solve basic programming problems using conditions and loops.

---

### 2.2 What is an Operator?

**Definition**

An operator is a symbol that tells the compiler to perform an operation on one or more values. The values being operated on are called **operands**.

**Examples**

- \`+\` adds two numbers.
- \`==\` compares two values.
- \`&&\` checks whether two conditions are both true.

Operators let you calculate, compare, and control logic.

---

### 2.3 Arithmetic Operators

**Common arithmetic operators**

- \`+\` addition
- \`-\` subtraction
- \`*\` multiplication
- \`/\` division
- \`%\` modulus (remainder)
- \`++\` increment
- \`--\` decrement

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 5;
    int y = 6;
    int sum = x + y;

    printf("Sum = %d\\n", sum);
    return 0;
}
\`\`\`

**More examples**

\`\`\`c
int myNum = 100 + 50;    // 150
int sum1 = 100 + 50;     // 150
int sum2 = sum1 + 250;   // 400
int sum3 = sum2 + sum2;  // 800
\`\`\`

**Important note**

Integer division removes the decimal part. \`5 / 2\` gives \`2\`, not \`2.5\`.

---

### 2.4 Assignment Operators

**Common assignment operators**

- \`=\` assign
- \`+=\` add and assign
- \`-=\` subtract and assign
- \`*=\` multiply and assign
- \`/=\` divide and assign
- \`%=\` remainder and assign
- \`&=\`, \`|=\`, \`^=\`, \`>>=\`, \`<<=\` bitwise assignment operators

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 5;

    x += 3;   // x = x + 3
    printf("%d\\n", x);

    x *= 2;   // x = x * 2
    printf("%d\\n", x);

    return 0;
}
\`\`\`

**Explanation**

- \`x += 3\` changes \`x\` from 5 to 8.
- \`x *= 2\` changes \`x\` from 8 to 16.

---

### 2.5 Comparison Operators

Comparison operators compare two values and return true or false. In C, false is \`0\` and true is \`1\`.

**Common comparison operators**

- \`==\` equal to
- \`!=\` not equal to
- \`>\` greater than
- \`<\` less than
- \`>=\` greater than or equal to
- \`<=\` less than or equal to

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 5;
    int y = 3;

    printf("%d\\n", x > y);   // 1
    printf("%d\\n", x == y);  // 0
    return 0;
}
\`\`\`

**Warning**

Do not confuse \`=\` (assignment) with \`==\` (comparison).

---

### 2.6 Logical Operators

**Common logical operators**

- \`&&\` and
- \`||\` or
- \`!\` not

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 5;

    printf("%d\\n", x < 10 && x > 1);  // 1
    printf("%d\\n", x < 4 || x == 5);  // 1
    printf("%d\\n", !(x == 5));        // 0
    return 0;
}
\`\`\`

**Explanation**

- \`&&\` is true only if both conditions are true.
- \`||\` is true if at least one condition is true.
- \`!\` reverses the result.

---

### 2.7 Bitwise Operators

Bitwise operators work directly on binary bits.

**Common bitwise operators**

- \`&\` bitwise AND
- \`|\` bitwise OR
- \`^\` bitwise XOR
- \`~\` bitwise NOT
- \`<<\` left shift
- \`>>\` right shift

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    unsigned int a = 60;   // 0011 1100
    unsigned int b = 13;   // 0000 1101
    unsigned int c;

    c = a & b;
    printf("a & b  = %u\\n", c);   // 12

    c = a | b;
    printf("a | b  = %u\\n", c);   // 61

    c = a ^ b;
    printf("a ^ b  = %u\\n", c);   // 49

    c = a << 2;
    printf("a << 2 = %u\\n", c);   // 240

    c = a >> 2;
    printf("a >> 2 = %u\\n", c);   // 15

    return 0;
}
\`\`\`

**Where bitwise operators are used**

- Embedded systems
- Device drivers
- Low-level performance work
- Flags and masks

---

### 2.8 Operator Precedence

**Definition**

Operator precedence decides which operation happens first when multiple operators appear in one expression.

\`\`\`c
int result = 5 + 3 * 2;   // 11, multiplication first
\`\`\`

**Use parentheses for clarity**

\`\`\`c
int result = (5 + 3) * 2;   // 16
\`\`\`

---

### 2.9 Conditions in C

A condition is an expression that evaluates to true or false. Conditions drive decisions and loops.

\`\`\`c
int age = 20;
if (age > 18) {
    printf("Adult");
}
\`\`\`

In C, any non-zero value is treated as true and zero is false.

---

### 2.10 The \`if\` Statement

**Syntax**

\`\`\`c
if (condition) {
    // code
}
\`\`\`

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int time = 20;

    if (time < 18) {
        printf("Good day!");
    }

    return 0;
}
\`\`\`

**Explanation**

- If \`time < 18\` is true, the message is printed.
- If false, nothing happens.

---

### 2.11 The \`if-else\` Statement

\`\`\`c
#include <stdio.h>

int main(void) {
    int time = 20;

    if (time < 18) {
        printf("Good day!");
    } else {
        printf("Good evening!");
    }

    return 0;
}
\`\`\`

Since 20 is not less than 18, the \`else\` block runs.

---

### 2.12 The \`else if\` Ladder

Use \`else if\` to test multiple conditions in sequence. Only the first true condition runs.

\`\`\`c
#include <stdio.h>

int main(void) {
    int time = 22;

    if (time < 10) {
        printf("Good morning!");
    } else if (time < 20) {
        printf("Good day!");
    } else {
        printf("Good evening!");
    }

    return 0;
}
\`\`\`

---

### 2.13 Nested \`if\`

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 20;
    int hasID = 1;

    if (age >= 18) {
        if (hasID) {
            printf("Entry allowed");
        }
    }

    return 0;
}
\`\`\`

The inner condition is checked only if the outer one is true.

---

### 2.14 Ternary Operator

A short form of \`if-else\`.

**Syntax**

\`\`\`c
condition ? expression1 : expression2;
\`\`\`

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 20;

    printf("%s", (age > 19) ? "Adult" : "Teenager");
    return 0;
}
\`\`\`

Use the ternary operator for short decisions only. For longer logic, \`if-else\` is clearer.

---

### 2.15 \`switch\` Statement

A \`switch\` tests one expression against several fixed values.

**Syntax**

\`\`\`c
switch (expression) {
    case value1:
        // code
        break;
    case value2:
        // code
        break;
    default:
        // code
}
\`\`\`

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    int day = 4;

    switch (day) {
        case 3:
            printf("Wednesday");
            break;
        case 4:
            printf("Thursday");
            break;
        default:
            printf("Weekend!");
    }

    return 0;
}
\`\`\`

**Explanation**

- \`break\` stops execution after the matched case.
- \`default\` runs if no case matches.

---

### 2.16 Why \`break\` Matters in \`switch\`

Without \`break\`, execution **falls through** into the next case.

\`\`\`c
switch (day) {
    case 1:
        printf("Mon");   // missing break: also runs case 2!
    case 2:
        printf("Tue");
        break;
}
\`\`\`

Always use \`break\` unless you intentionally want fall-through.

---

### 2.17 \`while\` Loop

A \`while\` loop repeats while a condition is true. It checks the condition **before** every iteration.

\`\`\`c
#include <stdio.h>

int main(void) {
    int i = 0;

    while (i < 5) {
        printf("%d\\n", i);
        i++;
    }

    return 0;
}
\`\`\`

\`i++\` prevents an infinite loop.

---

### 2.18 \`do-while\` Loop

Runs the body first and checks the condition afterwards, so it executes **at least once**.

\`\`\`c
#include <stdio.h>

int main(void) {
    int i = 0;

    do {
        printf("%d\\n", i);
        i++;
    } while (i < 5);

    return 0;
}
\`\`\`

Useful for menus and input validation.

---

### 2.19 \`for\` Loop

Use \`for\` when you know how many times to repeat.

**Syntax**

\`\`\`c
for (initialization; condition; update) {
    // code
}
\`\`\`

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    for (int i = 0; i < 5; i++) {
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

**Explanation**

- \`int i = 0\` initializes the counter.
- \`i < 5\` is the loop condition.
- \`i++\` updates the counter after each iteration.

---

### 2.20 \`break\` Statement

\`break\` exits the nearest loop immediately.

\`\`\`c
#include <stdio.h>

int main(void) {
    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            break;
        }
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

**Output**

\`\`\`text
0
1
2
3
\`\`\`

---

### 2.21 \`continue\` Statement

\`continue\` skips the current iteration and moves to the next one.

\`\`\`c
#include <stdio.h>

int main(void) {
    for (int i = 0; i < 10; i++) {
        if (i == 4) {
            continue;
        }
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

All values except 4 are printed.

---

### 2.22 \`break\` and \`continue\` in \`while\` Loops

**With break**

\`\`\`c
int i = 0;

while (i < 10) {
    if (i == 4) {
        break;
    }
    printf("%d\\n", i);
    i++;
}
\`\`\`

**With continue**

\`\`\`c
int i = 0;

while (i < 10) {
    i++;

    if (i == 4) {
        continue;
    }

    printf("%d\\n", i);
}
\`\`\`

The increment must happen **before** \`continue\`, otherwise the loop may repeat forever.

---

### 2.23 Infinite Loops

An infinite loop runs forever unless stopped by \`break\` or program exit.

\`\`\`c
while (1) {
    printf("infinite loop");
}
\`\`\`

\`\`\`c
for (;;) {
    printf("infinite loop");
}
\`\`\`

Use them only when needed, such as servers, menus, or waiting systems.

---

### 2.24 Best Practices

- Use braces even for single-line blocks.
- Keep conditions readable.
- Avoid deep nesting when possible.
- Always make sure loop variables update correctly.
- Use \`switch\` for many fixed values.
- Use \`if-else\` for ranges and complex logic.
- Prefer \`for\` when the number of repetitions is known.
- Prefer \`while\` when the stop condition depends on runtime input.

---

### 2.25 Worked Examples

**Example 1: Even or odd**

\`\`\`c
#include <stdio.h>

int main(void) {
    int number = 16;

    if (number % 2 == 0) {
        printf("even");
    } else {
        printf("odd");
    }

    return 0;
}
\`\`\`

**Example 2: Grade checker**

\`\`\`c
#include <stdio.h>

int main(void) {
    int score = 99;

    if (score == 100) {
        printf("Superb");
    } else if (score >= 90) {
        printf("Excellent");
    } else if (score >= 80) {
        printf("Very Good");
    } else if (score >= 70) {
        printf("Good");
    } else if (score >= 60) {
        printf("OK");
    } else {
        printf("What?");
    }

    return 0;
}
\`\`\`

**Example 3: Print numbers 1 to 5**

\`\`\`c
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

---

### 2.26 Practice Exercises

1. Check whether a number is positive, negative, or zero.
2. Print the first 10 natural numbers using a \`for\` loop.
3. Print only even numbers from 1 to 20.
4. Write a menu program using \`do-while\`.
5. Use \`switch\` to print the name of a day.
6. Write a program that stops when the user enters 0.

---

### 2.27 Module Recap

In this module, you learned how to:

- Use operators for calculation and logic.
- Write conditions with \`if\`, \`else if\`, \`else\`, \`switch\`, and ternary expressions.
- Repeat actions with \`while\`, \`do-while\`, and \`for\`.
- Control loops using \`break\` and \`continue\`.

This module prepares you for arrays, functions, and pointers in the next modules.`,
    quiz: [
      {
        q: "What is 5 / 2 in C with ints?",
        options: ["2.5", "2", "3", "Error"],
        answer: 1,
        explanation: "Integer division discards the fraction.",
      },
      {
        q: "Which loop always runs at least once?",
        options: ["for", "while", "do-while", "none"],
        answer: 2,
        explanation: "do-while checks its condition after the body.",
      },
      {
        q: "What does break do inside a loop?",
        options: ["Skips one iteration", "Exits the nearest loop", "Restarts the loop", "Ends the program"],
        answer: 1,
        explanation: "break leaves the nearest enclosing loop immediately.",
      },
      {
        q: "What happens if switch cases lack break?",
        options: ["Compile error", "Fall-through to next case", "Only default runs", "Nothing"],
        answer: 1,
        explanation: "Execution continues into the next case.",
      },
      {
        q: "What is 5 + 3 * 2?",
        options: ["16", "11", "13", "10"],
        answer: 1,
        explanation: "Multiplication has higher precedence.",
      },
    ],
    drill: [
      "Write a grade checker with else-if.",
      "Print even numbers from 1 to 20.",
      "Build a do-while menu.",
      "Write a switch that prints a day name.",
      "Explain break versus continue in 60 seconds.",
    ],
  },
  {
    id: "c-m3",
    number: 3,
    title: "Module 3: Arrays, Strings, and Enumerations",
    emoji: "🧵",
    summary: "Module 3: Arrays, Strings, and Enumerations",
    content: `## Module 3: Arrays, Strings, and Enumerations

### 3.1 Module Overview

This module teaches how to store and work with multiple values in C. You will learn arrays for lists of data, strings for text, and enumerations for named constants.

By the end of this module, you should be able to:

- Create and use arrays.
- Access and modify array elements.
- Loop through arrays.
- Work with strings using character arrays.
- Understand string literals and character pointers.
- Use \`enum\` to define meaningful constant values.

---

### 3.2 What is an Array?

**Definition**

An array is a collection of values of the **same data type** stored in consecutive memory locations. Instead of many separate variables, you store many values in one array and access them using an index.

**Example use cases**

- Marks of students
- Temperatures for a week
- A list of prices
- Menu options

---

### 3.3 Declaring Arrays

**Syntax**

\`\`\`c
data_type array_name[size];
\`\`\`

**Example**

\`\`\`c
int myNumbers[4];
\`\`\`

**Explanation**

- \`myNumbers\` is the array name.
- \`[4]\` means it can hold 4 values.
- Indexes start at 0, so valid positions are 0, 1, 2, and 3.

---

### 3.4 Initializing Arrays

\`\`\`c
int myNumbers[] = {25, 50, 75, 100};
\`\`\`

The compiler counts the values, so this array has 4 elements.

**Accessing an element**

\`\`\`c
printf("%d", myNumbers[0]);
\`\`\`

**Output**

\`\`\`text
25
\`\`\`

---

### 3.5 Modifying Array Elements

\`\`\`c
int myNumbers[] = {25, 50, 75, 100};
myNumbers[0] = 33;

printf("%d", myNumbers[0]);
\`\`\`

**Output**

\`\`\`text
33
\`\`\`

\`myNumbers[0]\` originally held 25 and is replaced by 33.

---

### 3.6 Looping Through an Array

\`\`\`c
#include <stdio.h>

int main(void) {
    int myNumbers[] = {25, 50, 75, 100};
    int i;

    for (i = 0; i < 4; i++) {
        printf("%d\\n", myNumbers[i]);
    }

    return 0;
}
\`\`\`

**Output**

\`\`\`text
25
50
75
100
\`\`\`

---

### 3.7 Array Size and Indexing

**Important rules**

- The first element is at index \`0\`.
- The last element is at index \`size - 1\`.
- Accessing outside the array bounds causes **undefined behavior**.

**Example**

If an array has 4 elements, valid indexes are 0, 1, 2, 3 and index 4 is invalid.

**Finding the number of elements**

\`\`\`c
int myNumbers[] = {25, 50, 75, 100};
int length = sizeof(myNumbers) / sizeof(myNumbers[0]);   // 4
\`\`\`

---

### 3.8 Partial Initialization

If fewer values are provided than the array size, the remaining elements become 0.

\`\`\`c
int numbers[5] = {10, 20};
\`\`\`

\`\`\`text
numbers[0] = 10
numbers[1] = 20
numbers[2] = 0
numbers[3] = 0
numbers[4] = 0
\`\`\`

---

### 3.9 Common Array Example

**Store student marks**

\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[5] = {92, 85, 78, 88, 95};

    printf("First mark = %d\\n", marks[0]);
    printf("Last mark = %d\\n", marks[4]);

    return 0;
}
\`\`\`

---

### 3.10 Arrays and Memory

Arrays are stored in a continuous block of memory.

**Why this matters**

- Fast access by index.
- Efficient memory layout.
- Easy to loop over.

\`\`\`text
+----+----+----+----+
| 25 | 50 | 75 | 100|
+----+----+----+----+
 [0]  [1]  [2]  [3]
\`\`\`

---

### 3.11 What is a String?

**Definition**

In C, a string is an array of characters ending with the special **null character** \`'\\0'\`. C has no built-in string type.

\`\`\`c
char greetings[] = "Hello World!";
\`\`\`

The compiler automatically adds the null terminator.

---

### 3.12 Printing Strings

\`\`\`c
#include <stdio.h>

int main(void) {
    char greetings[] = "Hello World!";
    printf("%s", greetings);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Hello World!
\`\`\`

\`%s\` is the format specifier for strings.

---

### 3.13 Accessing Characters in a String

\`\`\`c
#include <stdio.h>

int main(void) {
    char greetings[] = "Hello World!";
    printf("%c", greetings[0]);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
H
\`\`\`

Strings are arrays, so each character can be accessed by index.

---

### 3.14 Modifying Strings

\`\`\`c
#include <stdio.h>

int main(void) {
    char greetings[] = "Hello World!";
    greetings[0] = 'J';

    printf("%s", greetings);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Jello World!
\`\`\`

---

### 3.15 Creating Strings Manually

\`\`\`c
char greetings[] = {'H', 'e', 'l', 'l', '\\0'};
printf("%s", greetings);
\`\`\`

**Output**

\`\`\`text
Hell
\`\`\`

\`'\\0'\` marks the end of the string. Without it, \`%s\` keeps reading memory until it finds a null byte.

---

### 3.16 String Literals and Character Pointers

\`\`\`c
const char *greetings = "Hello";
printf("%s", greetings);
\`\`\`

**Output**

\`\`\`text
Hello
\`\`\`

**Important note**

String literals are usually stored in read-only memory. Modifying them is undefined behavior.

**Rule**

- Use \`char name[]\` if you want to modify the string.
- Use \`const char *\` for read-only string literals.

---

### 3.17 Array Strings versus Pointer Strings

**Character array**

\`\`\`c
char name[] = "Sanjay";
name[0] = 's';          // allowed
\`\`\`

**Pointer to string literal**

\`\`\`c
const char *name = "Sanjay";
// name[0] = 's';       // unsafe: undefined behavior
\`\`\`

**Summary**

- Arrays are modifiable.
- String literals accessed through pointers must be treated as read-only.

---

### 3.18 String Input with \`scanf\`

\`\`\`c
#include <stdio.h>

int main(void) {
    char firstName[30];

    printf("Enter your name: \\n");
    scanf("%29s", firstName);

    printf("Hello %s.", firstName);
    return 0;
}
\`\`\`

**Explanation**

- \`firstName\` holds up to 29 characters plus \`'\\0'\`.
- \`%29s\` limits input so the buffer cannot overflow.
- \`scanf("%s")\` stops at the first space, so it is not suitable for full names.

---

### 3.19 Strings with Spaces: \`fgets()\`

\`\`\`c
#include <stdio.h>

int main(void) {
    char name[50];

    printf("Enter your full name: ");
    fgets(name, sizeof(name), stdin);

    printf("Hello %s", name);
    return 0;
}
\`\`\`

\`fgets()\` reads a whole line (including spaces) and respects the buffer size, so it is safer for sentence-like input.

---

### 3.20 Common String Functions

Defined in \`<string.h>\`:

- \`strlen()\` string length
- \`strcpy()\` copy a string
- \`strcmp()\` compare strings
- \`strcat()\` concatenate strings

**Example**

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[20] = "Hello";
    char b[] = "World";

    strcat(a, b);
    printf("%s\\n", a);
    printf("Length = %zu\\n", strlen(a));
    return 0;
}
\`\`\`

**Output**

\`\`\`text
HelloWorld
Length = 10
\`\`\`

Make sure the destination array is large enough for the result plus \`'\\0'\`.

---

### 3.21 What is an Enumeration?

**Definition**

An enumeration (enum) is a user-defined type that assigns names to integer constants. It makes code more readable and easier to maintain.

\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };
\`\`\`

**Explanation**

- \`Mon = 1\`
- \`Tues = 2\`
- \`Wed = 3\`
- and so on.

---

### 3.22 Declaring and Assigning Enum Variables

\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };

enum week a = Mon, b = Wed, c = Sat;
\`\`\`

You can also declare variables together with the type:

\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun } a, b, c;
\`\`\`

Enums are much clearer than raw numbers like 1, 3, or 6.

---

### 3.23 Enum in a \`switch\` Statement

\`\`\`c
#include <stdio.h>

enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };

int main(void) {
    int input;
    scanf("%d", &input);

    enum week day = (enum week)input;

    switch (day) {
        case Mon:   puts("Monday"); break;
        case Tues:  puts("Tuesday"); break;
        case Wed:   puts("Wednesday"); break;
        case Thurs: puts("Thursday"); break;
        default:    puts("Error!");
    }

    return 0;
}
\`\`\`

The user enters a number and the \`switch\` prints the weekday name.

---

### 3.24 Why Use Enums?

Enums are useful when:

- A variable can take only a few known values.
- You want more readable code.
- You want to avoid magic numbers.

**Examples**: days of the week, menu choices, status codes, game states.

---

### 3.25 Arrays vs Strings vs Enums

- **Array** = a list of values of the same type.
- **String** = an array of characters ending with \`'\\0'\`.
- **Enum** = a set of named integer constants.

---

### 3.26 Step-by-Step Example Program

\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[4] = {25, 50, 75, 100};

    for (int i = 0; i < 4; i++) {
        printf("marks[%d] = %d\\n", i, marks[i]);
    }

    return 0;
}
\`\`\`

**Explanation**

1. Creates an integer array.
2. Loops through each element.
3. Prints the index and value.

---

### 3.27 Practice Exercises

1. Create an array of 5 integers and print all values.
2. Modify the first and last elements of an array.
3. Read a name and print it.
4. Read a full sentence using \`fgets()\`.
5. Create an enum for months of the year.
6. Use an enum in a \`switch\` statement.
7. Print the length of a string using \`strlen()\`.

---

### 3.28 Module Recap

In this module, you learned:

- How arrays store multiple values.
- How to access, modify, and loop through arrays.
- How strings work in C using character arrays.
- How to create, print, and modify strings.
- How enumerations improve readability.

This module prepares you for functions, scope, and recursion.`,
    quiz: [
      {
        q: "What is the last valid index of int a[4]?",
        options: ["4", "3", "5", "0"],
        answer: 1,
        explanation: "Indexes run from 0 to size - 1.",
      },
      {
        q: "What ends a C string?",
        options: ["newline", "'\\0'", "space", "EOF"],
        answer: 1,
        explanation: "A string ends with the null terminator.",
      },
      {
        q: "Which string form is safe to modify?",
        options: ['char *s = "Hi";', 'char s[] = "Hi";', "const char *s", "All"],
        answer: 1,
        explanation: "Only the array form is writable storage.",
      },
      {
        q: "Which reads a line with spaces safely?",
        options: ["gets", 'scanf("%s")', "fgets", "getchar only"],
        answer: 2,
        explanation: "fgets respects the buffer size and reads spaces.",
      },
      {
        q: "In enum { Mon = 1, Tue, Wed }, what is Wed?",
        options: ["1", "2", "3", "4"],
        answer: 2,
        explanation: "Values continue incrementing: Tue = 2, Wed = 3.",
      },
    ],
    drill: [
      "Create an array of 5 ints and print it.",
      "Read your full name with fgets.",
      "Use strlen and strcat in a program.",
      "Create an enum for months and use it in a switch.",
      "Explain array versus string in 60 seconds.",
    ],
  },
  {
    id: "c-m4",
    number: 4,
    title: "Module 4: Functions, Scope, and Recursion",
    emoji: "🧮",
    summary: "Module 4: Functions, Scope, and Recursion",
    content: `## Module 4: Functions, Scope, and Recursion

### 4.1 Module Overview

This module explains how to organize C programs into reusable blocks of code using functions, how variables behave in different parts of a program through scope, and how recursion works when a function calls itself.

By the end of this module, you should be able to:

- Define and call functions.
- Pass parameters and return values.
- Understand function declaration and definition.
- Use recursion with a base case.
- Understand variable scope and lifetime.
- Use basic math functions from the standard library.

---

### 4.2 What is a Function?

**Definition**

A function is a named block of code that performs a specific task.

**Why functions are useful**

- They reduce repeated code.
- They make programs easier to read.
- They make debugging easier.
- They allow reuse of logic in many places.

Instead of writing the same code many times, write it once in a function and call it whenever needed.

---

### 4.3 Function Declaration and Definition

A function usually has two parts:

- **Declaration** – tells the compiler the name, return type, and parameters.
- **Definition** – contains the actual body.

\`\`\`c
#include <stdio.h>

// function declaration
void myFunction(void);

int main(void) {
    myFunction(); // function call
    return 0;
}

// function definition
void myFunction(void) {
    printf("Good evening!");
}
\`\`\`

---

### 4.4 Calling a Function

\`\`\`c
#include <stdio.h>

void myFunction(void) {
    printf("Good evening!\\n");
}

int main(void) {
    myFunction();
    myFunction();
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Good evening!
Good evening!
\`\`\`

Each call executes the same code again.

---

### 4.5 Function Parameters

**Definition**

Parameters are values passed into a function so it can work with input data.

\`\`\`c
#include <stdio.h>

void myFunction(const char name[]) {
    printf("Hello %s\\n", name);
}

int main(void) {
    myFunction("Liam");
    myFunction("Jenny");
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Hello Liam
Hello Jenny
\`\`\`

---

### 4.6 Multiple Parameters

\`\`\`c
#include <stdio.h>

void myFunction(const char name[], int age) {
    printf("Hi %s, you are %d years old.\\n", name, age);
}

int main(void) {
    myFunction("Liam", 3);
    myFunction("Jenny", 14);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Hi Liam, you are 3 years old.
Hi Jenny, you are 14 years old.
\`\`\`

---

### 4.7 Return Values

A function can send a value back to the place where it was called.

\`\`\`c
#include <stdio.h>

int myFunction(int x) {
    return 5 + x;
}

int main(void) {
    printf("Result: %d", myFunction(3));
    return 0;
}
\`\`\`

If \`x = 3\`, the result is \`8\`.

---

### 4.8 Two Parameters and a Return Value

\`\`\`c
#include <stdio.h>

int myFunction(int x, int y) {
    return x + y;
}

int main(void) {
    printf("Result: %d\\n", myFunction(5, 3));

    int result = myFunction(5, 3);
    printf("Result = %d\\n", result);

    return 0;
}
\`\`\`

The return value can be printed directly or stored in a variable.

---

### 4.9 Function Prototypes

A prototype is another name for a function declaration. It lets the compiler know about a function before its definition appears.

\`\`\`c
#include <stdio.h>

int sum(int a, int b);  // prototype

int main(void) {
    printf("%d", sum(2, 3));
    return 0;
}

int sum(int a, int b) {
    return a + b;
}
\`\`\`

---

### 4.10 Types of Functions

**1. No parameters, no return value**

\`\`\`c
void greet(void) {
    printf("Hello!\\n");
}
\`\`\`

**2. Parameters, no return value**

\`\`\`c
void greet(const char name[]) {
    printf("Hello %s\\n", name);
}
\`\`\`

**3. Parameters and return value**

\`\`\`c
int add(int a, int b) {
    return a + b;
}
\`\`\`

**4. No parameters, return value**

\`\`\`c
int getNumber(void) {
    return 10;
}
\`\`\`

---

### 4.11 Scope of Variables

**Definition**

Scope is the region of a program where a variable can be used.

**Kinds of scope in C**

- Local scope
- Global scope
- Function scope
- Block scope

---

### 4.12 Local Variables

Declared inside a function or block and usable only there.

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 10;
    printf("%d\\n", x);
    return 0;
}
\`\`\`

\`x\` exists only inside \`main()\`.

---

### 4.13 Global Variables

Declared outside all functions and usable by many functions.

\`\`\`c
#include <stdio.h>

int x = 20;  // global variable

void myFunction(void) {
    printf("%d\\n", x);
}

int main(void) {
    myFunction();
    return 0;
}
\`\`\`

Use globals carefully: too many make code harder to manage.

---

### 4.14 Block Scope

A variable declared inside \`{}\` exists only within that block.

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 10;

    if (x > 5) {
        int y = 20;
        printf("%d\\n", y);
    }

    // y cannot be used here
    return 0;
}
\`\`\`

---

### 4.15 Variable Lifetime

**Definition**

Lifetime is the period during which a variable exists in memory.

- **Local variables** are created when the function is entered and destroyed when it ends.
- **Global variables** exist for the entire runtime of the program.

---

### 4.16 Why Scope Matters

- Prevents naming conflicts.
- Reduces accidental modification.
- Keeps programs organized.
- Makes debugging easier.

Declare a variable in the smallest scope possible.

---

### 4.17 Recursive Functions

**Definition**

Recursion is a technique where a function calls itself to solve a smaller version of the same problem.

Recursion always needs:

- A **base case** to stop.
- A **recursive case** to continue.

---

### 4.18 Recursive Example: Sum of Numbers

\`\`\`c
#include <stdio.h>

int sum(int k);

int main(void) {
    int result = sum(10);
    printf("%d", result);
    return 0;
}

int sum(int k) {
    if (k > 0) {
        return k + sum(k - 1);
    } else {
        return 0;
    }
}
\`\`\`

**Output**

\`\`\`text
55
\`\`\`

Because 10 + 9 + 8 + ... + 1 = 55.

---

### 4.19 How Recursion Works

To compute \`sum(4)\`:

\`\`\`text
sum(4) = 4 + sum(3)
sum(3) = 3 + sum(2)
sum(2) = 2 + sum(1)
sum(1) = 1 + sum(0)
sum(0) = 0
\`\`\`

Then results return back up:

\`\`\`text
sum(1) = 1
sum(2) = 3
sum(3) = 6
sum(4) = 10
\`\`\`

---

### 4.20 Factorial Example

The factorial of n is n! = n × (n−1) × (n−2) × ... × 1.

\`\`\`c
#include <stdio.h>

int factorial(int n) {
    if (n == 0) {
        return 1;               // base case
    }
    return n * factorial(n - 1); // recursive case
}

int main(void) {
    printf("%d", factorial(5));
    return 0;
}
\`\`\`

**Output**

\`\`\`text
120
\`\`\`

---

### 4.21 When to Use Recursion

Recursion is useful for factorial, Fibonacci, tree traversal, and divide-and-conquer problems.

It is not always best: it can use more memory (stack) and be slower than loops. Very deep recursion can cause a stack overflow.

---

### 4.22 Mathematical Functions

Include \`<math.h>\`.

\`\`\`c
#include <stdio.h>
#include <math.h>

int main(void) {
    printf("%f\\n", sqrt(16));
    printf("%f\\n", ceil(1.4));
    printf("%f\\n", floor(1.4));
    printf("%f\\n", pow(4, 3));
    return 0;
}
\`\`\`

**Common math functions**

- \`sqrt(x)\` square root
- \`ceil(x)\` round up
- \`floor(x)\` round down
- \`pow(x, y)\` power

**Other useful functions**

- \`fabs(x)\` absolute value of a double (\`abs(x)\` is for ints, from \`<stdlib.h>\`)
- \`cbrt(x)\` cube root
- \`exp(x)\` exponential
- \`sin(x)\`, \`cos(x)\`, \`tan(x)\` trigonometry
- \`asin(x)\`, \`acos(x)\`, \`atan(x)\` inverse trigonometry

On some systems you must link the math library: \`gcc prog.c -o prog -lm\`.

---

### 4.23 Best Practices

- Give functions clear names.
- Keep each function focused on one task.
- Use prototypes before \`main\` when needed.
- Return values when the result is needed later.
- Use recursion only when it simplifies the logic.
- Avoid very large functions.
- Use meaningful parameter names.

---

### 4.24 Step-by-Step Example Program

**Add two numbers using a function**

\`\`\`c
#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int result = add(10, 20);
    printf("%d\\n", result);
    return 0;
}
\`\`\`

---

### 4.25 Practice Exercises

1. Write a function that prints your name.
2. Write a function that adds two integers.
3. Write a function that returns the square of a number.
4. Write a recursive function for factorial.
5. Write a recursive function for the sum of 1 to n.
6. Use \`sqrt()\` and \`pow()\` in a program.
7. Write a function that checks whether a number is even.

---

### 4.26 Module Recap

In this module, you learned:

- How functions simplify programs.
- How to declare, define, call, and return values.
- How parameters work.
- How variable scope and lifetime work.
- How recursion solves problems by calling itself.
- How to use math functions.

This module prepares you for pointers and structures.`,
    quiz: [
      {
        q: "What does a recursive function need?",
        options: ["Only a loop", "A base case and a recursive case", "Global variables", "A pointer"],
        answer: 1,
        explanation: "Without a base case recursion never stops.",
      },
      {
        q: "Where does a local variable exist?",
        options: ["Whole program", "Only inside its function or block", "In all files", "On the heap only"],
        answer: 1,
        explanation: "Local variables live in their block.",
      },
      {
        q: "What is a function prototype?",
        options: ["A function body", "A declaration before the definition", "A macro", "A loop"],
        answer: 1,
        explanation: "It tells the compiler the signature early.",
      },
      {
        q: "What does factorial(5) return?",
        options: ["25", "120", "60", "5"],
        answer: 1,
        explanation: "5 x 4 x 3 x 2 x 1 = 120.",
      },
      {
        q: "Which header provides sqrt()?",
        options: ["stdio.h", "math.h", "stdlib.h", "string.h"],
        answer: 1,
        explanation: "sqrt, pow, ceil and floor are in math.h.",
      },
    ],
    drill: [
      "Write add(a, b) from memory.",
      "Write recursive factorial and sum.",
      "Add prototypes for three functions.",
      "Show scope with a block-local variable.",
      "Explain recursion in 60 seconds.",
    ],
  },
  {
    id: "c-m5",
    number: 5,
    title: "Module 5: Pointers, Memory Address, and Structures",
    emoji: "📍",
    summary: "Module 5: Pointers, Memory Address, and Structures",
    content: `## Module 5: Pointers, Memory Address, and Structures

### 5.1 Module Overview

This module explains how C works with memory directly. You will learn what memory addresses are, how pointers store addresses, how dereferencing works, and how structures group different types of data into one unit.

By the end of this module, you should be able to:

- Understand memory addresses.
- Declare and use pointers.
- Read and modify values using pointers.
- Create and use structures.
- Access, copy, and modify structure members.
- Store strings inside structures.

---

### 5.2 Memory Address

**Definition**

A memory address is the location in memory where a variable is stored. When you create a variable, the computer assigns it an address automatically.

\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;

    printf("%p", (void *)&myAge);
    return 0;
}
\`\`\`

**Explanation**

- \`myAge\` stores the value 43.
- \`&myAge\` gives the memory address of \`myAge\`.
- \`%p\` prints addresses.

**Key idea**: every variable has a value and an address.

---

### 5.3 The Address Operator

The address operator \`&\` gets the memory address of a variable.

\`\`\`c
int myAge = 43;
printf("%p", (void *)&myAge);
\`\`\`

---

### 5.4 What is a Pointer?

**Definition**

A pointer is a variable that stores the memory address of another variable.

\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    printf("%d\\n", myAge);
    printf("%p\\n", (void *)&myAge);
    printf("%p\\n", (void *)ptr);

    return 0;
}
\`\`\`

**Explanation**

- \`int *ptr\` declares a pointer to an integer.
- \`ptr = &myAge\` stores the address of \`myAge\`.
- \`ptr\` and \`&myAge\` print the same address.

---

### 5.5 Pointer Declaration

**Syntax**

\`\`\`c
data_type *pointer_name;
\`\`\`

**Example**

\`\`\`c
int *ptr;
char *cptr;
float *fptr;
\`\`\`

The \`*\` in a declaration means "pointer to".

---

### 5.6 Pointer Initialization

\`\`\`c
int myAge = 43;
int *ptr = &myAge;
\`\`\`

Always initialize a pointer before use, either to a valid address or to \`NULL\`.

---

### 5.7 Dereferencing a Pointer

Dereferencing means accessing the value stored at the address held by the pointer, using \`*\`.

\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    printf("%p\\n", (void *)ptr);
    printf("%d\\n", *ptr);

    return 0;
}
\`\`\`

- \`ptr\` gives the address.
- \`*ptr\` gives the value (43).

---

### 5.8 Pointer and Variable Relationship

\`myAge\` and \`*ptr\` represent the **same memory location**. Changing one changes the other.

---

### 5.9 Changing Values Through Pointers

\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    *ptr = 50;

    printf("%d\\n", myAge);   // 50
    return 0;
}
\`\`\`

This is one of the most powerful features of pointers.

---

### 5.10 Why Pointers Matter

Pointers allow:

- Direct memory access.
- Efficient data handling.
- Passing large data to functions without copying.
- Dynamic memory management.
- Building complex data structures.

---

### 5.11 Pointer Safety

**Important rules**

- Always initialize pointers.
- Do not dereference uninitialized pointers.
- Make sure a pointer points to valid memory.
- Be careful with null pointers.

\`\`\`c
int *ptr = NULL;   // points to nothing
\`\`\`

---

### 5.12 Passing by Reference Using Pointers

\`\`\`c
#include <stdio.h>

void updateValue(int *p) {
    *p = 100;
}

int main(void) {
    int x = 5;
    updateValue(&x);
    printf("%d\\n", x);   // 100
    return 0;
}
\`\`\`

- \`&x\` sends the address of \`x\`.
- \`*p = 100\` changes the original variable.

---

### 5.13 Pointer Arithmetic

\`\`\`c
#include <stdio.h>

int main(void) {
    int numbers[] = {10, 20, 30};
    int *ptr = numbers;

    printf("%d\\n", *ptr);   // 10
    ptr++;
    printf("%d\\n", *ptr);   // 20

    return 0;
}
\`\`\`

\`ptr++\` moves to the next integer in memory (by \`sizeof(int)\` bytes).

---

### 5.14 Arrays and Pointers

\`\`\`c
#include <stdio.h>

int main(void) {
    int numbers[] = {25, 50, 75, 100};
    int *ptr = numbers;

    for (int i = 0; i < 4; i++) {
        printf("%d\\n", *(ptr + i));
    }

    return 0;
}
\`\`\`

An array name behaves like a pointer to its first element, and \`*(ptr + i)\` accesses each element in order.

---

### 5.15 What is a Structure?

**Definition**

A structure is a user-defined data type that groups variables of different types under one name.

**Why structures are useful**

- Store related data in one unit.
- Represent real-world objects.
- Make programs more organized.

---

### 5.16 Creating a Structure

\`\`\`c
struct MyStructure {
    int myNum;
    char myLetter;
};
\`\`\`

This defines a structure type with two members: an integer and a character.

---

### 5.17 Creating a Structure Variable

\`\`\`c
#include <stdio.h>

struct myStructure {
    int myNum;
    char myLetter;
};

int main(void) {
    struct myStructure s1;
    return 0;
}
\`\`\`

\`s1\` can store both \`myNum\` and \`myLetter\`.

---

### 5.18 Accessing Structure Members

Use the dot operator \`.\`.

\`\`\`c
#include <stdio.h>

struct myStructure {
    int myNum;
    char myLetter;
};

int main(void) {
    struct myStructure s1;

    s1.myNum = 13;
    s1.myLetter = 'B';

    printf("%d\\n", s1.myNum);
    printf("%c\\n", s1.myLetter);

    return 0;
}
\`\`\`

---

### 5.19 Initializing a Structure

\`\`\`c
struct myStructure s2 = {13, 'B'};
\`\`\`

The first value goes to \`myNum\`, the second to \`myLetter\`.

---

### 5.20 Multiple Structure Variables

\`\`\`c
struct myStructure s1;
struct myStructure s2;

s1.myNum = 13;
s1.myLetter = 'B';

s2.myNum = 20;
s2.myLetter = 'C';
\`\`\`

Each variable has its own copy of the members, so \`s1\` and \`s2\` are independent.

---

### 5.21 Copying a Structure

\`\`\`c
struct myStructure s1 = {13, 'B'};
struct myStructure s2;

s2 = s1;
\`\`\`

Structure assignment copies all members at once.

---

### 5.22 Modifying Structure Values

\`\`\`c
#include <stdio.h>

struct myStructure {
    int myNum;
    char myLetter;
};

int main(void) {
    struct myStructure s1 = {13, 'B'};

    s1.myNum = 30;
    s1.myLetter = 'C';

    printf("%d %c\\n", s1.myNum, s1.myLetter);
    return 0;
}
\`\`\`

---

### 5.23 Strings in Structures

\`\`\`c
#include <stdio.h>
#include <string.h>

struct myStructure {
    int myNum;
    char myLetter;
    char myString[30];
};

int main(void) {
    struct myStructure s1;
    strcpy(s1.myString, "Some text");

    printf("my string: %s", s1.myString);
    return 0;
}
\`\`\`

\`char myString[30]\` stores text, and \`strcpy()\` copies a string into it. You cannot assign a string to an array with \`=\` after declaration.

---

### 5.24 Structure with Multiple Data Types

\`\`\`c
struct Student {
    int rollNo;
    char grade;
    float marks;
};
\`\`\`

This stores an integer roll number, a character grade, and floating-point marks.

---

### 5.25 Arrays of Structures

\`\`\`c
#include <stdio.h>

struct Student {
    int rollNo;
    char grade;
};

int main(void) {
    struct Student students[2] = {
        {1, 'A'},
        {2, 'B'}
    };

    printf("%d %c\\n", students[0].rollNo, students[0].grade);
    printf("%d %c\\n", students[1].rollNo, students[1].grade);

    return 0;
}
\`\`\`

Each array element is a complete structure, which is ideal for lists of records.

---

### 5.26 Pointers to Structures

\`\`\`c
#include <stdio.h>

struct Student {
    int rollNo;
    char grade;
};

int main(void) {
    struct Student s1 = {10, 'A'};
    struct Student *ptr = &s1;

    printf("%d\\n", ptr->rollNo);
    printf("%c\\n", ptr->grade);

    return 0;
}
\`\`\`

**Access rule**

- Use \`.\` for normal structure variables.
- Use \`->\` for pointers to structures.

---

### 5.27 Example: Student Record

\`\`\`c
#include <stdio.h>

struct Student {
    int id;
    char name[20];
    float marks;
};

int main(void) {
    struct Student s1 = {101, "Sanjay", 95.5};

    printf("ID: %d\\n", s1.id);
    printf("Name: %s\\n", s1.name);
    printf("Marks: %.1f\\n", s1.marks);

    return 0;
}
\`\`\`

---

### 5.28 Best Practices for Pointers

- Initialize pointers before use.
- Avoid dangling pointers.
- Use \`NULL\` when a pointer should point to nothing.
- Be careful with memory access.
- Use pointers only when needed and with a clear purpose.

---

### 5.29 Best Practices for Structures

- Use meaningful names.
- Group related data together.
- Use structures for records and objects.
- Use arrays of structures for collections.
- Combine structures with functions for better design.

---

### 5.30 Practice Exercises

1. Declare an integer and print its memory address.
2. Create a pointer to an integer and print its value by dereferencing.
3. Write a function that changes an integer using a pointer.
4. Create a structure for a book with title, author, and price.
5. Store and print values using a student structure.
6. Create an array of 3 students and print their details.
7. Use a pointer to access structure members.

---

### 5.31 Module Recap

In this module, you learned:

- What memory addresses are.
- What pointers store and how to use them.
- How dereferencing works.
- How pointers let functions modify original values.
- What structures are and how to create, access, copy, and modify them.
- How to work with strings inside structures.

This module prepares you for preprocessor directives and file handling.`,
    quiz: [
      {
        q: "What does &x give?",
        options: ["Value of x", "Address of x", "Size of x", "Pointer type"],
        answer: 1,
        explanation: "& is the address-of operator.",
      },
      {
        q: "What does *ptr give?",
        options: ["The address", "The value at the address", "The size", "NULL"],
        answer: 1,
        explanation: "* dereferences the pointer.",
      },
      {
        q: "How do you access a member via a struct pointer?",
        options: ["ptr.id", "ptr->id", "ptr::id", "&ptr.id"],
        answer: 1,
        explanation: "Use -> with pointers to structures.",
      },
      {
        q: "How does a function modify the caller's int?",
        options: ["Return only", "Receive a pointer to it", "Use a global only", "It cannot"],
        answer: 1,
        explanation: "Pass &x and write through *p.",
      },
      {
        q: "Which copies a struct?",
        options: ["s2 = s1;", "strcpy(s2, s1)", "s2 == s1", "s2 -> s1"],
        answer: 0,
        explanation: "Structure assignment copies all members.",
      },
    ],
    drill: [
      "Print an address and a dereferenced value.",
      "Write swap(int *a, int *b).",
      "Create a Student struct and print it.",
      "Make an array of 3 students.",
      "Explain pointers in 60 seconds.",
    ],
  },
  {
    id: "c-m6",
    number: 6,
    title: "Module 6: Preprocessor and File Handling",
    emoji: "🗂️",
    summary: "Module 6: Preprocessor and File Handling",
    content: `## Module 6: Preprocessor and File Handling

### 6.1 Module Overview

This module covers two important areas of C: the preprocessor and file handling. The preprocessor prepares your code before compilation by handling directives like \`#include\`, \`#define\`, and conditional compilation. File handling lets your program save data to files and read it back later.

By the end of this module, you should be able to:

- Use preprocessor directives correctly.
- Define and use macros.
- Understand predefined macros.
- Use stringification and token pasting.
- Open, read, write, and close files.
- Work with file modes.
- Use \`fseek\`, \`ftell\`, and \`rewind\`.
- Build simple file-processing programs.

---

### 6.2 What is the Preprocessor?

**Definition**

The preprocessor is a program that runs **before** the compiler. It processes directives that begin with \`#\` and transforms the source code before compilation.

**It is used for**

- Including library files.
- Defining constants and macros.
- Conditional compilation.
- Compiler control instructions.

Directives are not regular C statements.

---

### 6.3 Preprocessor Directives

- \`#define\`
- \`#include\`
- \`#undef\`
- \`#ifdef\`
- \`#ifndef\`
- \`#if\`
- \`#else\`
- \`#elif\`
- \`#endif\`
- \`#error\`
- \`#pragma\`

---

### 6.4 \`#include\`

\`#include\` inserts the contents of another file into the source file before compilation.

\`\`\`c
#include <stdio.h>
#include "myheader.h"
\`\`\`

- Angle brackets \`< >\` are for system headers.
- Quotes \`" "\` are for your own project headers.

---

### 6.5 \`#define\`

\`#define\` creates a macro, a symbolic name replaced by text before compilation.

\`\`\`c
#define MAX_ARRAY_LENGTH 20
#define PI 3.14
\`\`\`

Every occurrence of \`MAX_ARRAY_LENGTH\` is replaced with \`20\`.

**Best practice**

In modern C, use \`const\` for typed constants and use \`#define\` mainly for macros, compile-time flags, and conditional compilation.

---

### 6.6 \`#undef\`

Removes a macro definition.

\`\`\`c
#define FILE_SIZE 42
#undef FILE_SIZE
#define FILE_SIZE 100
\`\`\`

---

### 6.7 Conditional Compilation

Allows parts of code to be included or excluded based on compile-time conditions.

**Used for**

- Debug versus release builds.
- Platform-specific code.
- Optional features.

---

### 6.8 \`#ifdef\`

Checks whether a macro is defined.

\`\`\`c
#define DEBUG

#ifdef DEBUG
    printf("Debug mode\\n");
#endif
\`\`\`

---

### 6.9 \`#ifndef\`

Checks whether a macro is **not** defined. Commonly used for include guards.

\`\`\`c
#ifndef HEADER_FILE
#define HEADER_FILE
/* declarations */
#endif
\`\`\`

---

### 6.10 \`#if\`, \`#elif\`, \`#else\`, \`#endif\`

\`\`\`c
#define VERSION 2

#if VERSION == 1
    printf("Version 1");
#elif VERSION == 2
    printf("Version 2");
#else
    printf("Unknown version");
#endif
\`\`\`

---

### 6.11 \`#error\`

Generates a compile-time error.

\`\`\`c
#if VERSION < 2
#error Unsupported version
#endif
\`\`\`

---

### 6.12 \`#pragma\`

Sends special instructions to the compiler.

\`\`\`c
#pragma once
\`\`\`

\`#pragma once\` tells the compiler to include a header only once. It is widely supported but not part of the core standard like \`#ifndef\` guards.

---

### 6.13 Predefined Macros

- \`__DATE__\` current date
- \`__TIME__\` current time
- \`__FILE__\` current file name
- \`__LINE__\` current line number
- \`__STDC__\` standard C indicator

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("File: %s\\n", __FILE__);
    printf("Date: %s\\n", __DATE__);
    printf("Time: %s\\n", __TIME__);
    printf("Line: %d\\n", __LINE__);
    printf("ANSI: %d\\n", __STDC__);
    return 0;
}
\`\`\`

Useful for debugging, logging, and build tracking.

---

### 6.14 Macro Continuation Operator

A macro normally fits on one line. Use \`\\\` to continue it.

\`\`\`c
#define message_for(a, b) \\
    printf(#a " and " #b ": We love you!\\n")
\`\`\`

---

### 6.15 Stringification Operator \`#\`

The \`#\` operator converts a macro parameter into a string constant.

\`\`\`c
#include <stdio.h>

#define message_for(a, b) \\
    printf(#a " and " #b ": We love you!\\n")

int main(void) {
    message_for(Carole, Debra);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
Carole and Debra: We love you!
\`\`\`

---

### 6.16 Token Pasting Operator \`##\`

The \`##\` operator joins two tokens together.

\`\`\`c
#include <stdio.h>

#define tokenpaster(n) printf("token" #n " = %d", token##n)

int main(void) {
    int token34 = 40;
    tokenpaster(34);
    return 0;
}
\`\`\`

**Output**

\`\`\`text
token34 = 40
\`\`\`

---

### 6.17 \`defined()\` Operator

Checks if a macro exists inside a preprocessor condition.

\`\`\`c
#include <stdio.h>

#if !defined(MESSAGE)
   #define MESSAGE "You wish!"
#endif

int main(void) {
    printf("Here is the message: %s\\n", MESSAGE);
    return 0;
}
\`\`\`

---

### 6.18 Parameterized Macros

\`\`\`c
#define MAX(x, y) ((x) > (y) ? (x) : (y))
\`\`\`

**Usage**

\`\`\`c
printf("Max between 20 and 10 is %d\\n", MAX(10, 20));
\`\`\`

Always use parentheses in parameterized macros to avoid precedence problems.

---

### 6.19 Macro versus Function

**Macro**

- Expanded before compilation.
- No type checking.
- Can cause side effects if written poorly.

**Function**

- Compiled normally and type-checked.
- Usually safer and easier to debug.

\`\`\`c
int square(int x) {
    return x * x;
}

#define square_macro(x) ((x) * (x))
\`\`\`

For most cases, functions are safer than macros.

---

### 6.20 What is File Handling?

File handling is storing data in files and reading it back using a program.

**Useful for**

- Saving user data.
- Storing logs.
- Creating reports.
- Reusing data after the program ends.

Unlike variables in memory, files keep data permanently.

---

### 6.21 File Pointer

\`\`\`c
FILE *fp;
\`\`\`

\`fp\` is a file pointer used to open, read, write, and close files.

---

### 6.22 Opening a File: \`fopen()\`

\`\`\`c
FILE *fp;
fp = fopen("file.txt", "r");

if (fp == NULL) {
    perror("Unable to open file");
}
\`\`\`

- \`"file.txt"\` is the file name.
- \`"r"\` means open for reading.
- Always check whether the file opened successfully.

---

### 6.23 File Open Modes

**Text modes**

- \`r\` read only
- \`w\` write only (creates or overwrites)
- \`a\` append
- \`r+\` read and write
- \`w+\` read and write, create/overwrite
- \`a+\` read and append

**Binary modes**

- \`rb\`, \`wb\`, \`ab\`, \`rb+\`, \`wb+\`, \`ab+\`

Use binary mode for non-text files such as images or raw data.

---

### 6.24 Reading with \`fgetc\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file_handle.c", "r");
    int ch;

    if (fp == NULL) {
        perror("Unable to open file");
        return 1;
    }

    while ((ch = fgetc(fp)) != EOF) {
        putchar(ch);
    }

    fclose(fp);
    return 0;
}
\`\`\`

- \`fgetc()\` reads one character at a time.
- Store the result in an \`int\` (not \`char\`) so \`EOF\` is detected reliably.
- Always close the file with \`fclose()\`.

---

### 6.25 Writing with \`fprintf\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file.txt", "w");

    if (fp == NULL) {
        return 1;
    }

    fprintf(fp, "Hello file for fprintf..\\n");
    fclose(fp);
    return 0;
}
\`\`\`

\`"w"\` creates or overwrites the file.

---

### 6.26 Reading with \`fscanf\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file.txt", "r");
    char buff[255];

    if (fp == NULL) {
        return 1;
    }

    while (fscanf(fp, "%254s", buff) == 1) {
        printf("%s ", buff);
    }

    fclose(fp);
    return 0;
}
\`\`\`

\`fscanf()\` reads formatted input from a file, like \`scanf()\`.

---

### 6.27 Writing a Character with \`fputc\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file1.txt", "w");

    if (fp == NULL) {
        return 1;
    }

    fputc('a', fp);
    fclose(fp);
    return 0;
}
\`\`\`

---

### 6.28 Writing Text with \`fputs\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("myfile2.txt", "w");

    if (fp == NULL) {
        return 1;
    }

    fputs("hello c programming", fp);
    fclose(fp);
    return 0;
}
\`\`\`

\`fputs()\` writes a string and does not add a newline automatically.

---

### 6.29 Reading Text with \`fgets\`

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("myfile2.txt", "r");
    char text[300];

    if (fp == NULL) {
        return 1;
    }

    if (fgets(text, sizeof(text), fp) != NULL) {
        printf("%s", text);
    }

    fclose(fp);
    return 0;
}
\`\`\`

\`fgets()\` reads a line and respects the buffer size.

---

### 6.30 \`fseek()\`

Moves the file pointer to a specific position.

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("myfile.txt", "w+");

    if (fp == NULL) {
        return 1;
    }

    fputs("This is Book", fp);

    fseek(fp, 7, SEEK_SET);
    fputs("Kenny Wong", fp);

    fclose(fp);
    return 0;
}
\`\`\`

**Origins**

- \`SEEK_SET\` start of file
- \`SEEK_CUR\` current position
- \`SEEK_END\` end of file

---

### 6.31 \`rewind()\`

Moves the file pointer back to the beginning.

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file.txt", "r");
    int c;

    if (fp == NULL) {
        return 1;
    }

    while ((c = fgetc(fp)) != EOF) {
        putchar(c);
    }

    rewind(fp);

    while ((c = fgetc(fp)) != EOF) {
        putchar(c);
    }

    fclose(fp);
    return 0;
}
\`\`\`

---

### 6.32 \`ftell()\`

Returns the current file position.

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("file.txt", "r");

    if (fp == NULL) {
        return 1;
    }

    fseek(fp, 0, SEEK_END);
    long length = ftell(fp);

    fclose(fp);

    printf("File size: %ld bytes", length);
    return 0;
}
\`\`\`

\`ftell()\` returns \`long\`, and for files opened in binary mode it gives the size in bytes.

---

### 6.33 Closing with \`fclose\`

\`fclose()\` closes an open file.

**Why it matters**

- Saves changes properly.
- Frees system resources.
- Avoids file corruption.

Always close a file after finishing all operations.

---

### 6.34 Complete File Processing Workflow

1. Declare a file pointer.
2. Open the file.
3. Check if opening succeeded.
4. Read or write data.
5. Close the file.

\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("data.txt", "w");

    if (fp == NULL) {
        printf("Unable to open file\\n");
        return 1;
    }

    fprintf(fp, "Hello file\\n");
    fclose(fp);
    return 0;
}
\`\`\`

---

### 6.35 Best Practices for File Handling

- Always check whether \`fopen()\` returned \`NULL\`.
- Always close files with \`fclose()\`.
- Choose the correct mode.
- Use \`fgets()\` for text lines.
- Use binary mode for non-text data.
- Be careful when overwriting files with \`"w"\`.

---

### 6.36 Best Practices for the Preprocessor

- Use \`#include\` only where needed.
- Prefer \`const\` for values when possible.
- Use include guards or \`#pragma once\`.
- Avoid overusing macros when functions are clearer.
- Remember macros do not obey normal type rules.

---

### 6.37 Practice Exercises

1. Print \`__FILE__\`, \`__DATE__\`, and \`__TIME__\`.
2. Create a macro that squares a number.
3. Use \`#ifdef\` to print a debug message.
4. Write text to a file.
5. Read a file character by character.
6. Use \`fseek()\` to move inside a file.
7. Use \`ftell()\` to print the file size.
8. Use \`fgets()\` to read a line from a file.

---

### 6.38 Module Recap

In this module, you learned:

- How the preprocessor works before compilation.
- How to use \`#define\`, \`#include\`, and conditional compilation.
- How predefined macros help with debugging.
- How macros can be stringified and token-pasted.
- How to open, read, write, seek, and close files.
- How to build simple file-processing programs.

Next, continue with Modules 7 to 16 to go from syntax to memory-level mastery and interview readiness.`,
    quiz: [
      {
        q: "When does the preprocessor run?",
        options: ["After linking", "Before compilation", "At runtime", "After loading"],
        answer: 1,
        explanation: "It transforms source before the compiler runs.",
      },
      {
        q: "What does fopen return on failure?",
        options: ["0 bytes", "NULL", "-1", "EOF"],
        answer: 1,
        explanation: "Always check for NULL.",
      },
      {
        q: "Which mode overwrites an existing file?",
        options: ["r", "a", "w", "rb"],
        answer: 2,
        explanation: "w creates or truncates.",
      },
      {
        q: "Why store fgetc's result in an int?",
        options: ["Speed", "So EOF is detected reliably", "Syntax", "Alignment"],
        answer: 1,
        explanation: "EOF is an int and may not fit in char.",
      },
      {
        q: "What does ## do in a macro?",
        options: ["Comment", "Joins two tokens", "Converts to string", "Includes file"],
        answer: 1,
        explanation: "Token pasting joins tokens.",
      },
    ],
    drill: [
      "Write text to a file and read it back.",
      "Use fseek and ftell to find a file size.",
      "Create a safe SQUARE macro.",
      "Use #ifdef DEBUG for a debug print.",
      "Explain the file workflow in 60 seconds.",
    ],
  },
  {
    id: "c-m7",
    number: 7,
    title: "Module 7: Compilation Pipeline, Data Types, and Type Qualifiers",
    emoji: "🛠️",
    summary: "Module 7: Compilation Pipeline, Data Types, and Type Qualifiers",
    content: `## Module 7: Compilation Pipeline, Data Types, and Type Qualifiers

### 7.1 Module Overview

This module goes below the syntax and explains **what actually happens** when you write C. You will learn how source code becomes an executable, why data type sizes are not fixed, how signed and unsigned values behave, and what \`const\`, \`volatile\`, and \`restrict\` really promise to the compiler.

By the end of this module, you should be able to:

- Explain every stage of the C compilation pipeline.
- Compile programs with professional warning flags.
- Use \`sizeof\` correctly and avoid wrong assumptions about type sizes.
- Predict signed/unsigned conversion bugs.
- Use explicit and implicit type casting safely.
- Explain \`const\`, \`volatile\`, \`restrict\`, and \`_Atomic\`.
- Avoid the classic \`=\` versus \`==\` and increment/decrement mistakes.

---

### 7.2 Why C Is Called a Middle-Level Language

C is a general-purpose, compiled, procedural language designed for performance, portability, and direct control of memory and hardware.

It is called **middle-level** because it offers both:

- **High-level features:** functions, loops, conditions, structures.
- **Low-level features:** pointers, direct memory access, bitwise operations, manual memory management.

**Where C is used**

- Operating systems and device drivers
- Embedded systems
- Databases and networking software
- Compilers and interpreters
- Performance-critical applications

**Why C concepts help you everywhere**

- Pointers → references and object references in other languages
- Stack and heap → JVM memory, C++ allocation, runtime internals
- Manual allocation → understanding garbage collection and memory leaks
- Structs → objects, classes, JSON models, database records
- Preprocessor → build systems, compiler flags, environment configuration
- Bitwise operations → networking, permissions, embedded work
- Compilation and linking → build tools, bundlers, Docker builds

---

### 7.3 The Compilation Pipeline

A \`.c\` file does not run directly. It passes through several stages.

\`\`\`text
Source code (.c)
      ↓
Preprocessing
      ↓
Expanded source code (.i)
      ↓
Compilation
      ↓
Assembly code (.s)
      ↓
Assembling
      ↓
Object file (.o / .obj)
      ↓
Linking
      ↓
Executable file
      ↓
Loading and execution
\`\`\`

**Stage 1: Preprocessing**

- Handles lines starting with \`#\`.
- Expands \`#include\` and \`#define\`.
- Removes comments.
- Evaluates conditional compilation (\`#if\`, \`#ifdef\`).

**Stage 2: Compilation**

- Checks syntax and types.
- Converts expanded C code into assembly code.

**Stage 3: Assembling**

- Converts assembly into machine-level object code.

**Stage 4: Linking**

- Combines object files and libraries.
- Resolves external symbols, for example a function declared in one file and defined in another.

**See each stage yourself**

\`\`\`bash
gcc -E main.c -o main.i    # preprocess only
gcc -S main.c -o main.s    # compile to assembly
gcc -c main.c -o main.o    # assemble to object file
gcc main.o -o main         # link to executable
\`\`\`

---

### 7.4 Professional Compiler Flags

\`\`\`bash
gcc -Wall -Wextra -Wpedantic -std=c17 main.c -o main
\`\`\`

**Flag meanings**

- \`-Wall\` enables many useful warnings.
- \`-Wextra\` enables additional warnings.
- \`-Wpedantic\` warns about non-standard C usage.
- \`-std=c17\` selects the C17 language standard.
- \`-o main\` names the executable \`main\`.

**Important rule**

A warning is not always a compilation failure, but you should treat every warning as a potential bug.

---

### 7.5 Anatomy of a C Program

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Hello, CodeStudio!\\n");
    return 0;
}
\`\`\`

**Line-by-line explanation**

- \`#include <stdio.h>\` is a preprocessor directive that brings in declarations for \`printf()\`.
- \`int main(void)\` is where execution begins. \`int\` means it returns a status code. \`void\` means it takes no arguments.
- \`printf(...)\` writes formatted output. \`\\n\` prints a newline.
- \`return 0;\` conventionally signals success.

---

### 7.6 \`main()\` versus \`main(void)\`

\`\`\`c
int main(void)
\`\`\`

explicitly declares that \`main\` accepts **no** parameters.

\`\`\`c
int main()
\`\`\`

in C means the parameter list is **unspecified**. Unlike C++, it does not strictly mean "no arguments".

**Preferred forms**

\`\`\`c
int main(void)
int main(int argc, char *argv[])
\`\`\`

Use the second form when you need command-line arguments.

---

### 7.7 Fundamental Data Types

**Integer types**

- \`char\` – characters and small integers, usually 1 byte (signedness may vary).
- \`short\` – at least 16 bits.
- \`int\` – general integer, size is implementation-dependent.
- \`long\` – at least 32 bits.
- \`long long\` – at least 64 bits.

**Floating-point types**

- \`float\` – single precision, less accurate.
- \`double\` – double precision, preferred for most decimal calculations.
- \`long double\` – extended precision, implementation-dependent.

**Boolean**

- \`_Bool\` or \`bool\` (include \`<stdbool.h>\`).

---

### 7.8 The \`sizeof\` Operator

**Interview warning**

Never claim that \`int\` is always 4 bytes or \`long\` is always 8 bytes. The C standard guarantees **minimum ranges**, not exact sizes. Exact sizes depend on compiler, architecture, and platform.

**Example**

\`\`\`c
#include <stdio.h>

int main(void) {
    printf("Size of int: %zu bytes\\n", sizeof(int));
    printf("Size of double: %zu bytes\\n", sizeof(double));
    return 0;
}
\`\`\`

**Explanation**

- \`sizeof\` returns a value of type \`size_t\`.
- Use \`%zu\` to print a \`size_t\` value.

---

### 7.9 Signed and Unsigned Integers

\`\`\`c
int temperature = -5;
unsigned int count = 42U;
\`\`\`

- **Signed** types hold negative and positive values.
- **Unsigned** types hold zero and positive values.
- Unsigned arithmetic **wraps around** modulo 2ⁿ.
- Signed integer overflow is **undefined behavior**.

---

### 7.10 The Signed/Unsigned Comparison Trap

\`\`\`c
#include <stdio.h>

int main(void) {
    int x = -1;
    unsigned int y = 1U;

    if (x < y) {
        printf("x is smaller\\n");
    } else {
        printf("x is NOT smaller\\n");
    }

    return 0;
}
\`\`\`

**Output**

\`\`\`text
x is NOT smaller
\`\`\`

**Why?**

- In the comparison, \`x\` is converted to \`unsigned int\`.
- \`-1\` becomes a very large unsigned number.
- So the comparison behaves differently than ordinary arithmetic.

**Rule**

Avoid mixing signed and unsigned operands. Use unsigned types only when the domain is truly non-negative.

---

### 7.11 Type Casting

**Implicit conversion**

\`\`\`c
int number = 10;
double result = number;
\`\`\`

The compiler converts \`int\` to \`double\` automatically.

**Explicit conversion**

\`\`\`c
int total = 7;
int count = 2;

double average = (double)total / count;
\`\`\`

Without the cast, \`total / count\` performs integer division first and gives \`3\`.

**Narrowing conversion**

\`\`\`c
double price = 99.99;
int rounded_down = (int)price;  /* 99 */
\`\`\`

The fractional part is discarded, not rounded.

---

### 7.12 Type Qualifier: \`const\`

\`const\` means the value must not be modified through that identifier.

\`\`\`c
const int MAX_USERS = 100;

/* MAX_USERS = 200;   Compilation error */
\`\`\`

**Pointer combinations**

\`\`\`c
const int *p1;        /* pointer to constant int: cannot change *p1 */
int *const p2 = &x;   /* constant pointer: cannot change p2 itself */
const int *const p3 = &x;  /* neither can change */
\`\`\`

**Reading trick**

Read declarations from right to left: \`int *const p2\` means "p2 is a constant pointer to int".

---

### 7.13 Type Qualifier: \`volatile\`

\`volatile\` tells the compiler that a value may change unexpectedly, outside the normal flow of the program.

\`\`\`c
volatile int device_status;
\`\`\`

**Typical uses**

- Memory-mapped hardware registers.
- Values modified by signal handlers (in limited contexts).

**Important**

\`volatile\` does **not** make code thread-safe. It does not replace mutexes, atomics, or synchronization.

---

### 7.14 Type Qualifiers: \`restrict\` and \`_Atomic\`

**restrict**

A promise to the compiler that, within a scope, an object is accessed only through that pointer (or pointers derived from it). This can enable optimization.

\`\`\`c
void add_arrays(size_t n,
                int *restrict output,
                const int *restrict left,
                const int *restrict right) {
    for (size_t i = 0; i < n; i++) {
        output[i] = left[i] + right[i];
    }
}
\`\`\`

If you break the promise, the behavior is undefined.

**_Atomic**

Supports atomic operations in concurrent programs, so reads and writes cannot be torn between threads.

---

### 7.15 \`=\` versus \`==\`

\`\`\`c
int x = 5;       /* assignment */

if (x == 5) {    /* comparison */
    printf("x is 5\\n");
}
\`\`\`

**Classic bug**

\`\`\`c
if (x = 5) {
    printf("This always runs, x becomes 5.\\n");
}
\`\`\`

This is valid C but almost always a mistake. Compile with \`-Wall\` to catch it.

---

### 7.16 Prefix and Postfix Increment

\`\`\`c
int x = 5;

int a = ++x;   /* x becomes 6, a is 6 */

x = 5;
int b = x++;   /* b is 5, then x becomes 6 */
\`\`\`

- \`++x\` increments first, then gives the new value.
- \`x++\` gives the current value, then increments.

**Never write**

\`\`\`c
int result = x++ + ++x;   /* undefined behavior */
\`\`\`

Modifying the same variable more than once in one expression without a defined order is undefined behavior.

---

### 7.17 Best Practices

- Print sizes with \`sizeof\` and \`%zu\`.
- Do not assume exact type sizes.
- Initialize every variable.
- Avoid mixing signed and unsigned values.
- Use explicit casts only when you understand the conversion.
- Compile with \`-Wall -Wextra -Wpedantic\`.
- Use \`const\` wherever a value should not change.

---

### 7.18 Practice Exercises

1. Compile a program using each stage command (\`-E\`, \`-S\`, \`-c\`) and open the output files.
2. Print \`sizeof\` for \`char\`, \`short\`, \`int\`, \`long\`, \`long long\`, \`float\`, and \`double\`.
3. Write the signed/unsigned comparison example and explain the output.
4. Compute an average of two integers with and without a cast.
5. Declare a \`const\` pointer and a pointer to \`const\` and try to modify each.
6. Explain why \`x = y++ + ++y;\` is dangerous.

---

### 7.19 Module Recap

In this module, you learned:

- How source code becomes an executable.
- Which compiler flags make you a safer programmer.
- Why type sizes depend on the platform.
- How signed and unsigned conversions can surprise you.
- What \`const\`, \`volatile\`, \`restrict\`, and \`_Atomic\` promise.
- How to avoid common operator mistakes.

This module prepares you for deeper work with arrays, strings, and functions.`,
    quiz: [
      {
        q: "Which stage of compilation expands #include and #define?",
        options: ["Linking", "Preprocessing", "Assembling", "Loading"],
        answer: 1,
        explanation: "The preprocessor runs first and handles every directive that begins with #.",
      },
      {
        q: "What does `unsigned int y = 1U; int x = -1; x < y` evaluate to?",
        options: ["True", "False", "Compile error", "Undefined"],
        answer: 1,
        explanation: "x is converted to unsigned and becomes a very large value, so the comparison is false.",
      },
      {
        q: "Which format specifier prints a value of type size_t?",
        options: ["%d", "%lu only", "%zu", "%s"],
        answer: 2,
        explanation: "%zu is the correct specifier for size_t, the type returned by sizeof.",
      },
      {
        q: "Does `volatile` make code thread-safe?",
        options: ["Yes, always", "Only on Linux", "No, it does not", "Only for int"],
        answer: 2,
        explanation: "volatile only stops certain compiler optimizations. Use mutexes or atomics for thread safety.",
      },
      {
        q: "What does `int main()` mean in C?",
        options: ["No parameters", "Parameters are unspecified", "It is invalid", "Same as C++ main(void)"],
        answer: 1,
        explanation: "In C an empty list means unspecified parameters. Use main(void) for no parameters.",
      },
    ],
    drill: [
      "Run gcc with -E, -S and -c on one file and inspect each output.",
      "Print sizeof for every basic type on your machine.",
      "Reproduce the signed/unsigned comparison bug and explain it aloud.",
      "Explain const, volatile and restrict in 60 seconds.",
      "Write down why x++ + ++x is undefined behavior.",
    ],
  },
  {
    id: "c-m8",
    number: 8,
    title: "Module 8: Functions, Arrays, and Strings – Deep Dive and Safe Practices",
    emoji: "🧵",
    summary: "Module 8: Functions, Arrays, and Strings – Deep Dive and Safe Practices",
    content: `## Module 8: Functions, Arrays, and Strings – Deep Dive and Safe Practices

### 8.1 Module Overview

Modules 3 and 4 introduced arrays, strings, and functions. This module explains the **rules underneath** them: how C passes arguments, why arrays lose their size inside functions, how strings really live in memory, and how to read input without creating security holes.

By the end of this module, you should be able to:

- Explain call by value and simulate call by reference using pointers.
- Explain array decay and pass array lengths correctly.
- Pass 2D arrays to functions.
- Differentiate \`char name[]\` from \`char *name\`.
- Read input safely using \`fgets()\`.
- Prevent buffer overflows with \`snprintf()\`.

---

### 8.2 Declaration, Definition, and Call

\`\`\`c
int add(int a, int b);       /* Declaration / prototype */

int add(int a, int b) {      /* Definition */
    return a + b;
}

int result = add(10, 20);    /* Function call */
\`\`\`

**Rule**

- A **declaration** tells the compiler a function exists and gives its signature.
- A **definition** provides the body.
- A program may have many compatible declarations but normally only one definition.

**For variables**

\`\`\`c
extern int total;   /* Declaration */
int total = 0;      /* Definition  */
\`\`\`

---

### 8.3 Call by Value

C passes **all** arguments by value. The function receives a copy.

\`\`\`c
#include <stdio.h>

void increase(int value) {
    value++;
}

int main(void) {
    int number = 10;
    increase(number);

    printf("%d\\n", number);  /* 10 */
    return 0;
}
\`\`\`

**Explanation**

- \`increase()\` changes only its own copy.
- The original \`number\` is unchanged.

---

### 8.4 Modifying the Original Using Pointers

\`\`\`c
#include <stdio.h>

void increase(int *value) {
    if (value != NULL) {
        (*value)++;
    }
}

int main(void) {
    int number = 10;

    increase(&number);

    printf("%d\\n", number);  /* 11 */
    return 0;
}
\`\`\`

**Important detail**

C is still call by value here. The function receives a **copy of the pointer**. But that pointer holds the address of the original object, so dereferencing it modifies the original.

---

### 8.5 Arrays Revisited

An array stores multiple values of the same type in **contiguous memory**.

\`\`\`c
int marks[5] = {92, 85, 74, 88, 95};
\`\`\`

\`\`\`text
marks:
+------+------+------+------+------+
|  92  |  85  |  74  |  88  |  95  |
+------+------+------+------+------+
  [0]    [1]    [2]    [3]    [4]
\`\`\`

**Safe traversal using size_t**

\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[] = {92, 85, 74, 88, 95};
    size_t length = sizeof(marks) / sizeof(marks[0]);

    for (size_t i = 0; i < length; i++) {
        printf("%d ", marks[i]);
    }

    return 0;
}
\`\`\`

---

### 8.6 Array Decay

The \`sizeof(array) / sizeof(array[0])\` trick works **only** where the variable is still a real array.

When you pass an array to a function, it **decays** into a pointer.

\`\`\`c
void print_size(int values[]) {
    printf("%zu\\n", sizeof(values));   /* size of a POINTER, not the array */
}
\`\`\`

Inside the function, \`values\` behaves like \`int *values\`.

**Correct approach: pass the length**

\`\`\`c
void print_values(const int values[], size_t length) {
    for (size_t i = 0; i < length; i++) {
        printf("%d ", values[i]);
    }
}
\`\`\`

**Rule**

Always pass the array and its length together.

---

### 8.7 Multi-Dimensional Arrays

\`\`\`c
int matrix[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};

printf("%d\\n", matrix[1][2]);  /* 6 */
\`\`\`

**Passing a 2D array to a function**

The later dimensions must be known so the compiler can calculate element offsets.

\`\`\`c
void print_matrix(size_t rows, size_t cols, int matrix[rows][cols]) {
    for (size_t i = 0; i < rows; i++) {
        for (size_t j = 0; j < cols; j++) {
            printf("%d ", matrix[i][j]);
        }
        printf("\\n");
    }
}
\`\`\`

---

### 8.8 Strings and the Null Terminator

C has no built-in string type. A string is a sequence of \`char\` values ending with \`'\\0'\`.

\`\`\`c
char name[] = "Sanjay";
\`\`\`

\`\`\`text
'S'  'a'  'n'  'j'  'a'  'y'  '\\0'
\`\`\`

- Visible characters: 6
- Bytes used: 7 (including \`'\\0'\`)

Functions such as \`printf("%s")\`, \`strlen()\`, \`strcpy()\`, and \`strcmp()\` rely on finding \`'\\0'\`. If it is missing, they read beyond the buffer, which is undefined behavior.

---

### 8.9 Array String versus Pointer String

\`\`\`c
char name1[] = "CodeStudio";
char *name2  = "CodeStudio";
\`\`\`

They are **not** equivalent.

\`\`\`c
name1[0] = 'c';      /* Valid: writable array storage */
/* name2[0] = 'c';      Undefined behavior: string literal */
\`\`\`

**Best practice**

\`\`\`c
const char *name = "CodeStudio";
\`\`\`

Use \`const char *\` for string literals you do not intend to modify.

---

### 8.10 Safe Input with \`fgets()\`

\`gets()\` was removed from the C standard because it cannot limit how many characters it reads. Never use it.

\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char name[50];

    printf("Enter your name: ");

    if (fgets(name, sizeof(name), stdin) != NULL) {
        name[strcspn(name, "\\n")] = '\\0';
        printf("Hello, %s\\n", name);
    }

    return 0;
}
\`\`\`

**Explanation**

- \`fgets()\` receives the buffer size, so it cannot overflow.
- It may store the newline character.
- \`strcspn()\` finds the newline so we can replace it with \`'\\0'\`.

---

### 8.11 Buffer Overflow

A buffer overflow happens when you write more data than the destination can hold.

\`\`\`c
char username[8];
strcpy(username, "CodeStudio");   /* too many characters */
\`\`\`

**Why it fails**

- The destination needs space for every character **plus** \`'\\0'\`.
- Overflowing memory can corrupt data and create security vulnerabilities.

**Safer pattern**

\`\`\`c
#include <stdio.h>

char username[8];
snprintf(username, sizeof(username), "%s", "CodeStudio");
\`\`\`

\`snprintf()\` limits output to the buffer size. The text is truncated, so your logic must still handle truncation.

---

### 8.12 Best Practices

- Always pass array lengths.
- Use \`size_t\` for sizes and indexes.
- Use \`fgets()\` instead of \`gets()\`.
- Prefer \`snprintf()\` over \`strcpy()\` for fixed buffers.
- Use \`const\` for read-only parameters.
- Remember the terminating \`'\\0'\` when sizing buffers.

---

### 8.13 Practice Exercises

1. Write \`swap(int *a, int *b)\` and test it.
2. Write a function that returns the largest value in an array (pass length).
3. Print the \`sizeof\` of an array inside \`main\` and inside a function. Explain the difference.
4. Read your full name with \`fgets()\` and remove the newline.
5. Create a 3×3 matrix and write a function to print it.
6. Demonstrate why a 3-character array without \`'\\0'\` is not a valid string.

---

### 8.14 Module Recap

In this module, you learned:

- Call by value and pointer-based modification.
- Why arrays decay inside functions.
- How to pass arrays and 2D arrays correctly.
- How strings really work, and the null terminator rule.
- Safe input and output with \`fgets()\` and \`snprintf()\`.
- How buffer overflows happen and how to prevent them.`,
    quiz: [
      {
        q: "How does C pass arguments to functions?",
        options: ["By reference", "By value", "By name", "By pointer only"],
        answer: 1,
        explanation:
          "C always passes by value. Passing a pointer copies the address, which lets the function modify the original.",
      },
      {
        q: "What happens to an array when passed to a function?",
        options: ["It is copied", "It decays into a pointer", "It becomes a string", "Nothing"],
        answer: 1,
        explanation: "The array decays into a pointer to its first element, so sizeof gives the pointer size.",
      },
      {
        q: "Why is gets() unsafe?",
        options: ["It is slow", "It cannot limit input size", "It returns void", "It needs stdlib.h"],
        answer: 1,
        explanation: "gets() has no buffer size, so it can overflow. It was removed from the C standard.",
      },
      {
        q: 'How many bytes does char name[] = "Sanjay"; occupy?',
        options: ["6", "7", "8", "Depends on compiler"],
        answer: 1,
        explanation: "Six letters plus the null terminator makes 7 bytes.",
      },
      {
        q: "Which is safest for copying into a fixed buffer?",
        options: ["strcpy", "gets", "snprintf", "strcat"],
        answer: 2,
        explanation: "snprintf limits output to the buffer size.",
      },
    ],
    drill: [
      "Write swap(int *a, int *b) from memory.",
      "Write a function that finds the max of an array, passing the length.",
      "Explain array decay out loud.",
      "Read a full name using fgets and strip the newline.",
      "Explain char name[] versus char *name in 60 seconds.",
    ],
  },
  {
    id: "c-m9",
    number: 9,
    title: "Module 9: Advanced Pointers",
    emoji: "📍",
    summary: "Module 9: Advanced Pointers",
    content: `## Module 9: Advanced Pointers

### 9.1 Module Overview

Module 5 introduced pointers. This module turns them into a professional tool. You will learn the different kinds of dangerous pointers, how pointer arithmetic really works, how arrays relate to pointers, and how pointers to pointers and pointers to functions are used in real programs.

By the end of this module, you should be able to:

- Describe null, wild, and dangling pointers.
- Use pointer arithmetic correctly.
- Explain array-to-pointer decay.
- Use pointer to pointer (\`**\`).
- Declare and use function pointers.
- Use \`void *\` safely.

---

### 9.2 Pointer Recap

A pointer is a variable that stores the memory address of another object.

\`\`\`c
int score = 95;
int *score_ptr = &score;
\`\`\`

\`\`\`text
score      = 95
&score     = address of score
score_ptr  = address of score
*score_ptr = value at that address = 95
\`\`\`

**Key operators**

- \`&\` – address-of operator.
- \`*\` in a declaration – declares a pointer.
- \`*\` in an expression – dereferences a pointer.

**Printing addresses**

\`\`\`c
int value = 10;
int *ptr = &value;

printf("%p\\n", (void *)&value);
printf("%p\\n", (void *)ptr);
printf("%d\\n", *ptr);
\`\`\`

Use \`%p\` and cast to \`(void *)\`.

---

### 9.3 Null Pointers

A null pointer intentionally points to **no valid object**.

\`\`\`c
int *ptr = NULL;
\`\`\`

**Always check before dereferencing**

\`\`\`c
if (ptr != NULL) {
    printf("%d\\n", *ptr);
}
\`\`\`

Dereferencing a null pointer is undefined behavior and commonly crashes the program.

---

### 9.4 Wild Pointers

A wild pointer is an **uninitialized** pointer holding an indeterminate address.

\`\`\`c
int *ptr;
/* *ptr = 10;   Dangerous: ptr points nowhere predictable */
\`\`\`

**Fix**

\`\`\`c
int *ptr = NULL;
\`\`\`

or

\`\`\`c
int value = 10;
int *ptr = &value;
\`\`\`

**Rule**

Initialize every pointer immediately, either to a valid address or to \`NULL\`.

---

### 9.5 Dangling Pointers

A dangling pointer refers to memory that is **no longer valid**.

**Cause 1: freed memory**

\`\`\`c
int *ptr = malloc(sizeof(*ptr));
free(ptr);
/* ptr is now dangling */
ptr = NULL;   /* safer */
\`\`\`

**Cause 2: returning the address of a local variable**

\`\`\`c
int *bad_function(void) {
    int value = 10;
    return &value;   /* value stops existing after return */
}
\`\`\`

---

### 9.6 Pointer Arithmetic

Pointer arithmetic moves in units of the **pointed-to type**.

\`\`\`c
int values[] = {10, 20, 30};
int *ptr = values;

printf("%d\\n", *ptr);        /* 10 */
printf("%d\\n", *(ptr + 1));  /* 20 */
printf("%d\\n", *(ptr + 2));  /* 30 */
\`\`\`

**Explanation**

- For an \`int *\`, \`ptr + 1\` advances by \`sizeof(int)\` bytes, not one byte.
- Arithmetic is valid only within the **same array**, including one position past the end for comparison.
- Dereferencing the one-past-the-end position is invalid.

---

### 9.7 Arrays and Pointers

In most expressions, an array name decays into a pointer to its first element.

\`\`\`c
int values[] = {10, 20, 30};

values[1];       /* 20 */
*(values + 1);   /* also 20 */
\`\`\`

\`values[i]\` is equivalent to \`*(values + i)\`.

**But arrays and pointers are NOT the same**

- An array is a fixed sequence of elements; a pointer is a variable that stores an address.
- \`sizeof(array)\` gives the whole array size; \`sizeof(pointer)\` gives only the pointer size.
- You cannot assign one array to another; you can reassign a pointer.
- Array elements are contiguous; a pointer can point anywhere valid.

---

### 9.8 Pointer to Pointer

\`\`\`c
int value = 10;
int *ptr = &value;
int **double_ptr = &ptr;

printf("%d\\n", **double_ptr);  /* 10 */
\`\`\`

\`\`\`text
double_ptr  →  ptr  →  value (10)
\`\`\`

**Common uses**

- Modifying a pointer inside a function.
- Dynamic 2D arrays.
- Arrays of strings.
- Linked data structures.
- Command-line arguments (\`char *argv[]\`).

---

### 9.9 Function Pointers

A function pointer stores the address of a function.

\`\`\`c
#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main(void) {
    int (*operation)(int, int) = add;

    printf("%d\\n", operation(4, 5));  /* 9 */
    return 0;
}
\`\`\`

**Reading the declaration**

\`int (*operation)(int, int)\` means: \`operation\` is a pointer to a function taking two \`int\` and returning \`int\`.

**Where function pointers are used**

- Callbacks and event handlers.
- Sorting comparators (\`qsort\`).
- Menus and dispatch tables.
- State machines.
- Plug-in style designs.

---

### 9.10 \`void *\` – the Generic Pointer

A \`void *\` can hold the address of any object type.

\`\`\`c
int number = 42;
void *generic = &number;

printf("%d\\n", *(int *)generic);
\`\`\`

**Rules**

- You cannot dereference a \`void *\` directly. Cast it to the correct pointer type first.
- \`malloc()\` returns \`void *\`, which converts automatically to any object pointer type in C.
- In C, do **not** cast the result of \`malloc()\`; an unnecessary cast can hide a missing \`#include <stdlib.h>\` warning.

\`\`\`c
int *numbers = malloc(5 * sizeof(*numbers));
\`\`\`

Notice \`sizeof(*numbers)\`: it stays correct even if the pointer type changes.

---

### 9.11 Pointer Safety Checklist

- Initialize pointers when you declare them.
- Check for \`NULL\` before dereferencing.
- Never return the address of a local variable.
- Set pointers to \`NULL\` after \`free()\`.
- Keep pointer arithmetic inside array bounds.
- Cast \`void *\` before dereferencing.

---

### 9.12 Practice Exercises

1. Create null, wild (as a demonstration, do not dereference), and dangling pointers in a test file and describe each.
2. Print an array using pointer arithmetic only.
3. Write a function that swaps two pointers using \`int **\`.
4. Create a calculator with function pointers for add, subtract, multiply, divide.
5. Write a generic \`print_int\` that receives a \`void *\`.
6. Explain the difference between \`const int *p\` and \`int *const p\`.

---

### 9.13 Module Recap

In this module, you learned:

- The difference between null, wild, and dangling pointers.
- How pointer arithmetic scales by type size.
- Why arrays and pointers are related but not identical.
- How to use pointer to pointer.
- How function pointers enable callbacks and dispatch tables.
- How to use \`void *\` safely.`,
    quiz: [
      {
        q: "What is a wild pointer?",
        options: ["A pointer set to NULL", "An uninitialized pointer", "A freed pointer", "A void pointer"],
        answer: 1,
        explanation: "A wild pointer holds an indeterminate address because it was never initialized.",
      },
      {
        q: "If int *p points to arr[0], what does p + 1 point to?",
        options: ["The next byte", "arr[1]", "arr[0] again", "Undefined always"],
        answer: 1,
        explanation: "Pointer arithmetic moves by sizeof(int), so p + 1 points to arr[1].",
      },
      {
        q: "What does int (*op)(int, int) declare?",
        options: ["A function returning a pointer", "A pointer to a function", "An array of pointers", "A macro"],
        answer: 1,
        explanation: "op is a pointer to a function taking two ints and returning an int.",
      },
      {
        q: "Can you dereference a void * directly?",
        options: ["Yes", "No, cast it first", "Only for int", "Only after malloc"],
        answer: 1,
        explanation: "The compiler does not know the type or size, so cast it first.",
      },
      {
        q: "Should you cast the return value of malloc in C?",
        options: ["Always", "No, it is unnecessary and can hide errors", "Only for char", "Only in C++"],
        answer: 1,
        explanation: "An unnecessary cast can hide a missing stdlib.h include warning.",
      },
    ],
    drill: [
      "Create null, wild and dangling pointers and explain each.",
      "Print an array using only pointer arithmetic.",
      "Build a calculator using function pointers.",
      "Write a function taking int ** to change a pointer.",
      "Explain const int *p versus int *const p.",
    ],
  },
  {
    id: "c-m10",
    number: 10,
    title: "Module 10: Memory Layout and Dynamic Memory Allocation",
    emoji: "🧠",
    summary: "Module 10: Memory Layout and Dynamic Memory Allocation",
    content: `## Module 10: Memory Layout and Dynamic Memory Allocation

### 10.1 Module Overview

This is the module that separates beginners from real C programmers. You will learn how a program's memory is organized, what lives on the stack and the heap, and how to allocate, resize, and release memory safely.

By the end of this module, you should be able to:

- Describe the typical process memory layout.
- Explain stack, heap, static, and code segments.
- Use \`malloc()\`, \`calloc()\`, \`realloc()\`, and \`free()\` correctly.
- Use the safe \`realloc()\` pattern.
- Detect allocation-size overflow.
- Build a safe dynamic array.

---

### 10.2 Typical Process Memory Layout

\`\`\`text
High memory
+-----------------------------+
| Stack                       |
| local variables             |
| function calls              |
| return addresses            |
+-----------------------------+
|                             |
| Free memory                 |
|                             |
+-----------------------------+
| Heap                        |
| malloc / calloc / realloc   |
+-----------------------------+
| Static / Global data        |
| static variables            |
| global variables            |
+-----------------------------+
| Text / Code segment         |
| compiled instructions       |
+-----------------------------+
Low memory
\`\`\`

**Note**

Exact layouts vary by operating system, compiler, architecture, and security features. This model is still the standard way to explain memory in interviews.

---

### 10.3 Stack Memory

The stack typically stores:

- Local variables
- Function parameters
- Return addresses
- Function call metadata

\`\`\`c
void demo(void) {
    int local = 10;
}
\`\`\`

\`local\` exists only while \`demo()\` is running. When the function returns, that stack space is reused.

**Characteristics**

- Managed automatically.
- Very fast allocation and release.
- Limited in size (deep recursion can overflow it).

---

### 10.4 Heap Memory

Heap memory is allocated **at runtime** and stays alive until you release it.

\`\`\`c
int *number = malloc(sizeof(*number));
\`\`\`

**Characteristics**

- Managed manually with \`malloc()\` and \`free()\`.
- Larger and more flexible than the stack.
- Slower, with allocation overhead.
- Your responsibility: forgetting to free causes leaks.

---

### 10.5 Static and Global Storage

\`\`\`c
int global_count = 10;

void counter(void) {
    static int calls = 0;
    calls++;
}
\`\`\`

- \`global_count\` exists for the entire program lifetime.
- \`calls\` also exists for the entire program lifetime, but is visible only inside \`counter()\`.

---

### 10.6 Stack versus Heap Comparison

**Stack**

- Holds local variables and call data.
- Managed automatically as functions enter and return.
- Fast, limited size.
- Lifetime tied to scope.

**Heap**

- Holds dynamically allocated data.
- Managed manually.
- Flexible, larger, with overhead.
- Lifetime lasts until explicitly freed.

\`\`\`c
void example(void) {
    int local = 10;                             /* stack */
    int *dynamic = malloc(sizeof(*dynamic));    /* heap  */

    if (dynamic != NULL) {
        *dynamic = 20;
        free(dynamic);
    }
}
\`\`\`

---

### 10.7 \`malloc()\`

\`malloc()\` allocates a number of bytes and does **not** initialize them.

\`\`\`c
#include <stdlib.h>

int *values = malloc(5 * sizeof(*values));

if (values == NULL) {
    /* Handle allocation failure */
}
\`\`\`

The memory contains **indeterminate** data until you set it.

\`\`\`c
for (size_t i = 0; i < 5; i++) {
    values[i] = 0;
}
\`\`\`

**Rule**

Always check for \`NULL\`. Allocation can fail.

---

### 10.8 \`calloc()\`

\`calloc()\` allocates memory for multiple elements and sets every byte to zero.

\`\`\`c
int *values = calloc(5, sizeof(*values));

if (values == NULL) {
    /* Handle allocation failure */
}
\`\`\`

**malloc versus calloc**

- \`malloc(total_bytes)\` takes one size argument; memory is uninitialized.
- \`calloc(count, size)\` takes two arguments; memory is zeroed.
- Both can return \`NULL\`, so always check.

For integers, all-bytes-zero means value zero. For other types such as pointers or floating-point, initialize intentionally where correctness matters.

---

### 10.9 \`realloc()\` and the Safe Pattern

\`realloc()\` changes the size of an allocated block. It may extend in place, or allocate a new block, copy the data, and free the old one.

**Dangerous pattern**

\`\`\`c
values = realloc(values, 10 * sizeof(*values));

if (values == NULL) {
    /* The original pointer was overwritten: memory leak */
}
\`\`\`

**Correct pattern**

\`\`\`c
int *temp = realloc(values, 10 * sizeof(*values));

if (temp == NULL) {
    /* values is still valid here. Do not lose it. */
} else {
    values = temp;
}
\`\`\`

**Why**

If \`realloc()\` fails it returns \`NULL\` but leaves the original block untouched. Assigning directly would overwrite your only pointer to it.

---

### 10.10 \`free()\`

\`\`\`c
free(values);
values = NULL;
\`\`\`

- \`free()\` releases dynamically allocated memory.
- After \`free()\`, the pointer still holds the old address (it is **dangling**).
- Using memory after \`free()\` is undefined behavior.
- Calling \`free()\` twice on the same allocation is undefined behavior.
- \`free(NULL)\` is safe and does nothing.

Setting the pointer to \`NULL\` prevents accidental reuse through that one pointer. It does not solve every ownership problem, so decide clearly who owns each allocation.

---

### 10.11 Complete Example: Dynamic Array

\`\`\`c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t count;

    printf("How many values? ");

    if (scanf("%zu", &count) != 1 || count == 0) {
        fprintf(stderr, "Invalid size.\\n");
        return 1;
    }

    int *values = malloc(count * sizeof(*values));

    if (values == NULL) {
        fprintf(stderr, "Memory allocation failed.\\n");
        return 1;
    }

    for (size_t i = 0; i < count; i++) {
        values[i] = (int)(i * 10);
    }

    for (size_t i = 0; i < count; i++) {
        printf("%d ", values[i]);
    }

    printf("\\n");

    free(values);
    values = NULL;

    return 0;
}
\`\`\`

**Explanation**

- The size is validated before use.
- \`sizeof(*values)\` keeps the element size correct.
- Allocation failure is handled.
- Memory is released and the pointer cleared.

---

### 10.12 Allocation Size Overflow

\`\`\`c
if (count > SIZE_MAX / sizeof(*values)) {
    /* Allocation size would overflow */
}

int *values = malloc(count * sizeof(*values));
\`\`\`

If \`count * sizeof(*values)\` overflows, the program may allocate **too little** memory and then write outside it. This is a real source of security vulnerabilities. \`calloc()\` is designed to check this multiplication for you; if you use \`malloc()\`, check it yourself.

**Safe allocation helper**

\`\`\`c
#include <stdint.h>
#include <stdlib.h>

int *allocate_int_array(size_t count) {
    if (count == 0 || count > SIZE_MAX / sizeof(int)) {
        return NULL;
    }

    return malloc(count * sizeof(int));
}
\`\`\`

The caller owns the memory and must call \`free()\`.

---

### 10.13 Memory Leaks

A leak happens when allocated memory is no longer needed but is never released, and the program loses its pointer.

\`\`\`c
void process(void) {
    int *data = malloc(100 * sizeof(*data));

    if (data == NULL) {
        return;
    }

    /* use data */

    /* Missing free(data): memory leak */
}
\`\`\`

**Fix**

\`\`\`c
free(data);
data = NULL;
\`\`\`

Short programs may be cleaned up by the operating system on exit, but servers, games, embedded systems, and long-running services can run out of memory.

---

### 10.14 Best Practices

- Check every allocation for \`NULL\`.
- Use \`sizeof(*ptr)\` instead of \`sizeof(Type)\`.
- Use a temporary pointer with \`realloc()\`.
- Free everything you allocate, exactly once.
- Set pointers to \`NULL\` after freeing.
- Document who owns allocated memory.
- Guard against size-calculation overflow.

---

### 10.15 Practice Exercises

1. Allocate an array of 10 integers with \`malloc()\`, fill it, print it, and free it.
2. Repeat with \`calloc()\` and print values before filling.
3. Grow an array from 5 to 10 elements using the safe \`realloc()\` pattern.
4. Write a program that demonstrates a memory leak, then fix it.
5. Create a 2D array dynamically using \`int **\`.
6. Explain what happens on the stack when a recursive function calls itself 100000 times.

---

### 10.16 Module Recap

In this module, you learned:

- How process memory is laid out.
- The differences between stack, heap, and static storage.
- How \`malloc()\`, \`calloc()\`, \`realloc()\`, and \`free()\` work.
- The safe \`realloc()\` pattern.
- How to guard against allocation-size overflow.
- How memory leaks happen and how to prevent them.`,
    quiz: [
      {
        q: "Where do local variables normally live?",
        options: ["Heap", "Stack", "Code segment", "Static data"],
        answer: 1,
        explanation: "Local variables are typically stored on the stack.",
      },
      {
        q: "What does calloc do that malloc does not?",
        options: ["Resizes memory", "Zeroes the memory", "Frees memory", "Aligns memory"],
        answer: 1,
        explanation: "calloc sets all allocated bytes to zero.",
      },
      {
        q: "What is the safe way to use realloc?",
        options: ["p = realloc(p, n)", "Use a temporary pointer", "Call free first", "Avoid NULL checks"],
        answer: 1,
        explanation: "If realloc fails and you overwrite p, the original block leaks.",
      },
      {
        q: "What happens if you free the same pointer twice?",
        options: ["Nothing", "Undefined behavior", "Compile error", "Automatic ignore"],
        answer: 1,
        explanation: "Double free is undefined behavior.",
      },
      {
        q: "Is free(NULL) safe?",
        options: ["No, it crashes", "Yes, it does nothing", "Only in C++", "Undefined"],
        answer: 1,
        explanation: "free(NULL) is guaranteed to do nothing.",
      },
    ],
    drill: [
      "Allocate, fill, print and free an array of 10 ints.",
      "Grow an array with the safe realloc pattern.",
      "Draw the memory layout from memory.",
      "Create and fix a memory leak.",
      "Explain stack versus heap in 60 seconds.",
    ],
  },
  {
    id: "c-m11",
    number: 11,
    title: "Module 11: Structures, Unions, Enums, and typedef",
    emoji: "🧱",
    summary: "Module 11: Structures, Unions, Enums, and typedef",
    content: `## Module 11: Structures, Unions, Enums, and typedef

### 11.1 Module Overview

Module 5 introduced structures and Module 3 introduced enums. This module goes deeper: \`typedef\`, nested and self-referential structures, structure padding, unions, enums, and how to save structures to binary files.

By the end of this module, you should be able to:

- Use \`typedef\` to simplify type names.
- Use designated initializers.
- Create nested and self-referential structures.
- Explain structure padding and alignment.
- Differentiate \`struct\` from \`union\`.
- Use enums for readable state and role values.
- Understand the portability risks of binary struct files.

---

### 11.2 Structures with Designated Initializers

\`\`\`c
#include <stdio.h>

struct Student {
    int id;
    char name[50];
    float percentage;
};

int main(void) {
    struct Student student = {
        .id = 101,
        .name = "Sanjay",
        .percentage = 88.5F
    };

    printf("ID: %d\\n", student.id);
    printf("Name: %s\\n", student.name);
    printf("Percentage: %.2f\\n", student.percentage);

    return 0;
}
\`\`\`

**Why designated initializers**

- Members are named, so the code is self-documenting.
- Order of fields no longer matters.
- Unlisted fields are set to zero.

---

### 11.3 \`typedef\` with Structures

\`\`\`c
typedef struct {
    int id;
    char name[50];
    float percentage;
} Student;
\`\`\`

Now you can write:

\`\`\`c
Student student;
\`\`\`

instead of:

\`\`\`c
struct Student student;
\`\`\`

\`typedef\` creates an alias for an existing type. It is widely used to keep declarations short and readable.

---

### 11.4 Pointer to Structure

\`\`\`c
typedef struct {
    int id;
    char name[50];
} Student;

void print_student(const Student *student) {
    if (student == NULL) {
        return;
    }

    printf("ID: %d\\n", student->id);
    printf("Name: %s\\n", student->name);
}
\`\`\`

**Operator equivalence**

\`\`\`c
student->id
\`\`\`

is shorthand for:

\`\`\`c
(*student).id
\`\`\`

**Why pass a pointer**

- Avoids copying the entire structure.
- Allows the function to modify the original (omit \`const\`).
- Use \`const Student *\` when the function only reads.

---

### 11.5 Nested Structures

\`\`\`c
typedef struct {
    int day;
    int month;
    int year;
} Date;

typedef struct {
    char name[50];
    Date joined_on;
} Employee;
\`\`\`

**Access**

\`\`\`c
Employee e = { "Anita", { 12, 5, 2024 } };
printf("%d\\n", e.joined_on.year);
\`\`\`

---

### 11.6 Self-Referential Structures

Used to build linked lists, trees, graphs, and hash table chains.

\`\`\`c
typedef struct Node {
    int data;
    struct Node *next;
} Node;
\`\`\`

**Why a pointer, not the structure itself?**

\`\`\`c
struct Invalid {
    int data;
    struct Invalid next;   /* Invalid: infinite size */
};
\`\`\`

A structure cannot contain an instance of itself because its size would be infinite. A pointer has a known size, so it is allowed.

---

### 11.7 Structure Padding and Alignment

Compilers may insert unused bytes between members so each one is aligned for efficient CPU access.

\`\`\`c
struct Example {
    char flag;
    int count;
};
\`\`\`

Although \`char\` is 1 byte and \`int\` is often 4 bytes, \`sizeof(struct Example)\` may be **8**, not 5.

\`\`\`text
| flag | pad | pad | pad | count (4 bytes) |
\`\`\`

**Reducing padding**

Order members from largest alignment requirement to smallest.

\`\`\`c
struct BetterLayout {
    int count;
    char flag;
};
\`\`\`

**Rule**

Never depend on a specific structure size unless you control the platform and compiler configuration.

---

### 11.8 Unions

A union stores **all members in the same memory location**.

\`\`\`c
union Data {
    int integer;
    float decimal;
    char character;
};
\`\`\`

\`\`\`c
union Data value;

value.integer = 10;
printf("%d\\n", value.integer);

value.decimal = 3.14F;
/* value.integer is no longer the meaningful stored value */
\`\`\`

**Struct versus union**

- **Memory:** a struct has separate storage for each member; a union shares one region.
- **Size:** a struct is roughly the sum of members plus padding; a union is roughly its largest member plus alignment.
- **Use:** a struct holds a record with many fields; a union holds one of several alternatives.
- **Valid members:** in a struct all can hold values; in a union usually only the last written member is meaningful.

---

### 11.9 Enums

An enum defines a fixed set of named integral constants.

\`\`\`c
typedef enum {
    ROLE_STUDENT,
    ROLE_MENTOR,
    ROLE_ADMIN
} UserRole;

UserRole role = ROLE_STUDENT;
\`\`\`

**Benefits**

- Improves readability.
- Avoids magic numbers.
- Makes \`switch\` statements clearer.
- Groups related states.

\`\`\`c
typedef enum {
    STATUS_PENDING,
    STATUS_ACTIVE,
    STATUS_COMPLETED
} Status;

Status status = STATUS_ACTIVE;

if (status == STATUS_ACTIVE) {
    printf("Active\\n");
}
\`\`\`

---

### 11.10 Binary File Operations with Structures

\`\`\`c
typedef struct {
    int id;
    float score;
} Result;

Result result = {101, 92.5F};

FILE *file = fopen("result.bin", "wb");

if (file != NULL) {
    fwrite(&result, sizeof(result), 1, file);
    fclose(file);
}
\`\`\`

**Portability warning**

Writing raw structures to binary files is compact and fast, but it may not be portable across systems because of:

- Endianness
- Alignment and padding
- Differences in type sizes

For files shared between systems, define an explicit format and write fields one by one.

---

### 11.11 Best Practices

- Use \`typedef\` for frequently used structure types.
- Use designated initializers for clarity.
- Pass large structures by \`const\` pointer.
- Order members to reduce padding.
- Use enums instead of numeric codes.
- Do not store raw structures in files meant to be portable.

---

### 11.12 Practice Exercises

1. Create a \`Book\` typedef structure with title, author, and price, using designated initializers.
2. Write \`print_book(const Book *b)\`.
3. Build a nested \`Employee\` structure with a \`Date\`.
4. Print \`sizeof\` of a struct with \`char, int, char\` and again with \`int, char, char\`. Explain.
5. Create a union holding \`int\` and \`float\` and print both members after writing one.
6. Define an enum for order status and use it in a \`switch\`.
7. Define a self-referential \`Node\` and link three nodes manually.

---

### 11.13 Module Recap

In this module, you learned:

- How \`typedef\` and designated initializers improve structures.
- How to use pointers and nested structures.
- How self-referential structures enable linked data.
- Why padding exists and how to reduce it.
- How unions share memory.
- Why enums beat magic numbers.
- Why raw binary struct files can be non-portable.`,
    quiz: [
      {
        q: "Why can a struct not contain itself directly?",
        options: ["Syntax rule", "Its size would be infinite", "typedef forbids it", "Unions forbid it"],
        answer: 1,
        explanation: "A struct containing itself would have infinite size. A pointer to itself is allowed.",
      },
      {
        q: "What is structure padding?",
        options: ["Extra members", "Unused bytes for alignment", "A memory leak", "A compiler warning"],
        answer: 1,
        explanation: "Compilers insert padding so members are aligned for efficient access.",
      },
      {
        q: "How do union members share memory?",
        options: ["Each has its own space", "All use the same location", "Only ints share", "Randomly"],
        answer: 1,
        explanation: "All union members occupy the same memory region.",
      },
      {
        q: "How do you access a member through a pointer?",
        options: ["ptr.id", "ptr->id", "ptr::id", "*ptr->id"],
        answer: 1,
        explanation: "ptr->id is shorthand for (*ptr).id.",
      },
      {
        q: "Why avoid raw struct binary files for portable data?",
        options: [
          "They are slow",
          "Padding, endianness and size differences",
          "fwrite is banned",
          "They are encrypted",
        ],
        answer: 1,
        explanation: "Layout can differ between systems.",
      },
    ],
    drill: [
      "Create a Book typedef with designated initializers.",
      "Print sizeof for two member orderings and explain.",
      "Link three Node structures manually.",
      "Write an enum and use it in a switch.",
      "Explain struct versus union in 60 seconds.",
    ],
  },
  {
    id: "c-m12",
    number: 12,
    title: "Module 12: Storage Classes, Scope, Linkage, and Multi-File Programs",
    emoji: "🗂️",
    summary: "Module 12: Storage Classes, Scope, Linkage, and Multi-File Programs",
    content: `## Module 12: Storage Classes, Scope, Linkage, and Multi-File Programs

### 12.1 Module Overview

Real programs are split across many files. This module explains how variables are stored, how long they live, who can see them, and how to organize code into headers and source files with safe macros.

By the end of this module, you should be able to:

- Explain \`auto\`, \`register\`, \`static\`, and \`extern\`.
- Distinguish scope, lifetime, and linkage.
- Use \`static\` for private functions and variables.
- Share globals between files using \`extern\`.
- Write header guards and split code into \`.h\` and \`.c\` files.
- Write safe macros and know when to prefer inline functions.

---

### 12.2 \`auto\`

\`\`\`c
auto int number = 10;
\`\`\`

\`auto\` is the default storage duration for local variables. It is almost never written explicitly.

---

### 12.3 \`register\`

\`\`\`c
register int counter;
\`\`\`

Historically \`register\` asked the compiler to keep a variable in a CPU register. Modern compilers make that decision themselves, so this keyword is rarely useful today.

---

### 12.4 \`static\`

\`static\` behaves differently depending on where it is used.

**Static local variable**

\`\`\`c
#include <stdio.h>

void visit_counter(void) {
    static int count = 0;
    count++;

    printf("Function called %d times\\n", count);
}
\`\`\`

\`count\` keeps its value between calls and is initialized only once.

**Static global variable**

\`\`\`c
static int internal_counter = 0;
\`\`\`

At file scope, \`static\` gives **internal linkage**: the variable is visible only inside the current source file.

**Static function**

\`\`\`c
static void helper(void) {
    /* Only visible inside this .c file */
}
\`\`\`

Use static functions to hide implementation details inside a module.

---

### 12.5 \`extern\`

\`extern\` declares that an object is **defined in another source file**.

\`\`\`c
/* counter.c */
int global_counter = 0;
\`\`\`

\`\`\`c
/* main.c */
#include <stdio.h>

extern int global_counter;

int main(void) {
    global_counter++;
    printf("%d\\n", global_counter);
    return 0;
}
\`\`\`

**Compile both files together**

\`\`\`bash
gcc -Wall -Wextra -Wpedantic main.c counter.c -o app
\`\`\`

---

### 12.6 Scope, Lifetime, and Linkage

These three ideas are often confused. Interviewers love this topic.

**Scope**

Where an identifier can be used in the source code.

**Lifetime (storage duration)**

How long an object exists while the program runs.

**Linkage**

Whether declarations in different scopes or files refer to the same entity.

**Example**

\`\`\`c
static int file_only_count;
\`\`\`

- Scope: from its declaration to the end of the file.
- Lifetime: entire program execution.
- Linkage: internal, so other files cannot refer to it.

---

### 12.7 Preprocessor Review for Real Projects

**Common directives**

- \`#include\` – includes header content.
- \`#define\` – creates a macro.
- \`#if\`, \`#ifdef\`, \`#ifndef\` – conditional compilation.
- \`#undef\` – removes a macro.
- \`#pragma\` – compiler-specific instructions.

**Macro examples**

\`\`\`c
#define MAX_USERS 100
#define SQUARE(x) ((x) * (x))
\`\`\`

---

### 12.8 Why Parentheses Matter in Macros

**Bad macro**

\`\`\`c
#define SQUARE(x) x * x

int result = SQUARE(2 + 3);   /* becomes 2 + 3 * 2 + 3 = 11 */
\`\`\`

**Correct macro**

\`\`\`c
#define SQUARE(x) ((x) * (x))

int result = SQUARE(2 + 3);   /* 25 */
\`\`\`

---

### 12.9 Macro Side-Effect Danger

\`\`\`c
#define SQUARE(x) ((x) * (x))

int value = 3;
int result = SQUARE(value++);
\`\`\`

This expands approximately to:

\`\`\`c
((value++) * (value++))
\`\`\`

The variable is modified twice without a defined order, which is **undefined behavior**.

**Prefer an inline function**

\`\`\`c
static inline int square(int value) {
    return value * value;
}
\`\`\`

**Macro versus function**

- Macros are expanded by the preprocessor, have no type checking, and may evaluate arguments multiple times.
- Functions are type-checked, evaluate arguments once, and are easier to debug.
- Modern compilers optimize small functions well, so use macros only when clearly necessary.

---

### 12.10 Header Guards

Headers can be included multiple times indirectly. Header guards prevent redefinition errors.

\`\`\`c
#ifndef STUDENT_H
#define STUDENT_H

typedef struct {
    int id;
} Student;

#endif
\`\`\`

Or use:

\`\`\`c
#pragma once
\`\`\`

\`#pragma once\` is widely supported but is not formally standardized like include guards.

**What belongs in a header**

- Declarations, type definitions, constants, function prototypes.

**What does not**

- Normal function definitions or global variable definitions (unless intentionally designed).

---

### 12.11 Splitting a Program into \`.h\` and \`.c\` Files

\`\`\`text
project/
├── student.h
├── student.c
└── main.c
\`\`\`

\`\`\`c
/* student.h */
#ifndef STUDENT_H
#define STUDENT_H

typedef struct {
    int id;
    char name[50];
} Student;

void print_student(const Student *student);

#endif
\`\`\`

\`\`\`c
/* student.c */
#include <stdio.h>
#include "student.h"

void print_student(const Student *student) {
    printf("%d - %s\\n", student->id, student->name);
}
\`\`\`

\`\`\`c
/* main.c */
#include "student.h"

int main(void) {
    Student student = {101, "Sanjay"};
    print_student(&student);
    return 0;
}
\`\`\`

**Build**

\`\`\`bash
gcc -Wall -Wextra main.c student.c -o app
\`\`\`

---

### 12.12 Best Practices

- Declare variables in the smallest scope possible.
- Use \`static\` for anything that should not be visible outside a file.
- Keep global variables to a minimum.
- Put declarations in headers and definitions in \`.c\` files.
- Always use header guards.
- Parenthesize every macro parameter and the whole macro body.
- Prefer \`static inline\` functions over function-like macros.

---

### 12.13 Practice Exercises

1. Write a function with a \`static\` counter and call it five times.
2. Split a calculator into \`calc.h\`, \`calc.c\`, and \`main.c\`.
3. Share a global variable between two files using \`extern\`.
4. Create a \`static\` helper function and prove another file cannot call it.
5. Break a \`SQUARE\` macro on purpose, then fix it.
6. Replace the macro with \`static inline\` and compare behavior.

---

### 12.14 Module Recap

In this module, you learned:

- What \`auto\`, \`register\`, \`static\`, and \`extern\` do.
- How scope, lifetime, and linkage differ.
- How to make files and functions private with \`static\`.
- How to write safe macros and when to avoid them.
- How header guards and \`.h\`/\`.c\` separation organize real projects.`,
    quiz: [
      {
        q: "What does a static local variable do?",
        options: ["Resets each call", "Keeps its value between calls", "Lives on the heap", "Is global"],
        answer: 1,
        explanation: "A static local is initialized once and keeps its value for the program lifetime.",
      },
      {
        q: "What does static on a file-scope variable give?",
        options: ["External linkage", "Internal linkage", "No storage", "Heap storage"],
        answer: 1,
        explanation: "It limits visibility to the current source file.",
      },
      {
        q: "What is the correct macro?",
        options: ["#define SQ(x) x*x", "#define SQ(x) ((x)*(x))", "#define SQ x*x", "#define SQ(x) (x*x)"],
        answer: 1,
        explanation: "Parenthesize each parameter and the whole expression.",
      },
      {
        q: "What do header guards prevent?",
        options: ["Linking errors", "Multiple inclusion", "Memory leaks", "Overflow"],
        answer: 1,
        explanation: "They stop a header being included more than once in a translation unit.",
      },
      {
        q: "What does extern do?",
        options: [
          "Allocates storage",
          "Declares an object defined elsewhere",
          "Makes a variable static",
          "Frees memory",
        ],
        answer: 1,
        explanation: "extern declares that the definition exists in another file.",
      },
    ],
    drill: [
      "Write a function with a static counter.",
      "Split a calculator into .h, .c and main.c.",
      "Share a global with extern.",
      "Break and then fix a SQUARE macro.",
      "Explain scope, lifetime and linkage in 60 seconds.",
    ],
  },
  {
    id: "c-m13",
    number: 13,
    title: "Module 13: Secure C, Undefined Behavior, and Common Bugs",
    emoji: "🛡️",
    summary: "Module 13: Secure C, Undefined Behavior, and Common Bugs",
    content: `## Module 13: Secure C, Undefined Behavior, and Common Bugs

### 13.1 Module Overview

C gives you power but almost no safety net. This module teaches the bugs that cause crashes and security vulnerabilities, and how to write code that avoids them.

By the end of this module, you should be able to:

- Define undefined behavior and recognize common examples.
- Identify and fix memory leaks, dangling pointers, and double frees.
- Prevent buffer overflows and out-of-bounds access.
- Avoid returning pointers to local variables.
- Explain segmentation faults.
- Apply a defensive coding checklist.

---

### 13.2 What Is Undefined Behavior?

Undefined behavior (UB) means the C standard does **not** specify what must happen. The program may:

- Appear to work.
- Crash.
- Produce inconsistent output.
- Behave differently after compiler optimization or on another machine.

**Common examples**

- Accessing outside array bounds.
- Dereferencing a null pointer.
- Using a pointer after \`free()\`.
- Freeing the same allocation twice.
- Signed integer overflow.
- Modifying the same variable more than once without sequencing.
- Accessing an object through an incompatible pointer type.
- Modifying a string literal.

**Why it is dangerous**

UB code may pass every test and then fail in production under optimization.

---

### 13.3 Out-of-Bounds Access

\`\`\`c
int values[3] = {10, 20, 30};

printf("%d\\n", values[3]);   /* Undefined behavior */
\`\`\`

Valid indexes are \`0\`, \`1\`, and \`2\`.

**Classic loop bug**

\`\`\`c
for (int i = 0; i <= 3; i++) {   /* wrong: <= */
    printf("%d\\n", values[i]);
}
\`\`\`

**Correct**

\`\`\`c
for (int i = 0; i < 3; i++) {
    printf("%d\\n", values[i]);
}
\`\`\`

---

### 13.4 Null Pointer Dereference

\`\`\`c
int *ptr = NULL;
*ptr = 10;           /* Undefined behavior, usually a crash */
\`\`\`

Always check pointers that might be null.

---

### 13.5 Signed Integer Overflow

\`\`\`c
#include <limits.h>

int x = INT_MAX;
x++;                  /* Undefined behavior */
\`\`\`

Unsigned overflow wraps around predictably, but signed overflow is undefined.

---

### 13.6 Memory Leak

\`\`\`c
void create_data(void) {
    int *values = malloc(100 * sizeof(*values));

    if (values == NULL) {
        return;
    }

    /* Function ends without free(values) */
}
\`\`\`

The only pointer to the memory is lost, so it can never be released.

**Fixed version**

\`\`\`c
void create_data(void) {
    int *values = malloc(100 * sizeof(*values));

    if (values == NULL) {
        return;
    }

    /* use values */

    free(values);
}
\`\`\`

---

### 13.7 Dangling Pointer and Use-After-Free

\`\`\`c
int *ptr = malloc(sizeof(*ptr));

free(ptr);

/* *ptr = 10;   Undefined behavior */
\`\`\`

Once memory is released, the allocator may reuse it for something else. Writing through the old pointer can corrupt unrelated data.

**Better**

\`\`\`c
free(ptr);
ptr = NULL;
\`\`\`

---

### 13.8 Double Free

\`\`\`c
int *ptr = malloc(sizeof(*ptr));

free(ptr);
free(ptr);   /* Undefined behavior */
\`\`\`

Double frees can corrupt the allocator and are a well-known source of security vulnerabilities. Setting the pointer to \`NULL\` after the first \`free()\` makes a second \`free(ptr)\` harmless.

---

### 13.9 Buffer Overflow

\`\`\`c
char username[8];
strcpy(username, "CodeStudio");   /* Too many characters */
\`\`\`

The destination needs space for every character **plus** \`'\\0'\`.

**Safer pattern**

\`\`\`c
#include <stdio.h>

char username[8];
snprintf(username, sizeof(username), "%s", "CodeStudio");
\`\`\`

Buffer overflows corrupt memory and are one of the most exploited classes of security flaws.

---

### 13.10 Returning a Pointer to a Local Variable

**Wrong**

\`\`\`c
int *create_number(void) {
    int number = 10;
    return &number;   /* Invalid after function returns */
}
\`\`\`

**Option 1: return the value**

\`\`\`c
int create_number(void) {
    return 10;
}
\`\`\`

**Option 2: allocate memory and document ownership**

\`\`\`c
int *create_number(void) {
    int *number = malloc(sizeof(*number));

    if (number != NULL) {
        *number = 10;
    }

    return number;
}
\`\`\`

**Caller**

\`\`\`c
int *number = create_number();

if (number != NULL) {
    printf("%d\\n", *number);
    free(number);
}
\`\`\`

---

### 13.11 Uninitialized Variables

\`\`\`c
int total;
printf("%d\\n", total);   /* Indeterminate value */
\`\`\`

**Correct**

\`\`\`c
int total = 0;
\`\`\`

---

### 13.12 Segmentation Fault

A segmentation fault is an operating-system-level error that often occurs when a program accesses memory it is not allowed to access.

**Common causes**

- Dereferencing a null or wild pointer.
- Accessing outside an array.
- Writing to a string literal.
- Using freed memory.
- Infinite recursion exhausting the stack.

A segmentation fault is one possible **symptom**. The underlying mistake is usually undefined behavior.

---

### 13.13 Defensive Coding Checklist

- Compile with \`-Wall -Wextra -Wpedantic\`.
- Initialize all variables and pointers.
- Check every \`malloc\`, \`calloc\`, \`realloc\`, and \`fopen\`.
- Validate input sizes and indexes.
- Use \`fgets\` and \`snprintf\` instead of unbounded functions.
- Pair every allocation with exactly one \`free\`.
- Set pointers to \`NULL\` after freeing.
- Never return addresses of local variables.
- Use \`const\` to document read-only data.
- Test with tools such as Valgrind or AddressSanitizer.

**Using AddressSanitizer**

\`\`\`bash
gcc -g -fsanitize=address,undefined main.c -o main
./main
\`\`\`

These tools detect many out-of-bounds, use-after-free, and undefined-behavior bugs at runtime.

---

### 13.14 Practice Exercises

1. Write a program with an out-of-bounds read and run it with AddressSanitizer.
2. Create and then fix a memory leak.
3. Reproduce a use-after-free and observe the sanitizer report.
4. Replace every \`strcpy\` in a sample program with a safe alternative.
5. Fix a function that returns the address of a local variable.
6. Review one of your old programs using the checklist above.

---

### 13.15 Module Recap

In this module, you learned:

- What undefined behavior is and why it is dangerous.
- How to recognize and fix leaks, dangling pointers, double frees, and overflows.
- How to avoid returning local addresses and using uninitialized data.
- What causes segmentation faults.
- A defensive checklist and tools that help you find bugs.`,
    quiz: [
      {
        q: "Which is undefined behavior?",
        options: ["Unsigned overflow", "Signed integer overflow", "Integer division", "Casting int to double"],
        answer: 1,
        explanation: "Signed overflow is undefined. Unsigned overflow wraps.",
      },
      {
        q: "What is a memory leak?",
        options: ["Freeing twice", "Allocated memory never released", "Reading freed memory", "Stack overflow"],
        answer: 1,
        explanation: "The program loses the pointer to memory it never freed.",
      },
      {
        q: "Which tool detects out-of-bounds and use-after-free at runtime?",
        options: ["gcc -E", "AddressSanitizer", "make", "strip"],
        answer: 1,
        explanation: "Compile with -fsanitize=address,undefined.",
      },
      {
        q: "What is wrong with returning &local?",
        options: ["Nothing", "The variable no longer exists", "It is slow", "It leaks"],
        answer: 1,
        explanation: "The local is destroyed on return, leaving a dangling pointer.",
      },
      {
        q: "Why set a pointer to NULL after free?",
        options: ["Speeds up code", "Prevents accidental reuse and double free", "Required by C", "Frees more memory"],
        answer: 1,
        explanation: "It makes accidental use or a second free harmless.",
      },
    ],
    drill: [
      "Run a buggy program with AddressSanitizer.",
      "Fix a use-after-free.",
      "Replace strcpy with snprintf.",
      "List five undefined behaviors from memory.",
      "Review an old program with the defensive checklist.",
    ],
  },
  {
    id: "c-m14",
    number: 14,
    title: "Module 14: C Interview Questions – Part 1 (Q1–Q20)",
    emoji: "🎯",
    summary: "Module 14: C Interview Questions – Part 1 (Q1–Q20)",
    content: `## Module 14: C Interview Questions – Part 1 (Q1–Q20)

### 14.1 How to Use This Module

Each question has a clear answer, a code example where useful, and an interview-ready summary.

**Study method**

1. Read the question and try to answer out loud first.
2. Compare with the model answer.
3. Write the code example from memory.
4. Mark your confidence as Low, Medium, or High.
5. Revisit every Low question the next day.

---

### Q1. What is C, and why is it called a middle-level language?

C is a general-purpose compiled language known for efficiency, portability, and low-level memory control. It is called middle-level because it provides high-level constructs (functions, loops, structures) and low-level operations (pointers, bitwise operations, manual memory allocation).

**Interview-ready answer**

C is a compiled, procedural language that gives programmers direct control over memory and system resources. It is middle-level because it supports both high-level program structure and low-level hardware interaction.

---

### Q2. What are the stages of compiling a C program?

1. **Preprocessing** – handles \`#include\`, \`#define\`, conditional compilation.
2. **Compilation** – converts expanded source to assembly.
3. **Assembling** – converts assembly to object code.
4. **Linking** – combines object files and libraries into an executable.

\`\`\`text
main.c → main.i → main.s → main.o → executable
\`\`\`

The linker resolves external symbols, such as a function declared in one file and implemented in another.

---

### Q3. What is the difference between declaration and definition?

A **declaration** tells the compiler something exists and gives its type or signature. A **definition** allocates storage or supplies the function body.

\`\`\`c
int add(int, int);            /* Declaration */

int add(int a, int b) {       /* Definition */
    return a + b;
}

extern int total;             /* Declaration */
int total = 0;                /* Definition  */
\`\`\`

---

### Q4. What is the difference between \`int main()\` and \`int main(void)\`?

- \`int main(void)\` explicitly means **no parameters**.
- \`int main()\` in C means the parameters are **unspecified**; this differs from C++.

Prefer \`int main(void)\`, or \`int main(int argc, char *argv[])\` when you need command-line arguments.

---

### Q5. What is the difference between \`=\` and \`==\`?

\`=\` assigns. \`==\` compares.

\`\`\`c
int x = 5;
if (x == 5) { printf("x is 5\\n"); }

if (x = 5) { /* assigns 5, then is always true: usually a bug */ }
\`\`\`

Enable compiler warnings to catch this mistake.

---

### Q6. What is the difference between prefix and postfix increment?

- \`++x\` increments first, then returns the new value.
- \`x++\` returns the current value, then increments.

\`\`\`c
int x = 5;
int a = ++x;   /* x = 6, a = 6 */

x = 5;
int b = x++;   /* b = 5, x = 6 */
\`\`\`

Avoid \`x++ + ++x\`: modifying a variable multiple times in one expression is undefined behavior.

---

### Q7. What is type casting in C?

Type casting converts a value from one type to another.

\`\`\`c
int number = 10;
double result = number;                  /* implicit */

int total = 7, count = 2;
double average = (double)total / count;  /* explicit: 3.5 */
\`\`\`

Without the cast, \`total / count\` performs integer division and gives \`3\`.

Narrowing conversions discard information:

\`\`\`c
double price = 99.99;
int rounded_down = (int)price;   /* 99 */
\`\`\`

---

### Q8. What is the difference between signed and unsigned integers?

Signed types hold negative and positive values. Unsigned types hold zero and positive values with a larger non-negative range.

\`\`\`c
int x = -1;
unsigned int y = 1U;

if (x < y) { /* x converts to a huge unsigned value: this is FALSE */ }
\`\`\`

Use unsigned only for truly non-negative values and control conversions carefully.

---

### Q9. What is the difference between \`const\`, \`volatile\`, and \`restrict\`?

- **const** – the value must not be modified through that identifier.
- **volatile** – the value may change unexpectedly (hardware register, signal handler). It does **not** make code thread-safe.
- **restrict** – a promise that the pointer is the only way to access that object in scope, allowing optimization. Breaking it is undefined behavior.

\`\`\`c
const int limit = 100;
volatile int hardware_status;
void add_arrays(size_t n, int *restrict out,
                const int *restrict a, const int *restrict b);
\`\`\`

---

### Q10. What is a pointer?

A variable that stores the memory address of another object.

\`\`\`c
int score = 95;
int *ptr = &score;

printf("%d\\n", *ptr);   /* 95 */
\`\`\`

Pointers enable dynamic memory, pass-by-reference-like behavior, array traversal, linked lists, trees, callbacks, and low-level programming.

---

### Q11. What is a null pointer?

A pointer that intentionally points to no valid object.

\`\`\`c
int *ptr = NULL;

if (ptr != NULL) {
    printf("%d\\n", *ptr);
}
\`\`\`

Dereferencing a null pointer is undefined behavior and commonly crashes the program.

---

### Q12. What is a wild pointer?

An **uninitialized** pointer containing an indeterminate address.

\`\`\`c
int *ptr;           /* wild: do not dereference */
int *safe = NULL;   /* correct */
\`\`\`

Initialize pointers immediately to a valid address or \`NULL\`.

---

### Q13. What is a dangling pointer?

A pointer that refers to memory that is no longer valid.

\`\`\`c
int *ptr = malloc(sizeof(*ptr));
free(ptr);          /* ptr is now dangling */
ptr = NULL;         /* safer */
\`\`\`

It also occurs when returning the address of a local variable.

---

### Q14. What is pointer arithmetic?

Adding or subtracting an integer to a pointer moves it by units of the pointed-to type.

\`\`\`c
int values[] = {10, 20, 30};
int *ptr = values;

printf("%d\\n", *(ptr + 1));   /* 20 */
\`\`\`

For \`int *\`, \`ptr + 1\` moves to the next \`int\`, not one byte. Arithmetic is valid only within the same array (including one past the end for comparison). Dereferencing one-past-the-end is invalid.

---

### Q15. Explain the relationship between arrays and pointers.

In many expressions an array name decays into a pointer to its first element.

\`\`\`c
values[1];        /* 20 */
*(values + 1);    /* also 20 */
\`\`\`

They are not the same:

- An array is a fixed sequence; a pointer is a variable holding an address.
- \`sizeof(array)\` gives the full size; \`sizeof(pointer)\` gives the pointer size.
- An array cannot be reassigned; a pointer can.

---

### Q16. What is the difference between \`char name[] = "Hello"\` and \`char *name = "Hello"\`?

\`\`\`c
char name1[] = "Hello";   /* writable array */
char *name2  = "Hello";   /* pointer to string literal */

name1[0] = 'h';           /* valid */
/* name2[0] = 'h';           undefined behavior */
\`\`\`

Preferred for literals: \`const char *name = "Hello";\`.

---

### Q17. What is a string in C?

A sequence of characters ending with \`'\\0'\`.

\`\`\`c
char name[] = "Sanjay";   /* 6 letters + 1 terminator = 7 bytes */
\`\`\`

\`printf("%s")\`, \`strlen()\`, \`strcpy()\`, and \`strcmp()\` rely on finding \`'\\0'\`. If it is missing they read beyond the buffer, causing undefined behavior.

---

### Q18. Why is \`gets()\` unsafe, and what should be used instead?

\`gets()\` has no way to know the buffer size, so it cannot prevent overflow. It was removed from the C standard.

\`\`\`c
char name[20];

if (fgets(name, sizeof(name), stdin) != NULL) {
    /* process input */
}
\`\`\`

\`fgets()\` takes the maximum number of characters to read.

---

### Q19. What is dynamic memory allocation?

Requesting memory from the heap at runtime.

- \`malloc()\` – allocate uninitialized memory.
- \`calloc()\` – allocate zeroed memory for multiple elements.
- \`realloc()\` – resize an allocated block.
- \`free()\` – release allocated memory.

\`\`\`c
int *numbers = malloc(5 * sizeof(*numbers));

if (numbers == NULL) {
    /* allocation failed */
}

free(numbers);
numbers = NULL;
\`\`\`

Useful when the size is unknown at compile time: user-sized arrays, linked lists, trees.

---

### Q20. What is the difference between \`malloc()\` and \`calloc()\`?

- **Parameters:** \`malloc\` takes total bytes; \`calloc\` takes count and element size.
- **Initialization:** \`malloc\` is uninitialized; \`calloc\` is zeroed.
- **Overflow check:** \`calloc\` is designed to check the count × size multiplication.

\`\`\`c
int *a = malloc(5 * sizeof(*a));    /* indeterminate values */
int *b = calloc(5, sizeof(*b));     /* all zero */
\`\`\`

Both can return \`NULL\`, so always check.

---

### 14.2 Part 1 Recap

You have now covered fundamentals, operators, pointers, strings, and the basics of dynamic memory. Continue with Part 2 for memory bugs, storage classes, structures, preprocessor, and advanced topics.`,
    quiz: [
      {
        q: "What is a dangling pointer?",
        options: ["A NULL pointer", "A pointer to invalid memory", "An uninitialized pointer", "A void pointer"],
        answer: 1,
        explanation: "It refers to memory that is no longer valid.",
      },
      {
        q: "What does calloc(5, sizeof(int)) return?",
        options: ["Uninitialized memory", "Zeroed memory for 5 ints", "A string", "NULL always"],
        answer: 1,
        explanation: "calloc allocates and zeroes memory.",
      },
      {
        q: "Is int always 4 bytes in C?",
        options: ["Yes", "No, it is implementation-dependent", "Only on 64-bit", "Only with gcc"],
        answer: 1,
        explanation: "The standard guarantees minimum ranges only.",
      },
      {
        q: "What does *(values + 1) equal?",
        options: ["values[0]", "values[1]", "&values[1]", "values + 1"],
        answer: 1,
        explanation: "values[i] is equivalent to *(values + i).",
      },
      {
        q: "Which is a valid way to write a modifiable string?",
        options: ['char *s = "Hi";', 'char s[] = "Hi";', 'const char *s = "Hi";', "All of them"],
        answer: 1,
        explanation: "Only the array form creates writable storage.",
      },
    ],
    drill: [
      "Answer Q1 to Q10 out loud without notes.",
      "Answer Q11 to Q20 out loud without notes.",
      "Write the realloc-safe pattern from memory.",
      "Explain pointers in 90 seconds.",
      "Mark confidence Low/Medium/High for each question.",
    ],
  },
  {
    id: "c-m15",
    number: 15,
    title: "Module 15: C Interview Questions – Part 2 (Q21–Q40)",
    emoji: "🏆",
    summary: "Module 15: C Interview Questions – Part 2 (Q21–Q40)",
    content: `## Module 15: C Interview Questions – Part 2 (Q21–Q40)

### 15.1 Overview

Part 2 covers the questions that separate candidates who memorized syntax from candidates who understand memory: \`realloc\`, leaks, stack versus heap, storage classes, structures, the preprocessor, undefined behavior, and how to talk about C on a resume.

---

### Q21. What is \`realloc()\` and why should a temporary pointer be used?

\`realloc()\` changes the size of a dynamically allocated block.

\`\`\`c
int *temp = realloc(values, new_count * sizeof(*values));

if (temp != NULL) {
    values = temp;
} else {
    /* values remains valid and must not be lost */
}
\`\`\`

**Do not write**

\`\`\`c
values = realloc(values, new_count * sizeof(*values));
\`\`\`

If it fails it returns \`NULL\`, and direct assignment overwrites the only pointer to the original block, causing a leak. \`realloc()\` may extend in place or allocate a new block, copy data, and free the old one.

---

### Q22. What is a memory leak?

Allocated memory that is no longer needed but never released, with the program having lost its pointer.

\`\`\`c
void process(void) {
    int *data = malloc(100 * sizeof(*data));
    if (data == NULL) return;

    /* use data */
    /* missing free(data) */
}
\`\`\`

Short programs may be cleaned up by the OS at exit, but servers, games, and embedded programs can run out of memory.

---

### Q23. What is use-after-free and double-free?

**Use-after-free**

\`\`\`c
free(ptr);
/* *ptr = 42;   undefined behavior */
\`\`\`

**Double-free**

\`\`\`c
free(ptr);
free(ptr);      /* undefined behavior */
\`\`\`

Both can lead to crashes, memory corruption, or security vulnerabilities.

---

### Q24. What is the difference between stack and heap memory?

**Stack**

- Local variables and function-call data.
- Managed automatically.
- Fast, limited size.
- Lifetime tied to scope.

**Heap**

- Dynamically allocated data.
- Managed manually (\`malloc\` / \`free\`).
- Flexible, larger, with overhead.
- Lifetime lasts until freed.

\`\`\`c
void example(void) {
    int local = 10;                              /* stack */
    int *dynamic = malloc(sizeof(*dynamic));     /* heap  */

    if (dynamic != NULL) {
        *dynamic = 20;
        free(dynamic);
    }
}
\`\`\`

---

### Q25. What are storage classes in C?

- **auto** – default for locals, usually omitted.
- **register** – historical request for a CPU register; modern compilers decide themselves.
- **static** – local: retains value between calls; file scope: restricts visibility to the source file.
- **extern** – declares an object or function defined in another file.

---

### Q26. What is the difference between scope, lifetime, and linkage?

- **Scope:** where an identifier can be used in the source.
- **Lifetime:** how long an object exists at runtime.
- **Linkage:** whether declarations refer to the same entity across scopes or files.

\`\`\`c
static int file_only_count;
\`\`\`

- Scope: to the end of the file.
- Lifetime: entire program.
- Linkage: internal.

---

### Q27. What is the difference between \`struct\` and \`union\`?

A struct allocates separate storage for each member. A union stores all members in the same memory.

\`\`\`c
struct Student { int id; float score; };
union Value { int integer; float decimal; };
\`\`\`

- **Memory:** separate versus shared.
- **Size:** about the sum plus padding versus about the largest member.
- **Valid members:** all versus usually only one at a time.

---

### Q28. What is structure padding?

Unused bytes inserted between members for CPU alignment.

\`\`\`c
struct Example {
    char flag;
    int count;
};
\`\`\`

\`sizeof(struct Example)\` may be 8, not 5. Order fields from largest to smallest alignment to reduce padding, and never depend on exact struct size unless you control the platform.

---

### Q29. What is a self-referential structure?

A structure containing a pointer to its own type.

\`\`\`c
typedef struct Node {
    int data;
    struct Node *next;
} Node;
\`\`\`

Used for linked lists, trees, graphs, and hash chains. A structure cannot contain an instance of itself (infinite size), but it can contain a pointer to itself.

---

### Q30. What is an enum, and why is it useful?

Named integral constants.

\`\`\`c
typedef enum {
    STATUS_PENDING,
    STATUS_ACTIVE,
    STATUS_COMPLETED
} Status;
\`\`\`

Benefits: readability, no magic numbers, clearer \`switch\` statements, grouped states.

---

### Q31. What is the C preprocessor?

A step that runs before compilation and processes directives beginning with \`#\`.

\`\`\`c
#include <stdio.h>
#define MAX_USERS 100

#ifdef DEBUG
    printf("Debug mode\\n");
#endif
\`\`\`

Tasks: file inclusion, macro expansion, conditional compilation, symbolic constants. It performs **text substitution** and does not understand C types.

---

### Q32. What is the difference between a macro and a function?

**Macro**

\`\`\`c
#define SQUARE(x) ((x) * (x))
\`\`\`

- Expanded by the preprocessor, no type checking.
- Can evaluate arguments multiple times.

**Function**

\`\`\`c
static inline int square(int x) { return x * x; }
\`\`\`

- Type-checked, evaluates arguments once, easier to debug.

Danger: \`SQUARE(i++)\` may increment \`i\` twice. Prefer functions unless a macro is clearly necessary.

---

### Q33. What are header guards, and why are they needed?

They prevent a header from being included more than once in a translation unit.

\`\`\`c
#ifndef USER_H
#define USER_H

typedef struct { int id; } User;

#endif
\`\`\`

Without guards, repeated inclusion causes redefinition errors. Headers should hold declarations, types, constants, and prototypes, not normal function or global definitions.

---

### Q34. What is recursion?

A function calling itself to solve a smaller version of the same problem.

\`\`\`c
int factorial(int n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
\`\`\`

Every recursive function needs a **base case** and a **recursive case** that moves toward it. Risks: stack overflow for deep recursion and overhead versus loops.

---

### Q35. What is a function pointer, and where is it used?

A pointer storing the address of a function.

\`\`\`c
int add(int a, int b) { return a + b; }

int (*operation)(int, int) = add;
int result = operation(2, 3);
\`\`\`

Used for callbacks, sorting comparators (\`qsort\`), event handlers, state machines, plug-ins, and dispatch tables.

---

### Q36. What is a \`void *\` pointer?

A generic pointer able to hold the address of any object type.

\`\`\`c
int number = 42;
void *data = &number;

printf("%d\\n", *(int *)data);
\`\`\`

It cannot be dereferenced directly; cast it first. \`malloc()\` returns \`void *\`, and in C you should not cast it unnecessarily.

---

### Q37. What is undefined behavior in C?

When the standard provides no required result.

\`\`\`c
int values[3] = {1, 2, 3};
printf("%d\\n", values[3]);   /* out of bounds */

int *ptr = NULL;
*ptr = 10;                   /* null dereference */

int x = INT_MAX;
x++;                         /* signed overflow */
\`\`\`

Dangerous because code may pass tests yet fail under optimization, on another compiler, or in production.

---

### Q38. What is a segmentation fault?

An OS-level error that often occurs when a program accesses memory it is not allowed to access.

Common causes: null or wild pointers, out-of-bounds access, writing to a string literal, using freed memory, infinite recursion.

It is one possible symptom of invalid code, usually rooted in undefined behavior.

---

### Q39. How do you safely allocate a dynamic array?

\`\`\`c
#include <stdint.h>
#include <stdlib.h>

int *allocate_int_array(size_t count) {
    if (count == 0 || count > SIZE_MAX / sizeof(int)) {
        return NULL;
    }

    return malloc(count * sizeof(int));
}
\`\`\`

**Usage**

\`\`\`c
int *values = allocate_int_array(100);

if (values == NULL) {
    fprintf(stderr, "Allocation failed.\\n");
    return 1;
}

/* use values */

free(values);
values = NULL;
\`\`\`

The function rejects zero (by policy), checks multiplication overflow, reports allocation failure, and leaves ownership clear: the caller must \`free()\`.

---

### Q40. How should you explain C on your resume in an interview?

**Weak answer**

"I know C."

**Strong answer**

"I use C for foundational programming and problem-solving. I understand arrays, strings, functions, structures, pointers, dynamic memory allocation, file handling, and basic compilation. I can explain stack versus heap memory, use \`malloc\`, \`calloc\`, \`realloc\`, and \`free\` safely, and I understand common issues such as buffer overflow, dangling pointers, memory leaks, and undefined behavior."

**If you built a project**

"I used C to build a student record manager with file storage. It used structures to represent records, functions to separate modules, file operations for persistence, and dynamic memory where the number of records was not known in advance."

This sounds credible because it connects concepts, practical work, and limitations.

---

### 15.2 Part 2 Recap

You can now explain memory layout, allocation, storage classes, structures, the preprocessor, and undefined behavior. Use the next module for rapid revision, common traps, resume levels, and project ideas.`,
    quiz: [
      {
        q: "Why use a temporary pointer with realloc?",
        options: ["Speed", "Avoid losing the original block on failure", "Required syntax", "Avoid padding"],
        answer: 1,
        explanation: "On failure realloc returns NULL and leaves the original block untouched.",
      },
      {
        q: "Which has internal linkage?",
        options: ["extern int x;", "static int x; at file scope", "int x; in main", "A macro"],
        answer: 1,
        explanation: "File-scope static gives internal linkage.",
      },
      {
        q: "What is a segmentation fault?",
        options: ["A compile error", "An OS error on invalid memory access", "A linker error", "A warning"],
        answer: 1,
        explanation: "It is usually a symptom of undefined behavior.",
      },
      {
        q: "What do you check before malloc(count * sizeof(int))?",
        options: ["count > SIZE_MAX / sizeof(int)", "count < 0", "Nothing", "count is even"],
        answer: 0,
        explanation: "Guard against multiplication overflow.",
      },
      {
        q: "What is a strong way to describe C on a resume?",
        options: ["I know C", "Concepts plus a project and limitations", "Only syntax", "Only keywords"],
        answer: 1,
        explanation: "Connect concepts, practical work and limitations.",
      },
    ],
    drill: [
      "Answer Q21 to Q30 aloud.",
      "Answer Q31 to Q40 aloud.",
      "Write allocate_int_array from memory.",
      "Prepare your 60-second C resume answer.",
      "Run a mock interview using this module.",
    ],
  },
  {
    id: "c-m16",
    number: 16,
    title: "Module 16: Quick Revision, Common Traps, Resume Checklist, and Projects",
    emoji: "🚀",
    summary: "Module 16: Quick Revision, Common Traps, Resume Checklist, and Projects",
    content: `## Module 16: Quick Revision, Common Traps, Resume Checklist, and Projects

### 16.1 Module Overview

This final module turns knowledge into proof. You will get a one-page revision sheet, the seven traps that fail most beginners, a resume checklist that tells you honestly what level of C you can claim, and project ideas you can build and defend.

---

### 16.2 Learning Map

\`\`\`text
C Fundamentals
   ↓
Data Types and Operators
   ↓
Control Flow and Functions
   ↓
Arrays and Strings
   ↓
Pointers
   ↓
Memory Layout and Dynamic Allocation
   ↓
Structures, Unions and Enums
   ↓
Storage Classes and Scope
   ↓
Preprocessor and Compilation
   ↓
File Handling
   ↓
Secure C and Common Bugs
   ↓
Interview Practice
\`\`\`

---

### 16.3 Quick Revision Sheet

**Core concepts**

- **Array** – contiguous collection of same-type elements.
- **String** – \`char\` array ending with \`'\\0'\`.
- **Pointer** – stores a memory address.
- **\`&value\`** – address of \`value\`.
- **\`*ptr\`** – value at the address stored in \`ptr\`.
- **\`NULL\`** – pointer intentionally pointing to no object.
- **\`malloc()\`** – allocates uninitialized dynamic memory.
- **\`calloc()\`** – allocates zero-initialized memory.
- **\`realloc()\`** – resizes an existing block (use a temporary pointer).
- **\`free()\`** – releases dynamic memory (never use or free it again).
- **static local** – keeps its value between calls.
- **static global** – restricts visibility to the same file.
- **\`extern\`** – refers to a definition in another file.
- **struct** – groups different data types.
- **union** – members share the same memory.
- **enum** – named integral constants.
- **\`const\`** – prevents modification through that name.
- **\`volatile\`** – value may change unexpectedly; not thread safety.
- **\`sizeof\`** – size in bytes as \`size_t\`.
- **\`fgets()\`** – bounded line input.
- **UB** – undefined behavior; never rely on the output.

**Allocation functions at a glance**

- \`malloc(size)\` – uninitialized; check for \`NULL\`.
- \`calloc(n, size)\` – zeroed; checks multiplication overflow.
- \`realloc(ptr, size)\` – new region unspecified; use a temporary pointer.
- \`free(ptr)\` – never use or free that pointer again.

**Array versus pointer**

- Array: fixed sequence, size known in its scope, cannot be reassigned.
- Pointer: variable holding an address, \`sizeof\` gives pointer size, can point elsewhere.

---

### 16.4 Common Trap 1: Array Index Out of Bounds

\`\`\`c
int values[3] = {1, 2, 3};

for (int i = 0; i <= 3; i++) {
    printf("%d\\n", values[i]);
}
\`\`\`

The largest valid index is 2. Use \`i < 3\`.

---

### 16.5 Common Trap 2: Forgetting the Null Terminator

\`\`\`c
char word[3] = {'C', 'a', 't'};
printf("%s\\n", word);              /* not a valid C string */
\`\`\`

**Correct**

\`\`\`c
char word[4] = {'C', 'a', 't', '\\0'};
/* or simply */
char word2[] = "Cat";
\`\`\`

---

### 16.6 Common Trap 3: \`sizeof\` After Passing an Array

\`\`\`c
void print_values(int values[]) {
    size_t length = sizeof(values) / sizeof(values[0]);   /* wrong */
}
\`\`\`

Inside the function, \`values\` is a pointer. Pass the length separately.

---

### 16.7 Common Trap 4: Unsafe \`realloc\`

\`\`\`c
data = realloc(data, new_size);   /* may lose the original pointer */
\`\`\`

**Correct**

\`\`\`c
int *temp = realloc(data, new_size);

if (temp != NULL) {
    data = temp;
}
\`\`\`

---

### 16.8 Common Trap 5: Modifying a String Literal

\`\`\`c
char *message = "Hello";
message[0] = 'h';          /* undefined behavior */
\`\`\`

**Correct**

\`\`\`c
char message[] = "Hello";
message[0] = 'h';
\`\`\`

---

### 16.9 Common Trap 6: Returning the Address of a Local Variable

\`\`\`c
int *get_value(void) {
    int value = 10;
    return &value;         /* value no longer exists */
}
\`\`\`

Return the value itself, or allocate on the heap and document ownership.

---

### 16.10 Common Trap 7: Using Uninitialized Variables

\`\`\`c
int total;
printf("%d\\n", total);     /* indeterminate */
\`\`\`

**Correct**

\`\`\`c
int total = 0;
\`\`\`

---

### 16.11 Can You Claim C on Your Resume?

**Basic level: write "C – Familiar"**

You can:

- Write variables, loops, conditions, functions, and arrays.
- Use basic input and output.
- Solve basic pattern and number problems.
- Explain the difference between \`=\` and \`==\`.

**Working level: write "C – Working knowledge"**

You can additionally:

- Work with strings safely.
- Use pointers and arrays.
- Create structures.
- Use file handling.
- Write modular programs using headers and source files.
- Explain stack versus heap.

**Resume-ready level: write "C – Proficient"**

You can additionally:

- Use \`malloc\`, \`calloc\`, \`realloc\`, and \`free\`.
- Explain memory leaks, dangling pointers, wild pointers, and double free.
- Explain preprocessing, compilation, assembly, and linking.
- Avoid common undefined behavior.
- Build and explain at least one meaningful project.
- Answer most questions in Modules 14 and 15 without memorized language.

**Interview-validated level**

Mark C as interview-validated only after you can:

- Score at least 70% in a concept quiz.
- Answer pointer and memory questions verbally.
- Complete a project-defense test.
- Solve 2–3 C programming tasks without major mistakes.
- Pass a C-focused mock interview.

---

### 16.12 Project Ideas

**Beginner**

- **Student Record Manager** – structures, files, functions, arrays.
- **Contact Book** – strings, structures, searching, files.
- **CLI To-Do App** – files, strings, command parsing.

**Intermediate**

- **Library Management System** – structures, file handling, menus, modular code.
- **Expense Tracker** – file storage, structures, dynamic arrays.
- **Banking System** – functions, structures, file handling, validation.

**Advanced**

- **Mini Shell Simulator** – processes, system calls, parsing.
- **Memory Allocator Simulator** – pointers, free lists, heap concepts.

---

### 16.13 Best First Project: Student Record Manager

**Features**

1. Add a student.
2. View all students.
3. Search by ID.
4. Update a record.
5. Delete a record.
6. Save records to a file.
7. Load records from a file.

**Concepts demonstrated**

- Structures
- Arrays or dynamic memory
- Functions
- Strings
- File handling
- Search algorithms
- Input validation
- Modular code organization

**Starter structure**

\`\`\`c
typedef struct {
    int id;
    char name[50];
    float percentage;
} Student;

void add_student(Student **list, size_t *count);
void view_students(const Student *list, size_t count);
int  find_student(const Student *list, size_t count, int id);
int  save_students(const char *path, const Student *list, size_t count);
int  load_students(const char *path, Student **list, size_t *count);
\`\`\`

**Resume bullet example**

Built a C-based Student Record Manager using structures, modular functions, and file handling to add, search, update, delete, and persist student records.

---

### 16.14 Final Study Plan

1. Read Modules 1–6 and write every example yourself.
2. Read Modules 7–9 and fix all compiler warnings in your code.
3. Read Modules 10–13 and test your programs with AddressSanitizer.
4. Answer Modules 14–15 aloud, without notes.
5. Build the Student Record Manager.
6. Run a mock interview with a friend using Modules 14 and 15.

---

### 16.15 Module Recap

In this module, you learned:

- A one-page revision sheet for all key concepts.
- The seven most common traps and how to avoid them.
- How to honestly describe your C level on a resume.
- Project ideas, and a complete plan for your first project.

Congratulations. You now have the knowledge that separates someone who has typed C from someone who understands how programs work.`,
    quiz: [
      {
        q: "What is the largest valid index of int v[3]?",
        options: ["3", "2", "1", "0"],
        answer: 1,
        explanation: "Indexes run from 0 to size - 1.",
      },
      {
        q: "What does a char array need to be a valid string?",
        options: ["A newline", "A null terminator", "A length byte", "Nothing"],
        answer: 1,
        explanation: "A string ends with '\\0'.",
      },
      {
        q: "Which label fits someone who can use malloc, free and explain UB?",
        options: ["Familiar", "Working knowledge", "Proficient", "Beginner"],
        answer: 2,
        explanation: "The Resume-ready level is Proficient.",
      },
      {
        q: "Which is the recommended first project?",
        options: ["Mini Shell", "Student Record Manager", "Memory Allocator", "Compiler"],
        answer: 1,
        explanation: "It covers structures, files, functions and validation.",
      },
      {
        q: "What should you do with every compiler warning?",
        options: ["Ignore", "Treat as a potential bug", "Suppress", "Disable"],
        answer: 1,
        explanation: "Warnings often point at real bugs.",
      },
    ],
    drill: [
      "Write the quick revision sheet from memory.",
      "Reproduce all seven traps and their fixes.",
      "Decide your honest resume level.",
      "Build the Student Record Manager.",
      "Run a full mock interview.",
    ],
  },
];


// Keep original IDs: existing completion and drill keys remain valid.
export const cLearningModules = cCourseModules.filter(m => m.number !== 14 && m.number !== 15).map(m => m.number === 16 ? {
  ...m, number: 14,
  title: m.title.replace("Module 16", "Module 14"),
  summary: m.summary.replace("Module 16", "Module 14"),
  content: m.content.replace(/Module 16/g, "Module 14").replace(/^(### )16\./gm, (_, heading: string) => `${heading}14.`),
} : m);

export const cQaParts = cCourseModules.filter(m => m.number === 14 || m.number === 15).map(module => {
  const boundaries = [...module.content.matchAll(/^### Q(\d+)\. (.+)$/gm)];
  const recapStart = module.content.search(/^### (?:14|15)\.2 /m);
  const questions = boundaries.map((match, index) => {
    const start = match.index ?? 0;
    const end = boundaries[index + 1]?.index ?? (recapStart < 0 ? module.content.length : recapStart);
    return { id: `c-q${match[1]}`, number: Number(match[1]), title: match[2], content: module.content.slice(start, end), partId: module.id };
  });
  return { module, intro: module.content.slice(0, boundaries[0]?.index ?? 0), recap: recapStart < 0 ? "" : module.content.slice(recapStart), questions };
});

export const cInterviewQuestions = cQaParts.flatMap(part => part.questions);
// Catalog representation; the C workspace also retains quizzes and drills above.
export const cCourse = {
  slug: "c", name: "C", category: "Programming languages",
  modules: cLearningModules.map(({number,title,summary,content}) => ({number,title,summary,content})),
  questions: cInterviewQuestions.map(({number,title,content}) => ({number,question:title,answer:content})),
};
