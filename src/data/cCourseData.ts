import type { CourseModule } from "./courseModuleTypes";

export const cCourseModules: CourseModule[] = [
  {
    id: "c-m1",
    number: 1,
    title: "Module 1 \u2013 Introduction to C, Syntax, Variables, and Output",
    emoji: "\u2699\ufe0f",
    summary: "Module 1 \u2013 Introduction to C, Syntax, Variables, and Output",
    content: `## Module 1 – Introduction to C, Syntax, Variables, and Output

### 1.1 What is C?
**Definition**
C is a general-purpose, procedural programming language used for system programming, embedded systems, operating systems, and performance-critical applications.
Why C matters:
It is fast and efficient.
It gives direct control over memory.
It is the foundation for many modern languages.
It is widely used in embedded and low-level programming.

### 1.2 First C Program
**Code**
\`\`\`c
#include <stdio.h>

int main(void) {
  printf("Hello World!\\n");
  return 0;
}
\`\`\`

**Explanation**
#include <stdio.h> includes the standard input/output library.
int main(void) is the entry point of the program.
printf() prints output to the screen.
return 0; indicates successful program execution.
**Compile and Run**
\`\`\`bash
gcc hello.c -o hello
./hello
\`\`\`

**Output**
\`\`\`c
Hello World!
\`\`\`

### 1.3 Structure of a C Program
A typical C program has these parts:
Preprocessor directives
Main function
Variable declarations
Statements
Return statement
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int num = 5;
    printf("%d\\n", num);
    return 0;
}
\`\`\`

### 1.4 Variables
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
myNum is initialized immediately.
myNum2 is declared first and assigned later.
myNum3 is updated after initial assignment.

### 1.5 Constants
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

### 1.6 Comments
**Definition**
Comments are notes in the source code that are ignored by the compiler.
Single-line comment
\`\`\`c
// this is a comment
printf("Hello World!"); // comment at the end of a line
\`\`\`

Multi-line comment
\`\`\`c
/* Multi-line comment,
   print Hello World!
   to the screen, it's awesome */
\`\`\`

### 1.7 Printing Text
**Example**
\`\`\`c
printf("I am learning C.");
\`\`\`

Print variables
\`\`\`c
int testInteger = 5;
printf("Number = %d", testInteger);
\`\`\`

Common format specifiers
%d for integers
%f for float
%c for character
%s for string
%lf for double

### 1.8 Data Types
**Definition**
Data types tell the compiler what kind of data a variable can store and how much memory it needs.
Basic types
char
short
int
long
float
double
void
**Example**
\`\`\`c
int myNum = 5;
float myFloatNum = 5.99;
char myLetter = 'D';
double myDouble = 3.2325467;

printf("%d\\n", myNum);
printf("%f\\n", myFloatNum);
printf("%c\\n", myLetter);
printf("%lf\\n", myDouble);
\`\`\`

### 1.9 Number Systems
C can store numbers in different bases.
Binary
\`\`\`c
short a = 0b1010110;
\`\`\`

Octal
\`\`\`c
int b = 02713;
\`\`\`

Hexadecimal
\`\`\`c
long c = 0X1DAB83;
\`\`\`

Print in different formats
\`\`\`c
printf("a=%ho, b=%o, c=%lo\\n", a, b, c);
printf("a=%hd, b=%d, c=%ld\\n", a, b, c);
printf("a=%hx, b=%x, c=%lx\\n", a, b, c);
printf("a=%hX, b=%X, c=%lX\\n", a, b, c);
\`\`\`

### 1.10 Formatting Output
**Example**
\`\`\`c
int a1 = 20, a2 = 345, a3 = 700;
int b1 = 56720, b2 = 9999, b3 = 20098;

printf("%-9d %-9d %-9d\\n", a1, a2, a3);
printf("%-9d %-9d %-9d\\n", b1, b2, b3);
\`\`\`

**Explanation**
%d prints decimal integers.
9 means minimum width 9.
- means left alignment.

### 1.11 Best Practices
Use meaningful variable names.
Use constants for fixed values.
Format code properly.
Keep comments short and useful.
Prefer clear, readable output formatting.

### 1.12 Practice Exercises
Write a program to print your name.
Write a program to store and print your age.
Declare three variables and print their sum.
Print a float and a double using correct format specifiers.
Try printing a number in decimal, octal, and hex form.`,
    quiz: [
      {
            "q": "Which statement best describes Module 1 \u2013 Introduction to C, Syntax, Variables, and Output?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 1 \u2013 Introduction to C, Syntax, Variables, and Output."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 1 \u2013 Introduction to C, Syntax, Variables, and Output) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m2",
    number: 2,
    title: "Module 1 Recap",
    emoji: "\ud83d\udd01",
    summary: "Module 1 Recap",
    content: `## Module 1 Recap

In this module, you learned:
What C is
How a C program is structured
How to compile and run a program
Variables, constants, comments, and output
Data types and format specifiers
Different number systems
Absolutely — here is Module 2: Operators, Conditions, and Loops in the same detailed coursebook style, with expanded explanations, syntax, examples, and practice ideas.`,
    quiz: [
      {
            "q": "Which statement best describes Module 1 Recap?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 1 Recap."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 1 Recap) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m3",
    number: 3,
    title: "Module 2: Operators, Conditions, and Loops",
    emoji: "\ud83e\uddf5",
    summary: "Module 2: Operators, Conditions, and Loops",
    content: `## Module 2: Operators, Conditions, and Loops

### 2.1 Module Overview
This module teaches how a C program makes decisions and repeats actions. You will learn operators for calculations and comparisons, conditional statements for decision-making, and loops for repetition. These are some of the most important building blocks in C programming.mite+1
By the end of this module, you should be able to:
Use arithmetic, assignment, comparison, logical, and bitwise operators.
Write if, if-else, else if, switch, and ternary expressions.
Build loops using while, do-while, and for.
Control loop flow using break and continue.
Solve basic programming problems using conditions and loops.

### 2.2 Operators in C
2.2.1 What is an Operator?
**Definition**
An operator is a symbol that tells the compiler to perform an operation on one or more values. The values being operated on are called operands.
Examples:
+ adds two numbers.
== compares two values.
&& checks whether two conditions are both true.
Operators make programs more powerful because they let you calculate, compare, and control logic.scribd+1

### 2.3 Arithmetic Operators
Arithmetic operators are used for mathematical calculations.
Common Arithmetic Operators
+ addition
- subtraction
* multiplication
/ division
% modulus
++ increment
-- decrement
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

**Explanation**
x + y adds two integers.
The result is stored in sum.
printf("%d\\n", sum); prints the result.
More examples
\`\`\`c
int myNum = 100 + 50;   // 150
int sum1 = 100 + 50;    // 150
int sum2 = sum1 + 250;  // 400
int sum3 = sum2 + sum2;  // 800
\`\`\`

Important note
Integer division removes the decimal part.
Example: 5 / 2 gives 2, not 2.5.

### 2.4 Assignment Operators
Assignment operators are used to assign values to variables.
Common Assignment Operators
= assign
+= add and assign
-= subtract and assign
*= multiply and assign
/= divide and assign
%= remainder and assign
&=, |=, ^=, >>=, <<= bitwise assignment operators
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
x += 3 changes x from 5 to 8.
x *= 2 changes x from 8 to 16.

### 2.5 Comparison Operators
Comparison operators compare two values and return either true or false. In C, false is usually 0 and true is 1.
Common Comparison Operators
== equal to
!= not equal to
> greater than
< less than
>= greater than or equal to
<= less than or equal to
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

**Explanation**
x > y is true because 5 is greater than 3.
x == y is false because 5 is not equal to 3.
Comparison operators are used heavily inside if statements and loops.purdue+1

### 2.6 Logical Operators
Logical operators combine or modify conditions.
Common Logical Operators
&& and
|| or
! not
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
&& returns true only if both conditions are true.
|| returns true if at least one condition is true.
! reverses the result.
Logical operators help build more precise decisions.jetchan204.github+1

### 2.7 Bitwise Operators
Bitwise operators work directly on binary bits.
Common Bitwise Operators
& bitwise AND
| bitwise OR
^ bitwise XOR
~ bitwise NOT
<< left shift
>> right shift
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    unsigned int a = 60;
    unsigned int b = 13;
    int c;

    c = a & b;
    printf("Line 1 - value of c is %d\\n", c);

    c = a | b;
    printf("Line 2 - value of c is %d\\n", c);

    c = a ^ b;
    printf("Line 3 - value of c is %d\\n", c);

    c = a << 2;
    printf("Line 4 - value of c is %d\\n", c);

    c = a >> 2;
    printf("Line 5 - value of c is %d\\n", c);

    return 0;
}
\`\`\`

**Explanation**
Bitwise operators are often used in:
embedded systems
device drivers
low-level performance work
flags and masks
For beginners, it is enough to understand that these operators work on binary digits, not normal decimal values.

### 2.8 Operator Precedence
**Definition**
Operator precedence decides which operation happens first when multiple operators appear in one expression.
**Example**
\`\`\`c
int result = 5 + 3 * 2;
\`\`\`

Here:
Multiplication happens before addition.
So the result is 11, not 16.
Use parentheses
To make code clear, use parentheses:
\`\`\`c
int result = (5 + 3) * 2;
\`\`\`

This gives 16.

### 2.9 Conditions in C
2.9.1 What is a Condition?
A condition is an expression that evaluates to true or false. Conditions are used in decision-making and looping.
**Example**
\`\`\`c
int age = 20;
if (age > 18) {
    printf("Adult");
}
\`\`\`

If the condition is true, the code block runs.

### 2.10 if Statement
**Definition**
The if statement executes a block of code only when a condition is true.cornell+1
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
If time < 18 is true, the message is printed.
If false, nothing happens.

### 2.11 if-else Statement
**Definition**
if-else gives two paths: one for true, one for false.mite+1
**Example**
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

**Explanation**
Since 20 is not less than 18, the else block runs.

### 2.12 else if Ladder
**Definition**
else if is used when you need to test multiple conditions in sequence. Only the first true condition is executed.jetchan204.github
**Example**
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

**Explanation**
If time is less than 10, morning message prints.
Otherwise, if time is less than 20, day message prints.
Otherwise, evening message prints.

### 2.13 Nested if
A nested if is an if inside another if.
**Example**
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

**Explanation**
First the outer condition is checked.
Then the inner condition is checked only if the outer one is true.

### 2.14 Ternary Operator
**Definition**
The ternary operator is a short form of if-else.
**Syntax**
\`\`\`c
condition ? expression1 : expression2;
\`\`\`

**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int age = 20;

    (age > 19) ? printf("Adult") : printf("Teenager");
    return 0;
}
\`\`\`

**Explanation**
If the condition is true, the first expression runs.
Otherwise, the second expression runs.
Use ternary for short decisions only. For longer logic, if-else is clearer.

### 2.15 Switch Statement
**Definition**
A switch statement tests one expression against multiple possible values.mite+1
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
switch compares the value of day.
If day == 4, it prints Thursday.
break stops execution after the matched case.
default runs if no case matches.

### 2.16 Why break Matters in switch
If you forget break, execution continues into the next case.
**Example**
\`\`\`c
switch (day) {
    case 1:
        printf("Mon");
        break;
    case 2:
        printf("Tue");
        break;
}
\`\`\`

Always use break unless you intentionally want fall-through behavior.

### 2.17 While Loop
**Definition**
A while loop repeats a block of code while a condition remains true. It checks the condition before every iteration.cornell+1
**Syntax**
\`\`\`c
while (condition) {
    // code
}
\`\`\`

**Example**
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

**Explanation**
The loop starts with i = 0.
As long as i < 5, the body runs.
i++ prevents an infinite loop.

### 2.18 Do-While Loop
**Definition**
A do-while loop runs the body first and checks the condition afterward. So it executes at least once.jetchan204.github+1
**Syntax**
\`\`\`c
do {
    // code
} while (condition);
\`\`\`

**Example**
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

**Explanation**
The body runs once before testing the condition.
This is useful when you want the code to execute at least one time, such as menus.

### 2.19 For Loop
**Definition**
A for loop is used when you know how many times you want the code to repeat. It combines initialization, condition, and update in one line.cornell+1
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
int i = 0 initializes the counter.
i < 5 is the loop condition.
i++ updates the counter after each iteration.

### 2.20 Break Statement
**Definition**
break exits the nearest loop immediately.
**Example**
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
0
1
2
3
The loop stops when i == 4.

### 2.21 Continue Statement
**Definition**
continue skips the current iteration and moves to the next one.
**Example**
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

**Explanation**
When i == 4, the loop skips printing that value.
All other values are printed.

### 2.22 While Loop with Break
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int i = 0;

    while (i < 10) {
        if (i == 4) {
            break;
        }
        printf("%d\\n", i);
        i++;
    }

    return 0;
}
\`\`\`

### 2.23 While Loop with Continue
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int i = 0;

    while (i < 10) {
        i++;

        if (i == 4) {
            continue;
        }

        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

**Explanation**
The increment must happen before continue, otherwise the loop may repeat forever.

### 2.24 Infinite Loops
An infinite loop runs forever unless stopped by break or program exit.
Examples
\`\`\`c
while (1) {
    printf("infinite loop");
}
c
for (;;) {
    printf("infinite loop");
}
\`\`\`

Use infinite loops only when needed, such as for servers, menus, or waiting systems.

### 2.25 Best Practices for Conditions and Loops
Use braces even for single-line blocks.
Keep conditions readable.
Avoid deep nesting when possible.
Always ensure loop variables update correctly.
Use switch for many fixed values.
Use if-else for ranges and complex logic.
Prefer for when the number of repetitions is known.
Prefer while when the stop condition depends on runtime input.

### 2.26 Worked Examples
Example 1: Even or odd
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

Example 2: Grade checker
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

Example 3: Print numbers 1 to 5
\`\`\`c
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 5; i++) {
        printf("%d\\n", i);
    }

    return 0;
}
\`\`\`

### 2.27 Practice Exercises
Write a program that checks whether a number is positive, negative, or zero.
Write a program that prints the first 10 natural numbers using a for loop.
Write a program that prints only even numbers from 1 to 20.
Write a menu program using do-while.
Write a program that uses switch to print the name of a day.
Write a program that stops when the user enters 0.

### 2.28 Module Recap
In this module, you learned how to:
Use operators for calculation and logic.
Write conditions with if, else if, else, switch, and ternary expressions.
Repeat actions with while, do-while, and for.
Control loops using break and continue.
Build the logic that makes C programs interactive and decision-driven.
This module is one of the core foundations of C programming and prepares you for arrays, functions, and pointers in the next modules.`,
    quiz: [
      {
            "q": "Which statement best describes Module 2: Operators, Conditions, and Loops?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 2: Operators, Conditions, and Loops."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 2: Operators, Conditions, and Loops) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m4",
    number: 4,
    title: "Module 3: Arrays, Strings, and Enumerations",
    emoji: "\ud83e\uddee",
    summary: "Module 3: Arrays, Strings, and Enumerations",
    content: `## Module 3: Arrays, Strings, and Enumerations

### 3.1 Module Overview
This module teaches how to store and work with multiple values in C. You will learn arrays for lists of data, strings for text, and enumerations for named constants. These topics are essential for writing useful programs that handle collections of information.
By the end of this module, you should be able to:
Create and use arrays.
Access and modify array elements.
Loop through arrays.
Work with strings in C using character arrays.
Understand string literals and character pointers.
Use enum to define meaningful constant values.

### 3.2 Arrays in C
3.2.1 What is an Array?
**Definition**
An array is a collection of values of the same data type stored in consecutive memory locations. Instead of creating many separate variables, you can store many values in one array and access them using an index.
Example use cases:
marks of students
temperatures for a week
list of prices
menu options

### 3.3 Declaring Arrays
**Syntax**
\`\`\`c
data_type array_name[size];
\`\`\`

**Example**
\`\`\`c
int myNumbers[4];
\`\`\`

This creates an array of 4 integers.
**Explanation**
myNumbers is the array name.
[4] means the array can hold 4 values.
Indexes start at 0, so the valid positions are 0, 1, 2, and 3.

### 3.4 Initializing Arrays
**Example**
\`\`\`c
int myNumbers[] = {25, 50, 75, 100};
\`\`\`

**Explanation**
The compiler determines the size automatically from the number of values.
This array has 4 elements.
Accessing an element
\`\`\`c
printf("%d", myNumbers[0]);
\`\`\`

**Output**
\`\`\`c
25
\`\`\`

### 3.5 Modifying Array Elements
**Example**
\`\`\`c
int myNumbers[] = {25, 50, 75, 100};
myNumbers[0] = 33;

printf("%d", myNumbers[0]);
\`\`\`

**Output**
\`\`\`c
33
\`\`\`

**Explanation**
myNumbers[0] originally holds 25.
It is replaced by 33.

### 3.6 Looping Through an Array
**Example**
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

**Explanation**
The loop starts at index 0.
It continues until the last valid index.
Each element is printed one by one.
**Output**
\`\`\`c
25
50
75
100
\`\`\`

### 3.7 Array Size and Indexing
Important rules
The first element is at index 0.
The last element is at index size - 1.
Accessing outside the array bounds causes undefined behavior.
**Example**
If an array has 4 elements:
valid indexes: 0, 1, 2, 3
invalid index: 4

### 3.8 Partial Initialization
If fewer values are provided than the size of the array, the remaining elements become 0.
**Example**
\`\`\`c
int numbers[5] = {10, 20};
\`\`\`

Memory layout
numbers[0] = 10
numbers[1] = 20
numbers[2] = 0
numbers[3] = 0
numbers[4] = 0
This is useful when you want to initialize only part of an array.

### 3.9 Common Array Example
Example: Store student marks
\`\`\`c
#include <stdio.h>

int main(void) {
    int marks[5] = {92, 85, 78, 88, 95};

    printf("First mark = %d\\n", marks[0]);
    printf("Last mark = %d\\n", marks[4]);

    return 0;
}
\`\`\`

### 3.10 Arrays and Memory
Arrays are stored in a continuous block of memory.
Why this matters
Fast access by index.
Efficient memory layout.
Easy to loop over.
In memory, each array element sits right after the previous one.

### 3.11 Strings in C
3.11.1 What is a String?
**Definition**
In C, a string is an array of characters ending with a special null character '\\0'. C does not have a built-in string type like some other languages.
**Example**
\`\`\`c
char greetings[] = "Hello World!";
\`\`\`

This is a string because the compiler automatically adds the null terminator.

### 3.12 Printing Strings
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    char greetings[] = "Hello World!";
    printf("%s", greetings);
    return 0;
}
\`\`\`

**Output**
\`\`\`c
Hello World!
\`\`\`

**Explanation**
%s is the format specifier used for strings.
greetings is a character array.

### 3.13 Accessing Characters in a String
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    char greetings[] = "Hello World!";
    printf("%c", greetings[0]);
    return 0;
}
\`\`\`

**Output**
\`\`\`c
H
\`\`\`

**Explanation**
Strings are arrays, so you can access each character using an index.
greetings[0] is the first character.

### 3.14 Modifying Strings
**Example**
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
\`\`\`c
Jello World!
\`\`\`

**Explanation**
Character arrays can be changed.
The first letter is replaced from H to J.

### 3.15 Creating Strings Manually
You can also build a string using a character array and the null terminator.
**Example**
\`\`\`c
char greetings[] = {'H', 'e', 'l', 'l', '\\0'};
printf("%s", greetings);
\`\`\`

**Output**
\`\`\`c
\`\`\`

Hell
**Explanation**
'\\0' marks the end of the string.
Without it, %s would keep reading memory until it found a null byte.

### 3.16 String Literals and Character Pointers
**Example**
\`\`\`c
char *greetings = "Hello";
printf("%s", greetings);
\`\`\`

**Output**
\`\`\`c
\`\`\`

Hello
Important note
String literals are usually stored in read-only memory. Modifying them can cause undefined behavior.
Rule
Use char[] if you want to modify the string.
Use char * for read-only string literals.

### 3.17 Difference Between Array Strings and Pointer Strings
Character array
\`\`\`c
char name[] = "Sanjay";
name[0] = 's';
\`\`\`

Pointer to string literal
\`\`\`c
char *name = "Sanjay";
// modifying name[0] is unsafe
\`\`\`

Summary
Arrays are mutable.
String literals through pointers should be treated as immutable.

### 3.18 String Input in C
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    char firstName[30];

    printf("Enter your name: \\n");
    scanf("%s", firstName);

    printf("Hello %s.", firstName);
    return 0;
}
\`\`\`

**Explanation**
firstName can store up to 29 characters plus '\\0'.
scanf("%s", firstName); reads a word until space.
Important note
scanf("%s", ...) stops at the first space, so it is not suitable for full names with spaces.

### 3.19 Strings with Spaces
If you want to read a full line with spaces, use other input methods such as fgets().
**Example**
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

This is safer for sentence-like input.

### 3.20 Common String Operations
C string handling often uses functions from <string.h> such as:
strlen() for string length
strcpy() to copy strings
strcmp() to compare strings
strcat() to concatenate strings
**Example**
\`\`\`c
#include <stdio.h>
#include <string.h>

int main(void) {
    char a[20] = "Hello";
    char b[] = "World";

    strcat(a, b);
    printf("%s", a);
    return 0;
}
\`\`\`

**Output**
\`\`\`c
\`\`\`

HelloWorld

### 3.21 Enumerations
3.21.1 What is an Enumeration?
**Definition**
An enumeration, or enum, is a user-defined type that assigns names to integer constants. It makes code more readable and easier to maintain.
**Example**
\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };
\`\`\`

**Explanation**
Mon = 1
Tues = 2
Wed = 3
and so on

### 3.22 Declaring Enum Variables
**Example**
\`\`\`c
enum week a, b, c;
\`\`\`

You can also declare them together:
\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun } a, b, c;
\`\`\`

### 3.23 Assigning Enum Values
**Example**
\`\`\`c
enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };
enum week a = Mon, b = Wed, c = Sat;
\`\`\`

**Explanation**
a stores Mon
b stores Wed
c stores Sat
Enums make code much clearer than using raw numbers like 1, 3, or 6.

### 3.24 Enum in a Switch Statement
**Example**
\`\`\`c
#include <stdio.h>

enum week { Mon = 1, Tues, Wed, Thurs, Fri, Sat, Sun };

int main(void) {
    enum week day;

    scanf("%d", &day);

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

**Explanation**
The user enters a number.
The switch prints the corresponding weekday name.

### 3.25 Why Use Enums?
Enums are useful when:
a variable can only take a few known values
you want code to be more readable
you want to avoid magic numbers
Examples:
days of the week
menu choices
status codes
game states

### 3.26 Arrays vs Strings vs Enums
Arrays
Used to store multiple values of the same type.
Strings
Used to store text as character arrays.
Enums
Used to define named integer constants.
Simple comparison
Array = list of values.
String = array of characters.
Enum = set of named constants.

### 3.27 Step-by-Step Example Program
Example: Store and print marks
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
Creates an integer array.
Loops through each element.
Prints the index and value.

### 3.28 Practice Exercises
Create an array of 5 integers and print all values.
Modify the first and last elements of an array.
Write a program to read a name and print it.
Read a full sentence using fgets().
Create an enum for months of the year.
Use an enum in a switch statement.
Print the length of a string using strlen().

### 3.29 Module Recap
In this module, you learned:
How arrays store multiple values.
How to access and modify array elements.
How to loop through arrays.
How strings work in C using character arrays.
How to create, print, and modify strings.
How enumerations improve readability with named constants.
This module prepares you for the next topics: functions, scope, and recursion.
Absolutely — here is Module 4: Functions, Scope, and Recursion in the same detailed coursebook style.`,
    quiz: [
      {
            "q": "Which statement best describes Module 3: Arrays, Strings, and Enumerations?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 3: Arrays, Strings, and Enumerations."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 3: Arrays, Strings, and Enumerations) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m5",
    number: 5,
    title: "Module 4: Functions, Scope, and Recursion",
    emoji: "\ud83d\udccd",
    summary: "Module 4: Functions, Scope, and Recursion",
    content: `## Module 4: Functions, Scope, and Recursion

### 4.1 Module Overview
This module explains how to organize C programs into reusable blocks of code using functions, how variables behave inside different parts of a program through scope, and how recursion works when a function calls itself. These are essential ideas for writing clean, modular, and efficient C programs.
By the end of this module, you should be able to:
Define and call functions.
Pass parameters to functions.
Return values from functions.
Understand function declaration and definition.
Use recursion for repeated self-referential logic.
Understand variable scope and lifetime.
Use basic mathematical functions from standard libraries.

### 4.2 What is a Function?
**Definition**
A function is a named block of code that performs a specific task. It helps break a program into smaller, reusable parts.
Why functions are useful
They reduce repeated code.
They make programs easier to read.
They make debugging easier.
They allow reuse of logic in multiple places.
Simple idea
Instead of writing the same code many times, you write it once in a function and call it whenever needed.

### 4.3 Function Declaration and Definition
A function in C usually has two parts:
Declaration — tells the compiler the function’s name, return type, and parameters.
Definition — contains the actual body of the function.
**Example**
\`\`\`c
#include <stdio.h>

// function declaration
void myFunction();

int main(void) {
    myFunction(); // function call
    return 0;
}

// function definition
void myFunction() {
    printf("Good evening!");
}
\`\`\`

**Explanation**
void myFunction(); tells the compiler that a function named myFunction exists.
main() calls myFunction().
The function definition contains the actual code that runs.

### 4.4 Calling a Function
**Example**
\`\`\`c
#include <stdio.h>

void myFunction() {
    printf("Good evening!\\n");
}

int main(void) {
    myFunction();
    myFunction();
    return 0;
}
\`\`\`

**Explanation**
The same function can be called many times.
Each call executes the same code again.
**Output**
\`\`\`c
Good evening!
Good evening!
\`\`\`

### 4.5 Function Parameters
**Definition**
Parameters are values passed into a function so it can work with input data.
**Example**
\`\`\`c
#include <stdio.h>

void myFunction(char name[]) {
    printf("Hello %s\\n", name);
}

int main(void) {
    myFunction("Liam");
    myFunction("Jenny");
    return 0;
}
\`\`\`

**Explanation**
char name[] is a parameter.
The function receives different names on each call.
This allows the same function to work with different inputs.
**Output**
\`\`\`c
\`\`\`

Hello Liam
Hello Jenny

### 4.6 Multiple Parameters
A function can take more than one parameter.
**Example**
\`\`\`c
#include <stdio.h>

void myFunction(char name[], int age) {
    printf("Hi %s, you are %d years old.\\n", name, age);
}

int main(void) {
    myFunction("Liam", 3);
    myFunction("Jenny", 14);
    return 0;
}
\`\`\`

**Explanation**
The first parameter is a string.
The second parameter is an integer.
Both values are used inside the function.
**Output**
\`\`\`c
\`\`\`

Hi Liam, you are 3 years old.
Hi Jenny, you are 14 years old.

### 4.7 Return Values
**Definition**
A function may send a value back to the place where it was called. This value is called the return value.
**Example**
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

**Explanation**
The function returns an integer.
return 5 + x; gives a value back to main().
If x = 3, the result is 8.

### 4.8 Two Parameters and Return
**Example**
\`\`\`c
#include <stdio.h>

int myFunction(int x, int y) {
    return x + y;
}

int main(void) {
    printf("Result: %d", myFunction(5, 3));

    int result = myFunction(5, 3);
    printf("Result = %d", result);

    return 0;
}
\`\`\`

**Explanation**
The function takes two integers.
It returns their sum.
The return value can be printed directly or stored in a variable.

### 4.9 Function Prototypes
A function prototype is another name for a function declaration.
**Example**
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

Why prototypes are useful
They allow the compiler to know about a function before its definition appears.
They help organize code across multiple files.

### 4.10 Function Types
1. Function with no parameters and no return value
\`\`\`c
void greet() {
    printf("Hello!\\n");
}
2. Function with parameters and no return value
c
void greet(char name[]) {
    printf("Hello %s\\n", name);
}
3. Function with parameters and return value
c
int add(int a, int b) {
    return a + b;
}
4. Function with no parameters but return value
c
int getNumber() {
    return 10;
}
\`\`\`

### 4.11 Scope of Variables
**Definition**
Scope is the region of a program where a variable can be used.
Types of scope in C
Local scope
Global scope
Function scope
Block scope

### 4.12 Local Variables
Local variables are declared inside a function or block and can only be used there.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 10;
    printf("%d\\n", x);
    return 0;
}
\`\`\`

**Explanation**
x exists only inside main().
It cannot be used outside that function.

### 4.13 Global Variables
Global variables are declared outside all functions and can be used by multiple functions.
**Example**
\`\`\`c
#include <stdio.h>

int x = 20;  // global variable

void myFunction() {
    printf("%d\\n", x);
}

int main(void) {
    myFunction();
    return 0;
}
\`\`\`

**Explanation**
x is accessible inside myFunction() and main().
Global variables should be used carefully because too many globals can make code harder to manage.

### 4.14 Block Scope
A variable declared inside a block {} exists only within that block.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int x = 10;

    if (x > 5) {
        int y = 20;
        printf("%d\\n", y);
    }

    return 0;
}
\`\`\`

**Explanation**
y exists only inside the if block.
You cannot use y outside that block.

### 4.15 Function Scope
Labels and some identifiers are limited to the function where they are declared. The exact use of scope is important to avoid naming conflicts and accidental overwriting of values.

### 4.16 Variable Lifetime
**Definition**
Lifetime is the period during which a variable exists in memory.
Local variables
Created when the function is entered.
Destroyed when the function ends.
Global variables
Exist for the entire runtime of the program.
Understanding lifetime helps explain why local values disappear after a function ends.

### 4.17 Why Scope Matters
Scope helps:
prevent naming conflicts
reduce accidental modification
keep programs organized
make debugging easier
A variable should usually be declared in the smallest scope possible.

### 4.18 Recursive Functions
**Definition**
Recursion is a technique where a function calls itself to solve a smaller version of the same problem.
Recursion always needs:
a base case to stop recursion
a recursive case to continue it

### 4.19 Recursive Example: Sum of Numbers
**Example**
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

**Explanation**
sum(10) calls sum(9), then sum(8), and so on.
The recursion stops when k becomes 0.
Then values return back up the call chain.
**Output**
\`\`\`c
55
\`\`\`

Because:
10 + 9 + 8 + ... + 1 = 55

### 4.20 How Recursion Works
Think of recursion as a smaller problem calling itself until it reaches a stopping point.
Example idea
To compute sum(4):
sum(4) = 4 + sum(3)
sum(3) = 3 + sum(2)
sum(2) = 2 + sum(1)
sum(1) = 1 + sum(0)
sum(0) = 0
Then results return:
sum(1) = 1
sum(2) = 3
sum(3) = 6
sum(4) = 10

### 4.21 Base Case and Recursive Case
Base case
The condition that stops recursion.
Recursive case
The part where the function calls itself.
**Example**
\`\`\`c
int factorial(int n) {
    if (n == 0) {
        return 1;   // base case
    } else {
        return n * factorial(n - 1); // recursive case
    }
}
\`\`\`

### 4.22 Factorial Example
**Definition**
The factorial of a number n is:
n!=n×(n−1)×(n−2)×...×1n! = n \\times (n - 1) \\times (n - 2) \\times ... \\times 1n!=n×(n−1)×(n−2)×...×1
**Example**
\`\`\`c
#include <stdio.h>

int factorial(int n) {
    if (n == 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main(void) {
    printf("%d", factorial(5));
    return 0;
}
\`\`\`

**Output**
\`\`\`c
120
\`\`\`

### 4.23 When to Use Recursion
Recursion is useful for:
factorial
Fibonacci sequence
tree traversal
divide-and-conquer problems
Recursion is not always the best solution because it can use more memory and may be slower than loops in some cases.

### 4.24 Mathematical Functions
C provides library functions for math operations.
**Example**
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

Common math functions
sqrt(x) square root
ceil(x) round up
floor(x) round down
pow(x, y) power

### 4.25 Other Useful Math Functions
abs(x) absolute value
acos(x) arc cosine
asin(x) arc sine
atan(x) arc tangent
cbrt(x) cube root
cos(x) cosine
exp(x) exponential
sin(x) sine
tan(x) tangent

### 4.26 Function Best Practices
Give functions clear names.
Keep functions focused on one task.
Use prototypes before main when needed.
Return values when the result is needed later.
Use recursion only when it makes the logic simpler.
Avoid very large functions.
Use meaningful parameter names.

### 4.27 Step-by-Step Example Program
Example: Add two numbers using a function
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

**Explanation**
add() takes two inputs.
It returns the sum.
main() stores the result in a variable and prints it.

### 4.28 Practice Exercises
Write a function that prints your name.
Write a function that adds two integers.
Write a function that returns the square of a number.
Write a recursive function to calculate factorial.
Write a recursive function to calculate the sum of numbers from 1 to n.
Use sqrt() and pow() in a program.
Create a function that checks whether a number is even.

### 4.29 Module Recap
In this module, you learned:
How functions simplify programs.
How to declare, define, call, and return values from functions.
How parameters and multiple inputs work.
How variable scope affects access.
How recursion solves problems by repeated self-calling.
How to use math functions from standard libraries.
This module prepares you for pointers and structures, where functions often work with memory addresses and complex data types.
Absolutely — here is Module 5: Pointers, Memory Address, and Structures in the same detailed coursebook style.`,
    quiz: [
      {
            "q": "Which statement best describes Module 4: Functions, Scope, and Recursion?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 4: Functions, Scope, and Recursion."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 4: Functions, Scope, and Recursion) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m6",
    number: 6,
    title: "Module 5: Pointers, Memory Address, and Structures",
    emoji: "\ud83d\uddc2\ufe0f",
    summary: "Module 5: Pointers, Memory Address, and Structures",
    content: `## Module 5: Pointers, Memory Address, and Structures

### 5.1 Module Overview
This module explains how C works with memory directly. You will learn what memory addresses are, how pointers store addresses, how dereferencing works, and how structures group different types of data into one unit. These topics are central to understanding how C manages data efficiently.
By the end of this module, you should be able to:
Understand memory addresses.
Declare and use pointers.
Access and modify values using pointers.
Understand pointer and variable relationships.
Create and use structures.
Access structure members.
Copy and modify structure values.
Store strings inside structures.

### 5.2 Memory Address
**Definition**
A memory address is the location in memory where a variable is stored.
When you create a variable, the computer assigns it a memory address automatically.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;

    printf("%p", &myAge);
    return 0;
}
\`\`\`

**Explanation**
myAge stores the value 43.
&myAge gives the memory address of myAge.
%p is used to print addresses.
Key idea
Every variable has:
a value
an address

### 5.3 The Address Operator
**Definition**
The address operator & is used to get the memory address of a variable.
**Example**
\`\`\`c
int myAge = 43;
printf("%p", &myAge);
\`\`\`

**Explanation**
myAge stores the value.
&myAge gives where that value is stored.

### 5.4 What is a Pointer?
**Definition**
A pointer is a variable that stores the memory address of another variable.
Instead of storing a normal data value like 10 or 43, a pointer stores an address.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    printf("%d\\n", myAge);
    printf("%p\\n", &myAge);
    printf("%p\\n", ptr);

    return 0;
}
\`\`\`

**Explanation**
int *ptr declares a pointer to an integer.
ptr = &myAge stores the address of myAge.
ptr and &myAge print the same address.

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

**Explanation**
int *ptr points to an integer.
char *cptr points to a character.
float *fptr points to a float.
The * in a declaration means “pointer to”.

### 5.6 Pointer Initialization
**Example**
\`\`\`c
int myAge = 43;
int *ptr = &myAge;
\`\`\`

**Explanation**
myAge stores the integer.
ptr stores the address of myAge.
A pointer should generally be initialized before use to avoid errors.

### 5.7 Dereferencing a Pointer
**Definition**
Dereferencing means accessing the value stored at the address held by the pointer.
The dereference operator is *.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    printf("%p\\n", ptr);
    printf("%d\\n", *ptr);

    return 0;
}
\`\`\`

**Explanation**
ptr gives the address of myAge.
*ptr gives the value stored at that address.
Output idea
address of myAge
value 43

### 5.8 Pointer and Variable Relationship
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    printf("%d\\n", myAge);
    printf("%d\\n", *ptr);

    return 0;
}
\`\`\`

**Explanation**
myAge and *ptr represent the same value.
Changing one affects the same memory location.

### 5.9 Changing Values Through Pointers
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int myAge = 43;
    int *ptr = &myAge;

    *ptr = 50;

    printf("%d\\n", myAge);
    return 0;
}
\`\`\`

**Explanation**
*ptr = 50 changes the value stored at the address.
Since that address belongs to myAge, myAge becomes 50.
This is one of the most powerful features of pointers.

### 5.10 Why Pointers Matter
Pointers are important because they allow:
direct memory access
efficient data handling
passing large data to functions without copying
dynamic memory management
building complex data structures

### 5.11 Pointer Safety
Important rules
Always initialize pointers.
Do not dereference uninitialized pointers.
Make sure a pointer points to valid memory.
Be careful with null pointers.
Example of a null pointer
\`\`\`c
int *ptr = NULL;
\`\`\`

A null pointer points to nothing.

### 5.12 Passing by Reference Using Pointers
Pointers are often used in functions so the function can modify original data.
**Example**
\`\`\`c
#include <stdio.h>

void updateValue(int *p) {
    *p = 100;
}

int main(void) {
    int x = 5;
    updateValue(&x);
    printf("%d\\n", x);
    return 0;
}
\`\`\`

**Explanation**
&x sends the address of x.
*p = 100 changes the original variable.
After the function call, x becomes 100.

### 5.13 Pointer Arithmetic
Pointers can move through memory locations.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    int numbers[] = {10, 20, 30};
    int *ptr = numbers;

    printf("%d\\n", *ptr);     // 10
    ptr++;
    printf("%d\\n", *ptr);     // 20

    return 0;
}
\`\`\`

**Explanation**
ptr initially points to the first element.
ptr++ moves to the next integer in memory.
Pointer arithmetic is commonly used with arrays.

### 5.14 Arrays and Pointers
Arrays and pointers are closely related in C.
**Example**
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

**Explanation**
numbers behaves like a pointer to the first element.
*(ptr + i) accesses each element in order.

### 5.15 What is a Structure?
**Definition**
A structure is a user-defined data type that groups variables of different types together under one name.
Why structures are useful
Store related data in one unit
Represent real-world objects
Make programs more organized

### 5.16 Creating a Structure
**Example**
\`\`\`c
struct MyStructure {
    int myNum;
    char myLetter;
};
\`\`\`

**Explanation**
struct MyStructure defines a structure type.
It contains two members: an integer and a character.

### 5.17 Creating a Structure Variable
**Example**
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

**Explanation**
s1 is a structure variable.
It can store both myNum and myLetter.

### 5.18 Accessing Structure Members
**Example**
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

**Explanation**
Use the dot operator . to access members.
s1.myNum stores an integer.
s1.myLetter stores a character.

### 5.19 Initializing a Structure
**Example**
\`\`\`c
struct myStructure s2 = {13, 'B'};
\`\`\`

**Explanation**
The first value goes to myNum.
The second value goes to myLetter.

### 5.20 Multiple Structure Variables
**Example**
\`\`\`c
struct myStructure s1;
struct myStructure s2;

s1.myNum = 13;
s1.myLetter = 'B';

s2.myNum = 20;
s2.myLetter = 'C';
\`\`\`

**Explanation**
Each structure variable has its own copy of the members.
s1 and s2 are independent.

### 5.21 Copying a Structure
**Example**
\`\`\`c
struct myStructure s1 = {13, 'B', "Some text"};
struct myStructure s2;
s2 = s1;
\`\`\`

**Explanation**
Structure assignment copies all members at once.
After copying, s2 contains the same values as s1.

### 5.22 Modifying Structure Values
**Example**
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

**Explanation**
Structure members can be updated just like normal variables.

### 5.23 Strings in Structures
Structures can contain character arrays, which let you store text.
**Example**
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

**Explanation**
char myString[30] stores text.
strcpy() copies a string into the array.

### 5.24 Structure with Multiple Data Types
Structures are useful because they can combine different types.
**Example**
\`\`\`c
struct Student {
    int rollNo;
    char grade;
    float marks;
};
\`\`\`

This structure can store:
integer roll number
character grade
floating-point marks

### 5.25 Arrays of Structures
**Definition**
An array of structures stores many structure values in a list.
**Example**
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

**Explanation**
Each array element is a complete structure.
This is useful for managing lists of records.

### 5.26 Pointers to Structures
You can also use pointers with structures.
**Example**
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

**Explanation**
ptr points to the structure s1.
-> is used to access members through a pointer.
Access rule
Use . for normal structure variables.
Use -> for pointers to structures.

### 5.27 Example: Student Record
**Code**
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

**Explanation**
The structure stores a full student record.
This is one of the most common structure use cases.

### 5.28 Best Practices for Pointers
Initialize pointers before use.
Avoid dangling pointers.
Use NULL when a pointer should point to nothing.
Be careful with memory access.
Use pointers only when needed and with clear purpose.

### 5.29 Best Practices for Structures
Use meaningful names.
Group related data together.
Use structures for records and objects.
Use arrays of structures for collections.
Combine structures with functions for better design.

### 5.30 Practice Exercises
Declare an integer and print its memory address.
Create a pointer to an integer and print its value using dereferencing.
Write a function that changes an integer using a pointer.
Create a structure for a book with title, author, and price.
Store and print values using a student structure.
Create an array of 3 students and print their details.
Use a pointer to access structure members.

### 5.31 Module Recap
In this module, you learned:
What memory addresses are.
What pointers store and how to use them.
How dereferencing works.
How pointers help functions modify original values.
What structures are and why they are useful.
How to create, access, copy, and modify structures.
How to work with strings inside structures.
This module prepares you for the final topic: preprocessor directives and file handling.`,
    quiz: [
      {
            "q": "Which statement best describes Module 5: Pointers, Memory Address, and Structures?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 5: Pointers, Memory Address, and Structures."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 5: Pointers, Memory Address, and Structures) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "c-m7",
    number: 7,
    title: "Module 6: Preprocessor and File Handling",
    emoji: "\u2699\ufe0f",
    summary: "Module 6: Preprocessor and File Handling",
    content: `## Module 6: Preprocessor and File Handling

### 6.1 Module Overview
This module covers two important areas of C programming: the preprocessor and file handling. The preprocessor prepares your code before compilation by handling directives like #include, #define, and conditional compilation. File handling lets your program save data to files and read it back later, which is essential for real-world applications.
By the end of this module, you should be able to:
Use preprocessor directives correctly.
Define and use macros.
Understand predefined macros.
Use stringification and token pasting.
Open, read, write, and close files.
Work with file modes.
Use fseek, ftell, and rewind.
Build simple file-processing programs in C.

### 6.2 What is the Preprocessor?
**Definition**
The preprocessor is a program that runs before the compiler. It processes directives that begin with # and transforms the source code before actual compilation begins.
The preprocessor is used for:
including library files
defining constants and macros
conditional compilation
compiler control instructions
Preprocessor directives are not regular C statements. They are instructions for the compiler’s first phase.

### 6.3 Preprocessor Directives
Common directives
#define
#include
#undef
#ifdef
#ifndef
#if
#else
#elif
#endif
#error
#pragma
Each directive has a specific role in controlling what code is included or how it is interpreted.

### 6.4 #include
**Definition**
#include inserts the contents of another file into the source file before compilation.
**Example**
\`\`\`c
#include <stdio.h>
#include "myheader.h"
\`\`\`

**Explanation**
Angle brackets < > are used for system headers.
Quotes " " are used for local headers in your project.
Why it matters
#include allows you to use functions like printf, scanf, and many others from standard libraries.

### 6.5 #define
**Definition**
#define creates a macro, which is a symbolic name replaced by text before compilation.
**Example**
\`\`\`c
#define MAX_ARRAY_LENGTH 20
\`\`\`

**Explanation**
Every occurrence of MAX_ARRAY_LENGTH is replaced with 20.
Example with constants
\`\`\`c
#define PI 3.14
\`\`\`

Why use #define
It makes values easier to change.
It can improve readability.
It is often used for symbolic names.
Best practice
For modern C code, use const for typed constants whenever possible, and use #define mainly for macros, compile-time flags, and conditional compilation.

### 6.6 #undef
**Definition**
#undef removes a macro definition.
**Example**
\`\`\`c
#define FILE_SIZE 42
#undef FILE_SIZE
#define FILE_SIZE 100
\`\`\`

**Explanation**
The first definition is removed.
A new value is defined later.
This is useful when you need to redefine a macro during compilation.

### 6.7 Conditional Compilation
**Definition**
Conditional compilation allows parts of code to be included or excluded based on conditions known at compile time.
This is often used for:
debug vs release builds
platform-specific code
optional features
Common directives
#ifdef
#ifndef
#if
#else
#elif
#endif

### 6.8 #ifdef
**Definition**
Checks whether a macro is defined.
**Example**
\`\`\`c
#define DEBUG

#ifdef DEBUG
    printf("Debug mode\\n");
#endif
\`\`\`

**Explanation**
If DEBUG is defined, the code inside the block is compiled.

### 6.9 #ifndef
**Definition**
Checks whether a macro is not defined.
**Example**
\`\`\`c
#ifndef HEADER_FILE
#define HEADER_FILE
#endif
\`\`\`

**Explanation**
This is commonly used in include guards to avoid multiple inclusion of the same header file.

### 6.10 #if, #else, #elif, #endif
**Example**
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

**Explanation**
#if begins a compile-time condition.
#elif checks another condition if the first is false.
#else runs when none of the conditions match.
#endif ends the block.

### 6.11 #error
**Definition**
#error generates a compile-time error message.
**Example**
\`\`\`c
#if VERSION < 2
#error Unsupported version
#endif
\`\`\`

**Explanation**
This forces compilation to stop if the condition is not satisfied.

### 6.12 #pragma
**Definition**
#pragma sends special instructions to the compiler.
**Example**
\`\`\`c
#pragma once
\`\`\`

**Explanation**
#pragma once tells the compiler to include a header file only once.
It is widely used in modern C and C++ projects, though it is not part of the core language standard in the same way as #ifndef include guards.

### 6.13 Predefined Macros
C provides built-in macros that the compiler fills in automatically.
Common predefined macros
__DATE__ current date
__TIME__ current time
__FILE__ current file name
__LINE__ current line number
__STDC__ standard C indicator
**Example**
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

**Explanation**
These macros are useful for:
debugging
logging
compiler checks
build tracking

### 6.14 Macro Continuation Operator
A macro normally fits on one line. If it is longer, use \\ to continue it on the next line.
**Example**
\`\`\`c
#define message_for(a, b) \\
    printf(#a " and " #b ": We love you!\\n")
\`\`\`

**Explanation**
The backslash at the end of the line tells the preprocessor the macro continues on the next line.

### 6.15 Stringification Operator #
**Definition**
The # operator converts a macro parameter into a string constant.
**Example**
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
\`\`\`c
Carole and Debra: We love you!
\`\`\`

**Explanation**
#a becomes "Carole"
#b becomes "Debra"
This is called stringification.

### 6.16 Token Pasting Operator ##
**Definition**
The ## operator joins two tokens together.
**Example**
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
\`\`\`c
token34 = 40
\`\`\`

**Explanation**
token##n combines token and 34 into token34.
This is useful for generating names automatically.

### 6.17 defined() Operator
**Definition**
defined is used in preprocessor conditions to check if a macro exists.
**Example**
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

**Explanation**
If MESSAGE is not already defined, it is defined here.
This is often used to provide default values.

### 6.18 Parameterized Macros
**Definition**
A parameterized macro works like a function, but it is expanded by the preprocessor.
**Example**
\`\`\`c
#define MAX(x, y) ((x) > (y) ? (x) : (y))
\`\`\`

Usage
\`\`\`c
printf("Max between 20 and 10 is %d\\n", MAX(10, 20));
\`\`\`

**Explanation**
The macro compares two values and returns the larger one.
Important caution
Always use parentheses in parameterized macros to avoid precedence problems.

### 6.19 Macro vs Function
Macro
Expanded before compilation
No type checking
Faster in some situations
Can cause side effects if written poorly
Function
Compiled normally
Type checked
Usually safer and easier to debug
**Example**
\`\`\`c
int square(int x) {
    return x * x;
}
\`\`\`

Equivalent macro:
\`\`\`c
#define square(x) ((x) * (x))
\`\`\`

For most cases, functions are safer than macros.

File Handling
### 6.20 What is File Handling?
**Definition**
File handling is the process of storing data in files and reading data from files using a program.
File handling is useful for:
saving user data
storing logs
creating reports
reusing data after the program ends
Unlike variables in memory, files keep data permanently.

### 6.21 File Pointer
In C, files are handled using a pointer of type FILE *.
**Example**
\`\`\`c
FILE *fp;
\`\`\`

**Explanation**
fp is a file pointer used to open, read, write, and close files.

### 6.22 Opening a File
Function
\`\`\`c
fopen()
\`\`\`

**Definition**
fopen() opens an existing file or creates a new one depending on the mode.
**Example**
\`\`\`c
FILE *fp;
fp = fopen("file.txt", "r");
\`\`\`

**Explanation**
"file.txt" is the file name.
"r" means open for reading.
Always check whether the file opened successfully.

### 6.23 File Open Modes
Text modes
r read only
w write only
a append
r+ read and write
w+ read and write, create/overwrite
a+ read and append
Binary modes
rb
wb
ab
rb+
wb+
ab+
**Explanation**
Binary mode is used for non-text files such as images or raw data.

### 6.24 Reading a File with fgetc
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    char ch;

    fp = fopen("file_handle.c", "r");

    while (1) {
        ch = fgetc(fp);
        if (ch == EOF)
            break;
        printf("%c", ch);
    }

    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fgetc() reads one character at a time.
EOF means end of file.
The file must be closed with fclose().

### 6.25 Writing to a File with fprintf
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    fp = fopen("file.txt", "w");

    fprintf(fp, "Hello file for fprintf..\\n");
    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fprintf() writes formatted text to a file.
"w" creates or overwrites the file.

### 6.26 Reading with fscanf
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    char buff[255];

    fp = fopen("file.txt", "r");

    while (fscanf(fp, "%s", buff) != EOF) {
        printf("%s ", buff);
    }

    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fscanf() reads formatted input from a file.
It is similar to scanf(), but works with files.

### 6.27 Writing a Character with fputc
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    fp = fopen("file1.txt", "w");
    fputc('a', fp);
    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fputc() writes a single character to a file.

### 6.28 Reading a Character with fgetc
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    char c;

    fp = fopen("myfile.txt", "r");

    while ((c = fgetc(fp)) != EOF) {
        printf("%c", c);
    }

    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
This reads and prints the file one character at a time.

### 6.29 Writing Text with fputs
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    fp = fopen("myfile2.txt", "w");
    fputs("hello c programming", fp);
    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fputs() writes a string to a file.
It does not add a newline automatically.

### 6.30 Reading Text with fgets
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    char text[300];

    fp = fopen("myfile2.txt", "r");
    printf("%s", fgets(text, 200, fp));
    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
fgets() reads a line or part of a line from a file.
It is safer for reading strings than fscanf() in many cases.

### 6.31 fseek()
**Definition**
fseek() moves the file pointer to a specific position in a file.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;

    fp = fopen("myfile.txt", "w+");
    fputs("This is Book", fp);

    fseek(fp, 7, SEEK_SET);
    fputs("Kenny Wong", fp);

    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
SEEK_SET means move relative to the beginning of the file.
This lets you overwrite or jump to a certain part of the file.

### 6.32 rewind()
**Definition**
rewind() moves the file pointer back to the beginning of the file.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    char c;

    fp = fopen("file.txt", "r");

    while ((c = fgetc(fp)) != EOF) {
        printf("%c", c);
    }

    rewind(fp);

    while ((c = fgetc(fp)) != EOF) {
        printf("%c", c);
    }

    fclose(fp);
    return 0;
}
\`\`\`

**Explanation**
The file is read once.
Then the pointer is moved back to the start.
The file is read again.

### 6.33 ftell()
**Definition**
ftell() returns the current file pointer position.
**Example**
\`\`\`c
#include <stdio.h>

int main(void) {
    FILE *fp;
    int length;

    fp = fopen("file.txt", "r");

    fseek(fp, 0, SEEK_END);
    length = ftell(fp);

    fclose(fp);

    printf("File size: %d bytes", length);
    return 0;
}
\`\`\`

**Explanation**
The pointer is moved to the end of the file.
ftell() gives the position, which can be used as file size in bytes for text files.

### 6.34 File Closing with fclose
**Definition**
fclose() closes an open file.
Why it matters
saves changes properly
frees system resources
avoids file corruption
Always close a file after finishing all operations.

### 6.35 Complete File Processing Workflow
A typical file program follows these steps:
Declare a file pointer.
Open the file.
Check if opening succeeded.
Read or write data.
Close the file.
**Example**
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

### 6.36 Best Practices for File Handling
Always check whether fopen() returned NULL.
Always close files with fclose().
Choose the correct mode.
Use fgets() for text lines.
Use binary mode for non-text data.
Be careful when overwriting files with "w".

### 6.37 Best Practices for Preprocessor Use
Use #include only where needed.
Prefer const for values when possible.
Use include guards or #pragma once.
Avoid overusing macros when functions are clearer.
Use macros carefully because they do not obey normal type rules.

### 6.38 Practice Exercises
Write a program that prints __FILE__, __DATE__, and __TIME__.
Create a macro that squares a number.
Use #ifdef to print a debug message.
Write a program that writes text to a file.
Write a program that reads a file character by character.
Use fseek() to move inside a file.
Use ftell() to print the file size.
Use fgets() to read a line from a file.

### 6.39 Module Recap
In this module, you learned:
How the preprocessor works before compilation.
How to use directives like #define, #include, and conditional compilation.
How predefined macros help with debugging and build tracking.
How macros can be stringified and token-pasted.
How to open, read, write, seek, and close files.
How to build simple file-processing programs in C.`,
    quiz: [
      {
            "q": "Which statement best describes Module 6: Preprocessor and File Handling?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 6: Preprocessor and File Handling."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 6: Preprocessor and File Handling) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
];
