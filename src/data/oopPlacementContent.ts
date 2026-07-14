import type { CourseModule } from "./courseModuleTypes";

export const oopPlacementModules: CourseModule[] = [
  {
    id: "oopPlacementModules-m1",
    number: 1,
    title: "Introduction to OOP & Classes",
    emoji: "\ud83e\udde9",
    summary: "Object-Oriented Programming is a way of designing software around objects that bundle data and behavior together. This module builds the base for all later OOP topics like inheritance, polymorphism, design patterns, and",
    content: `## Module 1 — Introduction to OOP & Classes

Object-Oriented Programming is a way of designing software around objects that bundle data and behavior together. This module builds the base for all later OOP topics like inheritance, polymorphism, design patterns, and interview questions.

### 1) What is OOP?

Definition: Object-Oriented Programming is a programming paradigm that organizes code around objects rather than functions or logic blocks.

Core idea: An object represents a real-world entity with data, behavior, and identity.

Why OOP matters:
- Makes code easier to understand.
- Improves reusability.
- Supports modular design.
- Maps naturally to real-world systems.

Procedural vs Object-Oriented:

| Feature | Procedural | Object-Oriented |
|---|---|---|
| Focus | Functions and steps | Objects and data |
| Data handling | Often separate from logic | Data and behavior together |
| Reusability | Limited | High |
| Real-world modeling | Less natural | More natural |

Example: In procedural style, you may write separate functions for student data. In OOP, you create a Student class with fields like name, roll number, and methods like display().

Interview point: OOP is not just syntax. It is a design approach that helps build scalable and maintainable software.

### 2) Classes and Objects

Class: A class is a blueprint or template for creating objects.
Object: An object is a real instance created from a class.

Simple definition:
- Class = plan
- Object = thing made from the plan

Example: A Car class may define properties like color, model, and speed. A specific car like "red Honda City" is an object.

Memory idea:
- Class definition exists in code.
- Object occupies memory at runtime.
- Each object has its own state.

Real life analogy: A cookie cutter is like a class. The cookies made from it are objects.

Object creation step by step:
1. Define the class.
2. Create an object from the class.
3. Assign values to attributes.
4. Use methods to operate on the object.

\`\`\`java
class Car {
  String color;
  String model;
  int speed;

  void display() {
    System.out.println(color + " " + model + " @ " + speed + " km/h");
  }
}

Car c = new Car();
c.color = "Red"; c.model = "Honda City"; c.speed = 80;
c.display();
\`\`\`

Interview point: A class does not consume object-specific memory until an object is created.

### 3) Constructors

Definition: A constructor is a special method used to initialize objects when they are created.

Why constructors are used:
- Set initial values.
- Ensure objects start in a valid state.
- Avoid repetitive manual initialization.

Types of constructors:
1. Default constructor — no parameters.
2. Parameterized constructor — accepts values as input.
3. Copy constructor — creates a new object by copying another object.
4. Constructor chaining — one constructor calls another of the same class or parent class.

\`\`\`cpp
class Student {
public:
  string name;
  int roll;
  Student() : name("Unknown"), roll(0) {}           // default
  Student(string n, int r) : name(n), roll(r) {}    // parameterized
  Student(const Student& s) : name(s.name), roll(s.roll) {} // copy
};
\`\`\`

Why chaining is useful:
- Reduces duplicate initialization code.
- Keeps construction flow clean.

Interview point: Constructors do not have a return type, not even void.

### 4) Destructors and Garbage Collection

Destructor: A destructor is a special function that runs when an object is destroyed or goes out of scope.

Garbage collection: An automatic memory management process that reclaims memory occupied by objects no longer needed.

Language note:
- C++ has destructors.
- Java and Python rely mainly on garbage collection and runtime cleanup mechanisms.

Why object destruction matters:
- Frees memory.
- Releases resources like file handles or locks.
- Prevents memory leaks.

Example: If a file object is no longer needed, the system should close the file and release memory.

Interview point: Destruction is about cleanup; garbage collection is automatic memory reclaiming.

### 5) Access Modifiers

Definition: Access modifiers control where class members can be accessed from.

Common access modifiers: \`public\`, \`private\`, \`protected\`.

- Public — Accessible from anywhere.
- Private — Accessible only inside the same class.
- Protected — Accessible inside the class and in subclasses.

Why access modifiers are important:
- Provide data protection.
- Support encapsulation.
- Reduce accidental misuse of class data.

Example: A bank account balance is usually private, and access is provided through methods like \`deposit()\` and \`withdraw()\`.

| Modifier | Access level |
|---|---|
| public | Anywhere |
| private | Same class only |
| protected | Class + subclasses |

Interview point: Access modifiers are a common source of MCQ traps.

### Module 1 Examples

- Example 1 — Student Class: fields \`name\`, \`roll\`, \`marks\`; methods \`display()\`, \`updateMarks()\`.
- Example 2 — Constructor Use: create a \`Student\` and initialize \`name\` + \`roll\` in one step.
- Example 3 — Access Control: mark \`marks\` as private; direct access outside the class is blocked.

### Quick Revision Sheet

- OOP organizes code around objects.
- Class is a blueprint; object is an instance.
- Constructors initialize objects.
- Copy constructor creates a new object from another object.
- Destructor cleans up object resources.
- Garbage collection reclaims unused memory automatically.
- Access modifiers control visibility.
- public = everywhere, private = same class, protected = class and subclasses.

### Interview Questions

1. What is OOP and why is it used?
2. What is the difference between a class and an object?
3. What is a constructor?
4. Compare default, parameterized, and copy constructors.
5. What is constructor chaining?
6. What is the role of a destructor?
7. What is garbage collection?
8. Compare public, private, and protected access modifiers.
9. Why are access modifiers important in software design?
10. Give a real-world example of class and object.`,
    quiz: [
          {
                "q": "What is a core focus of Module 1: Introduction to OOP & Classes?",
                "options": [
                      "Unrelated topic",
                      "The main concept of the module",
                      "Random syntax",
                      "Marketing content"
                ],
                "answer": 1,
                "explanation": "Module 1 centers on Introduction to OOP & Classes, so the correct choice describes its main concept."
          },
          {
                "q": "Why is Introduction to OOP & Classes important for interviews?",
                "options": [
                      "It never appears in interviews",
                      "It builds foundational understanding used in real questions",
                      "Only useful for design courses",
                      "Not related to placements"
                ],
                "answer": 1,
                "explanation": "Interviewers regularly test whether you can apply these concepts to real problem statements."
          },
          {
                "q": "Best way to master this module?",
                "options": [
                      "Skip examples",
                      "Read once quickly",
                      "Read, note interview points, then answer the practice drills",
                      "Only watch videos"
                ],
                "answer": 2,
                "explanation": "Active recall + practice questions beat passive reading for retention."
          }
    ],
    drill: [
          "Write a 3-line definition of the main concept in Module 1.",
          "List 3 real-world examples that use Introduction to OOP & Classes.",
          "Explain Introduction to OOP & Classes to a friend without technical jargon.",
          "Note down 5 interview questions you would ask on Introduction to OOP & Classes.",
          "Rewrite Module 1 summary in your own words in under 100 words."
    ],
  },
  {
    id: "oopPlacementModules-m2",
    number: 2,
    title: "Core OOP Principles",
    emoji: "\ud83e\udde9",
    summary: "This module explains the four pillars of OOP: encapsulation, abstraction, inheritance, and polymorphism. 1) Encapsulation Definition: Encapsulation is the process of bundling data and the methods that operate on that da",
    content: `## Module 2 — Core OOP Principles

This module explains the four pillars of OOP: encapsulation, abstraction, inheritance, and polymorphism. These concepts show whether you understand OOP as a design style, not just syntax.

### 1) Encapsulation

Definition: Encapsulation is the process of bundling data and the methods that operate on that data into a single unit, usually a class.

Main idea: Keep the internal data hidden and expose only safe operations.

Why it is useful:
- Protects data from invalid changes.
- Makes code easier to maintain.
- Improves security and control.
- Supports clean class design.

Example: A bank account class may keep balance private and provide methods like \`deposit()\` and \`withdraw()\` instead of allowing direct changes.

\`\`\`java
class Account {
  private double balance;
  public void deposit(double amt) {
    if (amt > 0) balance += amt;
  }
  public double getBalance() { return balance; }
}
\`\`\`

Analogy: A capsule in medicine hides the contents inside a protective shell.

Encapsulation flow:
1. Declare data members as private.
2. Create public methods to access or modify them.
3. Validate inputs inside methods.
4. Prevent direct unsafe access.

Interview point: Encapsulation is often described as data hiding plus controlled access.

### 2) Abstraction

Definition: Abstraction means hiding implementation details and showing only the essential features to the user.

Main idea: Focus on what an object does, not how it does it.

Why it is useful:
- Reduces complexity.
- Helps users work with simpler interfaces.
- Makes systems easier to understand.
- Allows implementation changes without affecting users.

Example: When you drive a car, you use the steering wheel, brake, and accelerator. You do not need to know the internal engine details.

Abstract class vs interface:
- Abstract class — can contain both abstract and concrete methods.
- Interface — usually defines a contract of methods to be implemented.

\`\`\`java
abstract class Shape {
  abstract double area();
  void print() { System.out.println("Area: " + area()); }
}
class Circle extends Shape {
  double r;
  Circle(double r) { this.r = r; }
  double area() { return Math.PI * r * r; }
}
\`\`\`

Interview point: Abstraction is about hiding unnecessary detail, not just hiding data.

### 3) Inheritance

Definition: Inheritance allows one class to acquire properties and methods of another class.

Main idea: A child class reuses and extends the parent class.

Why it is useful:
- Promotes code reuse.
- Reduces duplication.
- Helps model real-world hierarchies.
- Makes extension easier.

Example: A \`Vehicle\` class may have common properties like speed and methods like \`move()\`. \`Car\` and \`Bike\` can inherit from \`Vehicle\`.

Types of inheritance:
- Single — one child from one parent.
- Multiple — one child from multiple parents.
- Multilevel — a class inherits from a class that already inherited another class.
- Hierarchical — multiple children from one parent.
- Hybrid — combination of more than one inheritance type.

\`\`\`java
class Vehicle {
  int speed;
  void move() { System.out.println("Moving at " + speed); }
}
class Car extends Vehicle {
  int seats;
}
\`\`\`

Language note: Some languages support multiple inheritance directly, while others avoid it or simulate it through interfaces.

Interview point: Inheritance is for is-a relationships, not has-a relationships.
- Dog is an Animal → inheritance works.
- Car has an Engine → composition is better than inheritance.

### 4) Polymorphism

Definition: Polymorphism means "many forms." It allows the same interface or method name to behave differently in different situations.

Main idea: One action, many possible behaviors.

Why it is useful:
- Improves flexibility.
- Supports extensibility.
- Makes code cleaner.
- Enables dynamic behavior.

Example: A \`draw()\` method may behave differently for a circle, rectangle, or triangle.

Types of polymorphism:
- Compile-time polymorphism — achieved through method overloading; decision made at compilation.
- Run-time polymorphism — achieved through method overriding; decision made at execution.

Interview point: Polymorphism is one of the strongest ways OOP supports reusable design.

### 5) Method Overloading vs Overriding

Overloading — same method name, different parameter list.

\`\`\`java
int add(int a, int b) { return a + b; }
int add(int a, int b, int c) { return a + b + c; }
double add(double a, double b) { return a + b; }
\`\`\`

Rules:
- Method name is same.
- Parameters differ in number, type, or order.
- Return type alone is not enough.

Binding: compile-time.

Overriding — child class provides its own version of a parent class method.

\`\`\`java
class Animal { void sound() { System.out.println("Some sound"); } }
class Dog extends Animal { @Override void sound() { System.out.println("Bark"); } }
\`\`\`

Rules:
- Method name must be same.
- Parameters must match.
- Return type must be compatible.
- Usually happens in inheritance.

Binding: run-time.

### Comparison Chart

| Concept | Main idea | Example |
|---|---|---|
| Encapsulation | Hide data and control access | Private bank balance |
| Abstraction | Hide implementation details | Driving a car |
| Inheritance | Reuse parent class behavior | Car inherits Vehicle |
| Polymorphism | Same interface, different behavior | draw() for shapes |
| Overloading | Same name, different parameters | add() with different inputs |
| Overriding | Child changes parent method | sound() in Dog |

### Real-World Examples

- Encapsulation — a student record system keeps marks private and allows changes only through approved methods.
- Abstraction — a payment gateway lets users pay without exposing bank-processing details.
- Inheritance — Employee can be a parent class; Manager can inherit common employee behavior.
- Polymorphism — a notification system can send email, SMS, or push using the same \`send()\` method name.

### Common Interview Traps

- Encapsulation is not the same as abstraction.
- Inheritance is not always the best solution; sometimes composition is better.
- Overloading happens at compile time, overriding at run time.
- Method signature matters in overloading and overriding.
- Multiple inheritance is language dependent.

### Quick Revision Sheet

- Encapsulation = data hiding with controlled access.
- Abstraction = show essential features, hide implementation.
- Inheritance = child class reuses parent class features.
- Polymorphism = many forms of the same operation.
- Overloading = same method name, different parameters.
- Overriding = child changes parent method behavior.

### Practice Questions

1. Define encapsulation with an example.
2. Define abstraction and compare it with encapsulation.
3. What is inheritance? Give one real-world example.
4. Explain the types of inheritance.
5. What is polymorphism?
6. Differentiate method overloading and overriding.
7. Why is run-time polymorphism useful?
8. What is the difference between is-a and has-a relationship?
9. Why is inheritance not always preferred?
10. Give one interview example for each OOP pillar.`,
    quiz: [
          {
                "q": "What is a core focus of Module 2: Core OOP Principles?",
                "options": [
                      "Unrelated topic",
                      "The main concept of the module",
                      "Random syntax",
                      "Marketing content"
                ],
                "answer": 1,
                "explanation": "Module 2 centers on Core OOP Principles, so the correct choice describes its main concept."
          },
          {
                "q": "Why is Core OOP Principles important for interviews?",
                "options": [
                      "It never appears in interviews",
                      "It builds foundational understanding used in real questions",
                      "Only useful for design courses",
                      "Not related to placements"
                ],
                "answer": 1,
                "explanation": "Interviewers regularly test whether you can apply these concepts to real problem statements."
          },
          {
                "q": "Best way to master this module?",
                "options": [
                      "Skip examples",
                      "Read once quickly",
                      "Read, note interview points, then answer the practice drills",
                      "Only watch videos"
                ],
                "answer": 2,
                "explanation": "Active recall + practice questions beat passive reading for retention."
          }
    ],
    drill: [
          "Write a 3-line definition of the main concept in Module 2.",
          "List 3 real-world examples that use Core OOP Principles.",
          "Explain Core OOP Principles to a friend without technical jargon.",
          "Note down 5 interview questions you would ask on Core OOP Principles.",
          "Rewrite Module 2 summary in your own words in under 100 words."
    ],
  },
  {
    id: "oopPlacementModules-m3",
    number: 3,
    title: "Advanced OOP Features",
    emoji: "\ud83e\udde9",
    summary: "This module covers interfaces, abstract classes, static members, final keyword, exception handling, and generics. 1) Interfaces vs Abstract Classes Interface: An interface defines a contract that a class must follow. Ab",
    content: `## Module 3 — Advanced OOP Features

This module covers the features that make OOP more powerful in real projects and interviews: interfaces, abstract classes, static members, final keyword, exception handling, and generics.

### 1) Interfaces vs Abstract Classes

- Interface — defines a contract that a class must follow.
- Abstract class — can contain both abstract and implemented methods.

Main difference:
- Interface focuses on capabilities.
- Abstract class focuses on partial implementation and shared behavior.

\`\`\`java
interface Playable {
  void play();
  void pause();
}
class MusicPlayer implements Playable {
  public void play() { /* ... */ }
  public void pause() { /* ... */ }
}
\`\`\`

Use an interface when you only need a contract; use an abstract class when you need shared code plus abstraction.

### 2) Static Members

Definition: Static members belong to the class itself rather than to individual objects.

Types:
- Static variables — shared by all objects of the class.
- Static methods — can be called without creating an object.
- Static blocks — run once when the class is loaded.

\`\`\`java
class Counter {
  static int count = 0;
  Counter() { count++; }
  static int getCount() { return count; }
}
\`\`\`

Pitfall: Static members cannot directly access instance members without an object.

Interview point: A static member is tied to the class, not the object.

### 3) Final Keyword

Definition: The \`final\` keyword prevents modification in different ways depending on where it is used.

- Final variable — value cannot be reassigned.
- Final method — cannot be overridden by child classes.
- Final class — cannot be inherited.

\`\`\`java
final class Constants {
  public static final double PI = 3.14159;
}
\`\`\`

Interview point: \`final\` is commonly asked in MCQs because it affects inheritance and overriding rules.

### 4) Exception Handling

Definition: Exception handling is a mechanism to handle runtime errors gracefully without crashing the program abruptly.

Main blocks: \`try\`, \`catch\`, \`finally\`.

\`\`\`java
try {
  int x = 10 / 0;
} catch (ArithmeticException e) {
  System.out.println("Divide by zero: " + e.getMessage());
} finally {
  System.out.println("Cleanup runs always.");
}
\`\`\`

Checked vs unchecked exceptions:
- Checked — must be handled or declared.
- Unchecked — occur at runtime and are not forced to be handled.

Custom exceptions — define your own exception type for meaningful error reporting.

Interview point: Always explain exception handling as a way to manage runtime problems cleanly.

### 5) Generics

Definition: Generics allow classes, interfaces, and methods to work with type parameters.

Why generics are used:
- Type safety.
- Code reuse.
- Reduced casting.
- Better compile-time checking.

\`\`\`java
class Box<T> {
  private T value;
  public void set(T v) { value = v; }
  public T get() { return value; }
}
Box<Integer> b = new Box<>(); b.set(42);
\`\`\`

Bounded types — generics can restrict type parameters to certain parent types.

Wildcards:
- \`?\`
- \`? extends T\`
- \`? super T\`

Type erasure: In some languages, generic type information is removed at runtime after compilation.

Interview point: Generics mainly improve type safety and flexibility at compile time.

### Comparison Chart

| Topic | Main use | Key note |
|---|---|---|
| Interface | Contract only | No shared state usually |
| Abstract class | Partial implementation | Can have concrete methods |
| Static member | Shared class-level behavior | Belongs to class |
| Final variable | Constant value | Cannot change |
| Final method | Prevent override | Preserves behavior |
| Final class | Prevent inheritance | No child classes |
| Exception handling | Runtime error management | try-catch-finally |
| Generics | Type-safe reusable code | Uses type parameters |

### Real-World Examples

- Interface — payment app defines a \`Payable\` interface for card, UPI, and wallet payments.
- Abstract class — \`Shape\` provides common properties; \`Circle\` and \`Rectangle\` implement area calculation.
- Static — utility class provides static methods for string conversion or calculations.
- Final — a security-sensitive class or method is marked final to prevent alteration.
- Exception — file reader catches missing-file errors and shows a useful message.
- Generic — reusable \`Box<T>\` can hold any data type safely.

### Common Interview Traps

- An interface is not the same as an abstract class.
- Static members do not belong to objects.
- Final variable means value cannot change, not that the object always becomes immutable.
- \`finally\` is different from \`final\`.
- Generics improve type safety but do not magically remove all runtime errors.

### Quick Revision Sheet

- Interface = contract.
- Abstract class = partial implementation.
- Static = class-level, shared.
- Final variable = constant. Final method = cannot override. Final class = cannot inherit.
- Exception handling = manage runtime errors.
- Generics = reusable and type-safe code.

### Practice Questions

1. Differentiate between interface and abstract class.
2. What are static variables and static methods?
3. What is the use of the final keyword?
4. Explain try, catch, and finally.
5. What is a checked exception?
6. What is a custom exception?
7. What are generics?
8. What are bounded generics and wildcards?
9. What is type erasure?
10. Why are static members useful in OOP design?`,
    quiz: [
          {
                "q": "What is a core focus of Module 3: Advanced OOP Features?",
                "options": [
                      "Unrelated topic",
                      "The main concept of the module",
                      "Random syntax",
                      "Marketing content"
                ],
                "answer": 1,
                "explanation": "Module 3 centers on Advanced OOP Features, so the correct choice describes its main concept."
          },
          {
                "q": "Why is Advanced OOP Features important for interviews?",
                "options": [
                      "It never appears in interviews",
                      "It builds foundational understanding used in real questions",
                      "Only useful for design courses",
                      "Not related to placements"
                ],
                "answer": 1,
                "explanation": "Interviewers regularly test whether you can apply these concepts to real problem statements."
          },
          {
                "q": "Best way to master this module?",
                "options": [
                      "Skip examples",
                      "Read once quickly",
                      "Read, note interview points, then answer the practice drills",
                      "Only watch videos"
                ],
                "answer": 2,
                "explanation": "Active recall + practice questions beat passive reading for retention."
          }
    ],
    drill: [
          "Write a 3-line definition of the main concept in Module 3.",
          "List 3 real-world examples that use Advanced OOP Features.",
          "Explain Advanced OOP Features to a friend without technical jargon.",
          "Note down 5 interview questions you would ask on Advanced OOP Features.",
          "Rewrite Module 3 summary in your own words in under 100 words."
    ],
  },
  {
    id: "oopPlacementModules-m4",
    number: 4,
    title: "Design Patterns",
    emoji: "\ud83e\udde9",
    summary: "This module explains the most commonly used design patterns in OOP. 1) What are Design Patterns? Definition: Reusable, proven solutions to recurring software design problems. Main categories: Creational, Structural, Beh",
    content: `## Module 4 — Design Patterns

Design patterns are repeatable solutions to common design problems. Interviewers love them because they reveal whether you can think beyond syntax and write maintainable code.

### 1) What are Design Patterns?

Definition: Design patterns are proven, reusable solutions to recurring software design problems.

Main categories: Creational, Structural, Behavioural.

### 2) Creational Patterns

Deal with object creation mechanisms — hide the instantiation process and make object creation flexible.

Common examples: Singleton, Factory, Abstract Factory.

### 3) Singleton Pattern

Definition: Singleton ensures that a class has only one instance and provides a global point of access to it.

Why it is used: shared configuration, logging, cache management, resource coordination.

Lazy initialization — object is created only when needed.
Eager initialization — object is created at load time.
Thread-safe singleton — protects against duplicate creation in multithreaded code.

\`\`\`java
class Logger {
  private static volatile Logger instance;
  private Logger() {}
  public static Logger getInstance() {
    if (instance == null) {
      synchronized (Logger.class) {
        if (instance == null) instance = new Logger();
      }
    }
    return instance;
  }
}
\`\`\`

Interview point: Singleton means one instance, not one method call.

### 4) Factory Pattern

Definition: Factory pattern provides a way to create objects without exposing the exact creation logic to the client.

- Simple factory — a method decides which object to create.
- Factory method — subclasses decide which object to instantiate.
- Abstract factory — creates families of related objects without specifying concrete classes.

\`\`\`java
interface Payment { void pay(double a); }
class CardPayment implements Payment { public void pay(double a){} }
class UPIPayment implements Payment { public void pay(double a){} }

class PaymentFactory {
  static Payment create(String type) {
    return switch (type) {
      case "card" -> new CardPayment();
      case "upi" -> new UPIPayment();
      default -> throw new IllegalArgumentException(type);
    };
  }
}
\`\`\`

Interview point: Factory pattern is helpful when the exact object type depends on runtime conditions.

### 5) Observer Pattern

Definition: Observer pattern defines a one-to-many dependency where one object notifies many dependent objects when its state changes.

Main idea: One publisher, many subscribers.

Real-world use: button click events, notification centers, news subscription systems.

Interview point: Observer is a classic publisher-subscriber pattern.

### 6) Strategy Pattern

Definition: Strategy pattern defines a family of algorithms, puts each one in a separate class, and lets the client choose the algorithm at runtime.

Why useful: eliminates long conditional logic, makes behavior interchangeable, supports open/closed design.

Example: A sorting system may allow different sorting strategies like quick sort, merge sort, or bubble sort depending on need.

Interview point: Strategy is about choosing behavior dynamically.

### 7) Decorator Pattern

Definition: Decorator pattern allows behavior to be added to an object dynamically by wrapping it with another object.

Why used: add responsibilities without modifying existing code, support flexible feature combination, avoid large inheritance hierarchies.

Example: A basic coffee can be decorated with milk, sugar, or cream by wrapping the base object.

Interview point: Decorator adds behavior at runtime without subclass explosion.

### Pattern Comparison Chart

| Pattern | Category | Main idea | Example use |
|---|---|---|---|
| Singleton | Creational | One instance only | Logger |
| Factory | Creational | Create objects through a method | Payment types |
| Abstract Factory | Creational | Create families of related objects | UI themes |
| Observer | Behavioural | One-to-many notifications | Event systems |
| Strategy | Behavioural | Choose algorithm at runtime | Sorting/payment method |
| Decorator | Structural | Add behavior by wrapping | Coffee customization |

### Common Interview Traps

- Singleton does not mean "global variable".
- Factory does not necessarily mean one class only; it is a creation approach.
- Observer and Strategy may seem similar, but Observer is about notifications, while Strategy is about interchangeable algorithms.
- Decorator and inheritance both add behavior, but Decorator does it dynamically.

### Quick Revision Sheet

- Design patterns are reusable design solutions.
- Main categories: creational, structural, behavioural.
- Singleton = one instance. Factory = object creation hidden. Observer = pub-sub. Strategy = algorithm choice at runtime. Decorator = wrap to add behavior.

### Practice Questions

1. What are design patterns and why are they used?
2. What are the three categories of design patterns?
3. Explain Singleton pattern with use cases.
4. Compare lazy and eager initialization in Singleton.
5. What is the Factory pattern?
6. Differentiate simple factory, factory method, and abstract factory.
7. What is the Observer pattern?
8. What is the Strategy pattern?
9. What is the Decorator pattern?
10. Compare Strategy and Decorator.
11. Compare Singleton and Factory.
12. Give one real-world use of each pattern.`,
    quiz: [
          {
                "q": "What is a core focus of Module 4: Design Patterns?",
                "options": [
                      "Unrelated topic",
                      "The main concept of the module",
                      "Random syntax",
                      "Marketing content"
                ],
                "answer": 1,
                "explanation": "Module 4 centers on Design Patterns, so the correct choice describes its main concept."
          },
          {
                "q": "Why is Design Patterns important for interviews?",
                "options": [
                      "It never appears in interviews",
                      "It builds foundational understanding used in real questions",
                      "Only useful for design courses",
                      "Not related to placements"
                ],
                "answer": 1,
                "explanation": "Interviewers regularly test whether you can apply these concepts to real problem statements."
          },
          {
                "q": "Best way to master this module?",
                "options": [
                      "Skip examples",
                      "Read once quickly",
                      "Read, note interview points, then answer the practice drills",
                      "Only watch videos"
                ],
                "answer": 2,
                "explanation": "Active recall + practice questions beat passive reading for retention."
          }
    ],
    drill: [
          "Write a 3-line definition of the main concept in Module 4.",
          "List 3 real-world examples that use Design Patterns.",
          "Explain Design Patterns to a friend without technical jargon.",
          "Note down 5 interview questions you would ask on Design Patterns.",
          "Rewrite Module 4 summary in your own words in under 100 words."
    ],
  },
  {
    id: "oopPlacementModules-m5",
    number: 5,
    title: "SOLID Principles & Interview Prep",
    emoji: "\ud83e\udde9",
    summary: "This module ties together the most important design ideas and prepares you for interview-style questions. 1) SOLID Principles S \u2014 Single Responsibility Principle: A class should have only one reason to change. O \u2014 Open/",
    content: `## Module 5 — SOLID Principles & Interview Prep

This module ties together the most important design ideas in OOP and prepares you for interview-style questions. It focuses on SOLID principles, real-world object design, OOAD basics, and common traps in MCQs and coding rounds.

### 1) SOLID Principles

SOLID is a set of five object-oriented design principles that help create flexible, maintainable, and scalable software.

**S — Single Responsibility Principle**
A class should have only one reason to change. Each class should do one job well.
Example: A \`Report\` class should not both generate and print the report if those are separate responsibilities.

**O — Open/Closed Principle**
Software entities should be open for extension but closed for modification. You should be able to add new behavior without changing existing code too much.
Example: Instead of editing the same class for every new payment type, extend it using new classes.

**L — Liskov Substitution Principle**
A child class should be replaceable with its parent class without breaking the program.
Example: If \`Bird\` is a parent class, a subclass should not violate the expected behavior of a bird-like object.

**I — Interface Segregation Principle**
Clients should not be forced to depend on interfaces they do not use. Prefer smaller, focused interfaces over one large interface.
Example: A printer interface should not force a simple printer to support scanning or faxing methods it does not need.

**D — Dependency Inversion Principle**
High-level modules should depend on abstractions, not concrete implementations.
Example: A payment service should depend on a payment interface, not directly on a specific payment class.

### 2) SOLID in Practice

Why SOLID matters:
- Makes code easier to maintain.
- Supports testability.
- Reduces coupling.
- Improves long-term flexibility.

Example: A large application like an online store becomes easier to manage when order processing, payment handling, and shipping logic are separated into focused components.

Interview point: SOLID is not just theory; it is used to design clean enterprise systems.

### 3) OOP in Real-World Systems

Uber-like system — possible classes: \`Driver\`, \`Rider\`, \`Ride\`, \`Payment\`, \`Location\`.

Amazon-like system — possible classes: \`Customer\`, \`Product\`, \`Cart\`, \`Order\`, \`Payment\`, \`Shipment\`.

Interview point: The goal is not to create too many classes, but to design the right responsibilities and relationships.

### 4) Object-Oriented Analysis and Design (OOAD)

Object-Oriented Analysis focuses on identifying: entities, relationships, use cases, responsibilities.

Object-Oriented Design focuses on: class structure, methods, interactions, access control, reuse.

Common diagrams:
- Class diagram — shows classes, attributes, methods, and relationships.
- Use case diagram — shows how users interact with the system.

Interview point: OOAD helps transform a problem statement into a clear software structure.

### 5) Top OOP Interview Questions

1. What is OOP? OOP is a programming style based on objects that bundle data and behavior.
2. Difference between class and object? A class is a blueprint; an object is an instance of that blueprint.
3. What is encapsulation? Encapsulation means hiding data and exposing only controlled access.
4. What is abstraction? Abstraction means hiding implementation details and showing only essentials.
5. What is inheritance? Inheritance lets one class reuse and extend another class's behavior.
6. What is polymorphism? Polymorphism means one interface, many forms of behavior.
7. Overloading vs Overriding? Overloading uses the same name with different parameters; overriding changes parent behavior in a child class.
8. Interface vs abstract class? An interface defines a contract; an abstract class can provide partial implementation.
9. Use of static? Static members belong to the class, not the object.
10. Use of final? Final prevents modification, overriding, or inheritance depending on where it is used.

### 6) Tricky MCQ Patterns

Access modifier traps:
- Private members are not accessible directly outside the class.
- Protected access rules vary by language.

Overriding traps:
- Method signature matters.
- Static methods are generally not overridden the same way instance methods are.
- Return type compatibility is important.

Constructor traps:
- Constructors do not return values.
- Constructor names usually match class names in many languages.

Final traps:
- Final variable cannot be reassigned.
- Final method cannot be overridden.
- Final class cannot be inherited.

Polymorphism traps:
- Overloading is compile-time.
- Overriding is runtime.

Interview point: MCQs often test small wording differences, so read carefully.

### SOLID Comparison Chart

| Principle | Meaning | Benefit |
|---|---|---|
| S | Single responsibility | Cleaner classes |
| O | Open/closed | Easy extension |
| L | Liskov substitution | Safe inheritance |
| I | Interface segregation | Smaller focused interfaces |
| D | Dependency inversion | Lower coupling |

### Real-World Design Examples

- Login system — separate classes for authentication, validation, and session management instead of one big class.
- Payment system — use interfaces for payment behavior and separate classes for card, UPI, and wallet payments.
- Notification system — use abstraction so different notification types can be plugged in without changing the core service.

### Quick Revision Sheet

- SOLID is a group of five design principles.
- SRP = one class, one responsibility.
- OCP = open for extension, closed for modification.
- LSP = child must work like parent.
- ISP = small focused interfaces.
- DIP = depend on abstractions.
- OOAD helps convert requirements into classes and relationships.
- Real-world systems can be modeled using classes like User, Order, Product, and Payment.

### Practice Questions

1. Explain all five SOLID principles.
2. Why is Single Responsibility Principle important?
3. What does Open/Closed Principle mean?
4. Explain Liskov Substitution Principle with an example.
5. What is Interface Segregation Principle?
6. What is Dependency Inversion Principle?
7. How would you model an e-commerce system using OOP?
8. What is OOAD?
9. What is the difference between class diagram and use case diagram?
10. What are common traps in OOP MCQs?
11. How do SOLID principles improve code quality?
12. Give one example of OOP in a real-world system.`,
    quiz: [
          {
                "q": "What is a core focus of Module 5: SOLID Principles & Interview Prep?",
                "options": [
                      "Unrelated topic",
                      "The main concept of the module",
                      "Random syntax",
                      "Marketing content"
                ],
                "answer": 1,
                "explanation": "Module 5 centers on SOLID Principles & Interview Prep, so the correct choice describes its main concept."
          },
          {
                "q": "Why is SOLID Principles & Interview Prep important for interviews?",
                "options": [
                      "It never appears in interviews",
                      "It builds foundational understanding used in real questions",
                      "Only useful for design courses",
                      "Not related to placements"
                ],
                "answer": 1,
                "explanation": "Interviewers regularly test whether you can apply these concepts to real problem statements."
          },
          {
                "q": "Best way to master this module?",
                "options": [
                      "Skip examples",
                      "Read once quickly",
                      "Read, note interview points, then answer the practice drills",
                      "Only watch videos"
                ],
                "answer": 2,
                "explanation": "Active recall + practice questions beat passive reading for retention."
          }
    ],
    drill: [
          "Write a 3-line definition of the main concept in Module 5.",
          "List 3 real-world examples that use SOLID Principles & Interview Prep.",
          "Explain SOLID Principles & Interview Prep to a friend without technical jargon.",
          "Note down 5 interview questions you would ask on SOLID Principles & Interview Prep.",
          "Rewrite Module 5 summary in your own words in under 100 words."
    ],
  },
];
