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

1) What is OOP?
Definition: Object-Oriented Programming is a programming paradigm that organizes code around objects rather than functions or logic blocks.
Core idea: An object represents a real-world entity with data, behavior, and identity.
Why OOP matters: It makes code easier to understand. It improves reusability. It supports modular design. It maps naturally to real-world systems.
Interview point: OOP is not just syntax. It is a design approach that helps build scalable and maintainable software.

2) Classes and Objects
Class: A class is a blueprint or template for creating objects.
Object: An object is a real instance created from a class.
Simple definition: Class = plan. Object = thing made from the plan.
Example: A Car class may define properties like color, model, and speed. A specific car like "red Honda City" is an object.
Memory idea: Class definition exists in code. Object occupies memory at runtime. Each object has its own state.
Interview point: A class does not consume object-specific memory until an object is created.

3) Constructors
Definition: A constructor is a special method used to initialize objects when they are created.
Why constructors are used: To set initial values, ensure objects start in a valid state, avoid repetitive manual initialization.
Types of constructors: Default constructor, Parameterized constructor, Copy constructor, Constructor chaining.
Default constructor: A constructor with no parameters.
Parameterized constructor: A constructor that accepts values as input.
Copy constructor: A constructor that creates a new object by copying another object.
Constructor chaining: One constructor calls another constructor of the same class or parent class.
Interview point: Constructors do not have a return type, not even void.

4) Destructors and Garbage Collection
Destructor: A destructor is a special function that runs when an object is destroyed or goes out of scope.
Garbage collection: An automatic memory management process that reclaims memory occupied by objects no longer needed.
Language note: C++ has destructors. Java and Python rely mainly on garbage collection.
Interview point: Destruction is about cleanup; garbage collection is automatic memory reclaiming.

5) Access Modifiers
Definition: Access modifiers control where class members can be accessed from.
Common access modifiers: public, private, protected.
Public: Accessible from anywhere.
Private: Accessible only inside the same class.
Protected: Accessible inside the class and in subclasses.
Why access modifiers are important: They provide data protection, support encapsulation, reduce accidental misuse.
Interview point: Access modifiers are a common source of MCQ traps.`,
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

This module explains the four pillars of OOP: encapsulation, abstraction, inheritance, and polymorphism.

1) Encapsulation
Definition: Encapsulation is the process of bundling data and the methods that operate on that data into a single unit, usually a class.
Main idea: Keep the internal data hidden and expose only safe operations.
Why it is useful: Protects data from invalid changes. Makes code easier to maintain. Improves security and control.
Example: A bank account class may keep balance private and provide methods like deposit() and withdraw().
Interview point: Encapsulation is often described as data hiding plus controlled access.

2) Abstraction
Definition: Abstraction means hiding implementation details and showing only the essential features to the user.
Main idea: Focus on what an object does, not how it does it.
Why it is useful: Reduces complexity. Helps users work with simpler interfaces.
Example: When you drive a car, you use the steering wheel, brake, and accelerator without knowing internal engine details.
Abstract class vs interface: Abstract class can contain both abstract and concrete methods. Interface defines a contract of methods.
Interview point: Abstraction is about hiding unnecessary detail, not just hiding data.

3) Inheritance
Definition: Inheritance allows one class to acquire properties and methods of another class.
Main idea: A child class reuses and extends the parent class.
Why it is useful: Promotes code reuse, reduces duplication, models real-world hierarchies.
Types of inheritance: Single, Multiple, Multilevel, Hierarchical, Hybrid.
Interview point: Inheritance is for is-a relationships, not has-a relationships.

4) Polymorphism
Definition: Polymorphism means "many forms." It allows the same interface or method name to behave differently in different situations.
Types: Compile-time polymorphism (method overloading), Run-time polymorphism (method overriding).
Interview point: Polymorphism is one of the strongest ways OOP supports reusable design.

5) Method Overloading vs Overriding
Overloading: Same method name, different parameter list. Compile-time binding.
Overriding: Child class provides its own version of a parent class method. Run-time binding.`,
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

This module covers interfaces, abstract classes, static members, final keyword, exception handling, and generics.

1) Interfaces vs Abstract Classes
Interface: An interface defines a contract that a class must follow.
Abstract class: An abstract class can contain both abstract methods and implemented methods.
Interview point: Use an interface when you only need a contract; use an abstract class when you need shared code plus abstraction.

2) Static Members
Definition: Static members belong to the class itself rather than to individual objects.
Types: Static variables, Static methods, Static blocks.
Interview point: A static member is tied to the class, not the object.

3) Final Keyword
Definition: The final keyword prevents modification in different ways depending on where it is used.
Final variable: Its value cannot be reassigned.
Final method: It cannot be overridden by child classes.
Final class: It cannot be inherited.

4) Exception Handling
Definition: A mechanism to handle runtime errors gracefully.
Main blocks: try, catch, finally.
Checked exceptions: Must be handled or declared.
Unchecked exceptions: Occur at runtime and are not forced to be handled.

5) Generics
Definition: Generics allow classes, interfaces, and methods to work with type parameters.
Why generics are used: Type safety, code reuse, reduced casting, better compile-time checking.
Interview point: Generics mainly improve type safety and flexibility at compile time.`,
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

This module explains the most commonly used design patterns in OOP.

1) What are Design Patterns?
Definition: Reusable, proven solutions to recurring software design problems.
Main categories: Creational, Structural, Behavioural.

2) Singleton Pattern
Definition: Singleton ensures that a class has only one instance and provides a global point of access to it.
Use cases: Shared configuration, logging, cache management.
Lazy initialization: The object is created only when needed.
Eager initialization: The object is created at load time.
Thread-safe singleton: Used when multiple threads may try to create the instance at the same time.

3) Factory Pattern
Definition: Factory pattern provides a way to create objects without exposing the exact creation logic to the client.
Simple factory: A method decides which object to create.
Factory method: Subclasses decide which object to instantiate.
Abstract factory: Creates families of related objects.

4) Observer Pattern
Definition: Observer pattern defines a one-to-many dependency where one object notifies many dependent objects when its state changes.
Main idea: One publisher, many subscribers.
Use cases: Event-driven systems, UI frameworks, notification systems.

5) Strategy Pattern
Definition: Strategy pattern defines a family of algorithms, puts each one in a separate class, and lets the client choose the algorithm at runtime.
Why it is useful: Eliminates long conditional logic. Makes behavior interchangeable.

6) Decorator Pattern
Definition: Decorator pattern allows behavior to be added to an object dynamically by wrapping it with another object.
Why it is used: Add responsibilities without modifying existing code.`,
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

This module ties together the most important design ideas and prepares you for interview-style questions.

1) SOLID Principles
S — Single Responsibility Principle: A class should have only one reason to change.
O — Open/Closed Principle: Software entities should be open for extension but closed for modification.
L — Liskov Substitution Principle: A child class should be replaceable with its parent class without breaking the program.
I — Interface Segregation Principle: Clients should not be forced to depend on interfaces they do not use.
D — Dependency Inversion Principle: High-level modules should depend on abstractions, not concrete implementations.

2) SOLID in Practice
Why SOLID matters: Makes code easier to maintain, supports testability, reduces coupling, improves flexibility.

3) OOP in Real-World Systems
Real-world systems use OOP to model entities, actions, and relationships in a structured way.
Uber-like system: Driver, Rider, Ride, Payment, Location classes.
Amazon-like system: Customer, Product, Cart, Order, Payment, Shipment classes.

4) Object-Oriented Analysis and Design
OOAD: The process of analyzing requirements and designing a system using objects and classes.
Object-Oriented Analysis: Focuses on identifying entities, relationships, use cases, responsibilities.
Object-Oriented Design: Focuses on class structure, methods, interactions, access control, reuse.

5) Top OOP Interview Questions
What is OOP? What is the difference between class and object? What is encapsulation? What is abstraction? What is inheritance? What is polymorphism? Difference between overloading and overriding? Difference between interface and abstract class? Use of static? Use of final?
Interview point: Many interview questions are short but require precise answers.`,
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
