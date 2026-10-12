import type { TechDepthCourseData } from "./types";

// Edit lesson Markdown and interview answers below. Code uses fenced language blocks.
export const javaCourse: TechDepthCourseData = {
  slug: "java",
  name: "Java",
  category: "Programming languages",
  introduction: `Java Programming: From Core OOP to JVM-Level Mastery  
Java is a strongly typed, object-oriented, platform-independent language that runs on the Java Virtual Machine (JVM). It is widely used for backend development, Android applications, enterprise systems, microservices, Spring Boot applications, and large-scale distributed software.  
This TechDepth module should make a student able to defend Java on their resume—not only by writing syntax, but by explaining OOP, memory, collections, exceptions, multithreading, JVM behavior, generics, streams, and modern Java features.  
Java TechDepth: Learn Java deeply—from OOP and collections to JVM memory, concurrency, and interview-ready internals.  
\`\`\`text
Level: Beginner → Advanced
Core modules: 18
Interview questions: 50
Code examples: 50+
Practice quizzes: 6
Estimated deep-learning time: 18–24 hours
\`\`\`
\`\`\`text
[Start Learning]   [Quick Revision]   [Practice Interview]
Learning outcomes
After completing this sheet, a student should be able to:
Explain how Java code is compiled and executed through JVM, JDK, and JRE.
Write clean Java programs using variables, operators, control flow, methods, and arrays.
Explain classes, objects, constructors, encapsulation, inheritance, abstraction, and polymorphism.
Use interfaces, abstract classes, static members, final, packages, and access modifiers correctly.
Understand String, StringBuilder, wrapper classes, autoboxing, and immutable objects.
Use Java Collections Framework: List, Set, Map, Queue, and Deque.
Explain ArrayList versus LinkedList, HashMap versus TreeMap, and HashSet versus TreeSet.
Use generics, streams, lambdas, method references, records, and enums.
Handle exceptions using checked, unchecked, custom, and finally blocks.
Explain JVM memory areas, garbage collection, stack versus heap, and memory leaks.
Explain Java multithreading, synchronization, race conditions, thread pools, and volatile.
Prepare for Java interview questions commonly asked to freshers and backend developers.
\`\`\`

Learning map  
\`\`\`text
Java Fundamentals
   ↓
JVM, JDK and JRE
   ↓
Variables, Data Types and Operators
   ↓
Control Flow and Methods
   ↓
Arrays and Strings
   ↓
OOP: Classes and Objects
   ↓
Constructors and this Keyword
   ↓
Encapsulation and Access Modifiers
   ↓
Inheritance and super Keyword
   ↓
Polymorphism and Method Overriding
   ↓
Abstraction and Interfaces
   ↓
Static, final and Packages
   ↓
Wrapper Classes and Immutable Strings
   ↓
Collections Framework
   ↓
Generics
   ↓
Exception Handling
   ↓
Streams, Lambdas and Functional Interfaces
   ↓
JVM Memory and Garbage Collection
   ↓
Multithreading and Concurrency
   ↓
Modern Java Features
   ↓
Interview Practice
\`\`\``,
  revision: `Java quick revision sheet  
OOP concepts  
Concept  
Java implementation  
Encapsulation  
Private fields + public getters/setters  
Abstraction  
Abstract classes and interfaces  
Inheritance  
extends  
Polymorphism  
Overloading and overriding  
Runtime polymorphism  
Virtual method invocation  
Interface contract  
implements  
Parent reference  
super  
Current object  
this  
Prevent inheritance  
final class  
Prevent overriding  
final method  

String concepts  
Concept  
Remember  
String  
Immutable  
StringBuilder  
Mutable, not synchronized  
StringBuffer  
Mutable, synchronized  
String pool  
Stores unique string literals  
.equals()  
Compares content  
==  
Compares references  
compareTo()  
Lexicographic comparison  

Collections  
Collection  
Ordering  
Duplicates  
Typical lookup  
ArrayList  
Insertion order  
Yes  
Index O(1)O(1)O(1)  
LinkedList  
Insertion order  
Yes  
Index O(n)O(n)O(n)  
HashSet  
No guarantee  
No  
Average O(1)O(1)O(1)  
LinkedHashSet  
Insertion order  
No  
Average O(1)O(1)O(1)  
TreeSet  
Sorted order  
No  
O(log⁡n)O(\\log n)O(logn)  
HashMap  
No guarantee  
Unique keys  
Average O(1)O(1)O(1)  
LinkedHashMap  
Insertion order  
Unique keys  
Average O(1)O(1)O(1)  
TreeMap  
Sorted keys  
Unique keys  
O(log⁡n)O(\\log n)O(logn)  
PriorityQueue  
Priority order  
Yes  
Peek O(1)O(1)O(1), insert/remove O(log⁡n)O(\\log n)O(logn)  

Exception hierarchy  
\`\`\`text
Throwable
├── Error
│   ├── OutOfMemoryError
│   └── StackOverflowError
└── Exception
    ├── RuntimeException
    │   ├── NullPointerException
    │   ├── ArithmeticException
    │   ├── ArrayIndexOutOfBoundsException
    │   └── IllegalArgumentException
    └── Checked Exceptions
        ├── IOException
        └── SQLException
JVM memory
Area
Stores
Heap
Objects
Stack
Method frames, local variables, references
Metaspace
Class metadata
Program counter
Current executing instruction per thread
Native method stack
Native method execution data
\`\`\`

Concurrency keywords  
Keyword / class  
Purpose  
Thread  
Create a thread  
Runnable  
Define task  
synchronized  
Mutual exclusion  
volatile  
Visibility guarantee  
AtomicInteger  
Atomic integer operations  
ExecutorService  
Thread pool management  
lock() / unlock()  
Explicit locking  
join()  
Wait for thread completion  `,
  resources: `Premium feature: Java Resume Readiness Checklist  
Level 1: Basic Java familiarity  
You can write:  
\`\`\`text
Java — Familiar
If you can:
Write classes, methods, loops, arrays, and conditions.
Use basic OOP concepts.
Use ArrayList, HashMap, and String.
Solve beginner DSA problems in Java.
Handle basic exceptions.
Level 2: Working knowledge
You can write:
\`\`\`
\`\`\`text
Java — Working knowledge
If you can also:
Explain inheritance, polymorphism, abstraction, and encapsulation.
Use interfaces and abstract classes.
Use collections confidently.
Explain String immutability and string pool.
Use generics and streams.
Explain checked versus unchecked exceptions.
Build one Java console or backend project.
Level 3: Resume-ready
You can write:
\`\`\`
\`\`\`text
Java — Proficient
If you can also:
Explain JVM, JDK, JRE, heap, stack, and garbage collection.
Explain HashMap internals.
Explain equals() and hashCode().
Use multithreading, synchronization, and thread pools.
Explain memory leaks and object reachability.
Use modern Java features such as records, streams, lambdas, and enums.
Build and defend a Java backend project.
Level 4: Interview-validated
Mark Java as interview-validated only when you can:
Score at least 70% on the Java TechDepth assessment.
Explain OOP and collections without memorized wording.
Answer JVM, memory, exception, and concurrency questions.
Solve medium-level Java coding problems.
Pass a Java project-defense mock interview.
\`\`\`

Premium feature: Java project ideas  
Project  
Concepts used  
Difficulty  
Student Management System  
OOP, collections, file handling  
Beginner  
Library Management System  
Classes, inheritance, collections, files  
Beginner  
Expense Tracker  
Records, streams, file storage  
Beginner  
Banking System  
Encapsulation, exceptions, collections  
Intermediate  
Hotel Booking System  
OOP, enums, collections, validation  
Intermediate  
Task Scheduler  
Threads, priority queue, concurrency  
Intermediate  
Online Quiz System  
OOP, collections, file handling  
Intermediate  
Inventory Management System  
OOP, generics, streams, files  
Intermediate  
Mini Spring Boot REST API  
Java, Spring Boot, REST, database  
Advanced  
Multi-threaded Log Processor  
Threads, queues, synchronization  
Advanced  

Best project for TechDepth: Library Management System  
Features  
\`\`\`text
Add book
Search book
Issue book
Return book
Register student
Track issued records
Save and load data
Handle invalid operations
Java concepts demonstrated
\`\`\`
\`\`\`java
\`\`\`
Book  
Student  
Library  
Transaction  
FileStorageService  
Resume bullet  
Built a Java Library Management System using OOP, collections, file handling, and exception handling to manage books, students, issue/return workflows, and persistent records.  

Suggested TechDepth page structure  
\`\`\`text
Overview
Learn Deeply
OOP Lab
Collections Lab
Streams Lab
JVM and Memory
Concurrency Basics
Quick Revision
Interview Q&A
Common Traps
Projects
Quiz
Mock Interview
My Progress
Recommended launch sequence
\`\`\`
\`\`\`text
1. Java fundamentals and JVM basics
2. OOP: classes, objects, constructors
3. Encapsulation, inheritance, polymorphism
4. Abstract classes and interfaces
5. Strings, wrappers and immutability
6. Collections framework
7. Generics
8. Exceptions
9. Lambdas, functional interfaces and streams
10. JVM memory and garbage collection
11. Multithreading basics
12. Modern Java features
13. 50 interview questions
14. Quizzes and mock interview
15. Project guide
\`\`\``,
  modules: [
    {
      number: 1,
      title: "Java fundamentals",
      summary: "Java fundamentals",
      content: `What is Java?  
Java is a high-level, statically typed, object-oriented programming language designed for portability, security, scalability, and large application development.  
Java programs are compiled into bytecode, which runs on the JVM. This is why Java is often described as “write once, run anywhere”—though practical compatibility still depends on JVM version, platform libraries, and application dependencies.  
Java is commonly used in:  
Backend web development.  
Spring Boot microservices.  
Android development.  
Enterprise applications.  
Banking and fintech systems.  
Big-data systems.  
Android apps.  
Cloud-native backend services.  
Desktop applications.  
First Java program  
\`\`\`java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, CodeStudio!");
    }
}
\`\`\`
Explanation  
\`\`\`java
public class Main
\`\`\`
Defines a public class named Main.  
In Java, the file name must match the public class name:  
\`\`\`text
Main.java
\`\`\`
\`\`\`java
public static void main(String[] args)
\`\`\`
This is the entry point of a Java application.  
public: accessible from anywhere.  
static: belongs to the class, not an object.  
void: returns nothing.  
main: special method name recognized by the JVM.  
String[] args: command-line arguments.  
\`\`\`java
System.out.println("Hello, CodeStudio!");
\`\`\`
Prints the text and moves to a new line.  
Compilation and execution  
\`\`\`text
Source code
Main.java
      ↓
javac compiler
      ↓
Bytecode
Main.class
      ↓
JVM
      ↓
Machine-specific execution
Compile:
\`\`\`
\`\`\`bash
javac Main.java
\`\`\`
Run:  
\`\`\`bash
java Main
\`\`\`
JDK, JRE, and JVM  
Component  
Full form  
Purpose  
JDK  
Java Development Kit  
Tools to develop Java applications  
JRE  
Java Runtime Environment  
Environment to run Java applications  
JVM  
Java Virtual Machine  
Executes Java bytecode  

Relationship:  
\`\`\`text
JDK = JRE + development tools
JRE = JVM + core libraries
JVM = executes bytecode
A developer needs the JDK. A user running an already-built Java application needs a JRE, though modern distributions often package the runtime differently.
Java features
Feature
Meaning
Platform independent
Bytecode runs on JVM
Object oriented
Programs are organized around classes and objects
Strongly typed
Variable types are checked by compiler
Automatic memory management
Garbage collector reclaims unreachable objects
Multithreaded
Supports concurrent execution
Secure
JVM provides runtime safety mechanisms
Portable
Bytecode is designed to run across JVM implementations
High performance
JIT compilation improves execution speed
\`\`\``,
    },
    {
      number: 2,
      title: "Variables, data types, and operators",
      summary: "Variables, data types, and operators",
      content: `Primitive data types  
Java has eight primitive data types.  
Type  
Size  
Default value  
Example  
byte  
1 byte  
0  
byte age = 20;  
short  
2 bytes  
0  
short year = 2026;  
int  
4 bytes  
0  
int marks = 95;  
long  
8 bytes  
0L  
long population = 8000000000L;  
float  
4 bytes  
0.0f  
float price = 99.99f;  
double  
8 bytes  
0.0d  
double salary = 55000.50;  
char  
2 bytes  
'\\u0000'  
char grade = 'A';  
boolean  
JVM-dependent  
false  
boolean isReady = true;  

Example:  
\`\`\`java
public class DataTypes {
    public static void main(String[] args) {
        int age = 20;
        double percentage = 88.5;
        char grade = 'A';
        boolean isPlaced = false;
        long views = 1_000_000L;

        System.out.println(age);
        System.out.println(percentage);
        System.out.println(grade);
        System.out.println(isPlaced);
        System.out.println(views);
    }
}
\`\`\`
Non-primitive types  
Non-primitive types are reference types.  
Examples:  
\`\`\`java
String name = "Sanjay";
int[] marks = {90, 85, 92};
Student student = new Student();
\`\`\`
Important difference:  
Primitive variables store values directly.  
Reference variables store references to objects.  
Type casting  
Implicit casting  
Small type to larger type:  
\`\`\`java
int number = 100;
long largeNumber = number; // Implicit widening
\`\`\`
Explicit casting  
Larger type to smaller type:  
\`\`\`java
double price = 99.99;
int rounded = (int) price; // 99
\`\`\`
The fractional part is discarded.  
Overflow example  
\`\`\`java
int max = Integer.MAX_VALUE;
\`\`\`
System.out.println(max + 1); // Wraps to Integer.MIN_VALUE  
Java integer arithmetic wraps around; it does not throw an exception for overflow.  
Operators  
\`\`\`java
\`\`\`
+   -   *   /   %  
\`\`\`java
\`\`\`
==   !=   >   <   >=   <=  
\`\`\`java
\`\`\`
&&   ||   !  
\`\`\`java
\`\`\`
&   |   ^   ~   <<   >>   >>>  
\`\`\`java
\`\`\`
=   +=   -=   *=   /=   %=  
\`\`\`java
\`\`\`
++   --  
\`\`\`java
\`\`\`
? :  
Integer division  
\`\`\`java
int result = 7 / 2;
\`\`\`
System.out.println(result); // 3  
Use floating-point types for decimal division:  
\`\`\`java
double result = 7.0 / 2;
\`\`\`
System.out.println(result); // 3.5  
Modulus  
\`\`\`java
\`\`\`
System.out.println(10 % 3); // 1  
Ternary operator  
\`\`\`java
int a = 10;
int b = 20;

int max = (a > b) ? a : b;
\`\`\``,
    },
    {
      number: 3,
      title: "Control flow and methods",
      summary: "Control flow and methods",
      content: `if, else if, and else  
\`\`\`java
public class GradeCalculator {
    public static void main(String[] args) {
        int score = 85;

        if (score >= 90) {
            System.out.println("Excellent");
        } else if (score >= 75) {
            System.out.println("Good");
        } else if (score >= 40) {
            System.out.println("Pass");
        } else {
            System.out.println("Fail");
        }
    }
}
\`\`\`
switch  
\`\`\`java
public class Menu {
    public static void main(String[] args) {
        int choice = 2;

        switch (choice) {
            case 1:
                System.out.println("Create account");
                break;

            case 2:
                System.out.println("Login");
                break;

            case 3:
                System.out.println("Exit");
                break;

            default:
                System.out.println("Invalid choice");
        }
    }
}
\`\`\`
Modern switch expression:  
\`\`\`java
String action = switch (choice) {
    case 1 -> "Create account";
    case 2 -> "Login";
    case 3 -> "Exit";
    default -> "Invalid choice";
};
\`\`\`
Loops  
for  
\`\`\`java
for (int i = 1; i <= 5; i++) {
    System.out.println(i);
}
\`\`\`
Enhanced for  
\`\`\`java
int[] marks = {90, 85, 92};

for (int mark : marks) {
    System.out.println(mark);
}
\`\`\`
while  
\`\`\`java
int count = 1;

while (count <= 5) {
    System.out.println(count);
    count++;
}
\`\`\`
do...while  
\`\`\`java
int count = 1;

do {
    System.out.println(count);
    count++;
} while (count <= 5);
\`\`\`
A do...while loop executes at least once.  
Methods  
\`\`\`java
public class Calculator {
    public static int add(int first, int second) {
        return first + second;
    }

    public static void main(String[] args) {
        int result = add(10, 20);
        System.out.println(result);
    }
}
\`\`\`
Method overloading  
\`\`\`java
public class Printer {
    public static void print(int value) {
        System.out.println("Integer: " + value);
    }

    public static void print(double value) {
        System.out.println("Double: " + value);
    }

    public static void print(String value) {
        System.out.println("String: " + value);
    }

    public static void main(String[] args) {
        print(10);
        print(10.5);
        print("CodeStudio");
    }
}
\`\`\`
Method overloading is compile-time polymorphism.  `,
    },
    {
      number: 4,
      title: "Arrays and Strings",
      summary: "Arrays and Strings",
      content: `Arrays  
An array stores multiple values of the same type.  
\`\`\`java
public class ArrayExample {
    public static void main(String[] args) {
        int[] marks = {90, 85, 92, 78};

        System.out.println(marks[0]); // 90
        System.out.println(marks.length); // 4

        for (int mark : marks) {
            System.out.println(mark);
        }
    }
}
\`\`\`
Array declaration styles  
\`\`\`java
int[] marks = new int[5];
int[] numbers = {10, 20, 30};
\`\`\`
int marks[] = new int[5]; // Valid but less preferred  
2D array  
\`\`\`java
int[][] matrix = {
    {1, 2, 3},
    {4, 5, 6}
};
\`\`\`

System.out.println(matrix[1][2]); // 6  
ArrayIndexOutOfBoundsException  
\`\`\`java
int[] values = {10, 20, 30};
\`\`\`

System.out.println(values[3]); // Runtime exception  
Valid indexes are 0, 1, and 2.  
Strings  
A String is an immutable sequence of characters.  
\`\`\`java
String name = "Sanjay";
\`\`\`
String immutability  
\`\`\`java
String first = "Code";
first.concat("Studio");
\`\`\`

System.out.println(first); // Code  
concat() returns a new string; it does not modify the original.  
\`\`\`java
String result = first.concat("Studio");
\`\`\`
System.out.println(result); // CodeStudio  
String pool  
Java stores string literals in a string pool to avoid duplicate objects.  
\`\`\`java
String first = "CodeStudio";
String second = "CodeStudio";
\`\`\`

System.out.println(first == second); // true  
Both references may point to the same pooled string object.  
\`\`\`java
String third = new String("CodeStudio");
\`\`\`

System.out.println(first == third); // false  
System.out.println(first.equals(third)); // true  
Use .equals() for content comparison, not ==.  
StringBuilder  
Use StringBuilder when building strings repeatedly in a loop.  
\`\`\`java
public class StringBuilderExample {
    public static void main(String[] args) {
        StringBuilder builder = new StringBuilder();

        for (int i = 1; i <= 5; i++) {
            builder.append("Line ").append(i).append("\\n");
        }

        System.out.println(builder);
    }
}
\`\`\`
StringBuilder is mutable and is generally preferred over repeated String concatenation inside loops.  
StringBuffer versus StringBuilder  
Feature  
StringBuilder  
StringBuffer  
Mutability  
Mutable  
Mutable  
Thread safety  
Not synchronized  
Synchronized  
Performance  
Usually faster  
Usually slower due to synchronization  
Recommended use  
Single-threaded string building  
Legacy synchronized use cases  `,
    },
    {
      number: 5,
      title: "OOP \u2014 classes and objects",
      summary: "OOP \u2014 classes and objects",
      content: `What is OOP?  
Object-oriented programming organizes software around objects that combine state and behavior.  
Java’s core OOP principles are:  
Principle  
Meaning  
Encapsulation  
Hide internal state and expose controlled methods  
Abstraction  
Expose essential behavior and hide implementation details  
Inheritance  
Reuse and extend behavior from a parent class  
Polymorphism  
Same interface or method call behaves differently by object type  

Oracle describes Java OOP as being based on classes and cooperating objects, with objects representing instances of classes and inheritance defining relationships among classes.oracle+1  
Class and object  
A class is a blueprint. An object is an instance of that class.  
\`\`\`java
public class Student {
    String name;
    int rollNumber;

    void introduce() {
        System.out.println("My name is " + name
                + " and my roll number is " + rollNumber);
    }
}
\`\`\`
\`\`\`java
public class Main {
    public static void main(String[] args) {
        Student student = new Student();

        student.name = "Sanjay";
        student.rollNumber = 101;

        student.introduce();
    }
}
\`\`\`
Here:  
Student is a class.  
student is an object.  
new Student() creates an object in heap memory.  
student stores a reference to that object.  
Instance variables versus local variables  
\`\`\`java
public class Student {
    String name; // Instance variable

    void display() {
        int age = 20; // Local variable
        System.out.println(name + " - " + age);
    }
}
\`\`\`
Instance variable  
Local variable  
Declared inside class but outside method  
Declared inside method or block  
Belongs to object  
Exists only during method execution  
Has default value  
Must be initialized before use  
Stored with object  
Usually stored on stack frame  `,
    },
    {
      number: 6,
      title: "Constructors and this",
      summary: "Constructors and this",
      content: `Constructor  
A constructor initializes an object when it is created.  
\`\`\`java
public class Student {
    private String name;
    private int rollNumber;

    public Student(String name, int rollNumber) {
        this.name = name;
        this.rollNumber = rollNumber;
    }

    public void display() {
        System.out.println(name + " - " + rollNumber);
    }
}
\`\`\`
\`\`\`java
Student student = new Student("Sanjay", 101);
\`\`\`
Default constructor  
If you do not define any constructor, Java provides a no-argument constructor automatically.  
\`\`\`java
public class User {
    // Compiler provides:
    // public User() {}
}
\`\`\`
Once you define a parameterized constructor, Java no longer adds the default constructor automatically.  
\`\`\`java
public class User {
    public User(String name) {
        System.out.println(name);
    }
}

/* User user = new User(); // Compilation error */
\`\`\`
Constructor overloading  
\`\`\`java
public class Student {
    private String name;
    private int rollNumber;

    public Student() {
        this("Unknown", 0);
    }

    public Student(String name) {
        this(name, 0);
    }

    public Student(String name, int rollNumber) {
        this.name = name;
        this.rollNumber = rollNumber;
    }
}
\`\`\`
this keyword  
this refers to the current object.  
Uses:  
Distinguish instance variable from parameter.  
Call another constructor.  
Pass current object to another method.  
Return current object for chaining.  
\`\`\`java
public class Counter {
    private int count;

    public Counter increment() {
        count++;
        return this;
    }

    public Counter decrement() {
        count--;
        return this;
    }

    public int getCount() {
        return count;
    }
}
\`\`\`
\`\`\`java
Counter counter = new Counter();
counter.increment().increment().decrement();
\`\`\``,
    },
    {
      number: 7,
      title: "Encapsulation and access modifiers",
      summary: "Encapsulation and access modifiers",
      content: `Encapsulation  
Encapsulation means keeping data private and providing controlled public methods.  
\`\`\`java
public class BankAccount {
    private double balance;

    public BankAccount(double initialBalance) {
        if (initialBalance < 0) {
            throw new IllegalArgumentException("Balance cannot be negative");
        }

        this.balance = initialBalance;
    }

    public void deposit(double amount) {
        if (amount <= 0) {
            throw new IllegalArgumentException("Deposit must be positive");
        }

        balance += amount;
    }

    public boolean withdraw(double amount) {
        if (amount <= 0 || amount > balance) {
            return false;
        }

        balance -= amount;
        return true;
    }

    public double getBalance() {
        return balance;
    }
}
\`\`\`
External code cannot write:  
\`\`\`java
/* account.balance = -1000; // Not allowed */
\`\`\`
The class protects its business rule: balance must remain valid.  
Access modifiers  
Modifier  
Same class  
Same package  
Subclass in another package  
Anywhere  
private  
Yes  
No  
No  
No  
default  
Yes  
Yes  
No  
No  
protected  
Yes  
Yes  
Yes  
No  
public  
Yes  
Yes  
Yes  
Yes  

Getters and setters  
\`\`\`java
public class User {
    private String email;

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        if (email == null || !email.contains("@")) {
            throw new IllegalArgumentException("Invalid email");
        }

        this.email = email;
    }
}
\`\`\`
Do not blindly create getters and setters. Add them only when external access is genuinely required.  `,
    },
    {
      number: 8,
      title: "Inheritance",
      summary: "Inheritance",
      content: `What is inheritance?  
Inheritance allows a subclass to reuse and extend a superclass.  
\`\`\`java
public class Person {
    protected String name;

    public Person(String name) {
        this.name = name;
    }

    public void introduce() {
        System.out.println("I am " + name);
    }
}
\`\`\`
\`\`\`java
public class Student extends Person {
    private int rollNumber;

    public Student(String name, int rollNumber) {
        super(name);
        this.rollNumber = rollNumber;
    }

    public void showDetails() {
        introduce();
        System.out.println("Roll number: " + rollNumber);
    }
}
\`\`\`
\`\`\`java
Student student = new Student("Sanjay", 101);
student.showDetails();
\`\`\`
In Java, every class ultimately inherits from java.lang.Object. A class has exactly one direct superclass, and subclasses inherit accessible fields and methods from their superclasses.docs.oracle+1  
Types of inheritance  
Type  
Example  
Single inheritance  
Student extends Person  
Multilevel inheritance  
CollegeStudent extends Student, Student extends Person  
Hierarchical inheritance  
Student extends Person, Teacher extends Person  
Multiple inheritance of type  
A class implements multiple interfaces  
Multiple inheritance of state  
Not supported through classes in Java  

super keyword  
super refers to the parent class.  
Uses:  
\`\`\`java
\`\`\`
super(name); // Call parent constructor  
super.introduce(); // Call parent method  
super.count; // Access parent field, if accessible  
\`\`\`java
public class Person {
    public void introduce() {
        System.out.println("I am a person");
    }
}

public class Student extends Person {
    @Override
    public void introduce() {
        super.introduce();
        System.out.println("I am also a student");
    }
}
\`\`\`
Constructor execution order  
\`\`\`java
public class Parent {
    public Parent() {
        System.out.println("Parent constructor");
    }
}

public class Child extends Parent {
    public Child() {
        System.out.println("Child constructor");
    }
}
\`\`\`
\`\`\`java
new Child();
\`\`\`
Output:  
\`\`\`text
Parent constructor
Child constructor
The parent constructor runs before the child constructor.
\`\`\``,
    },
    {
      number: 9,
      title: "Polymorphism and method overriding",
      summary: "Polymorphism and method overriding",
      content: `What is polymorphism?  
Polymorphism means “many forms.” In Java, it commonly means that a superclass reference can point to a subclass object and invoke the subclass behavior.  
\`\`\`java
public class Animal {
    public void makeSound() {
        System.out.println("Animal makes a sound");
    }
}

public class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Dog barks");
    }
}

public class Cat extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Cat meows");
    }
}
\`\`\`
\`\`\`java
public class Main {
    public static void main(String[] args) {
        Animal animal;

        animal = new Dog();
        animal.makeSound();

        animal = new Cat();
        animal.makeSound();
    }
}
\`\`\`
Output:  
\`\`\`text
Dog barks
Cat meows
The JVM invokes the method belonging to the actual object, not merely the declared reference type. This behavior is called virtual method invocation.docs.oracle
Method overriding
\`\`\`
\`\`\`java
public class Vehicle {
    public void start() {
        System.out.println("Vehicle starting");
    }
}

public class Car extends Vehicle {
    @Override
    public void start() {
        System.out.println("Car starting with ignition");
    }
}
\`\`\`
Rules for overriding  
Method name must be the same.  
Parameters must be compatible.  
Return type must be same or covariant.  
Access modifier cannot be more restrictive.  
Cannot override final, private, or static methods in the overriding sense.  
Use @Override annotation to catch signature mistakes.  
Method overloading versus overriding  
Method overloading  
Method overriding  
Same method name, different parameter list  
Same method signature in subclass  
Same class or inherited scope  
Requires inheritance  
Compile-time polymorphism  
Runtime polymorphism  
Return type alone cannot overload  
Return type must match or be covariant  
No inheritance required  
Requires superclass-subclass relationship  

final method  
\`\`\`java
public class PaymentService {
    public final void validatePayment() {
        System.out.println("Validation logic");
    }
}
\`\`\`
A final method cannot be overridden by subclasses.  
final class  
\`\`\`java
public final class Utility {
}
\`\`\`
A final class cannot be extended.  
Example:  
\`\`\`java
/* class CustomUtility extends Utility {} // Compilation error */
\`\`\``,
    },
    {
      number: 10,
      title: "Abstraction and interfaces",
      summary: "Abstraction and interfaces",
      content: `Abstract class  
An abstract class cannot be instantiated directly. It may contain both implemented and abstract methods.  
\`\`\`java
public abstract class Shape {
    protected String name;

    public Shape(String name) {
        this.name = name;
    }

    public abstract double area();

    public void display() {
        System.out.println(name + " area: " + area());
    }
}
\`\`\`
\`\`\`java
public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        super("Circle");
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}
\`\`\`
\`\`\`java
Shape shape = new Circle(5);
shape.display();
\`\`\`
Abstract classes can only be subclassed and cannot be instantiated directly.codestudio  
Interface  
An interface defines a contract that implementing classes must fulfill.  
\`\`\`java
public interface PaymentProcessor {
    boolean process(double amount);
}
\`\`\`
\`\`\`java
public class CardPaymentProcessor implements PaymentProcessor {
    @Override
    public boolean process(double amount) {
        return amount > 0;
    }
}
\`\`\`
\`\`\`java
public class UpiPaymentProcessor implements PaymentProcessor {
    @Override
    public boolean process(double amount) {
        return amount > 0 && amount <= 100000;
    }
}
\`\`\`
Interfaces cannot be instantiated directly. A class implements an interface and provides implementations for its abstract methods.docs.oracle  
Interface features  
Modern Java interfaces can contain:  
Abstract methods.  
Default methods.  
Static methods.  
Constants.  
Private methods, in newer Java versions.  
\`\`\`java
public interface Notifier {
    void send(String message);

    default void sendWelcome() {
        send("Welcome to CodeStudio!");
    }

    static String getType() {
        return "Notification Service";
    }
}
\`\`\`
Abstract class versus interface  
Feature  
Abstract class  
Interface  
Keyword  
abstract class  
interface  
Instantiation  
Cannot instantiate  
Cannot instantiate  
Constructor  
Can have constructor  
Cannot have constructor  
State  
Can have instance fields  
Traditionally constants; no instance state  
Method implementation  
Abstract and concrete methods  
Abstract, default, static methods  
Multiple inheritance  
A class extends only one class  
A class can implement many interfaces  
Relationship  
“is-a” with shared state/behavior  
“can-do” capability contract  

Use an abstract class when classes share common state and partial implementation.  
Use an interface when you need a capability contract across unrelated classes.  
\`\`\`text
Bird extends Animal
Bird implements Flyable
PaymentService implements PaymentProcessor
\`\`\``,
    },
    {
      number: 11,
      title: "Static, packages, and nested classes",
      summary: "Static, packages, and nested classes",
      content: `static variable  
A static variable belongs to the class, not to individual objects.  
\`\`\`java
public class User {
    private static int totalUsers = 0;

    public User() {
        totalUsers++;
    }

    public static int getTotalUsers() {
        return totalUsers;
    }
}
\`\`\`
\`\`\`java
new User();
new User();
\`\`\`

System.out.println(User.getTotalUsers()); // 2  
static method  
\`\`\`java
public class MathUtils {
    public static int square(int value) {
        return value * value;
    }
}
\`\`\`
\`\`\`java
int result = MathUtils.square(5);
\`\`\`
A static method cannot directly access instance variables because it does not belong to a particular object.  
Static block  
\`\`\`java
public class Config {
    public static final String APP_NAME;

    static {
        APP_NAME = "CodeStudio";
        System.out.println("Static block executed");
    }
}
\`\`\`
A static block runs once when the class is loaded.  
Packages  
Packages organize related classes and interfaces.  
\`\`\`java
package com.codestudio.users;

public class User {
}
\`\`\`
Import:  
\`\`\`java
import com.codestudio.users.User;
\`\`\`
Package naming convention:  
\`\`\`text
com.company.project.module
Example:
\`\`\`
\`\`\`text
com.codestudio.auth
com.codestudio.payment
com.codestudio.user
Nested classes
\`\`\`
\`\`\`java
public class Outer {
    private int value = 10;

    class Inner {
        void display() {
            System.out.println(value);
        }
    }

    static class StaticNested {
        void display() {
            System.out.println("Static nested class");
        }
    }
}
\`\`\`
Inner class: requires an instance of outer class.  
Static nested class: does not require an outer object.  `,
    },
    {
      number: 12,
      title: "Wrapper classes, autoboxing, and immutability",
      summary: "Wrapper classes, autoboxing, and immutability",
      content: `Wrapper classes  
Primitive  
Wrapper class  
byte  
Byte  
short  
Short  
int  
Integer  
long  
Long  
float  
Float  
double  
Double  
char  
Character  
boolean  
Boolean  

Collections cannot store primitives directly, so wrappers are used:  
\`\`\`java
List<Integer> numbers = new ArrayList<>();
numbers.add(10);
\`\`\`
Autoboxing and unboxing  
\`\`\`java
Integer boxed = 10; // Autoboxing
int primitive = boxed; // Unboxing
\`\`\`
== trap  
\`\`\`java
Integer first = 127;
Integer second = 127;
\`\`\`

System.out.println(first == second); // true  

Integer third = 128;  
Integer fourth = 128;  

System.out.println(third == fourth); // false  
Use .equals() for object comparison:  
\`\`\`java
\`\`\`
System.out.println(third.equals(fourth)); // true  
Immutability  
An immutable object cannot be changed after creation.  
\`\`\`java
public final class Money {
    private final double amount;
    private final String currency;

    public Money(double amount, String currency) {
        this.amount = amount;
        this.currency = currency;
    }

    public Money add(double value) {
        return new Money(amount + value, currency);
    }

    public double getAmount() {
        return amount;
    }

    public String getCurrency() {
        return currency;
    }
}
\`\`\`
Benefits:  
Thread safety.  
Predictable behavior.  
Safe use as map keys.  
Easier debugging.  
No unexpected side effects.  `,
    },
    {
      number: 13,
      title: "Java Collections Framework",
      summary: "Java Collections Framework",
      content: `Collection hierarchy  
\`\`\`text
Iterable
   ↓
Collection
   ├── List
   ├── Set
   └── Queue
Map
Important interfaces:
Interface
Purpose
Common implementations
List
Ordered elements, duplicates allowed
ArrayList, LinkedList
Set
Unique elements
HashSet, LinkedHashSet, TreeSet
Queue
Element processing order
LinkedList, PriorityQueue
Deque
Double-ended queue
ArrayDeque, LinkedList
Map
Key-value pairs
HashMap, LinkedHashMap, TreeMap
\`\`\`

ArrayList  
\`\`\`java
import java.util.ArrayList;
import java.util.List;

public class ArrayListExample {
    public static void main(String[] args) {
        List<String> courses = new ArrayList<>();

        courses.add("Java");
        courses.add("React");
        courses.add("Node.js");

        System.out.println(courses.get(0));
        System.out.println(courses.size());

        courses.remove("React");

        for (String course : courses) {
            System.out.println(course);
        }
    }
}
\`\`\`
ArrayList is a resizable-array implementation of List and is generally the best all-around list implementation for common use cases.docs.oracle  
ArrayList complexity  
Operation  
Typical complexity  
get(index)  
O(1)O(1)O(1)  
set(index, value)  
O(1)O(1)O(1)  
add(value) at end  
Amortized O(1)O(1)O(1)  
add(index, value)  
O(n)O(n)O(n)  
remove(index)  
O(n)O(n)O(n)  
contains(value)  
O(n)O(n)O(n)  

LinkedList  
\`\`\`java
import java.util.LinkedList;
import java.util.List;

List<String> courses = new LinkedList<>();
courses.add("Java");
courses.add("React");
\`\`\`
LinkedList is useful when frequent insertion or deletion is needed at known positions, but it usually has worse cache locality and does not provide efficient random access.  
HashSet  
\`\`\`java
import java.util.HashSet;
import java.util.Set;

Set<String> skills = new HashSet<>();

skills.add("Java");
skills.add("React");
skills.add("Java");
\`\`\`

System.out.println(skills.size()); // 2  
HashSet stores unique elements and does not guarantee iteration order.  
LinkedHashSet  
Maintains insertion order while preventing duplicates.  
\`\`\`java
Set<String> skills = new LinkedHashSet<>();
\`\`\`
TreeSet  
Stores elements in sorted order.  
\`\`\`java
import java.util.TreeSet;
import java.util.Set;

Set<Integer> numbers = new TreeSet<>();

numbers.add(30);
numbers.add(10);
numbers.add(20);
\`\`\`

System.out.println(numbers); // [10, 20, 30]  
HashMap  
\`\`\`java
import java.util.HashMap;
import java.util.Map;

public class HashMapExample {
    public static void main(String[] args) {
        Map<String, Integer> scores = new HashMap<>();

        scores.put("Sanjay", 95);
        scores.put("Aman", 90);

        System.out.println(scores.get("Sanjay"));

        if (scores.containsKey("Aman")) {
            System.out.println("Aman exists");
        }

        scores.remove("Aman");

        for (Map.Entry<String, Integer> entry : scores.entrySet()) {
            System.out.println(entry.getKey() + " = " + entry.getValue());
        }
    }
}
\`\`\`
HashMap is a hash-table implementation of Map and supports null keys and values.docs.oracle  
HashMap complexity  
Operation  
Average  
Worst case  
put()  
O(1)O(1)O(1)  
O(n)O(n)O(n)  
get()  
O(1)O(1)O(1)  
O(n)O(n)O(n)  
remove()  
O(1)O(1)O(1)  
O(n)O(n)O(n)  
containsKey()  
O(1)O(1)O(1)  
O(n)O(n)O(n)  

TreeMap  
\`\`\`java
import java.util.TreeMap;
import java.util.Map;

Map<String, Integer> scores = new TreeMap<>();

scores.put("Sanjay", 95);
scores.put("Aman", 90);

System.out.println(scores);
\`\`\`
Keys are stored in sorted order. Typical operations are O(log⁡n)O(\\log n)O(logn).  
LinkedHashMap  
Maintains insertion order.  
\`\`\`java
Map<String, Integer> scores = new LinkedHashMap<>();
\`\`\`
Queue and Deque  
\`\`\`java
import java.util.ArrayDeque;
import java.util.Deque;

Deque<Integer> deque = new ArrayDeque<>();

deque.addLast(10);
deque.addFirst(5);
\`\`\`

System.out.println(deque.removeFirst()); // 5  
System.out.println(deque.removeLast()); // 10  
\`\`\`java
import java.util.PriorityQueue;
import java.util.Queue;

Queue<Integer> maxHeap = new PriorityQueue<>((a, b) -> b - a);

maxHeap.add(10);
maxHeap.add(50);
maxHeap.add(20);
\`\`\`

System.out.println(maxHeap.peek()); // 50  
Collection selection guide  
Need  
Best choice  
Fast indexed access  
ArrayList  
Frequent insertion/deletion at ends  
ArrayDeque  
Unique values, no order  
HashSet  
Unique values, insertion order  
LinkedHashSet  
Unique sorted values  
TreeSet  
Fast key-value lookup  
HashMap  
Key-value pairs in insertion order  
LinkedHashMap  
Sorted key-value mapping  
TreeMap  
Priority processing  
PriorityQueue  `,
    },
    {
      number: 14,
      title: "Generics",
      summary: "Generics",
      content: `Why generics?  
Generics provide compile-time type safety and remove the need for manual type casting.  
Without generics:  
\`\`\`java
List list = new ArrayList();
list.add("Java");
String value = (String) list.get(0);
\`\`\`
With generics:  
\`\`\`java
List<String> list = new ArrayList<>();
list.add("Java");
String value = list.get(0);
\`\`\`
Generic class  
\`\`\`java
public class Box<T> {
    private T value;

    public void set(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }
}
\`\`\`
\`\`\`java
Box<String> textBox = new Box<>();
textBox.set("CodeStudio");

Box<Integer> numberBox = new Box<>();
numberBox.set(100);
\`\`\`
Generic method  
\`\`\`java
public class Utility {
    public static <T> T firstOrNull(List<T> values) {
        if (values == null || values.isEmpty()) {
            return null;
        }

        return values.get(0);
    }
}
\`\`\`
Bounded generics  
\`\`\`java
public class Calculator<T extends Number> {
    private final T value;

    public Calculator(T value) {
        this.value = value;
    }

    public double doubleValue() {
        return value.doubleValue();
    }
}
\`\`\`
\`\`\`java
Calculator<Integer> number = new Calculator<>(10);
Calculator<Double> decimal = new Calculator<>(10.5);
\`\`\`
Wildcards  
Wildcard  
Meaning  
<?>  
Unknown type  
<? extends T>  
T or subtype of T  
<? super T>  
T or supertype of T  

\`\`\`java
public static double sum(List<? extends Number> values) {
    double total = 0;

    for (Number value : values) {
        total += value.doubleValue();
    }

    return total;
}
\`\`\``,
    },
    {
      number: 15,
      title: "Exception handling",
      summary: "Exception handling",
      content: `What is an exception?  
An exception is an event that disrupts the normal flow of a program.  
Java exception hierarchy:  
\`\`\`text
Throwable
   ├── Error
   └── Exception
          ├── RuntimeException
          └── Checked Exceptions
Checked versus unchecked exceptions
Type
Compiler handling
Examples
Checked exception
Must handle or declare
IOException, SQLException
Unchecked exception
Not forced by compiler
NullPointerException, ArithmeticException
Error
Usually not recoverable
OutOfMemoryError, StackOverflowError
\`\`\`

try-catch  
\`\`\`java
public class DivisionExample {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException error) {
            System.out.println("Cannot divide by zero");
        }
    }
}
\`\`\`
Multiple catch blocks  
\`\`\`java
try {
    // Code that may fail
} catch (ArithmeticException error) {
    System.out.println("Arithmetic error");
} catch (NullPointerException error) {
    System.out.println("Null reference error");
} catch (Exception error) {
    System.out.println("General error");
}
\`\`\`
Catch specific exceptions before general exceptions.  
finally  
\`\`\`java
public class FinallyExample {
    public static void main(String[] args) {
        try {
            System.out.println("Trying operation");
            int result = 10 / 0;
        } catch (ArithmeticException error) {
            System.out.println("Handled exception");
        } finally {
            System.out.println("Finally always runs");
        }
    }
}
\`\`\`
finally is generally used for cleanup, though modern Java often uses try-with-resources instead.  
Try-with-resources  
\`\`\`java
import java.io.BufferedReader;
import java.io.FileReader;
import java.io.IOException;

public class FileExample {
    public static void main(String[] args) {
        try (BufferedReader reader = new BufferedReader(new FileReader("notes.txt"))) {
            String line;

            while ((line = reader.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException error) {
            System.out.println("File error: " + error.getMessage());
        }
    }
}
\`\`\`
The resource is closed automatically when the try block exits.  
Custom exception  
\`\`\`java
public class InsufficientBalanceException extends Exception {
    public InsufficientBalanceException(String message) {
        super(message);
    }
}
\`\`\`
\`\`\`java
public class BankAccount {
    private double balance;

    public BankAccount(double balance) {
        this.balance = balance;
    }

    public void withdraw(double amount) throws InsufficientBalanceException {
        if (amount > balance) {
            throw new InsufficientBalanceException("Insufficient balance");
        }

        balance -= amount;
    }
}
\`\`\``,
    },
    {
      number: 16,
      title: "Lambdas, functional interfaces, and streams",
      summary: "Lambdas, functional interfaces, and streams",
      content: `Functional interface  
A functional interface has exactly one abstract method.  
\`\`\`java
@FunctionalInterface
public interface Calculator {
    int calculate(int first, int second);
}
\`\`\`
Lambda expression  
\`\`\`java
Calculator addition = (first, second) -> first + second;
Calculator multiplication = (first, second) -> first * second;
\`\`\`

System.out.println(addition.calculate(10, 20)); // 30  
System.out.println(multiplication.calculate(10, 20)); // 200  
Built-in functional interfaces  
Interface  
Method  
Example  
Predicate<T>  
test(T value)  
Filter condition  
Function<T, R>  
apply(T value)  
Transform value  
Consumer<T>  
accept(T value)  
Consume value  
Supplier<T>  
get()  
Produce value  
BiFunction<T, U, R>  
apply(T, U)  
Combine two inputs  

\`\`\`java
import java.util.function.Predicate;
import java.util.function.Function;

Predicate<Integer> isEven = number -> number % 2 == 0;
Function<String, Integer> length = String::length;

System.out.println(isEven.test(10));
System.out.println(length.apply("Java"));
\`\`\`
Method reference  
\`\`\`java
List<String> names = List.of("Sanjay", "Aman", "Ravi");

names.forEach(System.out::println);
\`\`\`
Streams  
Streams process collections declaratively.  
\`\`\`java
import java.util.List;
import java.util.stream.Collectors;

public class StreamExample {
    public static void main(String[] args) {
        List<String> names = List.of(
            "Sanjay", "Aman", "Ravi", "Kiran"
        );

        List<String> result = names.stream()
                .filter(name -> name.startsWith("S"))
                .map(String::toUpperCase)
                .collect(Collectors.toList());

        System.out.println(result);
    }
}
\`\`\`
Output:  
\`\`\`text
[SANJAY]
Common stream operations
Operation
Purpose
filter()
Keep matching elements
map()
Transform elements
sorted()
Sort elements
distinct()
Remove duplicates
limit()
Take first n elements
skip()
Skip first n elements
forEach()
Consume each element
collect()
Convert stream into collection
count()
Count elements
reduce()
Combine elements into one result
anyMatch()
Check if any element matches
allMatch()
Check if all elements match
noneMatch()
Check if no element matches
\`\`\`

Stream example with numbers  
\`\`\`java
import java.util.List;

public class NumberStream {
    public static void main(String[] args) {
        List<Integer> numbers = List.of(10, 15, 20, 25, 30);

        int sum = numbers.stream()
                .filter(number -> number % 2 == 0)
                .mapToInt(Integer::intValue)
                .sum();

        System.out.println(sum); // 60
    }
}
\`\`\`
Streams are lazy  
Intermediate operations such as filter() and map() do not execute immediately. They execute when a terminal operation such as collect(), forEach(), count(), or reduce() runs.  `,
    },
    {
      number: 17,
      title: "JVM memory and garbage collection",
      summary: "JVM memory and garbage collection",
      content: `JVM memory areas  
\`\`\`text
JVM Memory
├── Heap
│   ├── Young Generation
│   │   ├── Eden Space
│   │   └── Survivor Spaces
│   └── Old Generation
├── Method Area / Metaspace
├── Stack
├── Program Counter Register
└── Native Method Stack
Stack versus heap
Stack
Heap
Stores method frames, local variables, references
Stores objects and instance variables
Created per thread
Shared across threads
Automatically cleaned when method exits
Managed by garbage collector
Fast access
Larger and flexible
StackOverflowError on deep recursion
OutOfMemoryError when heap is exhausted
\`\`\`

\`\`\`java
public class MemoryExample {
    public static void main(String[] args) {
        int number = 10; // Local primitive in stack frame

        Student student = new Student(); // Object in heap
        // student reference stored in stack frame
    }
}
\`\`\`
Garbage collection  
Garbage collection automatically reclaims memory occupied by objects that are no longer reachable.  
Java objects reside in the heap. When the heap becomes full, garbage collection identifies live objects and reclaims memory from unreachable objects.docs.oracle  
Reachability  
An object becomes eligible for garbage collection when no active reference can reach it.  
\`\`\`java
Student student = new Student();

student = null; // Object may become unreachable
\`\`\`
\`\`\`java
Student first = new Student();
Student second = first;

first = null;

// Object is still reachable through second
\`\`\`
Garbage collection process  
A simplified mark-and-sweep model works like this:  
\`\`\`text
1. Mark reachable objects starting from GC roots
2. Sweep unreachable objects
3. Reclaim memory for future allocation
GC roots can include:
Active thread stacks.
Static fields.
JNI references.
JVM internal references.
Oracle documentation describes garbage collection as identifying live objects and reclaiming memory occupied by objects that are no longer in use.docs.oracle
Common memory leak causes in Java
Even though Java has garbage collection, memory leaks can occur when unused objects remain reachable.
Common causes:
Static collections that keep growing.
Listeners or callbacks never removed.
Unclosed resources.
Caches without eviction.
Inner-class references holding outer objects.
Thread-local variables not cleaned up.
Long-lived objects holding references to short-lived objects.
\`\`\`
\`\`\`java
public class CacheLeak {
    private static final Map<String, byte[]> CACHE = new HashMap<>();

    public static void add(String key, byte[] data) {
        CACHE.put(key, data); // Never removed
    }
}
\`\`\`
This can grow indefinitely unless eviction, expiry, or bounded capacity is implemented.  `,
    },
    {
      number: 18,
      title: "Multithreading and concurrency",
      summary: "Multithreading and concurrency",
      content: `Thread basics  
A thread is an independent path of execution within a program.  
\`\`\`java
public class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("Thread running: " + Thread.currentThread().getName());
    }
}
\`\`\`
\`\`\`java
MyThread thread = new MyThread();
thread.start();
\`\`\`
Do not call run() directly if you want a new thread; call start().  
Runnable  
\`\`\`java
public class Task implements Runnable {
    @Override
    public void run() {
        System.out.println("Task executed by "
                + Thread.currentThread().getName());
    }
}
\`\`\`
\`\`\`java
Thread thread = new Thread(new Task());
thread.start();
\`\`\`
Lambda version:  
\`\`\`java
Thread thread = new Thread(() -> {
    System.out.println("Running task");
});

thread.start();
\`\`\`
Race condition  
\`\`\`java
public class Counter {
    private int count = 0;

    public void increment() {
        count++; // Not atomic
    }

    public int getCount() {
        return count;
    }
}
\`\`\`
If multiple threads call increment() simultaneously, some updates may be lost.  
Synchronization  
\`\`\`java
public class SafeCounter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }

    public synchronized int getCount() {
        return count;
    }
}
\`\`\`
Only one thread can execute a synchronized method on the same object at a time.  
volatile  
\`\`\`java
public class StatusFlag {
    private volatile boolean running = true;
}
\`\`\`
volatile ensures visibility of changes across threads. It does not make compound operations such as count++ atomic.  
Atomic classes  
\`\`\`java
import java.util.concurrent.atomic.AtomicInteger;

public class AtomicCounter {
    private final AtomicInteger count = new AtomicInteger(0);

    public void increment() {
        count.incrementAndGet();
    }

    public int getCount() {
        return count.get();
    }
}
\`\`\`
Thread pool  
\`\`\`java
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ThreadPoolExample {
    public static void main(String[] args) {
        ExecutorService executor = Executors.newFixedThreadPool(3);

        for (int i = 1; i <= 5; i++) {
            int taskId = i;

            executor.submit(() -> {
                System.out.println("Task " + taskId + " by "
                        + Thread.currentThread().getName());
            });
        }

        executor.shutdown();
    }
}
\`\`\`
Thread pools reuse threads instead of creating a new thread for every task.  
Deadlock  
A deadlock occurs when two or more threads wait for locks held by each other.  
\`\`\`text
Thread A: holds Lock 1, waits for Lock 2
Thread B: holds Lock 2, waits for Lock 1
Avoid deadlock by:
Acquiring locks in a consistent global order.
Using timeout-based locking.
Reducing lock scope.
Avoiding nested locks when possible.
Using higher-level concurrency utilities.
\`\`\``,
    },
  ],
  questions: [
    {
      number: 1,
      question: "What is Java?",
      answer: `Java is a high-level, statically typed, object-oriented programming language that compiles source code into bytecode. The bytecode runs on the Java Virtual Machine, enabling Java applications to run on any platform with a compatible JVM.  
Interview-ready answer:  
Java is a platform-independent, object-oriented language. Java source code is compiled into bytecode by the Java compiler, and the JVM executes that bytecode. It provides automatic memory management, strong typing, multithreading, a rich standard library, and strong ecosystem support for backend and enterprise development.  `,
    },
    {
      number: 2,
      question: "What is the difference between JDK, JRE, and JVM?",
      answer: `Component  
Purpose  
JVM  
Executes Java bytecode  
JRE  
JVM plus libraries needed to run Java programs  
JDK  
JRE plus development tools such as javac, debugger, and documentation tools  

\`\`\`text
JDK ⊃ JRE ⊃ JVM
A developer writes and compiles Java code using the JDK. The JVM executes the generated bytecode.
\`\`\``,
    },
    {
      number: 3,
      question: "How does Java achieve platform independence?",
      answer: `Java source code is compiled into bytecode instead of directly into machine code.  
\`\`\`text
Main.java
   ↓ javac
Main.class
   ↓ JVM
Platform-specific execution
The JVM interprets or JIT-compiles bytecode for the host machine. Therefore, the same bytecode can run on different operating systems if a compatible JVM is available.
\`\`\``,
    },
    {
      number: 4,
      question: "What is the difference between primitive and reference types?",
      answer: `Primitive types store actual values.  
\`\`\`java
int number = 10;
\`\`\`
Reference types store references to objects.  
\`\`\`java
String name = "Sanjay";
Student student = new Student();
\`\`\`
Primitive type  
Reference type  
Stores value directly  
Stores reference to object  
Eight primitive types  
Classes, interfaces, arrays, enums  
No methods  
Can have methods  
Default values available  
Default reference value is null  
Stored in stack frame/local context  
Object lives in heap  `,
    },
    {
      number: 5,
      question: "What is the difference between == and .equals()?",
      answer: `== compares references for objects and values for primitives.  
.equals() compares object content when properly overridden.  
\`\`\`java
String first = "Java";
String second = "Java";
\`\`\`

System.out.println(first == second); // true, string pool  

String third = new String("Java");  

System.out.println(first == third); // false  
System.out.println(first.equals(third)); // true  
For custom classes, override equals() and hashCode() together.  `,
    },
    {
      number: 6,
      question: "Why should equals() and hashCode() be overridden together?",
      answer: `If two objects are equal according to equals(), they must return the same hash code.  
Otherwise, hash-based collections such as HashMap and HashSet may behave incorrectly.  
\`\`\`java
import java.util.Objects;

public class Student {
    private final int id;
    private final String name;

    public Student(int id, String name) {
        this.id = id;
        this.name = name;
    }

    @Override
    public boolean equals(Object object) {
        if (this == object) return true;
        if (!(object instanceof Student)) return false;

        Student student = (Student) object;

        return id == student.id && Objects.equals(name, student.name);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, name);
    }
}
\`\`\``,
    },
    {
      number: 7,
      question: "What is the Java String pool?",
      answer: `The string pool is a special storage area where Java stores unique string literals.  
\`\`\`java
String first = "CodeStudio";
String second = "CodeStudio";
\`\`\`
Both references may point to the same pooled string object.  
\`\`\`java
String third = new String("CodeStudio");
\`\`\`
This creates a new object outside the pool, unless interned.  
Use .equals() to compare string content.  `,
    },
    {
      number: 8,
      question: "Why is String immutable in Java?",
      answer: `A String cannot be changed after creation.  
\`\`\`java
String name = "Java";
name.concat("Script");
\`\`\`

System.out.println(name); // Java  
Reasons for immutability:  
Thread safety.  
Safe use in string pool.  
Secure usage in class loading and security-sensitive operations.  
Stable hash code for use as map keys.  
Easier caching and optimization.  
Use StringBuilder for repeated modifications.  `,
    },
    {
      number: 9,
      question: "What is the difference between String, StringBuilder, and StringBuffer?",
      answer: `Type  
Mutability  
Thread safety  
Use  
String  
Immutable  
Immutable objects are thread-safe  
Fixed text values  
StringBuilder  
Mutable  
Not synchronized  
Single-threaded string building  
StringBuffer  
Mutable  
Synchronized  
Legacy synchronized scenarios  

\`\`\`java
StringBuilder builder = new StringBuilder("Code");
builder.append("Studio");
\`\`\``,
    },
    {
      number: 10,
      question: "What is OOP?",
      answer: `Object-oriented programming is a programming model based on objects that combine state and behavior.  
Java OOP is built around four principles:  
Encapsulation.  
Abstraction.  
Inheritance.  
Polymorphism.  
A class defines the structure and behavior, while objects are runtime instances of that class.oracle+1  `,
    },
    {
      number: 11,
      question: "What is a class and an object?",
      answer: `A class is a blueprint that defines fields and methods.  
An object is an instance of a class.  
\`\`\`java
public class Student {
    private String name;

    public Student(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}
\`\`\`
\`\`\`java
Student student = new Student("Sanjay");
\`\`\`
Student is a class.  
student is an object.  
new Student("Sanjay") creates an object in heap memory.  `,
    },
    {
      number: 12,
      question: "What is encapsulation?",
      answer: `Encapsulation means hiding internal data and exposing controlled methods.  
\`\`\`java
public class Account {
    private double balance;

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public double getBalance() {
        return balance;
    }
}
\`\`\`
The balance field is private, so external code cannot set it to an invalid value directly.  `,
    },
    {
      number: 13,
      question: "What is abstraction?",
      answer: `Abstraction means exposing essential behavior while hiding implementation details.  
\`\`\`java
public interface PaymentProcessor {
    boolean process(double amount);
}
\`\`\`
The caller only knows that process() exists. It does not need to know whether the implementation uses a card gateway, UPI gateway, mock processor, or database.  `,
    },
    {
      number: 14,
      question: "What is inheritance?",
      answer: `Inheritance allows a class to acquire fields and methods from another class.  
\`\`\`java
public class Person {
    public void introduce() {
        System.out.println("I am a person");
    }
}

public class Student extends Person {
    public void study() {
        System.out.println("I am studying");
    }
}
\`\`\`
\`\`\`java
Student student = new Student();
student.introduce();
student.study();
\`\`\`
Java supports single inheritance for classes: a class can extend only one direct superclass.codestudio  `,
    },
    {
      number: 15,
      question: "Why does Java not support multiple inheritance through classes?",
      answer: `Java does not allow a class to extend multiple classes because it can create ambiguity when two parent classes contain conflicting fields or method implementations.  
\`\`\`java
/* class Child extends ParentA, ParentB {} // Not allowed */
\`\`\`
Java supports multiple inheritance of type through interfaces:  
\`\`\`java
public class Student implements Printable, Serializable {
}
\`\`\`
A class can implement multiple interfaces, but it extends only one class.docs.oracle  `,
    },
    {
      number: 16,
      question: "What is polymorphism?",
      answer: `Polymorphism allows one interface to have multiple implementations.  
Compile-time polymorphism  
Method overloading:  
\`\`\`java
void print(int value);
void print(String value);
\`\`\`
Runtime polymorphism  
Method overriding:  
\`\`\`java
Animal animal = new Dog();
animal.makeSound();
\`\`\`
The JVM calls the method implementation belonging to the actual object type.docs.oracle  `,
    },
    {
      number: 17,
      question: "What is method overloading?",
      answer: `Method overloading means multiple methods have the same name but different parameter lists.  
\`\`\`java
public class Calculator {
    public int add(int a, int b) {
        return a + b;
    }

    public double add(double a, double b) {
        return a + b;
    }

    public int add(int a, int b, int c) {
        return a + b + c;
    }
}
\`\`\`
The compiler selects the appropriate method based on arguments.  `,
    },
    {
      number: 18,
      question: "What is method overriding?",
      answer: `Method overriding means a subclass provides its own implementation of a method inherited from a superclass.  
\`\`\`java
public class Animal {
    public void makeSound() {
        System.out.println("Animal sound");
    }
}

public class Dog extends Animal {
    @Override
    public void makeSound() {
        System.out.println("Bark");
    }
}
\`\`\`
Rules:  
Same method name.  
Same or compatible parameter list.  
Same or covariant return type.  
Cannot reduce visibility.  
Cannot override final, private, or static methods in the overriding sense.  
Use @Override.  `,
    },
    {
      number: 19,
      question: "What is the super keyword?",
      answer: `super refers to the immediate parent class.  
Uses:  
\`\`\`java
\`\`\`
super(); // Call parent constructor  
super.method(); // Call parent method  
super.field; // Access parent field if accessible  
\`\`\`java
public class Student extends Person {
    public Student(String name) {
        super(name);
    }

    @Override
    public void introduce() {
        super.introduce();
        System.out.println("I am a student");
    }
}
\`\`\``,
    },
    {
      number: 20,
      question: "What is the this keyword?",
      answer: `this refers to the current object.  
\`\`\`java
public class Student {
    private String name;

    public Student(String name) {
        this.name = name;
    }
}
\`\`\`
It is also used to call another constructor:  
\`\`\`java
public Student() {
    this("Unknown");
}
\`\`\`
And to return the current object:  
\`\`\`java
public Student setName(String name) {
    this.name = name;
    return this;
}
\`\`\``,
    },
    {
      number: 21,
      question: "What is an abstract class?",
      answer: `An abstract class is a class that cannot be instantiated directly. It may contain abstract methods and implemented methods.  
\`\`\`java
public abstract class Shape {
    public abstract double area();

    public void display() {
        System.out.println("Area: " + area());
    }
}
\`\`\`
\`\`\`java
public class Circle extends Shape {
    private double radius;

    public Circle(double radius) {
        this.radius = radius;
    }

    @Override
    public double area() {
        return Math.PI * radius * radius;
    }
}
\`\`\``,
    },
    {
      number: 22,
      question: "What is an interface?",
      answer: `An interface defines a contract that implementing classes must follow.  
\`\`\`java
public interface Notifier {
    void send(String message);
}
\`\`\`
\`\`\`java
public class EmailNotifier implements Notifier {
    @Override
    public void send(String message) {
        System.out.println("Email: " + message);
    }
}
\`\`\`
Modern interfaces can include default and static methods, but they cannot be instantiated directly.docs.oracle+1  `,
    },
    {
      number: 23,
      question: "What is the difference between abstract class and interface?",
      answer: `Abstract class  
Interface  
Can have constructors  
Cannot have constructors  
Can have instance fields  
Usually only constants  
Can have implemented methods  
Can have default and static methods  
One class can extend only one abstract class  
One class can implement many interfaces  
Represents shared identity/state  
Represents capability contract  
Use for closely related classes  
Use for unrelated classes with common behavior  

Example:  
\`\`\`java
public abstract class Vehicle {
    protected String name;
}

public interface Electric {
    void charge();
}
\`\`\``,
    },
    {
      number: 24,
      question: "What is a static variable?",
      answer: `A static variable belongs to the class and is shared by all objects.  
\`\`\`java
public class Counter {
    private static int count = 0;

    public Counter() {
        count++;
    }

    public static int getCount() {
        return count;
    }
}
\`\`\`
All objects share the same count.  `,
    },
    {
      number: 25,
      question: "What is a static method?",
      answer: `A static method belongs to the class rather than an object.  
\`\`\`java
public class MathUtils {
    public static int square(int value) {
        return value * value;
    }
}
\`\`\`
\`\`\`java
MathUtils.square(5);
\`\`\`
A static method cannot directly access instance variables because it has no this reference.  `,
    },
    {
      number: 26,
      question: "What is a static block?",
      answer: `A static block runs once when the class is loaded into the JVM.  
\`\`\`java
public class Config {
    public static final String APP_NAME;

    static {
        APP_NAME = "CodeStudio";
        System.out.println("Static initialization");
    }
}
\`\`\`
It is commonly used for static configuration or initialization.  `,
    },
    {
      number: 27,
      question: "What is final in Java?",
      answer: `final has different meanings depending on context.  
Context  
Meaning  
final variable  
Value cannot be reassigned  
final method  
Method cannot be overridden  
final class  
Class cannot be extended  
final parameter  
Parameter reference cannot be reassigned  

\`\`\`java
final int maxUsers = 100;

final class Utility {
    public final void helper() {
    }
}
\`\`\``,
    },
    {
      number: 28,
      question: "What is a wrapper class?",
      answer: `A wrapper class wraps a primitive value in an object.  
\`\`\`java
Integer number = Integer.valueOf(10);
Double price = Double.valueOf(99.99);
\`\`\`
Wrapper classes are useful in collections, generics, reflection, and APIs that require objects.  
\`\`\`java
List<Integer> numbers = new ArrayList<>();
numbers.add(10);
\`\`\``,
    },
    {
      number: 29,
      question: "What is autoboxing and unboxing?",
      answer: `Autoboxing converts a primitive into its wrapper object.  
\`\`\`java
Integer number = 10;
\`\`\`
Unboxing converts a wrapper object into a primitive.  
\`\`\`java
int value = number;
\`\`\`
Be careful with == for wrapper objects. Use .equals() for content comparison.  `,
    },
    {
      number: 30,
      question: "What is the Collections Framework?",
      answer: `The Java Collections Framework provides standard interfaces and implementations for storing and processing groups of objects.  
Main interfaces:  
\`\`\`text
Collection
├── List
├── Set
└── Queue
\`\`\`

Map  
Common classes:  
ArrayList  
LinkedList  
HashSet  
TreeSet  
LinkedHashSet  
HashMap  
TreeMap  
LinkedHashMap  
PriorityQueue  
ArrayDeque  
ArrayList is a resizable-array implementation of List; HashMap is a hash-table implementation of Map.docs.oracle  `,
    },
    {
      number: 31,
      question: "What is the difference between ArrayList and LinkedList?",
      answer: `ArrayList  
LinkedList  
Backed by dynamic array  
Doubly linked list  
Fast random access  
Slow indexed access  
Fast end insertion generally  
Fast insertion/deletion at known node position  
Better cache locality  
More memory overhead per node  
Best default list  
Useful for specific queue/deque-like use cases  

For most Java applications and DSA problems, ArrayList is the default choice.  `,
    },
    {
      number: 32,
      question: "What is the difference between HashMap and Hashtable?",
      answer: `HashMap  
Hashtable  
Not synchronized  
Synchronized  
Allows one null key  
Does not allow null key  
Allows null values  
Does not allow null values  
Modern preferred choice  
Legacy class  
Faster in single-threaded use  
Slower due to synchronization  

For concurrent access, use ConcurrentHashMap rather than Hashtable.  `,
    },
    {
      number: 33,
      question: "What is the difference between HashMap and TreeMap?",
      answer: `HashMap  
TreeMap  
Hash-table based  
Red-black tree based  
No guaranteed order  
Keys sorted  
Average O(1)O(1)O(1) operations  
O(log⁡n)O(\\log n)O(logn) operations  
Allows one null key  
Does not allow null key  
Best for fast lookup  
Best for sorted traversal/range queries  `,
    },
    {
      number: 34,
      question: "How does HashMap work internally?",
      answer: `A simplified explanation:  
hashCode() of the key is calculated.  
The hash is transformed to determine a bucket index.  
If the bucket is empty, the entry is stored there.  
If multiple keys land in the same bucket, entries are stored in a chain/tree structure depending on conditions.  
During lookup, the hash locates the bucket and equals() identifies the exact key.  
That is why a class used as a HashMap key should correctly override both equals() and hashCode().  `,
    },
    {
      number: 35,
      question: "What is the difference between HashSet and TreeSet?",
      answer: `HashSet  
TreeSet  
Hash-table based  
Tree-based  
No ordering  
Sorted order  
Average O(1)O(1)O(1) operations  
O(log⁡n)O(\\log n)O(logn) operations  
Allows one null value  
Does not allow null value  
Best for membership checks  
Best for sorted unique data  `,
    },
    {
      number: 36,
      question: "What are generics?",
      answer: `Generics enable type-safe classes, interfaces, and methods.  
\`\`\`java
List<String> names = new ArrayList<>();
names.add("Sanjay");
\`\`\`
Benefits:  
Compile-time type checking.  
No unnecessary casting.  
Reusable code.  
Better API readability.  `,
    },
    {
      number: 37,
      question: "What is a generic bounded type?",
      answer: `A bounded type restricts the type parameter.  
\`\`\`java
public class Calculator<T extends Number> {
    private final T value;

    public Calculator(T value) {
        this.value = value;
    }

    public double doubleValue() {
        return value.doubleValue();
    }
}
\`\`\`
\`\`\`java
Calculator<Integer> first = new Calculator<>(10);
Calculator<Double> second = new Calculator<>(10.5);
\`\`\``,
    },
    {
      number: 38,
      question: "What is exception handling?",
      answer: `Exception handling manages runtime errors without crashing the entire program.  
\`\`\`java
try {
    int result = 10 / 0;
} catch (ArithmeticException error) {
    System.out.println("Cannot divide by zero");
} finally {
    System.out.println("Cleanup");
}
\`\`\`
Use exceptions for exceptional conditions, not for normal control flow.  `,
    },
    {
      number: 39,
      question: "What is the difference between checked and unchecked exceptions?",
      answer: `Checked exception  
Unchecked exception  
Compiler forces handling or declaration  
Compiler does not force handling  
Usually recoverable external failures  
Usually programming errors  
IOException, SQLException  
NullPointerException, ArithmeticException  
Extends Exception but not RuntimeException  
Extends RuntimeException  `,
    },
    {
      number: 40,
      question: "What is finally and when does it execute?",
      answer: `finally contains cleanup code that runs after try or catch completes, whether an exception occurred or not.  
\`\`\`java
try {
    // Operation
} catch (Exception error) {
    // Handle
} finally {
    // Cleanup
}
\`\`\`
Modern Java often replaces manual cleanup with try-with-resources.  `,
    },
    {
      number: 41,
      question: "What is try-with-resources?",
      answer: `Try-with-resources automatically closes resources that implement AutoCloseable.  
\`\`\`java
try (BufferedReader reader = new BufferedReader(new FileReader("data.txt"))) {
    System.out.println(reader.readLine());
} catch (IOException error) {
    System.out.println("File error");
}
\`\`\`
The reader closes automatically, even if an exception occurs.  `,
    },
    {
      number: 42,
      question: "What is a lambda expression?",
      answer: `A lambda expression is a concise way to implement a functional interface.  
\`\`\`java
Runnable task = () -> System.out.println("Running task");
\`\`\`
\`\`\`java
Comparator<Integer> descending = (a, b) -> b - a;
\`\`\`
Lambdas are commonly used with streams, collections, callbacks, and event handling.  `,
    },
    {
      number: 43,
      question: "What is a functional interface?",
      answer: `A functional interface has exactly one abstract method.  
\`\`\`java
@FunctionalInterface
public interface Calculator {
    int calculate(int first, int second);
}
\`\`\`
Common built-in functional interfaces:  
Predicate<T>  
Function<T, R>  
Consumer<T>  
Supplier<T>  
BiFunction<T, U, R>  `,
    },
    {
      number: 44,
      question: "What is the Stream API?",
      answer: `The Stream API processes collections declaratively.  
\`\`\`java
List<String> names = List.of("Sanjay", "Aman", "Ravi");

List<String> result = names.stream()
        .filter(name -> name.startsWith("S"))
        .map(String::toUpperCase)
        .toList();

System.out.println(result);
\`\`\`
Streams do not store data. They process data from a source such as a collection, array, or I/O channel.  `,
    },
    {
      number: 45,
      question: "What is the difference between intermediate and terminal stream operations?",
      answer: `Intermediate operations return a new stream and are lazy.  
\`\`\`java
filter()
map()
sorted()
distinct()
limit()
skip()
\`\`\`
Terminal operations trigger processing.  
\`\`\`java
collect()
forEach()
count()
reduce()
anyMatch()
allMatch()
noneMatch()
findFirst()
\`\`\`
Example:  
\`\`\`java
names.stream()
     .filter(name -> name.length() > 3) // Intermediate
     .map(String::toUpperCase)          // Intermediate
     .toList();                         // Terminal
\`\`\``,
    },
    {
      number: 46,
      question: "What is JVM memory?",
      answer: `JVM memory includes heap, stack, metaspace, program counter registers, and native method stacks.  
Java objects live in the heap. Method frames, local variables, and object references are associated with thread stacks. The heap may be divided into young and old generations in many JVM implementations.docs.oracle  `,
    },
    {
      number: 47,
      question: "What is garbage collection?",
      answer: `Garbage collection automatically identifies objects that are no longer reachable and reclaims their memory.  
\`\`\`java
Student student = new Student();

student = null;
\`\`\`
The object may become eligible for garbage collection if no other active reference can reach it.  
Garbage collection prevents most manual memory-freeing errors, but it does not prevent memory leaks caused by unwanted live references.docs.oracle  `,
    },
    {
      number: 48,
      question: "Can memory leaks happen in Java?",
      answer: `Yes.  
A memory leak occurs when unused objects remain reachable.  
Examples:  
Static collections growing forever.  
Listeners never removed.  
Caches without expiry.  
Unclosed resources.  
Long-lived objects holding references to short-lived objects.  
Thread-local data not cleared.  
Garbage collection reclaims unreachable objects, not objects still referenced by active application code.docs.oracle  `,
    },
    {
      number: 49,
      question: "What is a thread and how do you create one?",
      answer: `A thread is an independent execution path.  
Extending Thread  
\`\`\`java
public class MyThread extends Thread {
    @Override
    public void run() {
        System.out.println("Thread is running");
    }
}
\`\`\`
\`\`\`java
new MyThread().start();
\`\`\`
Implementing Runnable  
\`\`\`java
public class MyTask implements Runnable {
    @Override
    public void run() {
        System.out.println("Task is running");
    }
}
\`\`\`
\`\`\`java
new Thread(new MyTask()).start();
\`\`\`
Prefer Runnable because it separates the task from the thread mechanism and works well with thread pools.  `,
    },
    {
      number: 50,
      question: "What is synchronization and why is it needed?",
      answer: `Synchronization prevents multiple threads from simultaneously modifying shared mutable state.  
\`\`\`java
public class Counter {
    private int count = 0;

    public synchronized void increment() {
        count++;
    }
}
\`\`\`
Without synchronization, count++ can produce a race condition because it involves read, modify, and write operations.  
Use synchronization carefully. Excessive synchronization can reduce performance and create deadlock risks.  `,
    },
  ],
};
