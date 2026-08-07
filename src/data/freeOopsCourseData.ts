import type { CourseModule } from "./courseModuleTypes";

export const oopsFreeModules: CourseModule[] = [
  {
    id: "oops-free-m1",
    number: 1,
    title: "Module 1 – Overview · Classes and Objects",
    emoji: "📘",
    summary: "Covers Overview, Classes and Objects, Encapsulation.",
    content: `## Module 1 – Overview

### Overview

- Object-Oriented Programming (OOP) is a programming paradigm based on objects that contain data and methods.
- A class is a blueprint; an object is an instance of that blueprint.
- OOP helps organize software in a modular, reusable, and maintainable way.
- OOP is especially useful for modeling real-world entities like Car, Student, BankAccount, etc.
- The main OOP principles are encapsulation, inheritance, polymorphism, and abstraction.
- OOP improves code reuse through inheritance and composition.
- OOP improves maintainability because code is split into smaller units.
- OOP improves scalability by building large systems from reusable components.
- OOP also supports flexibility by allowing extension without rewriting everything.
- In exam questions, OOP is often tested through definitions, differences, and code behavior.

### Classes and Objects

- A class defines attributes and methods.
- A class is not a real entity by itself; it becomes useful when objects are created.
- An object is a concrete instance of a class.
- Attributes represent the state of an object.
- Methods represent the behavior of an object.
- One class can create many objects.
- Each object has its own independent state.
- In C++, objects are created from classes using normal declaration.
- In Java, objects are typically created using the new keyword.
- Real-world example: Car class with brand, model, start(), drive().

### Encapsulation

- Encapsulation means bundling data and methods into a single unit.
- Encapsulation is also called data hiding.
- Encapsulation protects data from direct outside access.
- Encapsulation improves security and data integrity.
- In exam terms, encapsulation usually means using private data members and public methods.
- Encapsulation allows controlled access to internal state.
- Getters and setters are common encapsulation tools.
- Private members cannot be accessed directly from outside the class.
- Encapsulation makes code easier to debug and maintain.
- Encapsulation reduces accidental changes to object data.`,
    quiz: [
      {
            "q": "What is OOP?",
            "options": [
                  "A paradigm based on objects containing data and methods",
                  "To initialize objects",
                  "Same method signature redefined in subclass",
                  "To refer to the parent class"
            ],
            "answer": 0,
            "explanation": "Correct answer: A paradigm based on objects containing data and methods."
      },
      {
            "q": "What is a class?",
            "options": [
                  "Same method signature redefined in subclass",
                  "A blueprint for creating objects",
                  "implements",
                  "To refer to the parent class"
            ],
            "answer": 1,
            "explanation": "Correct answer: A blueprint for creating objects."
      },
      {
            "q": "What is an object?",
            "options": [
                  "Encapsulation",
                  "An instance of a class",
                  "To refer to the parent class",
                  "Same method signature redefined in subclass"
            ],
            "answer": 1,
            "explanation": "Correct answer: An instance of a class."
      },
      {
            "q": "What are the four pillars of OOP?",
            "options": [
                  "extends",
                  "To refer to current object",
                  "An instance of a class",
                  "Encapsulation, inheritance, polymorphism, abstraction"
            ],
            "answer": 3,
            "explanation": "Correct answer: Encapsulation, inheritance, polymorphism, abstraction."
      },
      {
            "q": "Which concept means data hiding?",
            "options": [
                  "No",
                  "Inheritance",
                  "Encapsulation",
                  "Abstraction"
            ],
            "answer": 2,
            "explanation": "Correct answer: Encapsulation."
      }
],
    drill: [
      "Revise: Overview",
      "Revise: Classes and Objects",
      "Revise: Encapsulation",
      "Answer from memory: What is OOP?",
      "Answer from memory: What is a class?",
      "Answer from memory: What is an object?"
],
  },
  {
    id: "oops-free-m2",
    number: 2,
    title: "Module 2 – Abstraction · Inheritance",
    emoji: "⚡",
    summary: "Covers Abstraction, Inheritance, Types of Inheritance.",
    content: `## Module 2 – Abstraction

### Abstraction

- Abstraction means hiding internal implementation details and showing only essential features.
- Abstraction helps users focus on what an object does, not how it does it.
- Abstraction reduces complexity.
- Abstraction is a way of representing generalized behavior.
- Interfaces and abstract classes are common tools for abstraction.
- Abstraction is more about design and less about data protection.
- Abstraction and encapsulation are related but not identical.
- Encapsulation hides data, abstraction hides implementation.
- Abstract class can have both abstract and concrete methods.
- Abstraction is heavily used in API design and large software systems.

### Inheritance

- Inheritance allows one class to acquire properties and methods of another class.
- The parent class is called base/superclass.
- The child class is called derived/subclass.
- Inheritance promotes code reuse.
- Inheritance supports hierarchical relationships.
- A subclass can add new members or override existing ones.
- Inheritance is commonly described as an “is-a” relationship.
- Example: Dog is an Animal.
- In C++, inheritance syntax uses : public BaseClass.
- In Java, inheritance syntax uses extends.

### Types of Inheritance

- Single inheritance: one child from one parent.
- Multilevel inheritance: A → B → C.
- Hierarchical inheritance: one parent, many children.
- Multiple inheritance: one child from multiple parents.
- C++ supports multiple inheritance directly.
- Java does not support multiple inheritance through classes.
- Java supports multiple inheritance through interfaces.
- Hybrid inheritance is a combination of multiple forms.
- Multiple inheritance can lead to ambiguity.
- The diamond problem is a classic multiple inheritance issue.`,
    quiz: [
      {
            "q": "Which concept means one name, many forms?",
            "options": [
                  "Private",
                  "An instance of a class",
                  "Method call resolved at runtime",
                  "Polymorphism"
            ],
            "answer": 3,
            "explanation": "Correct answer: Polymorphism."
      },
      {
            "q": "Which concept allows code reuse from parent to child class?",
            "options": [
                  "No",
                  "Inheritance",
                  "To refer to the parent class",
                  "To initialize objects"
            ],
            "answer": 1,
            "explanation": "Correct answer: Inheritance."
      },
      {
            "q": "Which concept hides implementation details?",
            "options": [
                  "To initialize objects",
                  "extends",
                  "Same method signature redefined in subclass",
                  "Abstraction"
            ],
            "answer": 3,
            "explanation": "Correct answer: Abstraction."
      },
      {
            "q": "Which access specifier gives the least access?",
            "options": [
                  "Encapsulation, inheritance, polymorphism, abstraction",
                  "Private",
                  "Polymorphism",
                  "Method call resolved at runtime"
            ],
            "answer": 1,
            "explanation": "Correct answer: Private."
      },
      {
            "q": "Can an abstract class be instantiated?",
            "options": [
                  "No",
                  "A blueprint for creating objects",
                  "An instance of a class",
                  "Same method name with different parameters"
            ],
            "answer": 0,
            "explanation": "Correct answer: No."
      }
],
    drill: [
      "Revise: Abstraction",
      "Revise: Inheritance",
      "Revise: Types of Inheritance",
      "Answer from memory: Which concept means one name, many forms?",
      "Answer from memory: Which concept allows code reuse from parent to child class?",
      "Answer from memory: Which concept hides implementation details?"
],
  },
  {
    id: "oops-free-m3",
    number: 3,
    title: "Module 3 – Polymorphism · Overloading vs Overriding",
    emoji: "🧠",
    summary: "Covers Polymorphism, Overloading vs Overriding.",
    content: `## Module 3 – Polymorphism

### Polymorphism

- Polymorphism means one name, multiple forms.
- Polymorphism allows one interface to represent different underlying forms.
- Polymorphism is a major OOP interview topic.
- There are two main types: compile-time and run-time polymorphism.
- Compile-time polymorphism is usually implemented by function overloading.
- Run-time polymorphism is usually implemented by method overriding.
- Dynamic binding is used in runtime polymorphism.
- In C++, runtime polymorphism often uses virtual functions.
- In Java, runtime polymorphism is achieved via method overriding.
- Polymorphism improves flexibility and extensibility.

### Overloading vs Overriding

- Overloading: same function name, different parameter lists.
- Overriding: subclass defines same method as parent with same signature.
- Overloading is resolved at compile time.
- Overriding is resolved at run time.
- Overloading is possible in the same class.
- Overriding requires inheritance.
- Return type alone cannot distinguish overloaded methods in Java.
- In C++, function overloading may depend on parameter type/count/order.
- A final method in Java cannot be overridden.
- In MCQs, the phrase “same name multiple forms” often points to polymorphism.`,
    quiz: [
      {
            "q": "Can Java support multiple inheritance via classes?",
            "options": [
                  "A paradigm based on objects containing data and methods",
                  "Method call resolved at runtime",
                  "No",
                  "To refer to current object"
            ],
            "answer": 2,
            "explanation": "Correct answer: No."
      },
      {
            "q": "Which keyword is used for interface implementation in Java?",
            "options": [
                  "implements",
                  "Same method signature redefined in subclass",
                  "To destroy objects and release resources",
                  "No"
            ],
            "answer": 0,
            "explanation": "Correct answer: implements."
      },
      {
            "q": "Which keyword is used for inheritance in Java?",
            "options": [
                  "Inheritance",
                  "Private",
                  "Encapsulation, inheritance, polymorphism, abstraction",
                  "extends"
            ],
            "answer": 3,
            "explanation": "Correct answer: extends."
      },
      {
            "q": "What is dynamic binding?",
            "options": [
                  "implements",
                  "To initialize objects",
                  "A blueprint for creating objects",
                  "Method call resolved at runtime"
            ],
            "answer": 3,
            "explanation": "Correct answer: Method call resolved at runtime."
      },
      {
            "q": "What is method overloading?",
            "options": [
                  "To refer to the parent class",
                  "To destroy objects and release resources",
                  "A paradigm based on objects containing data and methods",
                  "Same method name with different parameters"
            ],
            "answer": 3,
            "explanation": "Correct answer: Same method name with different parameters."
      }
],
    drill: [
      "Revise: Polymorphism",
      "Revise: Overloading vs Overriding",
      "Answer from memory: Can Java support multiple inheritance via classes?",
      "Answer from memory: Which keyword is used for interface implementation in Java?",
      "Answer from memory: Which keyword is used for inheritance in Java?"
],
  },
  {
    id: "oops-free-m4",
    number: 4,
    title: "Module 4 – Constructors and Destructors · Access Specifiers",
    emoji: "🔧",
    summary: "Covers Constructors and Destructors, Access Specifiers, Abstract Classes.",
    content: `## Module 4 – Constructors and Destructors

### Constructors and Destructors

- A constructor initializes an object.
- Constructor name is same as class name.
- Constructor has no return type.
- Constructors can be overloaded.
- In Java, constructors are called when new creates an object.
- In C++, constructors are called automatically when object is created.
- A destructor destroys an object and frees resources.
- C++ supports destructors explicitly.
- Java uses garbage collection instead of explicit destructors.
- Copy constructor is a special C++ constructor used to initialize one object from another.

### Access Specifiers

- private: accessible only inside class.
- protected: accessible inside class and derived classes.
- public: accessible from anywhere.
- Access specifiers are key to encapsulation.
- In Java, default/package-private access exists when no modifier is written.
- private is the strictest access level.
- public is the most open access level.
- In MCQs, “data hiding” usually implies private.
- protected is commonly asked in inheritance questions.
- Access control is one of the core mechanisms of encapsulation.

### Abstract Classes

- An abstract class cannot be instantiated directly.
- Abstract class may contain abstract and concrete methods.
- Abstract methods have no body.
- A subclass must implement all abstract methods unless it is also abstract.
- Abstract classes are used when classes share common structure.
- Abstract class supports partial implementation.
- Abstract classes are useful for base-level common behavior.
- In Java, abstract class uses the abstract keyword.
- In C++, abstraction can be created using pure virtual functions.
- Abstract class is a common MCQ topic with “can it be instantiated?” type questions.`,
    quiz: [
      {
            "q": "What is method overriding?",
            "options": [
                  "Same method signature redefined in subclass",
                  "A paradigm based on objects containing data and methods",
                  "To refer to current object",
                  "To destroy objects and release resources"
            ],
            "answer": 0,
            "explanation": "Correct answer: Same method signature redefined in subclass."
      },
      {
            "q": "What is a constructor used for?",
            "options": [
                  "implements",
                  "No",
                  "Method call resolved at runtime",
                  "To initialize objects"
            ],
            "answer": 3,
            "explanation": "Correct answer: To initialize objects."
      },
      {
            "q": "What is a destructor used for in C++?",
            "options": [
                  "No",
                  "Method call resolved at runtime",
                  "extends",
                  "To destroy objects and release resources"
            ],
            "answer": 3,
            "explanation": "Correct answer: To destroy objects and release resources."
      },
      {
            "q": "What is the use of super in Java?",
            "options": [
                  "Same method name with different parameters",
                  "To refer to the parent class",
                  "Abstraction",
                  "An instance of a class"
            ],
            "answer": 1,
            "explanation": "Correct answer: To refer to the parent class."
      },
      {
            "q": "What is the use of this?",
            "options": [
                  "Polymorphism",
                  "Same method name with different parameters",
                  "To refer to current object",
                  "Encapsulation"
            ],
            "answer": 2,
            "explanation": "Correct answer: To refer to current object."
      }
],
    drill: [
      "Revise: Constructors and Destructors",
      "Revise: Access Specifiers",
      "Revise: Abstract Classes",
      "Answer from memory: What is method overriding?",
      "Answer from memory: What is a constructor used for?",
      "Answer from memory: What is a destructor used for in C++?"
],
  },
  {
    id: "oops-free-m5",
    number: 5,
    title: "Module 5 – Interfaces · OOP Best Practices",
    emoji: "🎯",
    summary: "Covers Interfaces, OOP Best Practices, Design Patterns.",
    content: `## Module 5 – Interfaces

### Interfaces

- An interface defines a contract of methods.
- Interface methods are typically abstract.
- A class implements an interface using implements in Java.
- Interfaces support multiple inheritance in Java.
- Interfaces promote loose coupling and abstraction.
- An interface cannot usually store object state like normal class data.
- Interface methods must be implemented by the class.
- Interfaces are useful when unrelated classes should share common behavior.
- In MCQs, “implements” is linked to interface.
- Interface is often compared with abstract class in exams.

### OOP Best Practices

- SRP: Single Responsibility Principle — one class, one responsibility.
- OCP: Open/Closed Principle — open for extension, closed for modification.
- LSP: Liskov Substitution Principle — derived class should replace base class safely.
- ISP: Interface Segregation Principle — small, focused interfaces are better.
- DIP: Dependency Inversion Principle — depend on abstractions, not concrete classes.
- Prefer composition over inheritance when flexibility is needed.
- Encapsulate what varies.
- Use meaningful names for classes and methods.
- Keep code clean and readable.
- Test-driven development improves reliability.

### Design Patterns

- Singleton ensures only one instance of a class.
- Factory creates objects without exposing instantiation logic.
- Observer allows one-to-many dependency updates.
- Strategy lets algorithms vary independently.
- Decorator adds behavior dynamically.
- Adapter makes incompatible interfaces work together.
- Design patterns help reusability and maintainability.
- They create a shared language for developers.
- Design patterns are often asked in advanced OOP MCQs.
- Singleton is the most common beginner-level pattern question.`,
    quiz: [
      {
            "q": "What is OOP?",
            "options": [
                  "Polymorphism",
                  "To initialize objects",
                  "A paradigm based on objects containing data and methods",
                  "Private"
            ],
            "answer": 2,
            "explanation": "Correct answer: A paradigm based on objects containing data and methods."
      },
      {
            "q": "What is a class?",
            "options": [
                  "To initialize objects",
                  "An instance of a class",
                  "Encapsulation, inheritance, polymorphism, abstraction",
                  "A blueprint for creating objects"
            ],
            "answer": 3,
            "explanation": "Correct answer: A blueprint for creating objects."
      },
      {
            "q": "What is an object?",
            "options": [
                  "An instance of a class",
                  "A paradigm based on objects containing data and methods",
                  "Private",
                  "A blueprint for creating objects"
            ],
            "answer": 0,
            "explanation": "Correct answer: An instance of a class."
      },
      {
            "q": "What are the four pillars of OOP?",
            "options": [
                  "An instance of a class",
                  "A paradigm based on objects containing data and methods",
                  "Encapsulation, inheritance, polymorphism, abstraction",
                  "extends"
            ],
            "answer": 2,
            "explanation": "Correct answer: Encapsulation, inheritance, polymorphism, abstraction."
      }
],
    drill: [
      "Revise: Interfaces",
      "Revise: OOP Best Practices",
      "Revise: Design Patterns"
],
  },
  {
    id: "oops-free-m6",
    number: 6,
    title: "Module 6 – High-Probability MCQ Questions with Answers · Very Important Exam Traps",
    emoji: "🚀",
    summary: "Covers High-Probability MCQ Questions with Answers, Very Important Exam Traps.",
    content: `## Module 6 – High-Probability MCQ Questions with Answers

### High-Probability MCQ Questions with Answers

- Q: What is OOP?
A: A paradigm based on objects containing data and methods.
- Q: What is a class?
A: A blueprint for creating objects.
- Q: What is an object?
A: An instance of a class.
- Q: What are the four pillars of OOP?
A: Encapsulation, inheritance, polymorphism, abstraction.
- Q: Which concept means data hiding?
A: Encapsulation.
- Q: Which concept means one name, many forms?
A: Polymorphism.
- Q: Which concept allows code reuse from parent to child class?
A: Inheritance.
- Q: Which concept hides implementation details?
A: Abstraction.
- Q: Which access specifier gives the least access?
A: Private.
- Q: Can an abstract class be instantiated?
A: No.
- Q: Can Java support multiple inheritance via classes?
A: No.
- Q: Which keyword is used for interface implementation in Java?
A: implements.
- Q: Which keyword is used for inheritance in Java?
A: extends.
- Q: What is dynamic binding?
A: Method call resolved at runtime.
- Q: What is method overloading?
A: Same method name with different parameters.
- Q: What is method overriding?
A: Same method signature redefined in subclass.
- Q: What is a constructor used for?
A: To initialize objects.
- Q: What is a destructor used for in C++?
A: To destroy objects and release resources.
- Q: What is the use of super in Java?
A: To refer to the parent class.
- Q: What is the use of this?
A: To refer to current object.

### Very Important Exam Traps

- Polymorphism does not mean only inheritance. It also includes overloading and overriding.
- Encapsulation is about binding data and methods, not just hiding data.
- Abstraction is about hiding details, not necessarily hiding variables.
- Interface and abstract class are not the same.
- Java allows multiple inheritance using interfaces, not classes.
- Overloading is compile-time, overriding is run-time.
- A constructor is not a normal method because it has no return type.
- Private members are not inherited in the way public/protected members are accessed.
- Static methods are not overridden in the normal runtime-polymorphism sense.
- Composition is often better than inheritance when the “is-a” relation is weak.`,
    quiz: [
      {
            "q": "What is OOP?",
            "options": [
                  "Encapsulation",
                  "Same method name with different parameters",
                  "Inheritance",
                  "A paradigm based on objects containing data and methods"
            ],
            "answer": 3,
            "explanation": "Correct answer: A paradigm based on objects containing data and methods."
      },
      {
            "q": "What is a class?",
            "options": [
                  "Private",
                  "implements",
                  "To initialize objects",
                  "A blueprint for creating objects"
            ],
            "answer": 3,
            "explanation": "Correct answer: A blueprint for creating objects."
      },
      {
            "q": "What is an object?",
            "options": [
                  "implements",
                  "To refer to current object",
                  "An instance of a class",
                  "Same method name with different parameters"
            ],
            "answer": 2,
            "explanation": "Correct answer: An instance of a class."
      },
      {
            "q": "What are the four pillars of OOP?",
            "options": [
                  "An instance of a class",
                  "To refer to current object",
                  "Same method signature redefined in subclass",
                  "Encapsulation, inheritance, polymorphism, abstraction"
            ],
            "answer": 3,
            "explanation": "Correct answer: Encapsulation, inheritance, polymorphism, abstraction."
      }
],
    drill: [
      "Revise: High-Probability MCQ Questions with Answers",
      "Revise: Very Important Exam Traps"
],
  },
];
