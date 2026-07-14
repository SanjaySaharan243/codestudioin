import type { CourseModule } from "./courseModuleTypes";

export const javaCourseModules: CourseModule[] = [
  {
    id: "java-m1",
    number: 1,
    title: "Module 1 \u2014 Java Fundamentals and Basics",
    emoji: "\u2615",
    summary: "Module 1 \u2014 Java Fundamentals and Basics",
    content: `## Module 1 — Java Fundamentals and Basics

Goal: Build a rock‑solid foundation in Java syntax, types, memory basics, control flow, strings, arrays, I/O, and common utilities so you can write, compile, run, and reason about Java programs confidently.geeksforgeeks
### 1.1 Introduction to Java
What is Java: Java is a high‑level, class‑based, object‑oriented programming language designed to be platform independent and robust; Java programs compile to bytecode that runs on the JVM (Java Virtual Machine).geeksforgeeks
Key editions: Java SE (Standard Edition) for core language/libraries, Jakarta/Java EE for enterprise, Java ME for embedded devices.vtu.ac
JVM / JRE / JDK explained:
JDK (Java Development Kit): tools to develop (javac, jar) and runtime.vtu.ac
JRE (Java Runtime Environment): JVM plus standard libraries needed to run Java apps.vtu.ac
JVM (Java Virtual Machine): executes bytecode, provides memory management and garbage collection.vtu.ac
Why Java: portability (write‑once‑run‑anywhere), large ecosystem, strong standard library, and automatic memory management.geeksforgeeks
### 1.2 Setup and Tools
Install JDK (OpenJDK or Oracle JDK), set JAVA_HOME to installation path, and add bin to PATH. Verify with javac -version and java -version.vtu.ac
IDE options: IntelliJ IDEA (recommended), Eclipse, VS Code with Java extensions.vtu.ac
Command‑line essentials: javac (compile .java to .class), java (run class), jar (package). Example:

\`\`\`bash
javac Hello.java
java Hello
\`\`\`

These commands compile and run your program; javac produces Hello.class which the JVM runs.vtu.ac
### 1.3 First Program: Hello World (structure and explanation)
Code (copy‑paste):

\`\`\`java
public class Hello {
// main method
public static void main(String[] args) {
// Output: Hello, world!
System.out.println("Hello, world!");
}
}
\`\`\`

Explanation: class declaration (Hello), main signature public static void main(String[] args) is entry point; System.out.println prints to console. Compile with javac Hello.java, run with java Hello.geeksforgeeks
Packages: put package declaration at top (package com.example;), directory structure must match package.vtu.ac
### 1.4 Java syntax and conventions
Identifiers: letters, digits, underscore, dollar sign; cannot start with digit.geeksforgeeks
Access modifiers: public, protected, default (package), private — control visibility.geeksforgeeks
main signature: public static void main(String[] args) — public for JVM access, static so it's callable without instance, String[] args holds command‑line args.vtu.ac
Comments: // single line, /* / multi‑line, /** / Javadoc. Naming: classes PascalCase, methods/variables camelCase, constants ALL_CAPS.geeksforgeeks
### 1.5 Primitive types and literals
Primitives (sizes and basic notes):
byte: 1 byte, -128 to 127.geeksforgeeks
short: 2 bytes, -2^15 to 2^15-1.geeksforgeeks
int: 4 bytes, -2^31 to 2^31-1.geeksforgeeks
long: 8 bytes, -2^63 to 2^63-1 (use L suffix for literals).geeksforgeeks
float: 4 bytes, single precision (use f suffix).geeksforgeeks
double: 8 bytes, double precision (default for decimals).geeksforgeeks
char: 2 bytes (UTF‑16 code unit).geeksforgeeks
boolean: true/false (size not precisely defined).geeksforgeeks
Literal forms:
Integer: decimal (42), hex (0x2A), binary (0b101010).geeksforgeeks
Long: 42L. Float: 3.14f. Double: 3.14. Char: 'A'. String: "text". Boolean: true/false.geeksforgeeks
Wrapper classes and auto‑boxing: Integer, Long, Double, Float, Character, Boolean — use when nullability or generics required.geeksforgeeks
### 1.6 Variables, memory, and scopes
Variable kinds:
Local variables: declared inside methods, stored on stack (lifetime limited to method execution).vtu.ac
Instance fields: per‑object, stored on heap with object.vtu.ac
Static/class fields: one per class, stored in class area/metaspace.vtu.ac
Primitive vs reference: primitives hold value directly; references hold pointer to object on heap.vtu.ac
final: marks variable immutable after assignment; final reference cannot be reseated but object contents can change (unless object itself is immutable).geeksforgeeks

\`\`\`java
**Example**
int num = 5;
String s = "quickref.me";
final int MAX = 100;
final List<String> list = new ArrayList<>(); // list reference final but contents modifiable
\`\`\`

Stack vs heap: stack holds frames and primitive locals/references; heap stores objects and arrays.vtu.ac
### 1.7 Operators and expressions
Arithmetic: + - * / %; integer division truncates toward zero. Example: 5/2 == 2.geeksforgeeks
Increment/decrement: prefix (++i) vs postfix (i++); prefix modifies then yields value; postfix yields then modifies.geeksforgeeks
Relational: ==, !=, >, >=, <, <=. For object equality use equals() unless comparing references intentionally.geeksforgeeks
Logical: && (short‑circuit), || (short‑circuit), & and | (bitwise, also non‑short‑circuit), ! (not). geeksforgeeks
Bitwise: &, |, ^, ~, <<, >>, >>> (unsigned right shift). geeksforgeeks
Assignment and compound assignment: =, +=, -=, *=, /=, %= (compound conversions may apply).geeksforgeeks
Ternary operator: condition ? expr1 : expr2.geeksforgeeks
Precedence: parentheses highest, then unary, multiplicative, additive, shifts, relational, equality, bitwise, logical, ternary, assignment. Use parentheses to clarify.geeksforgeeks
Example step‑through:
int a = 2;
int b = a++ + ++a; // evaluate: a++ yields 2 (a becomes 3), ++a makes a 4 and yields 4, so b = 2 + 4 = 6, final a = 4.geeksforgeeks
### 1.8 Control flow statements
if / else if / else:

\`\`\`java
if (x < 0) { ... } else if (x == 0) { ... } else { ... }geeksforgeeks
switch: supports ints, enums, Strings (since Java 7); since Java 14 enhanced switch expressions exist (briefly mention). Use break to avoid fallthrough. Example:
switch (month) {
case 1 -> System.out.println("January");
case 2 -> System.out.println("February");
default -> System.out.println("Other");
\`\`\`

}vtu.ac
for loops:
for (int i = 0; i < n; i++) { ... }
enhanced for: for (String s : arr) { ... } — safer for iteration.geeksforgeeks
while and do‑while:
while (cond) { ... }, do { ... } while (cond);
break and continue: break exits loop; continue skips to next iteration; labeled break supports nested loops:
outer:

\`\`\`java
for (...) {
for (...) {
if (cond) break outer;
}
\`\`\`

}geeksforgeeks
Example: counting loop and early exit.
### 1.9 Strings and StringBuilder (detailed)
Strings are immutable; operations produce new String instances; string literals may be interned in the string pool.geeksforgeeks
Creating Strings:

\`\`\`java
String s1 = "value"; // literal, may be interned
String s2 = new String("value"); // new object
String s3 = String.valueOf(123); // "123"
\`\`\`

Common methods:
length(), charAt(i), substring(beginIndex[, endIndex]), indexOf(str), lastIndexOf, contains, startsWith, endsWith, equals, equalsIgnoreCase, toLowerCase, toUpperCase, trim, split, replace, toCharArray, isEmpty.geeksforgeeks
Concatenation: + operator creates new Strings; repeated concatenation in loops is inefficient. Use StringBuilder or StringBuffer for mutable sequences:

\`\`\`java
StringBuilder sb = new StringBuilder();
sb.append("QuickRef");
sb.insert(0, "My ");
sb.delete(5, 9);
sb.append("!");
String result = sb.toString();
\`\`\`

// Example shows building and modifying with indices.geeksforgeeks
Comparison:
s1 == s2 checks reference equality; s1.equals(s2) checks content. For ordering use compareTo.geeksforgeeks
Example demonstrating immutability:

\`\`\`java
String a = "hello";
a.concat("world");
System.out.println(a); // prints "hello"
String b = a.concat("world");
System.out.println(b); // "helloworld"geeksforgeeks
\`\`\`

Performance tip: for repeated concatenation (e.g., building CSV rows or logs) use StringBuilder and preallocate capacity when possible.geeksforgeeks
### 1.10 Arrays (single and multi‑dimensional)
Declaration forms:

\`\`\`java
int[] a1;
int[] a2 = {1,2,3};
int[] a3 = new int[]{1,2,3};
int[] a4 = new int; // defaults to 0abit
\`\`\`

Access and length:
a2 == 1, arrays have .length (not method). Access out of bounds throws ArrayIndexOutOfBoundsException.geeksforgeeks
Multidimensional arrays:

\`\`\`java
int[][] matrix = { {1,2,3}, {4,5} }; // jagged arrays supported
int x = matrix; // 4vtu.ac
\`\`\`

Common utilities:
Arrays.toString(arr), Arrays.deepToString(matrix), Arrays.sort(arr), Arrays.binarySearch(arr, key). Use System.arraycopy for efficient copying.geeksforgeeks
Example: double loop to iterate matrix; reversing an array in place:

\`\`\`java
void reverse(int[] arr) {
int i=0,j=arr.length-1;
while (i<j) {
int tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
i++; j--;
}
\`\`\`

}geeksforgeeks
### 1.11 Basic I/O and user input
Console output:

\`\`\`java
System.out.println("text"); // newline
System.out.print("text"); // no newline
System.out.printf("Hello %s: %d%n", name, age); // formatted output
\`\`\`

Console input with Scanner:

\`\`\`java
Scanner in = new Scanner(System.in);
String line = in.nextLine();
int n = in.nextInt();
\`\`\`

// Caution: nextInt leaves newline; call in.nextLine() to consume remainder before nextLine() reading.geeksforgeeks
BufferedReader example (older, faster for line reading):

\`\`\`java
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
String s = br.readLine();
\`\`\`

File reading (contemporary NIO):

\`\`\`java
Path p = Paths.get("file.txt");
List<String> lines = Files.readAllLines(p, StandardCharsets.UTF_8);
\`\`\`

Example program:

\`\`\`java
import java.util.Scanner;
public class Greet {
public static void main(String[] args) {
Scanner in = new Scanner(System.in);
System.out.print("Enter name: ");
String name = in.nextLine();
System.out.print("Enter age: ");
int age = in.nextInt();
System.out.printf("Hello %s, age %d%n", name, age);
in.close();
}
\`\`\`

}vtu.ac
### 1.12 Consolidated Cheat‑sheet (your provided content, organized)
Hello world and compile/run:

\`\`\`bash
javac Hello.java
java Hello
\`\`\`

Output: Hello, world!vtu.ac
Variables examples:

\`\`\`java
int num = 5;
float floatNum = 5.99f;
char letter = 'D';
boolean bool = true;
String site = "quickref.me";geeksforgeeks
\`\`\`

Primitive Data Types (size, default, range): (condensed)
byte 1 byte, short 2 byte, int 4 byte, long 8 byte, float 4 byte, double 8 byte, char 2 byte, boolean N/A.geeksforgeeks
Strings quick facts and operations: creation, concatenation rules, StringBuilder usage, immutability, comparison using equals(), common methods (length, charAt, substring, indexOf, toUpperCase, toLowerCase, trim). Example concatenations:

\`\`\`java
String s = 3 + "str" + 3; // "3str3"
String s = 3 + 3 + "str"; // "6str"geeksforgeeks
\`\`\`

Loops example:
for (char c: "QuickRef".toCharArray()) System.out.print(c + "-"); // Q-u-i-c-k-R-e-f-geeksforgeeks
Arrays examples and initialization (single & multi‑dimensional); Arrays.deepToString(matrix).geeksforgeeks
Swap using temp:
int a=1,b=2; int temp=a; a=b; b=temp;geeksforgeeks
Type casting:
widening: int i=10; long l=i;
narrowing: double d=10.02; long l=(long)d;geeksforgeeks
Parse/format helpers: String.valueOf(10), Integer.parseInt("10"), Double.parseDouble("10")geeksforgeeks
Conditionals and switch example (use break after case to avoid fallthrough). Ternary operator usage.
User input snippet with Scanner.geeksforgeeks
Java Collections quick table (condensed):
ArrayList (List): ordered, allows duplicates, not synchronized.geeksforgeeks
Vector: synchronized List.geeksforgeeks
LinkedList: List and Deque.geeksforgeeks
HashSet: no order, no duplicates.geeksforgeeks
LinkedHashMap: preserves insertion order, map.geeksforgeeks
HashMap: key→value map, one null key allowed.geeksforgeeks
Common Math methods: Math.max, Math.min, Math.abs, Math.sqrt, Math.pow, Math.round, Math.sin, Math.cos, Math.tan, Math.log, Math.toDegrees, Math.toRadians.geeksforgeeks
Try/catch/finally template:
try { /* risky code / } catch(Exception e) { e.printStackTrace(); } finally { / always runs */ }geeksforgeeks
Common snippets: StringBuilder operations (append, delete, insert), Arrays.sort, Collections utility usage, forEach lambda, HashMap get/put basics.geeksforgeeks
### 1.13 Exercises (with hints)
Easy
Print first N Fibonacci numbers. Hint: iterative loop with two variables.geeksforgeeks
Check if a number is prime. Hint: check divisibility up to sqrt(n).geeksforgeeks
Medium
Reverse words in a sentence preserving word order (e.g., "hello world" -> "olleh dlrow"). Hint: split by whitespace, reverse each string.geeksforgeeks
CLI calculator supporting + - * / and integer operands using switch.geeksforgeeks
Hard
Implement a dynamic array (like ArrayList): internal int[] buffer, add, removeAt(index), get(index), resize to double capacity when full. Include tests.geeksforgeeks
CLI contact manager storing contacts in CSV, with add/list/search/delete and save/load using Files API.vtu.ac
### 1.14 Debugging and common errors
Read stack traces from top to bottom; the first "Caused by" often shows root cause.vtu.ac
Frequent errors: NullPointerException (dereferencing null), NumberFormatException (parsing invalid strings), ArrayIndexOutOfBoundsException, ClassCastException.vtu.ac
Tips: use debugger to step through, set breakpoints, inspect variables, and reproduce minimal failing example.vtu.ac
### 1.15 Mini project (end of module)
Contact Manager (in‑memory then file persistence)
Requirements: add contact (name, phone, email), list all contacts, search by name (case‑insensitive), delete by id, save/load from CSV.vtu.ac
Suggested steps:
Design Contact class (fields, constructor, toString).
Build ContactManager with List<Contact> and methods add, list, search, delete, save, load.
Build CLI (main) using Scanner to read commands and call ContactManager methods.
Persist using Files.write/Files.readAllLines or simple serialization.
This practice reinforces classes, lists, I/O, string parsing, and exception handling.`,
    quiz: [
      {
            "q": "Which statement best describes Module 1 \u2014 Java Fundamentals and Basics?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 1 \u2014 Java Fundamentals and Basics."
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
      "Re-implement the main example from this module (Module 1 \u2014 Java Fundamentals and Basics) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "java-m2",
    number: 2,
    title: "Module 2 \u2014 Object-Oriented Programming in Java",
    emoji: "\ud83e\uddf1",
    summary: "Module 2 \u2014 Object-Oriented Programming in Java",
    content: `## Module 2 — Object-Oriented Programming in Java

### 2.1 What is OOP?
Object-Oriented Programming is a programming style that organizes software around objects rather than just functions. An object combines data and behavior, which makes code easier to model, reuse, and maintain.
Core idea
Data = fields/attributes.
Behavior = methods/functions.
Object = a real-world entity represented in code.
Why OOP matters
It helps manage large codebases.
It improves code reuse through inheritance and composition.
It makes code easier to test and extend.
It is the foundation of most Java applications, frameworks, and interview problems.
Real-world analogy
A Car object may have:
Data: color, brand, speed.
Behavior: start(), stop(), accelerate().

### 2.2 Class and Object
A class is a blueprint. An object is a runtime instance of that blueprint.
**Definition**
Class: template for creating objects.
Object: actual entity created from a class.
**Example**
\\`\\`\\`java
class Car {
\\`\\`\\`

    String brand;
    String color;

    void drive() {
        System.out.println("The car is driving");
    }
}

public class Main {
    public static void main(String[] args) {
        Car c1 = new Car();
        c1.brand = "Toyota";
        c1.color = "Red";
        c1.drive();

        System.out.println(c1.brand);
        System.out.println(c1.color);
    }
}
**Explanation**
Car is the class.
c1 is an object.
new Car() allocates memory and creates the object.
. is used to access fields and methods.

### 2.3 Constructors
A constructor is a special method used to initialize objects when they are created.
Properties of constructor
Same name as class.
No return type.
Called automatically when object is created.
**Example**
\\`\\`\\`java
class Student {
\\`\\`\\`

    String name;
    int age;

    Student(String n, int a) {
        name = n;
        age = a;
    }

    void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Rahul", 21);
        s1.display();
    }
}
Types of constructors
Default constructor: provided by compiler if no constructor is written.
Parameterized constructor: takes input values.
No-arg constructor: explicitly written with no parameters.
Why constructors are useful
They ensure objects start in a valid state.
They reduce repetitive initialization code.

### 2.4 The this keyword
this refers to the current object.
Uses of this
Distinguish instance variables from parameters.
Call another constructor in same class.
Pass current object as argument.
Return current object from a method.
**Example**
\\`\\`\\`java
class Employee {
\\`\\`\\`

    String name;
    int id;

    Employee(String name, int id) {
        this.name = name;
        this.id = id;
    }

    void show() {
        System.out.println(this.name + " " + this.id);
    }
}
Step-by-step
The parameter name shadows the instance variable name.
this.name means the field inside the object.
name alone means the constructor parameter.

### 2.5 Static keyword
static means the member belongs to the class, not to individual objects.
Static variables
Shared across all objects.
Static methods
Can be called without object creation.
**Example**
\\`\\`\\`java
class Counter {
    static int count = 0;

    Counter() {
        count++;
    }

    static void displayCount() {
        System.out.println("Count = " + count);
    }
}

public class Main {
    public static void main(String[] args) {
        new Counter();
        new Counter();
        Counter.displayCount();
    }
}
\\`\\`\\`

Important points
Static methods cannot directly access instance variables.
Static methods cannot use this.
main is static because JVM calls it without creating an object.

### 2.6 Encapsulation
Encapsulation means hiding internal data and exposing only safe operations through methods.
**Definition**
Encapsulation = data hiding + controlled access.
How to implement
Make fields private.
Provide public getters and setters.
**Example**
\\`\\`\\`java
class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        balance = initialBalance;
    }

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public void withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
        }
    }
}
\\`\\`\\`

Why it is important
Protects data from invalid changes.
Makes code easier to debug.
Allows internal implementation to change without breaking users.

### 2.7 Access Modifiers
Access modifiers control visibility of classes, fields, methods, and constructors.
Types
public: accessible everywhere.
private: accessible only inside the class.
protected: accessible in same package and subclasses.
default/no modifier: accessible within same package.
**Example**
\\`\\`\\`java
class Demo {
    public int a = 10;
    private int b = 20;
    protected int c = 30;
    int d = 40;
}
\\`\\`\\`

Rule of thumb
Use private for fields.
Use public for behavior you want to expose.
Avoid exposing internals directly.

### 2.8 Inheritance
Inheritance allows one class to acquire properties and behavior of another class.
**Definition**
Parent class = superclass.
Child class = subclass.
**Syntax**
\\`\\`\\`java
class Animal {
    void eat() {
        System.out.println("Animal eats");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Dog barks");
    }
}
\\`\\`\\`

**Example**
\\`\\`\\`java
public class Main {
    public static void main(String[] args) {
        Dog d = new Dog();
        d.eat();
        d.bark();
    }
}
\\`\\`\\`

Benefits
Code reuse.
Easier extension.
Supports polymorphism.
Important note
Java supports single inheritance for classes, meaning a class can extend only one class.

### 2.9 Method Overriding
Method overriding happens when a child class provides its own implementation of a parent class method.
Conditions
Same method name.
Same parameters.
Same return type or covariant return.
Must be inherited.
**Example**
\\`\\`\\`java
class Animal {
    void sound() {
        System.out.println("Animal sound");
    }
}

class Dog extends Animal {
    @Override
    void sound() {
        System.out.println("Bark");
    }
}
\\`\\`\\`

Why it matters
Enables runtime polymorphism.
Lets subclasses specialize behavior.

### 2.10 Polymorphism
Polymorphism means “many forms.”
Two types
Compile-time polymorphism: method overloading.
Runtime polymorphism: method overriding.
Method overloading example
\\`\\`\\`java
class MathUtil {
    int add(int a, int b) {
        return a + b;
    }

    int add(int a, int b, int c) {
        return a + b + c;
    }
}
\\`\\`\\`

Runtime polymorphism example
\\`\\`\\`java
class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Cat extends Animal {
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal a = new Cat();
        a.sound();
    }
}
\\`\\`\\`

**Explanation**
Reference type is Animal.
Actual object is Cat.
Method call is decided at runtime.

### 2.11 Abstraction
Abstraction means exposing only essential details and hiding implementation complexity.
Ways to achieve abstraction in Java
Abstract class
Interface
Abstract class example
\\`\\`\\`java
abstract class Shape {
    abstract double area();

    void display() {
        System.out.println("Shape");
    }
}
\\`\\`\\`

Concrete subclass
\\`\\`\\`java
class Circle extends Shape {
    double radius;

    Circle(double radius) {
        this.radius = radius;
    }

    double area() {
        return Math.PI * radius * radius;
    }
}
\\`\\`\\`

Key points
Abstract class may contain abstract and concrete methods.
Cannot instantiate abstract class.
Child class must implement abstract methods unless child is also abstract.

### 2.12 Interface
An interface defines a contract that classes must follow.
**Example**
\\`\\`\\`java
interface Flyable {
    void fly();
}

class Bird implements Flyable {
    public void fly() {
        System.out.println("Bird is flying");
    }
}
\\`\\`\\`

Important points
Methods are public abstract by default.
Fields are public static final by default.
A class can implement multiple interfaces.
Why interfaces are useful
Support multiple inheritance of type.
Decouple implementation from contract.
Widely used in frameworks and design patterns.

### 2.13 Abstract Class vs Interface
Feature
Abstract Class
Interface
Methods
Abstract + concrete
Mostly abstract, also default/static methods
Fields
Instance variables allowed
Only constants
Inheritance
One class only
Multiple interfaces possible
Constructor
Allowed
Not allowed
Use case
Shared base behavior
Common contract

### 2.14 Composition vs Inheritance
Composition means building classes using other classes as fields.
**Example**
\\`\\`\\`java
class Engine {
    void start() {
        System.out.println("Engine started");
    }
}

class Car {
    private Engine engine = new Engine();

    void startCar() {
        engine.start();
    }
}
\\`\\`\\`

Why composition is preferred often
More flexible than inheritance.
Reduces tight coupling.
Easier to change behavior.
Rule
Prefer composition when the relationship is “has-a”.
Use inheritance when the relationship is clearly “is-a”.

### 2.15 super keyword
super refers to the parent class.
Uses
Call parent constructor.
Access parent methods.
Access parent fields.
**Example**
\\`\\`\\`java
class Parent {
    Parent() {
        System.out.println("Parent constructor");
    }

    void show() {
        System.out.println("Parent show");
    }
}

class Child extends Parent {
    Child() {
        super();
        System.out.println("Child constructor");
    }

    void show() {
        super.show();
        System.out.println("Child show");
    }
}
\\`\\`\\`

### 2.16 Final keyword
final makes a variable, method, or class restricted.
Uses
Final variable: cannot be reassigned.
Final method: cannot be overridden.
Final class: cannot be extended.
**Example**
\\`\\`\\`java
final class A {
}

class B {
    final void test() {
        System.out.println("Test");
    }
}
\\`\\`\\`

Important note
Final does not make objects immutable automatically; it only prevents reassignment of the reference.

### 2.17 Nested and Inner Classes
Java supports classes inside classes.
Types
Static nested class
Non-static inner class
Local inner class
Anonymous inner class
**Example**
\\`\\`\\`java
class Outer {
    class Inner {
        void show() {
            System.out.println("Inner class");
        }
    }
}
\\`\\`\\`

Why use them
Logical grouping.
Better encapsulation.
Useful in event handling and helper structures.

### 2.18 Object lifecycle and garbage collection
Objects are created on heap using new. When no references remain, they become eligible for garbage collection.
**Example**
\\`\\`\\`java
\\`\\`\\`

String s = new String("Java");
s = null;
Garbage collection notes
JVM automatically reclaims unused memory.
You cannot force GC reliably.
System.gc() is only a request.

### 2.19 Common OOP interview questions
What is encapsulation?
Difference between abstraction and encapsulation.
Abstract class vs interface.
Overloading vs overriding.
Composition vs inheritance.
What is runtime polymorphism?
Why is main static?
What is the use of this and super?

### 2.20 Practical example: Student model
\\`\\`\\`java
class Student {
    private String name;
    private int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public String getName() {
        return name;
    }

    public int getAge() {
        return age;
    }

    public void display() {
        System.out.println(name + " " + age);
    }
}

public class Main {
    public static void main(String[] args) {
        Student s = new Student("Aman", 22);
        s.display();
    }
}
\\`\\`\\`

### 2.21 Practice tasks
Create a Book class with title, author, price, and display method.
Create a BankAccount class with deposit and withdraw methods.
Create an abstract Shape class and implement Circle and Rectangle.
Create an interface Printable and implement it in two classes.
Show method overriding using Animal and Dog.
Demonstrate composition using Car and Engine.

### 2.22 Interview-ready summary
Class is a blueprint, object is an instance.
Encapsulation protects data using private fields and public methods.
Inheritance promotes reuse via extends.
Polymorphism lets same method call behave differently.
Abstraction hides implementation details via abstract classes and interfaces.
Composition is often better than deep inheritance.
Module 3 is the Collections Framework and Core APIs unit. I’ll give you a course-style version with definitions, examples, and interview-focused notes, organized so you can study it as a proper module.docs.oracle+1`,
    quiz: [
      {
            "q": "Which statement best describes Module 2 \u2014 Object-Oriented Programming in Java?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 2 \u2014 Object-Oriented Programming in Java."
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
      "Re-implement the main example from this module (Module 2 \u2014 Object-Oriented Programming in Java) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "java-m3",
    number: 3,
    title: "Module 3 \u2014 Collections Framework and Core APIs",
    emoji: "\ud83d\udcda",
    summary: "Module 3 \u2014 Collections Framework and Core APIs",
    content: `## Module 3 — Collections Framework and Core APIs

### 3.1 What is the Collections Framework?
The Java Collections Framework is a unified architecture for storing and manipulating groups of objects. It gives you standard interfaces, implementations, and algorithms so you don’t have to build everything from scratch.docs.oracle+1
Why it exists
To store data in a consistent way.
To reduce boilerplate and improve code reuse.
To separate interface from implementation.
To provide ready-made algorithms like sorting and searching.docs.oracle+1
Main parts
Interfaces: Collection, List, Set, Queue, Deque, Map.
Implementations: ArrayList, HashSet, HashMap, LinkedList, TreeMap, etc.
Algorithms: Collections.sort(), binarySearch(), shuffle(), and more.docs.oracle+1

### 3.2 Collection hierarchy
The root interface for most group-based structures is Collection. Map is separate because it stores key-value pairs instead of single elements.oracle+1
Core hierarchy
Collection
List
Set
Queue
Deque
Map is its own hierarchy.oracle+1
Quick mental model
List: ordered, allows duplicates, index-based access.
Set: unique elements.
Queue: processing in order.
Deque: double-ended queue.
Map: key-value pairs.w3schools+1

### 3.3 List interface
A List is an ordered collection that allows duplicates and preserves insertion order. Use it when order matters and you need indexed access.w3schools+1
Common implementations
ArrayList
LinkedList
Vector
CopyOnWriteArrayListdocs.oracle+1
**Example**
\\`\\`\\`java
import java.util.*;

public class ListDemo {
    public static void main(String[] args) {
        List<String> names = new ArrayList<>();
        names.add("Aman");
        names.add("Riya");
        names.add("Aman");

        System.out.println(names);
        System.out.println(names.get(1));
    }
}
\\`\\`\\`

Important operations
add()
get()
set()
remove()
size()
contains()docs.oracle
When to use ArrayList
Fast random access.
Frequent reads.
Moderate appends.w3schools
When to use LinkedList
Frequent insertions/deletions in the middle or ends.
Less ideal for random access.w3schools

### 3.4 Set interface
A Set stores unique elements only. Duplicate values are automatically ignored.docs.oracle+1
Common implementations
HashSet
LinkedHashSet
TreeSetdocs.oracle+1
**Example**
\\`\\`\\`java
import java.util.*;

public class SetDemo {
    public static void main(String[] args) {
        Set<Integer> nums = new HashSet<>();
        nums.add(10);
        nums.add(20);
        nums.add(10);

        System.out.println(nums);
    }
}
\\`\\`\\`

Differences
HashSet: no order guarantee, fast average performance.
LinkedHashSet: maintains insertion order.
TreeSet: sorted order.w3schools+1
Use cases
Remove duplicates.
Fast membership checking.
Sorted unique data with TreeSet.docs.oracle

### 3.5 Map interface
A Map stores key-value pairs. Keys are unique, values can repeat. Map is not a subtype of Collection, but it is part of the Collections Framework.oracle+1
Common implementations
HashMap
LinkedHashMap
TreeMap
Hashtable
ConcurrentHashMapdocs.oracle+1
**Example**
\\`\\`\\`java
import java.util.*;

public class MapDemo {
    public static void main(String[] args) {
        Map<Integer, String> map = new HashMap<>();
        map.put(1, "Java");
        map.put(2, "Python");
        map.put(3, "C++");

        System.out.println(map.get(2));
        System.out.println(map);
    }
}
\\`\\`\\`

Common methods
put()
get()
remove()
containsKey()
containsValue()
keySet()
values()
entrySet()docs.oracle+1
Use cases
Counting frequencies.
Storing lookup tables.
Fast key-based retrieval.docs.oracle

### 3.6 Queue and Deque
Queues are used for processing elements in a particular order, usually FIFO. Deque allows insertion and removal at both ends.w3schools+1
Example with Queue
\\`\\`\\`java
import java.util.*;

public class QueueDemo {
    public static void main(String[] args) {
        Queue<String> q = new LinkedList<>();
        q.add("A");
        q.add("B");
        q.add("C");

        System.out.println(q.poll());
        System.out.println(q.peek());
    }
}
\\`\\`\\`

Example with Deque
\\`\\`\\`java
import java.util.*;

public class DequeDemo {
    public static void main(String[] args) {
        Deque<Integer> dq = new ArrayDeque<>();
        dq.addFirst(10);
        dq.addLast(20);
        dq.addFirst(5);

        System.out.println(dq);
        System.out.println(dq.removeFirst());
        System.out.println(dq.removeLast());
    }
}
\\`\\`\\`

When to use
Queue: task scheduling, BFS.
Deque: stacks, sliding windows, double-ended processing.docs.oracle+1

### 3.7 ArrayList in detail
ArrayList is one of the most used collection classes because it offers dynamic sizing and efficient indexed access. It is backed by an array internally.w3schools+1
**Example**
\\`\\`\\`java
import java.util.*;

public class ArrayListDemo {
    public static void main(String[] args) {
        List<Integer> nums = new ArrayList<>();

        nums.add(10);
        nums.add(20);
        nums.add(30);

        System.out.println(nums.get(0));
        nums.set(1, 25);
        nums.remove(2);

        for (int n : nums) {
            System.out.println(n);
        }
    }
}
\\`\\`\\`

Key points
Dynamic resizing.
Fast get() by index.
remove(0) is slower because elements shift.docs.oracle

### 3.8 HashMap in detail
HashMap is a hash table-based map implementation. It gives average constant-time performance for put and get operations when hashing is good.w3schools+1
**Example**
\\`\\`\\`java
import java.util.*;

public class HashMapDemo {
    public static void main(String[] args) {
        Map<String, Integer> freq = new HashMap<>();
\\`\\`\\`

        String[] words = {"java", "python", "java", "c++", "java"};
        for (String w : words) {
            freq.put(w, freq.getOrDefault(w, 0) + 1);
        }

        System.out.println(freq);
    }
}
Important notes
One null key is allowed in HashMap.docs.oracle
Ordering is not guaranteed.
Excellent for counting and lookup.w3schools

### 3.9 HashSet in detail
HashSet stores unique values using hashing. It is backed by a HashMap internally.docs.oracle+1
**Example**
\\`\\`\\`java
import java.util.*;

public class HashSetDemo {
    public static void main(String[] args) {
        Set<String> set = new HashSet<>();
        set.add("dog");
        set.add("cat");
        set.add("dog");

        System.out.println(set.contains("cat"));
        System.out.println(set);
    }
}
\\`\\`\\`

Use cases
Duplicate removal.
Membership checking.
Fast set operations.docs.oracle

### 3.10 TreeSet and TreeMap
TreeSet and TreeMap keep elements in sorted order using a tree structure. They are useful when you want ordered data rather than just fast lookup.w3schools+1
**Example**
\\`\\`\\`java
import java.util.*;

public class TreeDemo {
    public static void main(String[] args) {
        Set<Integer> set = new TreeSet<>();
        set.add(30);
        set.add(10);
        set.add(20);

        System.out.println(set);
    }
}
\\`\\`\\`

Notes
Sorting is natural ordering unless a comparator is provided.
Operations are generally slower than hash-based structures.
Great when you need sorted traversal.docs.oracle

### 3.11 Iteration techniques
Java offers several ways to traverse collections. Choosing the right one depends on whether you need modification or simple read access.docs.oracle+1
Common methods
Enhanced for loop.
Iterator.
ListIterator.
forEach with lambda.
Example with Iterator
\\`\\`\\`java
import java.util.*;

public class IteratorDemo {
    public static void main(String[] args) {
        List<String> list = new ArrayList<>();
        list.add("A");
        list.add("B");

        Iterator<String> it = list.iterator();
        while (it.hasNext()) {
            System.out.println(it.next());
        }
    }
}
\\`\\`\\`

Why Iterator matters
Safe removal while iterating.
Works across collection types.docs.oracle

### 3.12 Common algorithms
The Collections Framework includes ready-made algorithms for sorting and searching. This saves time and reduces bugs.docs.oracle+1
Examples
\\`\\`\\`java
import java.util.*;

public class AlgoDemo {
    public static void main(String[] args) {
        List<Integer> nums = Arrays.asList(5, 2, 9, 1);
\\`\\`\\`

        Collections.sort(nums);
        System.out.println(nums);

        int index = Collections.binarySearch(nums, 5);
        System.out.println(index);
    }
}
Other useful utilities
Collections.reverse()
Collections.shuffle()
Collections.max()
Collections.min()docs.oracle

### 3.13 Wrapper classes and autoboxing
Primitive types are wrapped by object classes when needed in collections. This is called boxing; the reverse is unboxing.docs.oracle
Wrapper classes
Integer
Long
Double
Float
Boolean
Characterdocs.oracle
**Example**
\\`\\`\\`java
List<Integer> list = new ArrayList<>();
list.add(10); // autoboxing from int to Integer
int x = list.get(0); // unboxing
\\`\\`\\`

### 3.14 Arrays utility class
The Arrays class provides helper methods for arrays. It is heavily used in coding interviews and practical programming.docs.oracle
Common methods
Arrays.toString()
Arrays.deepToString()
Arrays.sort()
Arrays.binarySearch()
Arrays.copyOf()
Arrays.fill()docs.oracle
**Example**
\\`\\`\\`java
import java.util.*;

public class ArraysDemo {
    public static void main(String[] args) {
        int[] arr = {4, 2, 7, 1};
\\`\\`\\`

        Arrays.sort(arr);
        System.out.println(Arrays.toString(arr));
    }
}

### 3.15 Objects, Optional, and utility APIs
java.util.Objects and Optional help write cleaner, safer code. They are part of the modern Java core API set.docs.oracle
Examples
\\`\\`\\`java
import java.util.Objects;
import java.util.Optional;
\\`\\`\\`

String s = Objects.requireNonNull("hello");
Optional<String> op = Optional.of("Java");
System.out.println(op.get());
Use Optional when
A value may be absent.
You want to avoid returning null directly.docs.oracle

### 3.16 Practical patterns
Use collections based on what you need, not by habit. This is one of the most important design decisions in Java interviews and production code.w3schools+1
Selection guide
Need order and duplicates? Use List.
Need uniqueness? Use Set.
Need key-value lookup? Use Map.
Need priority processing? Use Queue or PriorityQueue.
Need both-end access? Use Deque.w3schools+1

### 3.17 Interview-focused comparison table
Structure
Order
Duplicates
Nulls
Typical use
ArrayList
Yes
Yes
Yes
Fast indexed access
LinkedList
Yes
Yes
Yes
Insert/delete heavy tasks
HashSet
No
No
One null
Unique elements
TreeSet
Sorted
No
No
Sorted unique data
HashMap
No
Keys unique
One null key
Lookup and counting
LinkedHashMap
Insertion order
Keys unique
One null key
Ordered map
TreeMap
Sorted by key
Keys unique
No
Sorted key-based access

### 3.18 Common interview questions
Difference between ArrayList and LinkedList.
Difference between HashMap and TreeMap.
Difference between HashSet and TreeSet.
Why does HashMap allow one null key?
What is autoboxing?
Why is Map not part of Collection?
When would you use Deque over Stack?

### 3.19 Practice tasks
Count frequency of characters in a string using HashMap.
Remove duplicates from an integer array using HashSet.
Sort a list of student names alphabetically.
Implement an LRU-like access pattern using LinkedHashMap.
Find first non-repeating character in a string.
Build a menu-driven program using ArrayList and Scanner.

### 3.20 Mini project idea
Build a simple Student Registry:
Store student ID and name in HashMap.
Keep insertion order using LinkedHashMap.
Allow add, search, delete, display, and sort by ID.
Use ArrayList for listing and filtering results.
Core API notes
The core Java APIs most relevant in this module live in java.util, especially the collections, Arrays, Collections, Objects, and Optional utilities. The official Java platform documentation describes collections as a unified framework with interfaces, implementations, algorithms, wrappers, and concurrent variants.`,
    quiz: [
      {
            "q": "Which statement best describes Module 3 \u2014 Collections Framework and Core APIs?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 3 \u2014 Collections Framework and Core APIs."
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
      "Re-implement the main example from this module (Module 3 \u2014 Collections Framework and Core APIs) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "java-m4",
    number: 4,
    title: "Module 4 \u2014 Exceptions, Generics, File I/O, and Lambdas",
    emoji: "\ud83e\udde9",
    summary: "Module 4 \u2014 Exceptions, Generics, File I/O, and Lambdas",
    content: `## Module 4 — Exceptions, Generics, File I/O, and Lambdas

### 4.1 Exception handling
An exception is an event that interrupts the normal flow of a program. In Java, exceptions are objects that describe what went wrong and where.ycpcs.github
Why exceptions matter
They help you handle errors gracefully.
They prevent program crashes in expected failure cases.
They make debugging easier by showing stack traces.courseware.cutm.ac+1
Exception hierarchy
Throwable
Exception
Checked exceptions
Runtime exceptions
Errorcourseware.cutm.ac
Checked vs unchecked
Checked exceptions must be handled or declared.
Unchecked exceptions usually represent programming mistakes, such as null access or invalid indexes.ycpcs.github+1
Basic try-catch
\\`\\`\\`java
public class ExceptionDemo {
    public static void main(String[] args) {
        try {
            int a = 10 / 0;
            System.out.println(a);
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}
\\`\\`\\`

**Explanation**
Code inside try may throw an exception.
catch handles the specific failure.
If no exception occurs, catch is skipped.

### 4.2 Multiple catch blocks
You can handle different exceptions in different ways.
\\`\\`\\`java
public class MultiCatchDemo {
    public static void main(String[] args) {
        try {
            int[] arr = {1, 2, 3};
            System.out.println(arr[5]);
        } catch (ArithmeticException e) {
            System.out.println("Math error");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Invalid index");
        } catch (Exception e) {
            System.out.println("Some other error");
        }
    }
}
\\`\\`\\`

Rule
Put more specific exceptions before broader ones.
Otherwise the broader catch may consume them first.

### 4.3 Finally block
finally runs whether an exception occurs or not, as long as the JVM does not exit abruptly.
\\`\\`\\`java
public class FinallyDemo {
    public static void main(String[] args) {
        try {
            int x = 5 / 1;
            System.out.println(x);
        } catch (Exception e) {
            System.out.println("Error");
        } finally {
            System.out.println("This always runs");
        }
    }
}
\\`\\`\\`

Use cases
Closing resources.
Cleanup tasks.
Releasing locks or handles.ycpcs.github+1

### 4.4 Throw and throws
throw is used to explicitly throw an exception. throws is used in a method signature to declare possible exceptions.courseware.cutm.ac
Example with throw
\\`\\`\\`java
public class ThrowDemo {
    static void checkAge(int age) {
        if (age < 18) {
            throw new IllegalArgumentException("Not eligible");
        }
        System.out.println("Allowed");
    }

    public static void main(String[] args) {
        checkAge(20);
    }
}
\\`\\`\\`

Example with throws
\\`\\`\\`java
import java.io.*;

public class ThrowsDemo {
    static void readFile() throws IOException {
        throw new IOException("File not found");
    }

    public static void main(String[] args) {
        try {
            readFile();
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
\\`\\`\\`

### 4.5 Custom exceptions
You can define your own exception class when built-in exceptions are not expressive enough.
\\`\\`\\`java
class InvalidMarkException extends Exception {
    InvalidMarkException(String message) {
        super(message);
    }
}

public class CustomExceptionDemo {
    static void checkMarks(int marks) throws InvalidMarkException {
        if (marks < 0 || marks > 100) {
            throw new InvalidMarkException("Marks must be between 0 and 100");
        }
        System.out.println("Valid marks");
    }

    public static void main(String[] args) {
        try {
            checkMarks(120);
        } catch (InvalidMarkException e) {
            System.out.println(e.getMessage());
        }
    }
}
\\`\\`\\`

When to use custom exceptions
Business rule violations.
Domain-specific validation.
Better error readability.

### 4.6 Nested try blocks
Nested try blocks are useful when different sections can fail independently.
\\`\\`\\`java
public class NestedTryDemo {
    public static void main(String[] args) {
        try {
            try {
                int a = 10 / 0;
            } catch (ArithmeticException e) {
                System.out.println("Inner catch");
            }

            int[] arr = {1, 2};
            System.out.println(arr[5]);
        } catch (Exception e) {
            System.out.println("Outer catch");
        }
    }
}
\\`\\`\\`

### 4.7 Generics
Generics let you write type-safe code that works with multiple types.
Why generics are useful
Prevents runtime ClassCastException.
Improves code reusability.
Makes APIs more readable.
Generic class example
\\`\\`\\`java
class Box<T> {
    private T value;

    public void set(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }
}
\\`\\`\\`

Usage
\\`\\`\\`java
public class GenericDemo {
    public static void main(String[] args) {
        Box<Integer> b1 = new Box<>();
        b1.set(10);
        System.out.println(b1.get());

        Box<String> b2 = new Box<>();
        b2.set("Java");
        System.out.println(b2.get());
    }
}
\\`\\`\\`

### 4.8 Generic methods
A method can also be generic.
\\`\\`\\`java
public class GenericMethodDemo {
    public static <T> void printArray(T[] arr) {
        for (T item : arr) {
            System.out.println(item);
        }
    }

    public static void main(String[] args) {
        Integer[] nums = {1, 2, 3};
\\`\\`\\`

        String[] names = {"Aman", "Riya"};
        printArray(nums);
        printArray(names);
    }
}
Key idea
<T> appears before return type.
Works with any object type.

### 4.9 Bounded type parameters
Sometimes you want to restrict which types can be used.
\\`\\`\\`java
class Calculator<T extends Number> {
    T value;

    Calculator(T value) {
        this.value = value;
    }

    double square() {
        return value.doubleValue() * value.doubleValue();
    }
}
\\`\\`\\`

Meaning
T extends Number allows Integer, Double, Long, etc.
Prevents unrelated types like String.

### 4.10 Wildcards
Wildcards help when writing flexible generic code.
Unbounded wildcard
\\`\\`\\`java
public static void printList(List<?> list) {
    for (Object obj : list) {
        System.out.println(obj);
    }
}
\\`\\`\\`

Upper bounded wildcard
? extends T means read-only producer.
Lower bounded wildcard
? super T means write-friendly consumer.
PECS rule
Producer Extends.
Consumer Super.studocu

### 4.11 Collections and generics together
Generics are essential in collections.
\\`\\`\\`java
List<String> names = new ArrayList<>();
Map<Integer, String> map = new HashMap<>();
Set<Double> scores = new HashSet<>();
\\`\\`\\`

Why this is important
Type safety.
No need for casting.
Cleaner code.

### 4.12 File I/O basics
File I/O means reading from and writing to files. Java provides older stream APIs and newer NIO APIs for this.scribd+1
Character streams
FileReader
FileWriter
Byte streams
FileInputStream
FileOutputStream
Example: write text file
\\`\\`\\`java
import java.io.*;

public class WriteFileDemo {
    public static void main(String[] args) {
        try (FileWriter fw = new FileWriter("data.txt")) {
            fw.write("Hello Java\\n");
            fw.write("File writing example");
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
\\`\\`\\`

Example: read text file
\\`\\`\\`java
import java.io.*;

public class ReadFileDemo {
    public static void main(String[] args) {
        try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
\\`\\`\\`

            String line;
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}

### 4.13 Try-with-resources
This is the preferred way to handle closable resources.
\\`\\`\\`java
try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
    System.out.println(br.readLine());
} catch (IOException e) {
    System.out.println(e.getMessage());
}
\\`\\`\\`

Why it is better
Automatically closes resources.
Reduces boilerplate.
Prevents leaks.

### 4.14 Java NIO.2 file API
Modern file handling often uses java.nio.file.scribd+1
**Example**
\\`\\`\\`java
import java.nio.file.*;
import java.io.IOException;
import java.util.List;

public class NioDemo {
    public static void main(String[] args) throws IOException {
        Path path = Paths.get("data.txt");
        List<String> lines = Files.readAllLines(path);
        for (String line : lines) {
            System.out.println(line);
        }
    }
}
\\`\\`\\`

Useful classes
Path
Paths
Files
Useful operations
Files.exists()
Files.readAllLines()
Files.write()
Files.copy()
Files.delete()scribd

### 4.15 Serialization
Serialization converts an object into a byte stream so it can be stored or transferred. Deserialization rebuilds the object from bytes.courseware.cutm.ac
**Example**
\\`\\`\\`java
import java.io.*;

class Student implements Serializable {
\\`\\`\\`

    String name;
    int age;

    Student(String name, int age) {
        this.name = name;
        this.age = age;
    }
}
Notes
Mark class with Serializable.
Use transient for fields you do not want serialized.

### 4.16 Lambda expressions
A lambda is a short anonymous function. It is used with functional interfaces.w3schools
**Syntax**
\\`\\`\\`java
(parameters) -> expression
\\`\\`\\`

**Example**
\\`\\`\\`java
interface Printer {
    void print(String msg);
}

public class LambdaDemo {
    public static void main(String[] args) {
        Printer p = msg -> System.out.println(msg);
        p.print("Hello from lambda");
    }
}
\\`\\`\\`

Why lambdas are useful
Less boilerplate.
Cleaner event handling.
Great with streams and functional APIs.w3schools

### 4.17 Functional interfaces
A functional interface has exactly one abstract method.
Examples
Runnable
Comparator
Callable
Custom interface with one abstract method
\\`\\`\\`java
@FunctionalInterface
interface Calculator {
    int add(int a, int b);
}
\\`\\`\\`

### 4.18 Method references
Method references are shorthand for lambdas when you are simply calling an existing method.
\\`\\`\\`java
List<String> names = Arrays.asList("A", "B", "C");
names.forEach(System.out::println);
\\`\\`\\`

Types
Static method reference
Instance method reference
Constructor reference

### 4.19 Practical examples
Example 1: safe division
\\`\\`\\`java
public class SafeDivision {
    static int divide(int a, int b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }
}
\\`\\`\\`

Example 2: count words in a file
Read file line by line.
Split using regex.
Store counts in HashMap.
Print frequency map.

### 4.20 Common interview points
Difference between checked and unchecked exceptions.
Why use try-with-resources?
Difference between throw and throws.
What is a custom exception?
What are generics and why are they needed?
Explain wildcard ? extends vs ? super.
What is a functional interface?
Why do lambdas need functional interfaces?
Difference between byte streams and character streams.
Why use NIO instead of old I/O in many cases?

### 4.21 Practice tasks
Write a program that handles invalid age input using custom exception.
Create a generic Pair<T, U> class.
Read a file and count total lines.
Write text to a file using try-with-resources.
Use a lambda to sort strings by length.
Build a program that stores student records in a file.

### 4.22 Mini project idea
Build a File-based Student Manager:
Add student data.
Save records to a text file.
Load records back.
Validate input with custom exceptions.
Use generics for reusable storage utilities.
Use lambdas for sorting and filtering.
Module summary
Module 4 teaches you how to handle failures gracefully, write reusable generic code, work with files safely, and use modern Java features like lambdas and method references. These topics are heavily used in interviews and real applications.`,
    quiz: [
      {
            "q": "Which statement best describes Module 4 \u2014 Exceptions, Generics, File I/O, and Lambdas?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 4 \u2014 Exceptions, Generics, File I/O, and Lambdas."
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
      "Re-implement the main example from this module (Module 4 \u2014 Exceptions, Generics, File I/O, and Lambdas) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "java-m5",
    number: 5,
    title: "Module 5 \u2014 Concurrency, Networking, and JVM Internals",
    emoji: "\ud83e\uddf5",
    summary: "Module 5 \u2014 Concurrency, Networking, and JVM Internals",
    content: `## Module 5 — Concurrency, Networking, and JVM Internals

### 5.1 Multithreading basics
Multithreading allows a Java program to execute multiple tasks concurrently. A thread is the smallest unit of execution inside a process.courses.cs.washington+1
Why multithreading matters
Better CPU utilization.
Improved responsiveness in UI and server applications.
Parallel handling of independent tasks.scribd+1
Ways to create a thread
Extend Thread.
Implement Runnable.
Use ExecutorService for production code.scribd
Example using Thread
\\`\\`\\`java
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread running");
    }
}

public class Main {
    public static void main(String[] args) {
        MyThread t = new MyThread();
        t.start();
    }
}
\\`\\`\\`

Example using Runnable
\\`\\`\\`java
class Task implements Runnable {
    public void run() {
        System.out.println("Runnable running");
    }
}

public class Main {
    public static void main(String[] args) {
\\`\\`\\`

        Thread t = new Thread(new Task());
        t.start();
    }
}

### 5.2 Thread lifecycle
A thread moves through several states during execution. Understanding these states helps with debugging and concurrency design.courses.cs.washington+1
States
New.
Runnable.
Running.
Blocked/Waiting.
Terminated.scribd
Example idea
start() moves a thread from New to Runnable.
Scheduler decides when it actually runs.
sleep(), wait(), join() can pause execution.

### 5.3 Synchronization
Synchronization prevents race conditions when multiple threads access shared data. It ensures that only one thread at a time can enter a critical section.scribd+1
**Example**
\\`\\`\\`java
class Counter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public int getCount() {
        return count;
    }
}
\\`\\`\\`

Why it is needed
Without synchronization, two threads may update the same variable at the same time and produce incorrect results.scribd

### 5.4 Race conditions
A race condition occurs when program output depends on the unpredictable order of thread execution. This is one of the most important concurrency bugs in Java.scribd+1
**Example**
\\`\\`\\`java
class Shared {
    int value = 0;

    void add() {
        value++;
    }
}
\\`\\`\\`

If two threads call add() simultaneously, one increment may be lost. Synchronization or atomic classes are used to fix this.

### 5.5 volatile
The volatile keyword guarantees visibility of changes across threads. It does not provide atomicity for compound operations like count++.scribd+1
Use case
Flags.
Stop signals.
Shared state that is read often and written rarely.
**Example**
\\`\\`\\`java
class Flag {
    volatile boolean running = true;
}
\\`\\`\\`

### 5.6 Locks and explicit synchronization
Java also provides explicit lock mechanisms for more fine-grained control than synchronized.scribd+1
Common classes
ReentrantLock
ReadWriteLock
Condition
**Example**
\\`\\`\\`java
import java.util.concurrent.locks.*;

class SafeCounter {
    private int count = 0;
    private final Lock lock = new ReentrantLock();

    void increment() {
        lock.lock();
        try {
            count++;
        } finally {
            lock.unlock();
        }
    }
}
\\`\\`\\`

Advantage
More flexible than synchronized blocks.
Supports timed lock attempts and fairness policies.

### 5.7 Atomic classes
Atomic classes provide thread-safe operations without heavy locking. They are part of java.util.concurrent.atomic.scribd+1
**Example**
\\`\\`\\`java
import java.util.concurrent.atomic.AtomicInteger;

class AtomicCounter {
    AtomicInteger count = new AtomicInteger(0);

    void increment() {
        count.incrementAndGet();
    }
}
\\`\\`\\`

Why use them
Fast for simple counters.
Avoids manual synchronization for basic shared variables.

### 5.8 Executor framework
The Executor framework is the preferred way to manage threads in modern Java. Instead of manually creating threads, you submit tasks to a thread pool.scribd+1
**Example**
\\`\\`\\`java
import java.util.concurrent.*;

public class ExecutorDemo {
    public static void main(String[] args) {
        ExecutorService service = Executors.newFixedThreadPool(2);

        service.submit(() -> System.out.println("Task 1"));
        service.submit(() -> System.out.println("Task 2"));

        service.shutdown();
    }
}
\\`\\`\\`

Benefits
Better performance.
Controlled thread reuse.
Easier resource management.

### 5.9 Futures and CompletableFuture
A Future represents a result that will be available later. CompletableFuture allows asynchronous composition and chaining.scribd+1
Future example
\\`\\`\\`java
import java.util.concurrent.*;

public class FutureDemo {
    public static void main(String[] args) throws Exception {
        ExecutorService service = Executors.newSingleThreadExecutor();
        Future<Integer> future = service.submit(() -> 10 + 20);

        System.out.println(future.get());
        service.shutdown();
    }
}
\\`\\`\\`

CompletableFuture example
\\`\\`\\`java
import java.util.concurrent.*;

public class CompletableDemo {
    public static void main(String[] args) {
        CompletableFuture.supplyAsync(() -> 10)
            .thenApply(x -> x * 2)
            .thenAccept(System.out::println)
            .join();
    }
}
\\`\\`\\`

Why it matters
Great for async pipelines.
Useful in I/O-heavy applications.
Helps avoid blocking threads unnecessarily.scribd

### 5.10 Concurrent collections
Standard collections are not thread-safe by default. Java provides concurrent alternatives for multi-threaded environments.scribd+1
Examples
ConcurrentHashMap
CopyOnWriteArrayList
ConcurrentLinkedQueue
Blocking queues like ArrayBlockingQueuescribd
**Example**
\\`\\`\\`java
import java.util.concurrent.ConcurrentHashMap;

public class CHMDemo {
    public static void main(String[] args) {
        ConcurrentHashMap<Integer, String> map = new ConcurrentHashMap<>();
        map.put(1, "Java");
        map.put(2, "Concurrency");
        System.out.println(map.get(1));
    }
}
\\`\\`\\`

Use cases
Shared caches.
Request tracking.
Producer-consumer patterns.

### 5.11 Producer-consumer problem
This is a classic concurrency problem where one thread produces data and another consumes it. Blocking queues make this pattern simple and safe.scribd+1
**Example**
\\`\\`\\`java
import java.util.concurrent.*;

public class PCDemo {
    public static void main(String[] args) throws Exception {
        BlockingQueue<Integer> queue = new ArrayBlockingQueue<>(5);

        queue.put(1);
        queue.put(2);

        System.out.println(queue.take());
        System.out.println(queue.take());
    }
}
\\`\\`\\`

Why blocking queues help
They handle waiting automatically.
They reduce manual synchronization code.
They are ideal for pipelines and task queues.

### 5.12 Deadlock, livelock, starvation
These are common concurrency hazards.scribd+1
Deadlock
Two or more threads wait forever for each other’s locks.
Livelock
Threads keep reacting to each other but never make progress.
Starvation
A thread never gets CPU or lock access because other threads keep winning.
Prevention tips
Always acquire locks in a fixed order.
Keep critical sections small.
Avoid nested locks when possible.

### 5.13 Java Memory Model basics
The Java Memory Model explains how threads interact through memory. It defines visibility, ordering, and atomicity rules.scribd+1
Important ideas
Main memory vs working memory.
Changes by one thread may not be immediately visible to another.
volatile, synchronization, and atomic classes provide visibility guarantees.
Why interviewers care
Because many concurrency bugs are actually memory visibility bugs, not just logic bugs.

### 5.14 JVM architecture
The JVM executes bytecode and manages runtime behavior such as memory, threads, and garbage collection.linkedin+2
Major components
Class loader subsystem.
Runtime data areas.
Execution engine.
Garbage collector.jamesdbloom+1
Runtime data areas
Heap.
Stack.
Method area / metaspace.
Program counter.
Native method stack.jamesdbloom+1

### 5.15 Class loading
Class loading is the process of loading .class files into memory. JVM typically follows loading, linking, and initialization phases.linkedin+1
Phases
Loading: reads class bytecode.
Linking: verifies, prepares, resolves.
Initialization: static initializers run.
Why it matters
Lazy loading improves startup behavior.
Class loading errors often appear as ClassNotFoundException or NoClassDefFoundError.

### 5.16 Garbage collection
Garbage collection automatically frees heap memory used by unreachable objects. Modern JVMs use generational strategies to optimize performance.scribd+1
Core idea
Young generation for new objects.
Old generation for long-lived objects.
Minor GC and major/full GC based on collector behavior.scribd
Practical note
GC is automatic, but poor object allocation patterns can still hurt performance.

### 5.17 JIT compilation
JIT (Just-In-Time) compilation improves performance by compiling frequently used bytecode into native machine code at runtime.medium+1
Why it matters
Hot code becomes faster over time.
JVM can optimize based on actual execution patterns.

### 5.18 JVM monitoring and tooling
JVM tools help you inspect memory, threads, and performance in production and during debugging.scribd+1
Common tools
jconsole
jvisualvm
jstack
jmap
jstat
What they help with
Thread dumps.
Heap inspection.
GC analysis.
CPU and memory profiling.

### 5.19 Networking in Java
Java networking is commonly done using the java.net package and modern HTTP client APIs.scribd+1
Basic socket model
Socket for client.
ServerSocket for server.
Example client idea
A client connects to a server, sends data through streams, and receives response data.
Example server idea
A server listens on a port, accepts connections, and handles messages.

### 5.20 Simple socket example
\\`\\`\\`java
import java.io.*;
import java.net.*;

public class SimpleClient {
    public static void main(String[] args) throws Exception {
        Socket socket = new Socket("localhost", 5000);
        PrintWriter out = new PrintWriter(socket.getOutputStream(), true);
        out.println("Hello Server");
        socket.close();
    }
}
\\`\\`\\`

Why sockets matter
Foundation of network communication.
Important for distributed systems understanding.

### 5.21 Modern HTTP client
Java’s newer HTTP client API provides a cleaner way to make HTTP calls.scribd
Example concept
Build request.
Send request.
Read response.
Use cases
REST API calls.
Microservice communication.
Automation tools.

### 5.22 Threads vs processes
A process is an independent program with its own memory space. A thread is a lightweight execution path within a process and shares memory with other threads in the same process.courses.cs.washington+1
Interview answer
Threads are lighter and faster to create than processes, but they require careful synchronization because they share memory.

### 5.23 Practical concurrency example
\\`\\`\\`java
class BankAccount {
    private int balance = 0;

    public synchronized void deposit(int amount) {
        balance += amount;
    }

    public synchronized int getBalance() {
        return balance;
    }
}
\\`\\`\\`

**Explanation**
synchronized protects shared state.
Ensures consistent balance updates.

### 5.24 Common interview questions
Difference between synchronized and volatile.
What is a race condition?
What is deadlock?
Why use ExecutorService instead of creating threads manually?
Difference between Future and CompletableFuture.
What is the Java Memory Model?
Explain JVM memory areas.
What is GC?
What is JIT?
Socket vs HTTP client?

### 5.25 Practice tasks
Create a thread that prints numbers from 1 to 5.
Write a synchronized counter used by 10 threads.
Use ExecutorService to run 5 tasks.
Implement producer-consumer with BlockingQueue.
Use CompletableFuture to chain two asynchronous operations.
Build a simple socket client-server demo.
Analyze a thread dump and identify blocked threads.

### 5.26 Mini project idea
Build a Concurrent Task Scheduler:
Accept tasks from users.
Store tasks in a blocking queue.
Process tasks using a fixed thread pool.
Log start and end times.
Expose status using concurrent collections.
Add graceful shutdown handling.
Module summary
Module 5 gives you the concepts needed to write correct multi-threaded programs, understand JVM behavior, and build networked applications. It is also one of the most important modules for interviews because it connects core Java with real system performance and runtime behavior.`,
    quiz: [
      {
            "q": "Which statement best describes Module 5 \u2014 Concurrency, Networking, and JVM Internals?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 5 \u2014 Concurrency, Networking, and JVM Internals."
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
      "Re-implement the main example from this module (Module 5 \u2014 Concurrency, Networking, and JVM Internals) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "java-m6",
    number: 6,
    title: "Module 6 \u2014 Advanced Topics, Best Practices, and Project",
    emoji: "\ud83d\ude80",
    summary: "Module 6 \u2014 Advanced Topics, Best Practices, and Project",
    content: `## Module 6 — Advanced Topics, Best Practices, and Project

Module 6 brings together the advanced Java topics you need for real-world development, interviews, and project work. It covers modules, reflection, annotations, JDBC, testing, build tools, deployment, security, performance, and a capstone project path.
### 6.1 Java Modules
The Java Platform Module System helps you organize large applications into explicit modules. A module defines what it exports and what it requires, which improves maintainability and encapsulation.
Why modules matter
They make dependencies explicit.
They reduce accidental access to internal APIs.
They help with large codebase organization.
**Example**
\\`\\`\\`java
module com.app.core {
    exports com.app.service;
    requires java.sql;
}
\\`\\`\\`

Key terms
exports: makes a package available to other modules.
requires: declares a dependency on another module.
module-info.java: module descriptor file.

### 6.2 Reflection
Reflection allows a program to inspect and manipulate classes, methods, fields, and constructors at runtime.
Why it is useful
Frameworks use it heavily.
Helpful for annotations, dependency injection, serialization, and debugging tools.
**Example**
\\`\\`\\`java
\\`\\`\\`

Class<String> cls = String.class;
System.out.println(cls.getName());
Common reflection classes
Class
Method
Field
Constructor
Caution
Reflection is powerful but slower and less type-safe than normal code.

### 6.3 Annotations
Annotations add metadata to code. They do not change behavior directly, but tools and frameworks can read them.
Examples
@Override
@Deprecated
@SuppressWarnings
Custom annotation example
\\`\\`\\`java
@interface Info {
\\`\\`\\`

    String value();
}
Why annotations are important
Used in testing.
Used in frameworks like Spring and JUnit.
Used for validation and code generation.

### 6.4 JDBC
JDBC is the standard Java API for working with databases.
Main steps
Load or get a connection.
Create a statement.
Execute query.
Process result.
Close resources.
**Example**
\\`\\`\\`java
import java.sql.*;

public class JdbcDemo {
    public static void main(String[] args) throws Exception {
        Connection con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/testdb", "root", "password"
        );

        Statement stmt = con.createStatement();
        ResultSet rs = stmt.executeQuery("SELECT id, name FROM student");

        while (rs.next()) {
            System.out.println(rs.getInt("id") + " " + rs.getString("name"));
        }

        con.close();
    }
}
\\`\\`\\`

Important concepts
Connection
Statement
PreparedStatement
ResultSet
Best practice
Use PreparedStatement instead of raw SQL strings to reduce SQL injection risk.

### 6.5 PreparedStatement
PreparedStatement is safer and often faster than Statement because SQL is precompiled and parameters are bound safely.
**Example**
\\`\\`\\`java
PreparedStatement ps = con.prepareStatement(
    "INSERT INTO student(id, name) VALUES (?, ?)"
);
ps.setInt(1, 101);
ps.setString(2, "Aman");
ps.executeUpdate();
\\`\\`\\`

Benefits
Prevents SQL injection.
Improves readability.
Good for repeated queries.

### 6.6 Testing
Testing ensures code works as expected and remains stable during changes.
Types
Unit testing
Integration testing
System testing
JUnit idea
\\`\\`\\`java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CalculatorTest {
    @Test
    void addTest() {
        Calculator c = new Calculator();
        assertEquals(5, c.add(2, 3));
    }
}
\\`\\`\\`

Why testing matters
Catches bugs early.
Improves confidence during refactoring.
Essential in professional Java development.

### 6.7 Mockito and mocking
Mocking is used to simulate dependencies in tests.
Why use it
Isolate the class being tested.
Avoid database/network calls.
Make tests fast and deterministic.
Simple idea
If a service depends on a repository, you can mock the repository in the test.

### 6.8 Build tools
Build tools manage compilation, dependencies, packaging, and lifecycle tasks.
Common tools
Maven
Gradle
Maven example concepts
pom.xml
dependencies
plugins
build lifecycle
Why they matter
Standardize builds.
Manage third-party libraries.
Support automation and CI/CD.

### 6.9 Packaging and deployment
Java applications are commonly packaged as JAR or WAR files.
JAR
Java Archive.
Common for standalone applications and libraries.
WAR
Web Application Archive.
Used for web applications deployed on servers.
Fat JAR
A JAR that includes all dependencies inside one file, commonly used in modern backend apps.

### 6.10 Security basics
Security is critical even in basic Java development.
Common principles
Validate all input.
Never trust external data.
Use prepared statements for DB queries.
Avoid hardcoding secrets.
Restrict reflection where possible.
Example risk
Concatenating raw user input into SQL can lead to SQL injection.

### 6.11 Performance tuning
Performance tuning means identifying and removing bottlenecks.
Common areas
Memory allocation
Garbage collection pressure
Database calls
Thread contention
Inefficient string handling
Good habits
Use StringBuilder for repeated concatenation.
Reuse expensive objects where appropriate.
Avoid unnecessary synchronization.
Measure before optimizing.

### 6.12 Logging
Logging helps you monitor and debug applications in development and production.
Levels
TRACE
DEBUG
INFO
WARN
ERROR
Why logging matters
Helps trace failures.
Useful for production debugging.
Better than relying on System.out.println.

### 6.13 Design and architecture best practices
Good Java code is not just correct — it is readable, maintainable, and extensible.
Practices
Prefer composition over inheritance when appropriate.
Keep classes small and focused.
Use meaningful names.
Follow SOLID principles.
Separate business logic from I/O.
Write tests for core logic.

### 6.14 Exception and API design
When designing APIs, use clear exceptions and avoid exposing internal implementation details.
Good API habits
Use checked exceptions for recoverable conditions where appropriate.
Use runtime exceptions for programming mistakes.
Throw descriptive custom exceptions for domain rules.

### 6.15 Capstone project: Online Library System
A good final project should combine OOP, collections, exceptions, file handling, JDBC, and testing.
Core features
Add books.
Register users.
Issue and return books.
Search books by title or author.
Track borrowed books.
Store data in files or database.
Suggested classes
Book
User
Library
IssueRecord
LibraryService
Main
Suggested flow
Define entities.
Build services.
Add validation and exceptions.
Add file persistence or JDBC.
Write tests.
Add logging.

### 6.16 Project structure suggestion
\\`\\`\\`java
src/
  model/
  service/
  repository/
  exception/
  util/
  Main.java
\\`\\`\\`

Why this structure helps
Keeps code organized.
Makes scaling easier.
Matches how real projects are structured.

### 6.17 Interview-focused topics in Module 6
What are Java modules?
What is reflection and why can it be risky?
What is the difference between Statement and PreparedStatement?
What is mocking?
JAR vs WAR.
Why use Maven or Gradle?
What are annotations used for?
How do you improve Java application performance?
Why is logging important in production?

### 6.18 Final practice tasks
Create a custom annotation and read it at runtime.
Connect Java to a local database using JDBC.
Write a unit test for a calculator class.
Build a small Maven project.
Design a simple library or inventory management system.
Add logging and exception handling to your project.

### 6.19 Final project roadmap
Week 1: Design classes and relationships.
Week 2: Implement core features.
Week 3: Add persistence.
Week 4: Add tests, logging, and documentation.

### 6.20 Final module summary
This module prepares you for professional Java development. It connects language features with tooling, testing, persistence, and architecture. It is the bridge between “I can write Java” and “I can build maintainable Java applications.”`,
    quiz: [
      {
            "q": "Which statement best describes Module 6 \u2014 Advanced Topics, Best Practices, and Project?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 6 \u2014 Advanced Topics, Best Practices, and Project."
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
      "Re-implement the main example from this module (Module 6 \u2014 Advanced Topics, Best Practices, and Project) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
];
