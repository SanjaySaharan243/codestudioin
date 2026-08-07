import type { CourseModule } from "./courseModuleTypes";

export const pseudocodeFreeModules: CourseModule[] = [
  {
    id: "pseudocode-free-m1",
    number: 1,
    title: "Module 1 – Pseudocode Fundamentals · Variables and Data Types",
    emoji: "📘",
    summary: "Covers Pseudocode Fundamentals, Variables and Data Types, Arithmetic Operators.",
    content: `## Module 1 – Pseudocode Fundamentals

### Pseudocode Fundamentals

- Pseudocode is an informal, language-independent way of writing an algorithm.
- Pseudocode describes logic without following the exact syntax of C++, Java, or Python.
- Pseudocode is used before implementation to design and verify an algorithm.
- Pseudocode should be:
- Clear.
- Unambiguous.
- Ordered.
- Finite.
- Easy to translate into code.
- BEGIN indicates the start of an algorithm.
- END indicates the end of an algorithm.
- INPUT or READ accepts data.
- OUTPUT or PRINT displays a result.
- Assignment stores a value in a variable.
\`\`\`text
x ← 10
10. The symbol ← generally means assignment.
11. In some pseudocode, = is also used for assignment.
12. Do not confuse assignment with equality testing.
13. x ← x + 1 increases the current value of x.
14. A variable is a named memory location.
15. A constant is a value that does not change during execution.
16. A variable should be initialized before it is used.
17. An uninitialized variable may produce an undefined or unexpected result.
18. A sequence executes statements from top to bottom.
19. Selection chooses among alternatives.
20. Iteration repeats a block of statements.
21. A condition evaluates to TRUE or FALSE.
22. A Boolean variable stores either TRUE or FALSE.
23. A comment explains logic and does not execute.
24. Pseudocode indentation indicates block structure.
25. Every opened block should have a corresponding ending statement.
\`\`\`

### Variables and Data Types

- An integer stores whole numbers.
\`\`\`text
count ← 10
27. A real or floating-point value stores decimal numbers.
\`\`\`
\`\`\`text
price ← 10.5
28. A character stores one symbol.
\`\`\`
\`\`\`text
grade ← 'A'
29. A string stores a sequence of characters.
\`\`\`
\`\`\`text
name ← "Amit"
30. A Boolean stores TRUE or FALSE.
31. Type conversion changes a value from one type to another.
32. Integer division may discard the fractional part.
33. For example:
\`\`\`
\`\`\`text
7 DIV 2 = 3
34. Modulo returns the remainder.
\`\`\`
\`\`\`text
7 MOD 2 = 1
35. Division by zero is invalid.
36. Operator precedence determines evaluation order.
37. Parentheses have the highest priority.
38. Multiplication, division, and modulo generally occur before addition and subtraction.
39. Addition and subtraction are generally evaluated from left to right.
40. Use parentheses when output depends on precedence.
\`\`\`

### Arithmetic Operators

- Addition:
\`\`\`text
a + b
42. Subtraction:
\`\`\`
\`\`\`text
a - b
43. Multiplication:
\`\`\`
\`\`\`text
a * b
44. Division:
\`\`\`
\`\`\`text
a / b
45. Integer remainder:
\`\`\`
\`\`\`text
a MOD b
46. Exponentiation may be represented by ^ or POWER.
47. Increment:
\`\`\`
\`\`\`text
x ← x + 1
48. Decrement:
\`\`\`
\`\`\`text
x ← x - 1
49. Compound assignment:
\`\`\`
\`\`\`text
x ← x + y
50. The expression on the right side is evaluated before assignment.

Arithmetic Dry Run
\`\`\`
\`\`\`text
a ← 10
b ← 3
x ← a + b * 2
y ← (a + b) * 2
z ← a MOD b
PRINT x, y, z
\`\`\`

**Evaluation**
\`\`\`text
x = 10 + (3 * 2) = 16
y = (10 + 3) * 2 = 26
z = 10 MOD 3 = 1
\`\`\`

**Output**
\`\`\`text
16 26 1
\`\`\``,
    quiz: [
      {
            "q": "What is pseudocode?",
            "options": [
                  "To terminate recursion",
                  "A loop whose termination condition never becomes false",
                  "O(n)",
                  "A language-independent description of algorithmic logic"
            ],
            "answer": 3,
            "explanation": "Correct answer: A language-independent description of algorithmic logic."
      },
      {
            "q": "What is the purpose of INPUT?",
            "options": [
                  "Storing a value in a variable",
                  "2 in integer arithmetic",
                  "To read data",
                  "A language-independent description of algorithmic logic"
            ],
            "answer": 2,
            "explanation": "Correct answer: To read data."
      },
      {
            "q": "What is the purpose of OUTPUT?",
            "options": [
                  "When a calculated value exceeds the range of its data type",
                  "To display data",
                  "The remainder after division",
                  "Skips the current iteration and proceeds to the next one"
            ],
            "answer": 1,
            "explanation": "Correct answer: To display data."
      },
      {
            "q": "What does assignment mean?",
            "options": [
                  "Storing a value in a variable",
                  "To terminate recursion",
                  "A language-independent description of algorithmic logic",
                  "DO-WHILE"
            ],
            "answer": 0,
            "explanation": "Correct answer: Storing a value in a variable."
      },
      {
            "q": "What does MOD return?",
            "options": [
                  "O(n2)O(n^2)O(n2)",
                  "The remainder after division",
                  "A copy of the argument",
                  "Access to the original variable"
            ],
            "answer": 1,
            "explanation": "Correct answer: The remainder after division."
      }
],
    drill: [
      "Revise: Pseudocode Fundamentals",
      "Revise: Variables and Data Types",
      "Revise: Arithmetic Operators",
      "Answer from memory: What is pseudocode?",
      "Answer from memory: What is the purpose of INPUT?",
      "Answer from memory: What is the purpose of OUTPUT?"
],
  },
  {
    id: "pseudocode-free-m2",
    number: 2,
    title: "Module 2 – Relational and Logical Operators · Conditional Statements",
    emoji: "⚡",
    summary: "Covers Relational and Logical Operators, Conditional Statements, Loops.",
    content: `## Module 2 – Relational and Logical Operators

### Relational and Logical Operators

- Equality:
\`\`\`text
a = b
52. Not equal:
\`\`\`
\`\`\`text
a ≠ b
or:
\`\`\`
\`\`\`text
a != b
53. Greater than:
\`\`\`
\`\`\`text
a > b
54. Less than:
\`\`\`
\`\`\`text
a < b
55. Greater than or equal:
\`\`\`
\`\`\`text
a >= b
56. Less than or equal:
\`\`\`
\`\`\`text
a <= b
57. Logical AND returns true only when both conditions are true.
58. Logical OR returns true when at least one condition is true.
59. Logical NOT reverses a Boolean value.
60. AND generally has higher precedence than OR.
61. Parentheses should be used to avoid ambiguity.

Truth Table
A
	B
	A AND B
	A OR B
	False
	False
	False
	False
	False
	True
	False
	True
	True
	False
	False
	True
	True
	True
	True
	True
	NOT
A
	NOT A
	False
	True
	True
	False

Logical Dry Run
\`\`\`
\`\`\`text
a ← 8
b ← 12
c ← 8

result ← (a = c) AND (b > a)
PRINT result
\`\`\`

**Evaluation**
\`\`\`text
a = c       → TRUE
b > a       → TRUE
TRUE AND TRUE → TRUE
\`\`\`

**Output**
\`\`\`text
TRUE
\`\`\`

### Conditional Statements

- An IF statement executes a block when a condition is true.
\`\`\`text
IF age >= 18 THEN
    PRINT "Eligible"
END IF
63. IF-ELSE selects between two alternatives.
\`\`\`
\`\`\`text
IF number MOD 2 = 0 THEN
    PRINT "Even"
ELSE
    PRINT "Odd"
END IF
64. An ELSE IF chain checks multiple conditions.
65. Conditions in an ELSE IF chain are checked from top to bottom.
66. Once one condition is true, later conditions are skipped.
67. A nested IF is an IF inside another IF.
68. A SWITCH or CASE statement selects among fixed values.
69. A DEFAULT case executes when no case matches.
70. A missing BREAK in switch-style pseudocode may cause fall-through if the notation permits fall-through behavior.

Conditional Dry Run
\`\`\`
\`\`\`text
x ← 15

IF x MOD 3 = 0 THEN
    PRINT "A"
ELSE IF x MOD 5 = 0 THEN
    PRINT "B"
ELSE
    PRINT "C"
END IF
\`\`\`

**Dry run**
\`\`\`text
15 MOD 3 = 0
This is true, so output is:
\`\`\`
\`\`\`text
A
The ELSE IF condition is not checked.

Nested Conditional Dry Run
\`\`\`
\`\`\`text
x ← 12

IF x > 0 THEN
    IF x MOD 2 = 0 THEN
        PRINT "Positive Even"
    ELSE
        PRINT "Positive Odd"
    END IF
ELSE
    PRINT "Non-positive"
END IF
* x > 0 is true.
* x MOD 2 = 0 is true.
\`\`\`

**Output**
\`\`\`text
Positive Even
\`\`\`

### Loops

- A loop repeats a block of instructions.
- A FOR loop is useful when the number of iterations is known.
- A WHILE loop checks the condition before execution.
- A DO-WHILE loop checks the condition after execution.
- A WHILE loop may execute zero times.
- A DO-WHILE loop executes at least once.
- An infinite loop occurs when the termination condition never becomes false.
- A loop variable must change appropriately to guarantee termination.
- A loop invariant is a condition that remains true during loop execution.
- BREAK exits the loop immediately.
- CONTINUE skips the remaining statements of the current iteration.
- Nested loops are loops placed inside other loops.
- Two nested loops each running nnn times usually have O(n2)O(n^2)O(n2) complexity.
- If the inner loop runs a constant number of times, total complexity may remain O(n).
- A loop that doubles a variable each time generally has O(log⁡n)O( n)O(logn) iterations.
- A loop that halves a variable each time generally has O(log⁡n)O( n)O(logn) iterations.
- A triangular nested loop may run O(n2)O(n^2)O(n2) times.
- A loop from 1 through n includes n if the notation is inclusive.
- Always check whether loop bounds are inclusive or exclusive.
- Off-by-one errors occur when a loop starts or ends at the wrong index.

**FOR Loop Dry Run**
\`\`\`text
sum ← 0

FOR i ← 1 TO 4
    sum ← sum + i
END FOR

PRINT sum
i
	sum
	1
	1
	2
	3
	3
	6
	4
	10
\`\`\`

**Output**
\`\`\`text
10

WHILE Loop Dry Run
\`\`\`
\`\`\`text
x ← 1
count ← 0

WHILE x <= 10
    x ← x * 2
    count ← count + 1
END WHILE

PRINT x, count
Iteration
	x before
	x after
	count
	1
	1
	2
	1
	2
	2
	4
	2
	3
	4
	8
	3
	4
	8
	16
	4
	Now x <= 10 is false.
\`\`\`

**Output**
\`\`\`text
16 4
Complexity:
O(log⁡n)O(\\log n)O(logn)
because x doubles each time.
\`\`\``,
    quiz: [
      {
            "q": "Which loop executes at least once?",
            "options": [
                  "Both conditions must be true",
                  "A loop whose termination condition never becomes false",
                  "To display data",
                  "DO-WHILE"
            ],
            "answer": 3,
            "explanation": "Correct answer: DO-WHILE."
      },
      {
            "q": "Which loop may execute zero times?",
            "options": [
                  "Both conditions must be true",
                  "DO-WHILE",
                  "WHILE",
                  "n - 1"
            ],
            "answer": 2,
            "explanation": "Correct answer: WHILE."
      },
      {
            "q": "What does BREAK do?",
            "options": [
                  "Exits the nearest loop",
                  "Access to the original variable",
                  "At least one condition must be true",
                  "To read data"
            ],
            "answer": 0,
            "explanation": "Correct answer: Exits the nearest loop."
      },
      {
            "q": "What does CONTINUE do?",
            "options": [
                  "Skips the current iteration and proceeds to the next one",
                  "FALSE",
                  "Exits a function and optionally sends back a value",
                  "When a calculated value exceeds the range of its data type"
            ],
            "answer": 0,
            "explanation": "Correct answer: Skips the current iteration and proceeds to the next one."
      },
      {
            "q": "What is the purpose of a base case?",
            "options": [
                  "O(log⁡n)O( n)O(logn)",
                  "O(n2)O(n^2)O(n2)",
                  "To terminate recursion",
                  "A variable containing TRUE or FALSE"
            ],
            "answer": 2,
            "explanation": "Correct answer: To terminate recursion."
      }
],
    drill: [
      "Revise: Relational and Logical Operators",
      "Revise: Conditional Statements",
      "Revise: Loops",
      "Answer from memory: Which loop executes at least once?",
      "Answer from memory: Which loop may execute zero times?",
      "Answer from memory: What does BREAK do?"
],
  },
  {
    id: "pseudocode-free-m3",
    number: 3,
    title: "Module 3 – Nested Loop Analysis · Input and Output Tracing",
    emoji: "🧠",
    summary: "Covers Nested Loop Analysis, Input and Output Tracing.",
    content: `## Module 3 – Nested Loop Analysis

### Nested Loop Analysis

**Example 1**
\`\`\`text
FOR i ← 1 TO n
    PRINT i
END FOR
\`\`\`

**Number of executions**
\`\`\`text
n
Complexity:
O(n)O(n)O(n)

Example 2
\`\`\`
\`\`\`text
FOR i ← 1 TO n
    FOR j ← 1 TO n
        PRINT i, j
    END FOR
END FOR
\`\`\`

**Number of executions**
n×n=n2n  n = n^2n×n=n2

**Complexity**
O(n2)O(n^2)O(n2)

**Example 3**
\`\`\`text
i ← 1

WHILE i <= n
    i ← i * 2
END WHILE
\`\`\`

**Values of i**
\`\`\`text
1, 2, 4, 8, 16, ...
Number of iterations:
O(log⁡n)O(\\log n)O(logn)

Example 4
\`\`\`
\`\`\`text
FOR i ← 1 TO n
    j ← 1

    WHILE j <= n
        j ← j * 2
    END WHILE
END FOR
Outer loop: O(n)O(n)O(n)
Inner loop: O(log⁡n)O(\\log n)O(logn)
\`\`\`

**Total**
O(nlog⁡n)O(n n)O(nlogn)

Example 5: Triangular Loop
\`\`\`text
count ← 0

FOR i ← 1 TO n
    FOR j ← 1 TO i
        count ← count + 1
    END FOR
END FOR
\`\`\`

**Total executions**
1+2+3+⋯+n1+2+3++n1+2+3+⋯+n
=n(n+1)2= {n(n+1)}{2}=2n(n+1)​

**Therefore**
O(n2)O(n^2)O(n2)

### Input and Output Tracing

- Trace the code line by line.
- Maintain a variable table.
- Update variables immediately after every assignment.
- For conditions, write TRUE or FALSE.
- For loops, record each iteration.
- Do not mentally skip arithmetic steps.
- Check whether a variable is updated before or after printing.
- Pay attention to pre-increment and post-increment.
- x ← x + 1 changes x before later statements.
- In pseudocode, confirm whether assignment occurs before output.

**Output Tracing Example**
\`\`\`text
a ← 2
b ← 3

a ← a + b
b ← a - b
a ← a - b

PRINT a, b
\`\`\`

**Dry run**

**Statement**
a
b

**Initial**
2
3
a ← a + b
5
3
b ← a - b
5
2
a ← a - b
3
2

**Output**
\`\`\`text
3 2
This swaps two values without a third variable.

Pre-Increment and Post-Increment
\`\`\`
\`\`\`text
x ← 5
y ← x
x ← x + 1
PRINT x, y
\`\`\`

**Output**
\`\`\`text
6 5
y receives the old value before x changes.
For pseudocode that explicitly supports post-increment:
\`\`\`
\`\`\`text
x ← 5
y ← x++
Usually:
\`\`\`
\`\`\`text
y = 5
x = 6
For prefix increment:
\`\`\`
\`\`\`text
y ← ++x
Usually:
\`\`\`
\`\`\`text
x = 6
y = 6
Always follow the notation given in the question.
\`\`\``,
    quiz: [
      {
            "q": "What is the complexity of one loop from 1 to n?",
            "options": [
                  "A language-independent description of algorithmic logic",
                  "Skips the current iteration and proceeds to the next one",
                  "O(n)",
                  "O(log⁡n)O( n)O(logn)"
            ],
            "answer": 2,
            "explanation": "Correct answer: O(n)."
      },
      {
            "q": "What is the complexity of two independent nested loops of size n?",
            "options": [
                  "O(n)",
                  "Exits a function and optionally sends back a value",
                  "An error caused by incorrect loop or array boundaries",
                  "O(n2)O(n^2)O(n2)"
            ],
            "answer": 3,
            "explanation": "Correct answer: O(n2)O(n^2)O(n2)."
      },
      {
            "q": "What is the complexity of repeatedly doubling a variable until n?",
            "options": [
                  "DO-WHILE",
                  "O(log⁡n)O( n)O(logn)",
                  "WHILE",
                  "Both conditions must be true"
            ],
            "answer": 1,
            "explanation": "Correct answer: O(log⁡n)O( n)O(logn)."
      },
      {
            "q": "What is the result of 5 DIV 2?",
            "options": [
                  "A variable containing TRUE or FALSE",
                  "O(n2)O(n^2)O(n2)",
                  "A variable accessible only within its declared function or block",
                  "2 in integer arithmetic"
            ],
            "answer": 3,
            "explanation": "Correct answer: 2 in integer arithmetic."
      },
      {
            "q": "What is the last valid index of an array of size n?",
            "options": [
                  "A language-independent description of algorithmic logic",
                  "n - 1",
                  "The remainder after division",
                  "To terminate recursion"
            ],
            "answer": 1,
            "explanation": "Correct answer: n - 1."
      }
],
    drill: [
      "Revise: Nested Loop Analysis",
      "Revise: Input and Output Tracing",
      "Answer from memory: What is the complexity of one loop from 1 to n?",
      "Answer from memory: What is the complexity of two independent nested loops of size n?",
      "Answer from memory: What is the complexity of repeatedly doubling a variable until n?"
],
  },
  {
    id: "pseudocode-free-m4",
    number: 4,
    title: "Module 4 – Arrays in Pseudocode · Strings in Pseudocode",
    emoji: "🔧",
    summary: "Covers Arrays in Pseudocode, Strings in Pseudocode, Functions and Procedures.",
    content: `## Module 4 – Arrays in Pseudocode

### Arrays in Pseudocode

- An array stores multiple values under one name.
- Most pseudocode uses zero-based indexing, but some questions may use one-based indexing.
- Always identify the indexing convention before tracing.
- A[i] accesses the element at index i.
- For an array of size n with zero-based indexing, valid indexes are 0 through n-1.
- Accessing A[n] is out of bounds in zero-based indexing.
- Array traversal usually uses a loop.
- Array sum:
\`\`\`text
sum ← 0

FOR i ← 0 TO n - 1
    sum ← sum + A[i]
END FOR
109. Array maximum:
\`\`\`
\`\`\`text
maximum ← A[0]

FOR i ← 1 TO n - 1
    IF A[i] > maximum THEN
        maximum ← A[i]
    END IF
END FOR
110. Array minimum follows the same logic.
111. Linear search checks each element.
112. Reverse an array using two pointers.
113. Frequency counting stores how often values occur.
114. Prefix sums answer range-sum queries quickly.
115. An array passed by reference may be modified by a procedure.

Array Dry Run: Find Maximum
\`\`\`
\`\`\`text
A ← [4, 9, 2, 7]
maximum ← A[0]

FOR i ← 1 TO 3
    IF A[i] > maximum THEN
        maximum ← A[i]
    END IF
END FOR

PRINT maximum
i
	A[i]
	maximum
	Start
	—
	4
	1
	9
	9
	2
	2
	9
	3
	7
	9
\`\`\`

**Output**
\`\`\`text
9

Array Dry Run: Count Even Values
\`\`\`
\`\`\`text
A ← [2, 5, 8, 11, 14]
count ← 0

FOR i ← 0 TO 4
    IF A[i] MOD 2 = 0 THEN
        count ← count + 1
    END IF
END FOR

PRINT count
\`\`\`

**Even elements**
\`\`\`text
2, 8, 14
Output:
\`\`\`
\`\`\`text
3
\`\`\`

### Strings in Pseudocode

- A string is a sequence of characters.
- LENGTH(S) returns the number of characters.
- S[i] accesses the character at position i.
- SUBSTRING(S, start, length) extracts part of a string, although exact syntax may vary.
- String concatenation joins strings.
- String comparison may be lexicographical.
- To count vowels, check each character against a, e, i, o, and u.
- To reverse a string, traverse from the last index to the first.
- To check a palindrome, compare symmetric characters.
- To count character frequency, use a frequency array or map.

String Dry Run: Count Vowels
\`\`\`text
S ← "CODE"
count ← 0

FOR i ← 0 TO LENGTH(S) - 1
    IF S[i] = 'A' OR S[i] = 'E'
       OR S[i] = 'I' OR S[i] = 'O'
       OR S[i] = 'U' THEN
        count ← count + 1
    END IF
END FOR

PRINT count
\`\`\`

**Characters**
\`\`\`text
C → not vowel
O → vowel, count = 1
D → not vowel
E → vowel, count = 2
\`\`\`

**Output**
\`\`\`text
2
\`\`\`

### Functions and Procedures

- A function is a reusable block of logic.
- A function may accept parameters.
- A function may return a value.
- A procedure may perform an action without returning a value.
- Parameters are local names used inside a function.
- Arguments are actual values passed to a function.
- A return statement ends the function and gives back a result.
- Local variables exist only within their function or block.
- Global variables may be accessed by multiple functions.
- Excessive global-variable use can make logic difficult to trace.
- Pass-by-value sends a copy.
- Pass-by-reference allows the function to modify the original variable.
- A function should ideally perform one clear task.
- Functions reduce repetition.
- Functions make debugging and testing easier.

**Function Dry Run**
\`\`\`text
FUNCTION Add(a, b)
    RETURN a + b
END FUNCTION

x ← 4
y ← 7
result ← Add(x, y)

PRINT result
\`\`\`

**Function call**
\`\`\`text
Add(4, 7)
Return value:
\`\`\`
\`\`\`text
11
Output:
\`\`\`
\`\`\`text
11
\`\`\``,
    quiz: [
      {
            "q": "What does RETURN do?",
            "options": [
                  "WHILE",
                  "Exits a function and optionally sends back a value",
                  "A language-independent description of algorithmic logic",
                  "A variable containing TRUE or FALSE"
            ],
            "answer": 1,
            "explanation": "Correct answer: Exits a function and optionally sends back a value."
      },
      {
            "q": "What is a local variable?",
            "options": [
                  "A variable containing TRUE or FALSE",
                  "Storing a value in a variable",
                  "A variable accessible only within its declared function or block",
                  "When a calculated value exceeds the range of its data type"
            ],
            "answer": 2,
            "explanation": "Correct answer: A variable accessible only within its declared function or block."
      },
      {
            "q": "What is a Boolean variable?",
            "options": [
                  "Access to the original variable",
                  "A variable containing TRUE or FALSE",
                  "2 in integer arithmetic",
                  "O(n)"
            ],
            "answer": 1,
            "explanation": "Correct answer: A variable containing TRUE or FALSE."
      },
      {
            "q": "What does AND require?",
            "options": [
                  "At least one condition must be true",
                  "Both conditions must be true",
                  "To terminate recursion",
                  "DO-WHILE"
            ],
            "answer": 1,
            "explanation": "Correct answer: Both conditions must be true."
      },
      {
            "q": "What does OR require?",
            "options": [
                  "When a calculated value exceeds the range of its data type",
                  "Storing a value in a variable",
                  "Both conditions must be true",
                  "At least one condition must be true"
            ],
            "answer": 3,
            "explanation": "Correct answer: At least one condition must be true."
      }
],
    drill: [
      "Revise: Arrays in Pseudocode",
      "Revise: Strings in Pseudocode",
      "Revise: Functions and Procedures",
      "Answer from memory: What does RETURN do?",
      "Answer from memory: What is a local variable?",
      "Answer from memory: What is a Boolean variable?"
],
  },
  {
    id: "pseudocode-free-m5",
    number: 5,
    title: "Module 5 – Common Basic Algorithms · Pseudocode Output-Tracing Traps",
    emoji: "🎯",
    summary: "Covers Common Basic Algorithms, Pseudocode Output-Tracing Traps, Important Pseudocode MCQs.",
    content: `## Module 5 – Common Basic Algorithms

### Common Basic Algorithms

**Check Even or Odd**
\`\`\`text
READ n

IF n MOD 2 = 0 THEN
    PRINT "Even"
ELSE
    PRINT "Odd"
END IF

Check Positive, Negative, or Zero
\`\`\`
\`\`\`text
READ n

IF n > 0 THEN
    PRINT "Positive"
ELSE IF n < 0 THEN
    PRINT "Negative"
ELSE
    PRINT "Zero"
END IF

Sum of Digits
\`\`\`
\`\`\`text
READ n
sum ← 0

WHILE n > 0
    digit ← n MOD 10
    sum ← sum + digit
    n ← n DIV 10
END WHILE

PRINT sum
Dry Run for n = 472
n
	digit
	sum
	472
	2
	2
	47
	7
	9
	4
	4
	13
	0
	—
	13
\`\`\`

**Output**
\`\`\`text
13

Reverse a Number
\`\`\`
\`\`\`text
READ n
reverse ← 0

WHILE n > 0
    digit ← n MOD 10
    reverse ← reverse * 10 + digit
    n ← n DIV 10
END WHILE

PRINT reverse
For 472:
\`\`\`
\`\`\`text
reverse = 2
reverse = 27
reverse = 274
\`\`\`

**Output**
\`\`\`text
274

Count Digits
\`\`\`
\`\`\`text
READ n
count ← 0

IF n = 0 THEN
    count ← 1
ELSE
    WHILE n > 0
        count ← count + 1
        n ← n DIV 10
    END WHILE
END IF

PRINT count
For 4728, output is:
\`\`\`
\`\`\`text
4

Check Prime Number
\`\`\`
\`\`\`text
READ n
isPrime ← TRUE

IF n < 2 THEN
    isPrime ← FALSE
ELSE
    FOR i ← 2 TO FLOOR(SQRT(n))
        IF n MOD i = 0 THEN
            isPrime ← FALSE
            BREAK
        END IF
    END FOR
END IF

IF isPrime = TRUE THEN
    PRINT "Prime"
ELSE
    PRINT "Not Prime"
END IF
Dry Run for n = 29
\`\`\`

**Check divisors up to**
⌊29⌋=5 {29}  = 5⌊29​⌋=5

**Test**
\`\`\`text
29 MOD 2 ≠ 0
29 MOD 3 ≠ 0
29 MOD 4 ≠ 0
29 MOD 5 ≠ 0
\`\`\`

**Output**
\`\`\`text
Prime
Complexity:
O(n)O(\\sqrt n)O(n​)

Greatest Common Divisor
\`\`\`
\`\`\`text
FUNCTION GCD(a, b)
    WHILE b ≠ 0
        remainder ← a MOD b
        a ← b
        b ← remainder
    END WHILE

    RETURN a
END FUNCTION
Dry Run: GCD(48, 18)
\`\`\`
\`\`\`text
48 MOD 18 = 12
18 MOD 12 = 6
12 MOD 6 = 0
\`\`\`

**Output**
\`\`\`text
6

Factorial Using Loop
\`\`\`
\`\`\`text
READ n
fact ← 1

FOR i ← 1 TO n
    fact ← fact * i
END FOR

PRINT fact
For n = 4:
\`\`\`
\`\`\`text
fact = 1
fact = 2
fact = 6
fact = 24
\`\`\`

**Output**
\`\`\`text
24

Fibonacci Using Iteration
\`\`\`
\`\`\`text
READ n

a ← 0
b ← 1

FOR i ← 1 TO n
    PRINT a
    next ← a + b
    a ← b
    b ← next
END FOR
For n = 6:
\`\`\`
\`\`\`text
0 1 1 2 3 5
\`\`\`

### Pseudocode Output-Tracing Traps

- A loop may execute zero times if its initial condition is false.
- A DO-WHILE loop executes at least once.
- Updating the loop variable in the wrong direction can create an infinite loop.
- An assignment inside a condition may differ from equality testing.
- Integer division discards the fractional part.
- Modulo with negative numbers may depend on language rules.
- Array indexes may begin at 0 or 1 depending on the pseudocode.
- The upper limit of a loop may be inclusive or exclusive.
- BREAK exits only the nearest loop.
- CONTINUE skips only the current iteration.
- A RETURN exits the current function.
- In nested loops, an inner variable may reset for every outer iteration.
- Variables declared inside a block may not exist outside that block.
- If two variables refer to the same array, modifying one reference may affect the same array.
- In a function, pass-by-value does not change the original variable.
- In pass-by-reference, modifications may persist after the function returns.
- Short-circuit evaluation may skip later conditions.
- For A AND B, if A is false, B may not be evaluated.
- For A OR B, if A is true, B may not be evaluated.
- Short-circuit behavior can prevent division-by-zero in expressions such as:
\`\`\`text
IF x ≠ 0 AND y / x > 2 THEN
\`\`\`

### Important Pseudocode MCQs

Q1. What is pseudocode?
Answer: A language-independent description of algorithmic logic.
Q2. What is the purpose of INPUT?
Answer: To read data.
Q3. What is the purpose of OUTPUT?
Answer: To display data.
Q4. What does assignment mean?
Answer: Storing a value in a variable.
Q5. What does MOD return?
Answer: The remainder after division.
Q6. What is 7 MOD 3?
Answer: 1.
Q7. What is 7 DIV 3 in integer arithmetic?
Answer: 2.
Q8. Which loop executes at least once?
Answer: DO-WHILE.
Q9. Which loop may execute zero times?
Answer: WHILE.
Q10. What does BREAK do?
Answer: Exits the nearest loop.
Q11. What does CONTINUE do?
Answer: Skips the current iteration and proceeds to the next one.
Q12. What is the purpose of a base case?
Answer: To terminate recursion.
Q13. What is the complexity of one loop from 1 to n?
Answer: O(n).
Q14. What is the complexity of two independent nested loops of size n?
Answer: O(n2)O(n^2)O(n2).
Q15. What is the complexity of repeatedly doubling a variable until n?
Answer: O(log⁡n)O( n)O(logn).
Q16. What is the result of 5 DIV 2?
Answer: 2 in integer arithmetic.
Q17. What is the result of 5 MOD 2?
Answer: 1.
Q18. What is the first valid index of a zero-based array?
Answer: 0.
Q19. What is the last valid index of an array of size n?
Answer: n - 1.
Q20. What does RETURN do?
Answer: Exits a function and optionally sends back a value.
Q21. What is a local variable?
Answer: A variable accessible only within its declared function or block.
Q22. What is a Boolean variable?
Answer: A variable containing TRUE or FALSE.
Q23. What does AND require?
Answer: Both conditions must be true.
Q24. What does OR require?
Answer: At least one condition must be true.
Q25. What does NOT TRUE produce?
Answer: FALSE.
Q26. What is an infinite loop?
Answer: A loop whose termination condition never becomes false.
Q27. What is an off-by-one error?
Answer: An error caused by incorrect loop or array boundaries.
Q28. What does pass-by-value provide?
Answer: A copy of the argument.
Q29. What does pass-by-reference provide?
Answer: Access to the original variable.
Q30. What is integer overflow?
Answer: When a calculated value exceeds the range of its data type.`,
    quiz: [
      {
            "q": "What does NOT TRUE produce?",
            "options": [
                  "Exits a function and optionally sends back a value",
                  "A variable containing TRUE or FALSE",
                  "FALSE",
                  "Both conditions must be true"
            ],
            "answer": 2,
            "explanation": "Correct answer: FALSE."
      },
      {
            "q": "What is an infinite loop?",
            "options": [
                  "A loop whose termination condition never becomes false",
                  "A variable accessible only within its declared function or block",
                  "O(n)",
                  "To read data"
            ],
            "answer": 0,
            "explanation": "Correct answer: A loop whose termination condition never becomes false."
      },
      {
            "q": "What is an off-by-one error?",
            "options": [
                  "An error caused by incorrect loop or array boundaries",
                  "At least one condition must be true",
                  "Skips the current iteration and proceeds to the next one",
                  "Exits a function and optionally sends back a value"
            ],
            "answer": 0,
            "explanation": "Correct answer: An error caused by incorrect loop or array boundaries."
      },
      {
            "q": "What does pass-by-value provide?",
            "options": [
                  "Both conditions must be true",
                  "A copy of the argument",
                  "DO-WHILE",
                  "Access to the original variable"
            ],
            "answer": 1,
            "explanation": "Correct answer: A copy of the argument."
      },
      {
            "q": "What does pass-by-reference provide?",
            "options": [
                  "Access to the original variable",
                  "2 in integer arithmetic",
                  "An error caused by incorrect loop or array boundaries",
                  "FALSE"
            ],
            "answer": 0,
            "explanation": "Correct answer: Access to the original variable."
      }
],
    drill: [
      "Revise: Common Basic Algorithms",
      "Revise: Pseudocode Output-Tracing Traps",
      "Revise: Important Pseudocode MCQs",
      "Answer from memory: What does NOT TRUE produce?",
      "Answer from memory: What is an infinite loop?",
      "Answer from memory: What is an off-by-one error?"
],
  },
  {
    id: "pseudocode-free-m6",
    number: 6,
    title: "Module 6 – Tricky Pseudocode Questions · Exam Strategy for Pseudocode",
    emoji: "🚀",
    summary: "Covers Tricky Pseudocode Questions, Exam Strategy for Pseudocode.",
    content: `## Module 6 – Tricky Pseudocode Questions

### Tricky Pseudocode Questions

**Question 1**
\`\`\`text
x ← 5
y ← 2
x ← x + y
y ← x - y
x ← x - y
PRINT x, y
\`\`\`

**Answer**
\`\`\`text
2 5
This swaps two numbers.

Question 2
\`\`\`
\`\`\`text
sum ← 0

FOR i ← 1 TO 5
    IF i MOD 2 = 0 THEN
        sum ← sum + i
    END IF
END FOR

PRINT sum
\`\`\`

**Even values**
\`\`\`text
2 + 4 = 6
Answer:
\`\`\`
\`\`\`text
6

Question 3
\`\`\`
\`\`\`text
x ← 1

FOR i ← 1 TO 3
    x ← x * 2
END FOR

PRINT x
\`\`\`

**Dry run**
\`\`\`text
x = 1
x = 2
x = 4
x = 8
\`\`\`

**Answer**
\`\`\`text
8

Question 4
\`\`\`
\`\`\`text
x ← 10

WHILE x > 1
    x ← x DIV 2
END WHILE

PRINT x
\`\`\`

**Dry run**
\`\`\`text
10 → 5 → 2 → 1
Answer:
\`\`\`
\`\`\`text
1

Question 5
\`\`\`
\`\`\`text
count ← 0

FOR i ← 1 TO 3
    FOR j ← 1 TO i
        count ← count + 1
    END FOR
END FOR

PRINT count
\`\`\`

**Iterations**
\`\`\`text
1 + 2 + 3 = 6
Answer:
\`\`\`
\`\`\`text
6

Question 6
\`\`\`
\`\`\`text
a ← 4
b ← 7

IF a > 5 OR b > 5 AND a < 5 THEN
    PRINT "YES"
ELSE
    PRINT "NO"
END IF
\`\`\`

**Assuming AND has higher precedence than OR**
\`\`\`text
a > 5 OR ((b > 5) AND (a < 5))
FALSE OR (TRUE AND TRUE)
TRUE
\`\`\`

**Answer**
\`\`\`text
YES
\`\`\`

### Exam Strategy for Pseudocode

- First identify input variables.
- Write the initial value of every variable.
- Mark every assignment.
- Track loop variables separately.
- Check loop bounds carefully.
- Calculate MOD and integer division explicitly.
- For nested loops, make a row for every iteration.
- For conditions, write TRUE or FALSE.
- Check whether ELSE IF branches are skipped after a successful condition.
- Check whether a variable is printed before or after it is updated.
- Watch for zero-based indexing.
- Check whether the loop is inclusive.
- Check whether BREAK or CONTINUE appears.
- For functions, trace parameter values and return values.
- For recursion, write the call stack from top to bottom.
- Estimate complexity only after understanding the output.
- Do not assume a loop is O(n2)O(n^2)O(n2) merely because it is nested; inspect its actual bounds.
- For a loop that doubles or halves a value, think O(log⁡n)O( n)O(logn).
- For a loop that moves through every array element, think O(n).
- Recheck the final variable values before selecting the answer.`,
    quiz: [
      {
            "q": "What is integer overflow?",
            "options": [
                  "n - 1",
                  "Exits a function and optionally sends back a value",
                  "O(log⁡n)O( n)O(logn)",
                  "When a calculated value exceeds the range of its data type"
            ],
            "answer": 3,
            "explanation": "Correct answer: When a calculated value exceeds the range of its data type."
      }
],
    drill: [
      "Revise: Tricky Pseudocode Questions",
      "Revise: Exam Strategy for Pseudocode",
      "Answer from memory: What is integer overflow?"
],
  },
];
