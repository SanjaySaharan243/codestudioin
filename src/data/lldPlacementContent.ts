import type { CourseModule } from "./courseModuleTypes";

export const lldPlacementModules: CourseModule[] = [
  {
    id: "lldPlacementModules-m1",
    number: 1,
    title: "OOP Refresher for Design",
    emoji: "\ud83e\uddf1",
    summary: "Low-Level Design starts with how you model real-world systems using classes, objects, and relationships. This module refreshes the OOP ideas that matter most in design interviews, especially when you need to turn a probl",
    content: `## Module 1 — OOP Refresher for Design

Low-Level Design starts with how you model real-world systems using classes, objects, and relationships. This module refreshes the OOP ideas that matter most in design interviews, especially when you need to turn a problem statement into a clean class diagram and an extensible code structure.

### 1) Classes, Objects & Relationships

Class: A blueprint for creating objects.
Object: A runtime instance of a class.
In LLD, classes are not just code containers; they represent real entities in the system. A good design begins by identifying the main nouns in the problem statement, then converting them into classes.
Relationship types
Association: One object knows or uses another object.
Aggregation: A weak “has-a” relationship; the child can exist independently.
Composition: A strong “has-a” relationship; the child’s lifecycle depends on the parent.
Dependency: One class temporarily uses another class.

**Example**

In a parking lot system:
A ParkingLot has many Floor objects.
A Floor has many ParkingSpot objects.
A ParkingTicket depends on the parking process.
Simple diagram
text
ParkingLot
   |
   +-- Floor
          |
          +-- ParkingSpot

Vehicle ---> ParkingTicket

**Practical meaning**

Use association when objects interact.
Use aggregation when one object contains another but does not own its lifecycle.
Use composition when one object fully owns another.

> **Interview point:** 

Designers often prefer composition over inheritance because it gives more flexibility and avoids deep class hierarchies.

### 2) Encapsulation & Abstraction

Encapsulation: Keep data and the methods that operate on it together, while hiding internal details.
Abstraction: Expose only the essential operations and hide unnecessary complexity.
These two principles are especially important in LLD because a clean design should minimize what outside code can touch.
Why they matter in design
They reduce coupling.
They make code easier to maintain.
They protect internal state.
They keep the public API small and clear.

**Example**

A ParkingSpot class should not let outside code directly change its internal state randomly. Instead, it should provide methods like:
assignVehicle()
removeVehicle()
isAvailable()
Minimal public interface principle
A class should expose only the methods required by its clients. Everything else should stay private or internal.
Diagram idea

\\\`\\\`\\\`text
Client --> Public Methods --> Hidden Internal State
\\\`\\\`\\\`

> **Interview point:** 

If a class has too many public methods, it may be exposing too much implementation detail.

### 3) Inheritance vs Composition

Inheritance: A class reuses another class’s behavior through an is-a relationship.
Composition: A class contains other objects and delegates work to them through a has-a relationship.
When to use inheritance
Use inheritance when:
The relationship is truly is-a.
The subclass naturally extends the parent.
Behavior is stable and general.
When to use composition
Use composition when:
You want flexibility.
Behavior may change at runtime.
You want to avoid tight coupling.
One object can be built from many interchangeable parts.

**Example**

Instead of making every vehicle type inherit a large hierarchy, you can compose a Vehicle with:
Engine
BrakeSystem
PaymentStrategy
Comparison
Feature
Inheritance
Composition
Relationship
is-a
has-a
Flexibility
Lower
Higher
Reuse style
Class extension
Object delegation
Coupling
Tighter
Looser

> **Interview point:** 

In LLD interviews, composition is often preferred because it supports future changes better.

### 4) Polymorphism in Design

Polymorphism: The ability to use a common interface while different implementations behave differently.
In design problems, polymorphism helps you avoid long if-else or switch statements by pushing behavior into separate classes.
Forms used in LLD
Interface-based programming
Duck typing
Virtual dispatch

**Example**

Suppose all vehicles have a calculateParkingFee() method, but the implementation differs for:
Bike
Car
Truck
A parking system can call the same method on all vehicle objects without knowing their exact type.
Diagram idea
text
ParkingSystem
   |
   +--> Vehicle interface
            |
            +--> Bike
            +--> Car
            +--> Truck
Why it helps
Easier to extend.
Less branching logic.
Better testability.
Cleaner code structure.

> **Interview point:** 

Polymorphism is one of the main reasons OOP is useful in machine coding rounds.

### 5) UML Class Diagrams

UML class diagram: A visual representation of classes, their attributes, methods, and relationships.
This is one of the most important tools in LLD because it helps you communicate design clearly before writing code.
Common notations
Class box: Name, attributes, methods.
Inheritance arrow: Child to parent.
Composition diamond: Strong ownership.
Aggregation diamond: Weak ownership.
Association line: Simple relationship.
Multiplicity: How many objects are involved.
Example notation

\\\`\\\`\\\`text
+------------------+
|    Vehicle       |
+------------------+
| - numberPlate    |
| - type           |
+------------------+
| +getType()       |
+------------------+
\\\`\\\`\\\`

Car ----|> Vehicle
Multiplicity examples
1 means exactly one.
0..1 means optional.
1..* means one or more.
0..* means many or none.
Example in parking lot

\\\`\\\`\\\`text
ParkingLot 1 ---- 1..* Floor
Floor 1 ---- 1..* ParkingSpot
ParkingSpot 1 ---- 0..1 Vehicle
\\\`\\\`\\\`

> **Interview point:** 

A good diagram is not about drawing everything; it is about showing the right relationships clearly.

Module 1 Example Design
Parking lot mini model
Classes:
ParkingLot
Floor
ParkingSpot
Vehicle
Ticket
Relationships:
ParkingLot contains many Floors.
Floor contains many ParkingSpots.
A ParkingSpot may hold one Vehicle at a time.
A Ticket is created when a Vehicle enters.
Simple class sketch
text
ParkingLot
  - floors
  - entryGates
  - exitGates

Floor
  - spots
  - floorNumber

ParkingSpot
  - spotId
  - spotType
  - isAvailable

Vehicle
  - vehicleNumber
  - vehicleType

Ticket
  - ticketId
  - entryTime
  - spot
Example use flow
Vehicle enters parking lot.
System finds an available spot.
Ticket is generated.
Vehicle is assigned to the spot.
On exit, payment is calculated and spot is freed.

Comparison Chart
Concept
Meaning
LLD use
Association
Objects communicate
Helper relationships
Aggregation
Weak has-a
Shared ownership
Composition
Strong has-a
Owned sub-objects
Dependency
Temporary usage
Method parameters, calls
Encapsulation
Hide internal state
Safe APIs
Abstraction
Hide details
Simple interfaces
Inheritance
is-a relationship
Reuse stable behavior
Composition
has-a relationship
Flexible design
Polymorphism
Same call, different behavior
Strategy-style implementations

Quick Revision Sheet
A class is a blueprint.
An object is a runtime instance.
Association = one object uses another.
Aggregation = weak ownership.
Composition = strong ownership.
Encapsulation = protected internal state.
Abstraction = exposed essentials only.
Inheritance = is-a.
Composition = has-a.
Polymorphism helps remove condition-heavy code.
UML class diagrams show structure and relationships.
Multiplicity tells how many objects participate.

Practice Questions
What is the difference between a class and an object?
Explain association, aggregation, and composition.
Why is composition often preferred over inheritance in LLD?
What is encapsulation and why is it important?
What is abstraction in design?
How does polymorphism help avoid if-else blocks?
What is a UML class diagram?
Explain multiplicity with examples.
Model a parking lot system using class relationships.
Give one real-world example of composition.`,
    quiz: [
          {
                "q": "Which relationship implies the child's lifecycle depends on the parent?",
                "options": [
                      "Association",
                      "Aggregation",
                      "Composition",
                      "Dependency"
                ],
                "answer": 2,
                "explanation": "Composition is a strong 'has-a' where the parent owns the child."
          },
          {
                "q": "UML arrow with a hollow triangle at the parent represents:",
                "options": [
                      "Composition",
                      "Aggregation",
                      "Inheritance",
                      "Dependency"
                ],
                "answer": 2,
                "explanation": "Hollow triangle = generalisation/inheritance."
          },
          {
                "q": "Preferred over inheritance for flexibility:",
                "options": [
                      "Deep hierarchies",
                      "Composition",
                      "Multiple inheritance",
                      "Static classes"
                ],
                "answer": 1,
                "explanation": "Composition avoids rigid hierarchies and lets you swap behaviour."
          }
    ],
    drill: [
          "Explain the core idea of Module 1 \u2014 OOP Refresher for Design in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m2",
    number: 2,
    title: "SOLID Principles",
    emoji: "\ud83e\udde9",
    summary: "SOLID is the backbone of clean low-level design. These principles help you write code that is easier to extend, test, and maintain, which is exactly what interviewers want to see in machine coding rounds.",
    content: `## Module 2 — SOLID Principles

SOLID is the backbone of clean low-level design. These principles help you write code that is easier to extend, test, and maintain, which is exactly what interviewers want to see in machine coding rounds.

### 1) Single Responsibility Principle

Definition: A class should have only one reason to change.

**Main idea**

Each class should do one job clearly.

**Why it matters**

Easier to read.
Easier to test.
Easier to modify.
Reduces accidental side effects.

**Bad design example**

\\\`\\\`\\\`java
class Invoice {
    void calculateTotal() { }
    void saveToDatabase() { }
    void printInvoice() { }
}
\\\`\\\`\\\`

This class has multiple responsibilities:
calculation,
storage,
printing.
If any one of those changes, the same class must change.

**Better design**

\\\`\\\`\\\`java
class Invoice {
    void calculateTotal() { }
}
\\\`\\\`\\\`

class InvoiceRepository {
    void save(Invoice invoice) { }
}

class InvoicePrinter {
    void print(Invoice invoice) { }
}
Now each class has one job.

**Diagram**

\\\`\\\`\\\`text
Invoice -> calculateTotal()
InvoiceRepository -> save()
InvoicePrinter -> print()
\\\`\\\`\\\`

**Example-driven explanation**

In a library system, Book should represent book data, not also handle database saving and fine calculation. Those should live in separate classes.

> **Interview point:** 

If you can describe a class in one clean sentence, it probably follows SRP better.

### 2) Open/Closed Principle

Definition: Software entities should be open for extension but closed for modification.

**Main idea**

You should be able to add new behavior without rewriting existing code.

**Why it matters**

Safer changes.
Less regression risk.
Better scalability.

**Bad design example**

\\\`\\\`\\\`java
class PaymentProcessor {
    void pay(String type) {
        if (type.equals("CARD")) {
            // card logic
        } else if (type.equals("UPI")) {
            // upi logic
        }
    }
}
\\\`\\\`\\\`

Every new payment type requires editing the same method.

**Better design using polymorphism**

\\\`\\\`\\\`java
interface PaymentMethod {
    void pay();
}
\\\`\\\`\\\`

class CardPayment implements PaymentMethod {
    public void pay() { }
}

class UpiPayment implements PaymentMethod {
    public void pay() { }
}

class PaymentProcessor {
    void process(PaymentMethod method) {
        method.pay();
    }
}
Now new payment types can be added without changing PaymentProcessor.

**Diagram**

\\\`\\\`\\\`text
PaymentProcessor -> PaymentMethod
                     /      \\
               CardPayment  UpiPayment
\\\`\\\`\\\`

**Example-driven explanation**

If your app adds a new discount strategy or notification method, OCP lets you plug it in instead of modifying the old code.

> **Interview point:** 

Strategy pattern is a common way to satisfy OCP.

### 3) Liskov Substitution Principle

Definition: Objects of a subclass should be substitutable for objects of the parent class without breaking the system.

**Main idea**

A child class must honor the expectations of the parent class.

**Why it matters**

Prevents broken inheritance.
Preserves correctness.
Makes polymorphism safe.
Problem example: Rectangle and Square

\\\`\\\`\\\`java
class Rectangle {
    int width, height;
    void setWidth(int w) { width = w; }
    void setHeight(int h) { height = h; }
    int area() { return width * height; }
}
\\\`\\\`\\\`

class Square extends Rectangle {
    void setWidth(int w) {
        width = w;
        height = w;
    }

    void setHeight(int h) {
        width = h;
        height = h;
    }
}
At first this looks fine, but it breaks expectations. If a function expects a Rectangle, it may set width and height independently. A Square behaves differently and violates the contract.
Better approach
Use a common abstraction only when the behavior truly fits. Sometimes composition is better than inheritance.

**Diagram**

text
Bad inheritance:
Rectangle
   |
 Square   <-- may violate parent expectations

Better:
Shape interface
   /      \\
Rectangle  Square

**Example-driven explanation**

If a payment class promises refund(), every subclass should support that meaningfully. A subclass should not throw unexpected errors just because it doesn’t fit the contract.

> **Interview point:** 

LSP is about behavior, not just syntax inheritance.

### 4) Interface Segregation Principle

Definition: Clients should not be forced to depend on methods they do not use.

**Main idea**

Prefer small, focused interfaces over large, bloated ones.

**Bad design example**

\\\`\\\`\\\`java
interface Worker {
    void work();
    void eat();
}
A robot worker may implement work() but does not need eat(). Forcing it to implement eat() creates bad design.
\\\`\\\`\\\`

**Better design**

\\\`\\\`\\\`java
interface Workable {
    void work();
}
\\\`\\\`\\\`

interface Eatable {
    void eat();
}

class HumanWorker implements Workable, Eatable {
    public void work() { }
    public void eat() { }
}

class RobotWorker implements Workable {
    public void work() { }
}

**Diagram**

\\\`\\\`\\\`text
Worker -> Workable
       -> Eatable
\\\`\\\`\\\`

HumanWorker -> Workable + Eatable
RobotWorker -> Workable

**Example-driven explanation**

In a printer system, a basic printer should not be forced to support scanning or faxing if it only prints. Split the interfaces based on actual capabilities.

> **Interview point:** 

ISP often leads to cleaner role-based interfaces like Flyable, Swimmable, Chargeable, or Payable.

### 5) Dependency Inversion Principle

Definition: High-level modules should depend on abstractions, not on concrete implementations.

**Main idea**

Your business logic should not directly depend on specific classes.

**Why it matters**

Reduces coupling.
Makes testing easier.
Improves flexibility.
Supports dependency injection.

**Bad design example**

\\\`\\\`\\\`java
class EmailService {
    void send() { }
}
\\\`\\\`\\\`

class NotificationManager {
    private EmailService emailService = new EmailService();

    void notifyUser() {
        emailService.send();
    }
}
NotificationManager is tightly coupled to EmailService. Adding SMS or push notifications becomes harder.

**Better design**

\\\`\\\`\\\`java
interface MessageService {
    void send();
}
\\\`\\\`\\\`

class EmailService implements MessageService {
    public void send() { }
}

class SmsService implements MessageService {
    public void send() { }
}

class NotificationManager {
    private MessageService messageService;

    NotificationManager(MessageService messageService) {
        this.messageService = messageService;
    }

    void notifyUser() {
        messageService.send();
    }
}

**Diagram**

\\\`\\\`\\\`text
NotificationManager -> MessageService <- EmailService
                                     <- SmsService
\\\`\\\`\\\`

**Example-driven explanation**

A checkout service should work with a PaymentMethod abstraction rather than hardcoding card payments. That way, new payment methods are easy to add.

> **Interview point:** 

DIP is one of the strongest ways to make code testable and modular.

SOLID Summary Table
Principle
Full form
Goal
S
Single Responsibility Principle
One class, one reason to change
O
Open/Closed Principle
Extend without modifying
L
Liskov Substitution Principle
Subclasses must be substitutable
I
Interface Segregation Principle
Small, focused interfaces
D
Dependency Inversion Principle
Depend on abstractions

Real-World LLD Example
Payment system design
Without SOLID
One giant class handles card, UPI, wallet, refund, logging, and storage.
Hard to test.
Hard to extend.
Hard to maintain.
With SOLID
PaymentProcessor depends on PaymentMethod.
CardPayment, UpiPayment, WalletPayment implement the interface.
Logging and persistence are separate classes.
Refund behavior is handled in appropriate abstractions.
Flow diagram

\\\`\\\`\\\`text
Client -> PaymentProcessor -> PaymentMethod
                           -> Logger
                           -> PaymentRepository
\\\`\\\`\\\`

Benefits
Add a new payment method without rewriting core logic.
Swap implementations during testing.
Keep classes small and focused.

Common Interview Traps
SRP does not mean “a class must have only one method.” It means one responsibility.
OCP is about extension through design, not blindly adding classes.
LSP is the hardest principle because inheritance can look correct but still violate behavior.
ISP prevents “fat interfaces.”
DIP is about depending on interfaces and abstractions, not concrete classes.

Code Quality Checklist
Use this mental checklist in LLD interviews:
Does the class have one clear responsibility?
Can I add a new feature without editing many old files?
Are subclasses actually safe replacements for parents?
Are interfaces small and meaningful?
Is business logic tied to concrete classes?
Can I test components independently?

Quick Revision Sheet
SRP = one responsibility per class.
OCP = add new behavior without modifying old code.
LSP = child class must preserve parent behavior.
ISP = many small interfaces are better than one big interface.
DIP = depend on abstractions, not concrete implementations.
SOLID makes designs cleaner, safer, and easier to extend.

Practice Questions
What is SRP? Show a bad and good example.
What is OCP and how does polymorphism help?
Explain LSP using rectangle and square.
What is ISP and why are fat interfaces bad?
What is DIP and how does dependency injection support it?
How does SOLID improve LLD quality?
In a payment system, which SOLID principles would you apply?
Why is inheritance risky if LSP is violated?
What is the difference between abstraction and dependency inversion?
How would you refactor a giant class to follow SOLID?
 Module 3: Creational & Structural Design Patterns
This module covers the patterns you use most often in low-level design interviews to control object creation and connect incompatible or complex components. In machine coding rounds, these patterns help you keep the design flexible, testable, and easy to extend.

### 1) Design Pattern Overview

Design patterns are reusable solutions to common design problems. They are not copy-paste code snippets; they are design ideas that guide how classes should collaborate.
Categories:
Creational: object creation.
Structural: object composition and wrappers.
Behavioural: communication and responsibilities.
Why this matters in LLD:
They reduce tight coupling.
They make systems easier to extend.
They help avoid huge conditional logic.
They improve readability and maintainability.

### 2) Singleton Pattern

Definition: Singleton ensures a class has only one instance and provides a global access point to it.
Use cases:
Logger.
Configuration manager.
Cache.
Shared registry.

**Diagram**

\\\`\\\`\\\`text
Client ---> Singleton.getInstance()
                |
                v
           [Single Object]
\\\`\\\`\\\`

Basic example in Java

\\\`\\\`\\\`java
class Logger {
    private static Logger instance;
\\\`\\\`\\\`

    private Logger() {}

    public static Logger getInstance() {
        if (instance == null) {
            instance = new Logger();
        }
        return instance;
    }

    public void log(String message) {
        System.out.println(message);
    }
}
Thread-safe version with double-checked locking

\\\`\\\`\\\`java
class Logger {
    private static volatile Logger instance;
\\\`\\\`\\\`

    private Logger() {}

    public static Logger getInstance() {
        if (instance == null) {
            synchronized (Logger.class) {
                if (instance == null) {
                    instance = new Logger();
                }
            }
        }
        return instance;
    }
}
Enum singleton

\\\`\\\`\\\`java
enum AppConfig {
    INSTANCE;
\\\`\\\`\\\`

    public void show() {
        System.out.println("Config loaded");
    }
}
Why enum singleton is preferred in many cases:
Simple.
Safe against serialization issues.
Resistant to reflection-based breaking in many environments.

> **Interview point:** 

Singleton is useful when exactly one shared object must coordinate the system, but it should not be overused.

### 3) Factory Method and Abstract Factory

Factory Method
Definition: Factory Method defines an interface for creating an object, but lets subclasses decide which class to instantiate.
Goal:
Hide object creation logic from the client.

**Diagram**

text
Creator
   |
   +--> createProduct()
            |
            +--> ConcreteProductA
            +--> ConcreteProductB

**Example**

\\\`\\\`\\\`java
interface Notification {
    void send();
}
\\\`\\\`\\\`

class EmailNotification implements Notification {
    public void send() {
        System.out.println("Email sent");
    }
}

class SmsNotification implements Notification {
    public void send() {
        System.out.println("SMS sent");
    }
}

abstract class NotificationFactory {
    abstract Notification createNotification();
}
Abstract Factory
Definition: Abstract Factory creates families of related objects without specifying their concrete classes.
Use case:
When you need multiple related products that must work together.

**Diagram**

text
AbstractFactory
   |-------------------|
ButtonFactory     ThemeFactory
   |                   |
LightButton       DarkButton
LightCheckbox     DarkCheckbox
Example idea
A UI system may need a matching set of:
buttons,
checkboxes,
input fields.
A light theme factory returns light variants, while a dark theme factory returns dark variants.

> **Interview point:** 

Factory Method creates one product type.
Abstract Factory creates a family of related products.

### 4) Builder Pattern

Definition: Builder helps construct complex objects step by step, especially when the object has many optional fields.
Why it is useful:
Avoids telescoping constructors.
Improves readability.
Supports fluent APIs.
Makes object creation flexible.
Problem example

\\\`\\\`\\\`java
class User {
    String name;
    String email;
    String phone;
    String address;
}
\\\`\\\`\\\`

If too many constructor combinations exist, code becomes messy.
Builder solution

\\\`\\\`\\\`java
class User {
    private String name;
    private String email;
    private String phone;
    private String address;
\\\`\\\`\\\`

    private User(Builder builder) {
        this.name = builder.name;
        this.email = builder.email;
        this.phone = builder.phone;
        this.address = builder.address;
    }

    static class Builder {
        private String name;
        private String email;
        private String phone;
        private String address;

        Builder setName(String name) {
            this.name = name;
            return this;
        }

        Builder setEmail(String email) {
            this.email = email;
            return this;
        }

        Builder setPhone(String phone) {
            this.phone = phone;
            return this;
        }

        Builder setAddress(String address) {
            this.address = address;
            return this;
        }

        User build() {
            return new User(this);
        }
    }
}
Usage

\\\`\\\`\\\`java
User user = new User.Builder()
        .setName("Aman")
        .setEmail("aman@example.com")
        .setPhone("9999999999")
        .build();
\\\`\\\`\\\`

> **Interview point:** 

Builder is especially useful when many fields are optional or when you want immutable objects.

### 5) Adapter Pattern

Definition: Adapter allows two incompatible interfaces to work together by wrapping one with another.
Why it is useful:
Integrating legacy systems.
Reusing third-party APIs.
Avoiding code rewrites.

**Diagram**

\\\`\\\`\\\`text
Client -> TargetInterface -> Adapter -> Adaptee
\\\`\\\`\\\`

**Example**

\\\`\\\`\\\`java
interface PaymentGateway {
    void pay();
}
\\\`\\\`\\\`

class LegacyPaymentSystem {
    void makePayment() {
        System.out.println("Legacy payment done");
    }
}

class PaymentAdapter implements PaymentGateway {
    private LegacyPaymentSystem legacy;

    PaymentAdapter(LegacyPaymentSystem legacy) {
        this.legacy = legacy;
    }

    public void pay() {
        legacy.makePayment();
    }
}

**Example-driven explanation**

If your code expects pay() but a legacy API gives makePayment(), adapter bridges the gap.

> **Interview point:** 

Adapter is often called a wrapper around incompatible interfaces.

### 6) Decorator Pattern

Definition: Decorator adds behavior to an object dynamically by wrapping it inside another object.
Why it is useful:
Add features without subclass explosion.
Combine behavior at runtime.
Keep base class simple.

**Diagram**

\\\`\\\`\\\`text
BaseObject -> Decorator1 -> Decorator2
\\\`\\\`\\\`

Example: Coffee shop

\\\`\\\`\\\`java
interface Coffee {
    String getDescription();
    double cost();
}
\\\`\\\`\\\`

class SimpleCoffee implements Coffee {
    public String getDescription() { return "Simple Coffee"; }
    public double cost() { return 50; }
}

abstract class CoffeeDecorator implements Coffee {
    protected Coffee coffee;
    CoffeeDecorator(Coffee coffee) {
        this.coffee = coffee;
    }
}
Add milk:

\\\`\\\`\\\`java
class MilkDecorator extends CoffeeDecorator {
    MilkDecorator(Coffee coffee) {
        super(coffee);
    }
\\\`\\\`\\\`

    public String getDescription() {
        return coffee.getDescription() + ", Milk";
    }

    public double cost() {
        return coffee.cost() + 20;
    }
}
Usage:

\\\`\\\`\\\`java
Coffee coffee = new MilkDecorator(new SimpleCoffee());
System.out.println(coffee.getDescription());
System.out.println(coffee.cost());
\\\`\\\`\\\`

Java I/O example:
Many stream classes wrap other streams to add buffering, compression, or encoding behavior.

> **Interview point:** 

Decorator adds behavior without changing the original object.

### 7) Facade Pattern

Definition: Facade provides a simplified interface to a complex subsystem.
Why it is useful:
Hides complexity.
Makes usage simpler.
Reduces client dependencies.

**Diagram**

\\\`\\\`\\\`text
Client -> Facade -> Subsystem A
                 -> Subsystem B
                 -> Subsystem C
\\\`\\\`\\\`

**Example**

\\\`\\\`\\\`java
class CPU {
    void start() {}
}
\\\`\\\`\\\`

class Memory {
    void load() {}
}

class Disk {
    void read() {}
}

class ComputerFacade {
    private CPU cpu = new CPU();
    private Memory memory = new Memory();
    private Disk disk = new Disk();

    void startComputer() {
        cpu.start();
        memory.load();
        disk.read();
    }
}

**Example-driven explanation**

A user presses one “start” button, while internally the system performs several complex steps.

> **Interview point:** 

Facade simplifies usage; it does not prevent direct access to subsystems if needed.

Pattern Comparison Table
Pattern
Type
Main purpose
Singleton
Creational
One instance only
Factory Method
Creational
Let subclasses decide creation
Abstract Factory
Creational
Create related object families
Builder
Creational
Step-by-step object construction
Adapter
Structural
Make incompatible interfaces work
Decorator
Structural
Add behavior dynamically
Facade
Structural
Simplify a complex subsystem

Real-World LLD Examples
1. Payment system
Factory chooses payment type.
Adapter integrates a legacy payment API.
Singleton stores configuration or gateway setup.
2. UI framework
Abstract Factory creates light and dark theme components.
Decorator adds border, shadow, or scroll behavior to widgets.
3. API integration
Adapter bridges a third-party service that does not match your internal interface.
4. Complex startup process
Facade exposes one start() method while internally coordinating several subsystems.

Common Interview Traps
Singleton is not the same as global state.
Factory Method and Abstract Factory are not identical.
Builder is for complex construction, not just object creation.
Adapter changes interface shape, Decorator adds behavior.
Facade simplifies access, but it is not a business logic container.

Quick Revision Sheet
Singleton = one instance.
Factory Method = creation delegated to subclass.
Abstract Factory = family of related objects.
Builder = step-by-step object construction.
Adapter = incompatible interface bridge.
Decorator = dynamic behavior addition.
Facade = simplified interface to subsystem.

Practice Questions
What problem does Singleton solve?
Why is thread safety important in Singleton?
Compare Factory Method and Abstract Factory.
When would you use Builder pattern?
What is the difference between Adapter and Decorator?
What does Facade simplify?
Give a real-world use case for each pattern.
Why is Builder preferred for complex objects?
How does Adapter help with legacy systems?
How can Decorator avoid subclass explosion?`,
    quiz: [
          {
                "q": "SRP stands for:",
                "options": [
                      "Simple Reuse Principle",
                      "Single Responsibility Principle",
                      "Static Resource Principle",
                      "System Reliability Principle"
                ],
                "answer": 1,
                "explanation": "A class should have one and only one reason to change."
          },
          {
                "q": "Open/Closed principle means classes should be:",
                "options": [
                      "Open for modification, closed for extension",
                      "Open for extension, closed for modification",
                      "Always final",
                      "Always abstract"
                ],
                "answer": 1,
                "explanation": "Extend behaviour without modifying existing tested code."
          },
          {
                "q": "LSP violation typically shows up as:",
                "options": [
                      "Duplicated fields",
                      "Subclass breaking parent contract",
                      "Too many interfaces",
                      "Slow performance"
                ],
                "answer": 1,
                "explanation": "Liskov requires subclasses to substitute parents without surprises."
          }
    ],
    drill: [
          "Explain the core idea of Module 2 \u2014 SOLID Principles in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m4",
    number: 4,
    title: "Behavioural Design Patterns",
    emoji: "\ud83c\udfad",
    summary: "Behavioural patterns focus on how objects communicate, assign responsibilities, and react to changes in state or requests. In LLD interviews, these patterns are especially useful because they help you replace hardcoded c",
    content: `## Module 4 — Behavioural Design Patterns

Behavioural patterns focus on how objects communicate, assign responsibilities, and react to changes in state or requests. In LLD interviews, these patterns are especially useful because they help you replace hardcoded condition logic with cleaner, extensible object interactions.

### 1) Behavioural Pattern Overview

Definition: Behavioural design patterns deal with communication between objects and the distribution of responsibilities.
Why they matter in LLD:
They reduce if-else chains.
They improve flexibility.
They separate responsibilities clearly.
They make systems easier to extend and test.
Common patterns in this module:
Observer.
Strategy.
Command.
State.
Iterator.

### 2) Observer Pattern

Definition: Observer defines a one-to-many dependency where one object notifies many dependent objects when its state changes.
Use cases:
Event systems.
Notification services.
UI frameworks.
Stock price alerts.

**Diagram**

\\\`\\\`\\\`text
  Subject
   /   |   \\
\\\`\\\`\\\`

Obs1  Obs2  Obs3

**Example**

A cricket score app notifies all subscribed users whenever the score changes.
Java-style code

\\\`\\\`\\\`java
interface Observer {
    void update(String message);
}
\\\`\\\`\\\`

class EmailObserver implements Observer {
    public void update(String message) {
        System.out.println("Email: " + message);
    }
}

class SmsObserver implements Observer {
    public void update(String message) {
        System.out.println("SMS: " + message);
    }
}

class Subject {
    private List<Observer> observers = new ArrayList<>();

    void addObserver(Observer observer) {
        observers.add(observer);
    }

    void notifyObservers(String message) {
        for (Observer observer : observers) {
            observer.update(message);
        }
    }
}

**Example-driven explanation**

When the subject changes state, all registered observers are updated automatically. This is useful when multiple parts of the system need the same event.

> **Interview point:** 

Observer is the classic publish-subscribe pattern.

### 3) Strategy Pattern

Definition: Strategy lets you define a family of algorithms, put each one in a separate class, and choose one at runtime.
Use cases:
Payment methods.
Sorting algorithms.
Compression methods.
Discount calculation.

**Diagram**

\\\`\\\`\\\`text
Context -> Strategy
          /   |   \\
       A     B     C
\\\`\\\`\\\`

**Example**

An e-commerce checkout can choose between card, UPI, or wallet payment at runtime.
Java-style code

\\\`\\\`\\\`java
interface PaymentStrategy {
    void pay(int amount);
}
\\\`\\\`\\\`

class CardPayment implements PaymentStrategy {
    public void pay(int amount) {
        System.out.println("Paid by card: " + amount);
    }
}

class UpiPayment implements PaymentStrategy {
    public void pay(int amount) {
        System.out.println("Paid by UPI: " + amount);
    }
}

class Checkout {
    private PaymentStrategy strategy;

    Checkout(PaymentStrategy strategy) {
        this.strategy = strategy;
    }

    void completePayment(int amount) {
        strategy.pay(amount);
    }
}

**Example-driven explanation**

Instead of writing many if-else conditions for each payment type, the system delegates the action to the selected strategy object.

> **Interview point:** 

Strategy is about selecting behavior, not notifying listeners.

### 4) Command Pattern

Definition: Command encapsulates a request as an object, allowing parameterization, queuing, logging, and undo/redo.
Use cases:
Undo-redo in editors.
Button actions.
Task queues.
Macro recording.

**Diagram**

\\\`\\\`\\\`text
Invoker -> Command -> Receiver
\\\`\\\`\\\`

**Example**

In a text editor, clicking a button should execute a save command or undo command.
Java-style code

\\\`\\\`\\\`java
interface Command {
    void execute();
}
\\\`\\\`\\\`

class Light {
    void on() {
        System.out.println("Light ON");
    }
}

class LightOnCommand implements Command {
    private Light light;

    LightOnCommand(Light light) {
        this.light = light;
    }

    public void execute() {
        light.on();
    }
}

class RemoteControl {
    private Command command;

    void setCommand(Command command) {
        this.command = command;
    }

    void pressButton() {
        command.execute();
    }
}

**Example-driven explanation**

The invoker does not know the real action details. It only knows that a command can be executed. This makes request handling very flexible.

> **Interview point:** 

Command is useful when you want to decouple sender and receiver.

### 5) State Pattern

Definition: State lets an object change its behavior when its internal state changes.
Use cases:
Vending machine.
Traffic light system.
Order lifecycle.
Media player states.

**Diagram**

\\\`\\\`\\\`text
Context -> State A -> State B -> State C
\\\`\\\`\\\`

**Example**

A vending machine behaves differently depending on whether it is idle, has money inserted, or is dispensing items.
Java-style code

\\\`\\\`\\\`java
interface VendingState {
    void pressButton(VendingMachine machine);
}
\\\`\\\`\\\`

class IdleState implements VendingState {
    public void pressButton(VendingMachine machine) {
        System.out.println("Insert coin first");
    }
}

class ReadyState implements VendingState {
    public void pressButton(VendingMachine machine) {
        System.out.println("Dispensing item");
    }
}

class VendingMachine {
    private VendingState state;

    void setState(VendingState state) {
        this.state = state;
    }

    void pressButton() {
        state.pressButton(this);
    }
}

**Example-driven explanation**

Instead of writing a big conditional block for every state, each state gets its own class and behavior.

> **Interview point:** 

State pattern is very useful when behavior changes based on the object’s current condition.

### 6) Iterator Pattern

Definition: Iterator provides a way to access elements of a collection sequentially without exposing the underlying structure.
Use cases:
Collections.
Tree traversal.
Custom data structures.
Sequential access to aggregated objects.

**Diagram**

\\\`\\\`\\\`text
Collection -> Iterator -> elements one by one
\\\`\\\`\\\`

**Example**

You can traverse a playlist or list of items without knowing how they are stored internally.
Java-style code

\\\`\\\`\\\`java
interface Iterator<T> {
    boolean hasNext();
    T next();
}
\\\`\\\`\\\`

class MyList<T> {
    private List<T> items = new ArrayList<>();

    void add(T item) {
        items.add(item);
    }

    Iterator<T> iterator() {
        return new ListIterator();
    }

    class ListIterator implements Iterator<T> {
        int index = 0;

        public boolean hasNext() {
            return index < items.size();
        }

        public T next() {
            return items.get(index++);
        }
    }
}

**Example-driven explanation**

The client can move through items one at a time without caring whether the collection is an array, linked list, or tree.

> **Interview point:** 

Iterator hides traversal logic and makes collections easier to use.

Behavioural Pattern Comparison
Pattern

**Main idea**

Typical use
Observer
Notify many dependents
Event systems
Strategy
Choose algorithm at runtime
Payment or sorting
Command
Encapsulate a request
Undo/redo, button actions
State
Change behavior based on state
Vending machine, workflow
Iterator
Traverse without exposing internals
Collections

Real-World LLD Examples
Observer in notifications
When an order status changes, email, SMS, and app notification handlers all get updated.
Strategy in payments
A checkout flow chooses card, UPI, or wallet payment dynamically.
Command in remote controls
Each button maps to a command object, so behavior can change without changing the remote itself.
State in order processing
An order moves from Placed to Packed to Shipped to Delivered, and each state controls valid actions.
Iterator in collections
A custom playlist class gives a sequential iterator without exposing its internal array or linked list.

Common Interview Traps
Observer is not Strategy.
State is not Strategy, even though both use composition; State changes behavior based on internal state, Strategy changes behavior by choice.
Command is not the same as simply calling a method; it wraps the request.
Iterator should not reveal internal data structure details.
Behavioural patterns often replace large conditional blocks with polymorphism.

Quick Revision Sheet
Observer = one-to-many notifications.
Strategy = choose algorithm at runtime.
Command = wrap request as object.
State = behavior changes with internal state.
Iterator = sequential access without exposing structure.

Practice Questions
What problem does the Observer pattern solve?
Explain Strategy with a payment example.
What is the Command pattern used for?
How does State differ from Strategy?
What is the role of an Iterator?
Give a real-world example of Observer.
Why is Command useful for undo/redo?
Why should Iterator hide the internal structure?
In which cases would you use State instead of if-else?
Compare Observer, Strategy, and Command.`,
    quiz: [
          {
                "q": "Observer pattern is ideal for:",
                "options": [
                      "One-time events",
                      "Publish/subscribe notifications",
                      "Immutable state",
                      "Persistent storage"
                ],
                "answer": 1,
                "explanation": "Observers get notified when subject state changes."
          },
          {
                "q": "Strategy pattern replaces:",
                "options": [
                      "Loops",
                      "Conditional algorithm selection",
                      "Constructors",
                      "Getters"
                ],
                "answer": 1,
                "explanation": "Strategy encapsulates interchangeable algorithms behind an interface."
          },
          {
                "q": "Command pattern encapsulates:",
                "options": [
                      "A database row",
                      "A request as an object",
                      "A thread",
                      "A file"
                ],
                "answer": 1,
                "explanation": "Command objects support queuing, undo, and logging of actions."
          }
    ],
    drill: [
          "Explain the core idea of Module 4 \u2014 Behavioural Design Patterns in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m5",
    number: 5,
    title: "Machine Coding Case Studies",
    emoji: "\ud83d\ude97",
    summary: "This module is the most important part of LLD preparation because it converts theory into practical system design. In machine coding rounds, interviewers want to see whether you can break a problem into classes, relation",
    content: `## Module 5 — Machine Coding Case Studies

This module is the most important part of LLD preparation because it converts theory into practical system design. In machine coding rounds, interviewers want to see whether you can break a problem into classes, relationships, workflows, and clean code under time pressure.

### 1) How to think in machine coding

Approach:
Clarify requirements.
Identify core entities.
Define relationships.
Design APIs and workflows.
Add extensibility for future changes.
Code the minimum viable version.
Test with sample scenarios.
Design goal:
Do not over-engineer. Build a clean, extensible core first.
Diagram mindset:

\\\`\\\`\\\`text
Requirements -> Entities -> Relationships -> Classes -> Code -> Tests
\\\`\\\`\\\`

Case Study 1: Parking Lot Design
Problem idea
Design a parking lot that supports:
multiple floors,
multiple parking spot types,
vehicle types,
ticket generation,
payment on exit.
Main entities
ParkingLot
Floor
ParkingSpot
Vehicle
Ticket
EntryGate
ExitGate
Payment
Class diagram sketch
text
ParkingLot
  |-- Floor*
  |-- EntryGate*
  |-- ExitGate*

Floor
  |-- ParkingSpot*

ParkingSpot
  |-- type
  |-- isAvailable
  |-- parkedVehicle

Vehicle
  |-- vehicleNumber
  |-- vehicleType

Ticket
  |-- ticketId
  |-- entryTime
  |-- spot
Workflow
Vehicle enters through entry gate.
System finds an available spot.
Ticket is generated.
Vehicle is parked.
On exit, duration is calculated.
Payment is processed.
Spot is released.
Example code sketch

\\\`\\\`\\\`java
class Vehicle {
    String number;
    VehicleType type;
}
\\\`\\\`\\\`

class ParkingSpot {
    int id;
    SpotType type;
    boolean available = true;
    Vehicle vehicle;

    boolean assignVehicle(Vehicle v) {
        if (!available) return false;
        vehicle = v;
        available = false;
        return true;
    }

    void removeVehicle() {
        vehicle = null;
        available = true;
    }
}
Design notes
Use strategy for spot allocation if needed.
Separate pricing logic from parking logic.
Keep ticket generation independent.

> **Interview point:** 

Parking lot is a classic test of entity modeling and allocation logic.

Case Study 2: Library Management System
Problem idea
Design a system where users can:
search books,
borrow books,
return books,
calculate fines.
Main entities
Library
Book
BookCopy
Member
Librarian
Loan
Fine
Class diagram sketch
text
Library
  |-- Book*
  |-- Member*
  |-- Loan*

Book
  |-- title
  |-- author
  |-- isbn

BookCopy
  |-- copyId
  |-- isIssued

Member
  |-- memberId
  |-- name
  |-- maxBooks
Workflow
Member searches for a book.
System checks available copies.
Member borrows a copy.
Loan is created.
On return, overdue fine is calculated if applicable.
Example code sketch

\\\`\\\`\\\`java
class Book {
    String title;
    String author;
    String isbn;
}
\\\`\\\`\\\`

class BookCopy {
    String copyId;
    boolean issued;

    void issue() { issued = true; }
    void returnCopy() { issued = false; }
}
Design notes
Separate Book from BookCopy.
Search service should be independent.
Fine calculation can be extracted into its own class.

> **Interview point:** 

A good library design distinguishes between the book title and physical copies.

Case Study 3: Elevator System
Problem idea
Design a system that handles:
multiple elevators,
floor requests,
movement direction,
scheduling logic.
Main entities
ElevatorController
ElevatorCar
FloorRequest
ButtonPanel
Direction
Class diagram sketch
text
ElevatorController
   |-- ElevatorCar*
   |-- Scheduler

ElevatorCar
   |-- currentFloor
   |-- direction
   |-- status

FloorRequest
   |-- sourceFloor
   |-- destinationFloor
Workflow
User presses floor button.
Request is sent to controller.
Scheduler assigns the best elevator.
Elevator moves and stops at requested floors.
Example code sketch

\\\`\\\`\\\`java
class ElevatorCar {
    int currentFloor;
    Direction direction;
\\\`\\\`\\\`

    void moveTo(int floor) {
        currentFloor = floor;
    }
}
Design notes
Use scheduler strategy for request allocation.
State pattern can model elevator states.
Separate up/down requests for better efficiency.

> **Interview point:** 

Elevator design is about request scheduling and state transitions.

Case Study 4: Snake and Ladder Game
Problem idea
Design a playable board game with:
players,
dice,
snakes,
ladders,
winning condition.
Main entities
Board
Player
Dice
Snake
Ladder
Game
Class diagram sketch
text
Game
  |-- Board
  |-- Dice
  |-- Player*

Board
  |-- snakes
  |-- ladders
  |-- size
Workflow
Player rolls dice.
Move according to dice value.
Check for snake or ladder.
Update position.
First player to reach last cell wins.
Example code sketch

\\\`\\\`\\\`java
class Player {
    String name;
    int position;
}
\\\`\\\`\\\`

class Dice {
    int roll() {
        return (int)(Math.random() * 6) + 1;
    }
}
Design notes
Keep board mapping separate.
Use object for snake/ladder endpoints.
Winner logic should be in the game engine, not in player class.

> **Interview point:** 

Snake and Ladder is a good test of basic OOP decomposition.

Case Study 5: ATM Machine Design
Problem idea
Design an ATM that supports:
card insertion,
pin validation,
balance inquiry,
cash withdrawal,
session handling,
error management.
Main entities
ATM
Card
Account
Transaction
CashDispenser
Session
Class diagram sketch
text
ATM
  |-- Session
  |-- CashDispenser
  |-- CardReader
  |-- TransactionManager

Card -> Account
Transaction -> Account
Workflow
Insert card.
Enter PIN.
Validate session.
Choose transaction.
Process withdrawal or balance inquiry.
Eject card.
Example code sketch

\\\`\\\`\\\`java
class Account {
    String accountNo;
    double balance;
\\\`\\\`\\\`

    boolean withdraw(double amount) {
        if (balance < amount) return false;
        balance -= amount;
        return true;
    }
}
Design notes
Use state pattern for ATM states like idle, authenticated, transaction.
Use strategy for transaction types.
Separate card validation from cash dispensing.

> **Interview point:** 

ATM design is a strong example of state-based machine coding.

Case Study 6: Cab Booking System
Problem idea
Design a ride booking system similar to Uber where:
riders request rides,
drivers accept requests,
trips are created,
pricing includes surge logic.
Main entities
Rider
Driver
RideRequest
Trip
Location
PricingStrategy
Vehicle
Class diagram sketch

\\\`\\\`\\\`text
Rider -> RideRequest -> Trip <- Driver
Trip -> PricingStrategy
Driver -> Vehicle
\\\`\\\`\\\`

Workflow
Rider requests a ride.
Nearby drivers are searched.
One driver accepts.
Trip starts.
Fare is calculated.
Trip ends and payment is processed.
Example code sketch

\\\`\\\`\\\`java
interface PricingStrategy {
    double calculateFare(double distance, double time);
}
\\\`\\\`\\\`

class NormalPricing implements PricingStrategy {
    public double calculateFare(double distance, double time) {
        return distance * 10 + time * 2;
    }
}
Design notes
Strategy pattern is ideal for pricing.
Separate matching logic from pricing logic.
Trip lifecycle can be modeled with states.

> **Interview point:** 

Ride booking systems are often used to test extensibility and class boundaries.

Case Study Comparison Table
Case Study
Main focus
Useful patterns
Parking Lot
Allocation and billing
Strategy, State
Library System
Search, borrow, return
Repository, SRP
Elevator
Request scheduling
State, Strategy
Snake and Ladder
Board game modeling
OOP basics
ATM
Session and transactions
State, Strategy
Cab Booking
Matching and pricing
Strategy, Observer

Code Design Tips
Keep entities small and focused.
Separate business rules from infrastructure.
Use interfaces for changing behavior.
Avoid huge classes with mixed responsibilities.
Add extensibility points where change is likely.
Prefer composition over deep inheritance.

Common Interview Traps
Do not put everything in one class like ParkingLotManager.
Do not mix UI, business logic, and persistence in the same class.
Do not hardcode pricing or allocation logic if it may change.
Do not ignore state transitions in workflows.
Do not overdesign before understanding the problem.

Quick Revision Sheet
Machine coding = design + code + test in limited time.
Start with requirements and entities.
Use diagrams to clarify class relationships.
Parking lot, library, elevator, ATM, and cab booking are classic LLD problems.
Strategy is useful for pricing and selection logic.
State is useful for workflow-driven systems.
Keep responsibilities separate.

Practice Questions
How do you approach a machine coding round?
Design a parking lot with spot allocation.
Why is Book different from BookCopy in a library system?
How would you model elevator requests?
How would you design Snake and Ladder using OOP?
What states does an ATM machine have?
How would you design a cab booking system?
Which design patterns are useful in parking lot or cab booking?
How do you keep machine coding solutions extensible?
What is the biggest mistake people make in LLD interviews?`,
    quiz: [
          {
                "q": "For a parking lot LLD, ParkingSpot most likely relates to Vehicle as:",
                "options": [
                      "Inheritance",
                      "0..1 association",
                      "Composition",
                      "Aggregation of many"
                ],
                "answer": 1,
                "explanation": "A spot holds at most one vehicle at a time \u2014 a 0..1 association."
          },
          {
                "q": "Splitwise expense split is best modeled with:",
                "options": [
                      "Singleton",
                      "Strategy pattern",
                      "Observer",
                      "Prototype"
                ],
                "answer": 1,
                "explanation": "Different split types (equal, exact, percent) are interchangeable strategies."
          },
          {
                "q": "An elevator scheduler is essentially a:",
                "options": [
                      "Compiler",
                      "Strategy + State machine",
                      "Cache",
                      "Load balancer"
                ],
                "answer": 1,
                "explanation": "Elevators use strategies for scheduling and a state machine per car."
          }
    ],
    drill: [
          "Explain the core idea of Module 5 \u2014 Machine Coding Case Studies in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m6",
    number: 6,
    title: "Interview Strategy & Code Quality",
    emoji: "\ud83c\udfaf",
    summary: "This module is about how to perform well in LLD interviews, especially machine coding rounds. The goal is not just to \u201cknow patterns,\u201d but to show clear thinking, clean design, and code that is easy to extend and test.",
    content: `## Module 6 — Interview Strategy & Code Quality

This module is about how to perform well in LLD interviews, especially machine coding rounds. The goal is not just to “know patterns,” but to show clear thinking, clean design, and code that is easy to extend and test.

### 1) How to Approach a Machine Coding Problem

Definition: A machine coding problem asks you to design and implement a small system in a limited time, usually 45–90 minutes.
Best approach:
Clarify requirements.
Identify core entities.
Define relationships.
Design public APIs.
Choose patterns only where needed.
Code the simplest working version.
Test with sample scenarios.
Interview flow diagram
text
Problem Statement
      |
      v
Requirements Clarification
      |
      v
Entities + Relationships
      |
      v
Class Diagram / Design
      |
      v
Implementation
      |
      v
Testing + Edge Cases

**Example**

If asked to design a parking lot:
clarify spot types,
entry/exit behavior,
pricing,
vehicle categories,
then build classes like ParkingLot, Floor, Spot, Ticket, and Payment.

> **Interview point:** 

Do not start coding immediately. A clear 2–3 minute design discussion often improves the entire solution.

### 2) Writing Clean Code

Definition: Clean code is code that is easy to read, understand, modify, and test.
Core principles:
Meaningful names.
Small functions.
Single responsibility.
No magic numbers.
Clear structure.
Minimal duplication.
Bad code example

\\\`\\\`\\\`java
class A {
    void m(int x) {
        if (x == 1) {
            System.out.println("ok");
        } else if (x == 2) {
            System.out.println("good");
        }
    }
}
\\\`\\\`\\\`

This is hard to understand because names are vague and logic is mixed.
Better code example

\\\`\\\`\\\`java
class PaymentPrinter {
    void printStatus(int statusCode) {
        if (statusCode == 1) {
            System.out.println("Payment successful");
        } else if (statusCode == 2) {
            System.out.println("Payment pending");
        }
    }
}
Even better would be to use enums or strategy-based handling.
\\\`\\\`\\\`

Clean code rules table
Rule
What it means
Meaningful names
Classes and methods should explain themselves
Small functions
Each method should do one thing
No magic numbers
Replace raw constants with named values
Avoid duplication
Reuse shared logic
Keep responsibilities separate
Do not mix unrelated concerns

> **Interview point:** 

Clean code is often more important than fancy patterns.

### 3) Extensibility Checklist

Definition: Extensibility means the system can support new requirements without major rewrites.
Checklist
Can I add a new feature without editing many old classes?
Can I extend behavior through new classes or interfaces?
Is the code loosely coupled?
Are responsibilities separated clearly?
Are dependencies injected rather than hardcoded?
Is the design open to change but stable in core logic?

**Example**

In a payment system:
adding a new CryptoPayment should not require changing the main checkout flow.
adding a new pricing rule should not require rewriting trip calculation.

**Diagram**

\\\`\\\`\\\`text
Core System -> Abstractions -> New Implementations
\\\`\\\`\\\`

> **Interview point:** 

If every new feature requires editing the same giant class, the design is not extensible.

### 4) Top 10 LLD Interview Questions

These are common questions that test design thinking, not just memorization.
1. How do you approach an LLD problem?
A good answer should mention requirements, entities, relationships, design, patterns, and testing.
2. When do you use inheritance and when do you use composition?
Use inheritance for stable is-a relationships; prefer composition for flexibility and runtime behavior changes.
3. How do SOLID principles help in design?
They make code easier to extend, maintain, and test.
4. How do you decide which design pattern to use?
Choose the simplest pattern that solves the actual design problem.
5. How do you make a class extensible?
Use interfaces, strategy, factories, and separation of responsibilities.
6. How do you avoid a huge God class?
Split responsibilities into focused classes and services.
7. How do you model real-world objects in code?
Identify nouns, actions, and relationships, then convert them into classes and methods.
8. How do you test a design?
Check core workflows, edge cases, and whether new features can be added cleanly.
9. What is the role of UML?
It helps communicate structure clearly before coding.
10. What are common mistakes in machine coding?
Overengineering, tight coupling, ignoring edge cases, and poor naming.

> **Interview point:** 

Strong answers are structured, short, and example-driven.

### 5) Code Review Checklist

Definition: A code review checklist helps evaluate whether the design and implementation are production-friendly.
Checklist table
Area
What to check
Responsibility
Does each class do one job?
Coupling
Are classes too tightly connected?
Abstraction
Are interfaces used where needed?
Reuse
Is duplicate logic avoided?
Naming
Are names clear and meaningful?
Error handling
Are failures handled properly?
Extensibility
Can new features be added easily?
Testability
Can components be tested independently?
Pattern usage
Are patterns used only when useful?
State management
Are object states consistent?

**Example**

If ParkingLotService handles allocation, pricing, notification, and storage, it likely violates SRP and becomes hard to maintain.

> **Interview point:** 

A good design is not just correct; it is also readable and reviewable.

### 6) Interview Answer Structure

A strong LLD answer should follow a consistent structure.
Recommended structure
Restate the problem.
Clarify assumptions.
Identify entities.
Draw relationships.
Define APIs.
Mention patterns.
Implement core logic.
Discuss edge cases and extensibility.
Example answer flow

\\\`\\\`\\\`text
Problem -> Assumptions -> Entities -> Diagram -> API -> Code -> Tests
\\\`\\\`\\\`

Short example
If asked to design an ATM:
start with states,
identify card, account, transaction, cash dispenser,
define workflows,
use state pattern for machine states,
implement withdrawal and balance inquiry,
then test invalid PIN and insufficient balance cases.

> **Interview point:** 

A clear answer structure makes you appear organized even before the code is written.

### 7) Common Anti-Patterns

These are design mistakes that frequently appear in interviews.
God class
One class does everything.
Tight coupling
Classes depend directly on concrete implementations.
Huge if-else chains
Behavior selection should often be moved into polymorphism or strategy.
Premature optimization
Complexity is added before the requirement actually needs it.
Overengineering
Too many patterns and abstractions for a simple problem.

> **Interview point:** 

Simple, correct, and extensible is usually better than clever but fragile.

Interview Strategy Diagram
text
Listen Carefully
      |
      v
Clarify Requirements
      |
      v
Design Core Model
      |
      v
Pick Only Needed Patterns
      |
      v
Write Clean Code
      |
      v
Test + Explain Trade-offs

Final Revision Table
Topic
Key takeaway
Machine coding approach
Clarify, model, design, code, test
Clean code
Readable, small, maintainable
Extensibility
Add features without rewriting core logic
Code review
Check coupling, naming, responsibilities
Interview structure
Problem, assumptions, entities, design, code, tests

Quick Revision Sheet
Clarify before coding.
Model entities first.
Prefer composition over unnecessary inheritance.
Use SOLID to keep code clean.
Use patterns only when they solve a real problem.
Keep classes small and focused.
Write code that is easy to extend and test.
Explain trade-offs during interviews.
Avoid giant classes and hardcoded logic.
Test main flows and edge cases.

Practice Questions
How do you approach a machine coding round?
What makes code clean in LLD?
What is extensibility in software design?
What questions should you ask before coding in an interview?
How do you decide whether to use a design pattern?
What is a God class and why is it bad?
How do you review a design for quality?
What is a good structure for answering LLD questions?
What are the most common mistakes in machine coding?
How do you balance simplicity and extensibility?
Final Notes Pack Snapshot`,
    quiz: [
          {
                "q": "First step in a machine-coding round should be:",
                "options": [
                      "Start coding",
                      "Clarify requirements",
                      "Draw UML",
                      "Estimate storage"
                ],
                "answer": 1,
                "explanation": "Clarify inputs, scope and edge cases before designing."
          },
          {
                "q": "'Magic numbers' in code violate:",
                "options": [
                      "SRP",
                      "Clean-code readability",
                      "Singleton",
                      "MVC"
                ],
                "answer": 1,
                "explanation": "Use named constants instead of unexplained numeric literals."
          },
          {
                "q": "Extensibility is best judged by:",
                "options": [
                      "Line count",
                      "Adding a new feature without breaking existing code",
                      "Number of classes",
                      "Framework used"
                ],
                "answer": 1,
                "explanation": "Good LLD adds features via new classes / strategies, not edits."
          }
    ],
    drill: [
          "Explain the core idea of Module 6 \u2014 Interview Strategy & Code Quality in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m1",
    number: 1,
    title: "OOP refresher for design",
    emoji: "\ud83e\uddf1",
    summary: "",
    content: `## Module 1 — OOP refresher for design

`,
    quiz: [
          {
                "q": "Which relationship implies the child's lifecycle depends on the parent?",
                "options": [
                      "Association",
                      "Aggregation",
                      "Composition",
                      "Dependency"
                ],
                "answer": 2,
                "explanation": "Composition is a strong 'has-a' where the parent owns the child."
          },
          {
                "q": "UML arrow with a hollow triangle at the parent represents:",
                "options": [
                      "Composition",
                      "Aggregation",
                      "Inheritance",
                      "Dependency"
                ],
                "answer": 2,
                "explanation": "Hollow triangle = generalisation/inheritance."
          },
          {
                "q": "Preferred over inheritance for flexibility:",
                "options": [
                      "Deep hierarchies",
                      "Composition",
                      "Multiple inheritance",
                      "Static classes"
                ],
                "answer": 1,
                "explanation": "Composition avoids rigid hierarchies and lets you swap behaviour."
          }
    ],
    drill: [
          "Explain the core idea of Module 1 \u2014 OOP refresher for design in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m2",
    number: 2,
    title: "SOLID principles",
    emoji: "\ud83e\udde9",
    summary: "",
    content: `## Module 2 — SOLID principles

`,
    quiz: [
          {
                "q": "SRP stands for:",
                "options": [
                      "Simple Reuse Principle",
                      "Single Responsibility Principle",
                      "Static Resource Principle",
                      "System Reliability Principle"
                ],
                "answer": 1,
                "explanation": "A class should have one and only one reason to change."
          },
          {
                "q": "Open/Closed principle means classes should be:",
                "options": [
                      "Open for modification, closed for extension",
                      "Open for extension, closed for modification",
                      "Always final",
                      "Always abstract"
                ],
                "answer": 1,
                "explanation": "Extend behaviour without modifying existing tested code."
          },
          {
                "q": "LSP violation typically shows up as:",
                "options": [
                      "Duplicated fields",
                      "Subclass breaking parent contract",
                      "Too many interfaces",
                      "Slow performance"
                ],
                "answer": 1,
                "explanation": "Liskov requires subclasses to substitute parents without surprises."
          }
    ],
    drill: [
          "Explain the core idea of Module 2 \u2014 SOLID principles in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m3",
    number: 3,
    title: "Creational and structural patterns",
    emoji: "\ud83c\udfd7\ufe0f",
    summary: "",
    content: `## Module 3 — Creational and structural patterns

`,
    quiz: [
          {
                "q": "Singleton pattern ensures:",
                "options": [
                      "One class per package",
                      "Only one instance globally",
                      "One method per class",
                      "One thread per JVM"
                ],
                "answer": 1,
                "explanation": "Singleton restricts instantiation to a single object."
          },
          {
                "q": "Factory pattern is best when:",
                "options": [
                      "You want no objects",
                      "You need to decide class at runtime",
                      "You want immutability",
                      "You need concurrency"
                ],
                "answer": 1,
                "explanation": "Factories centralise object-creation logic."
          },
          {
                "q": "Decorator pattern is used to:",
                "options": [
                      "Persist data",
                      "Add behaviour dynamically",
                      "Handle concurrency",
                      "Enforce singletons"
                ],
                "answer": 1,
                "explanation": "Decorators wrap objects to add responsibilities without subclassing."
          }
    ],
    drill: [
          "Explain the core idea of Module 3 \u2014 Creational and structural patterns in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m4",
    number: 4,
    title: "Behavioural patterns",
    emoji: "\ud83c\udfad",
    summary: "",
    content: `## Module 4 — Behavioural patterns

`,
    quiz: [
          {
                "q": "Observer pattern is ideal for:",
                "options": [
                      "One-time events",
                      "Publish/subscribe notifications",
                      "Immutable state",
                      "Persistent storage"
                ],
                "answer": 1,
                "explanation": "Observers get notified when subject state changes."
          },
          {
                "q": "Strategy pattern replaces:",
                "options": [
                      "Loops",
                      "Conditional algorithm selection",
                      "Constructors",
                      "Getters"
                ],
                "answer": 1,
                "explanation": "Strategy encapsulates interchangeable algorithms behind an interface."
          },
          {
                "q": "Command pattern encapsulates:",
                "options": [
                      "A database row",
                      "A request as an object",
                      "A thread",
                      "A file"
                ],
                "answer": 1,
                "explanation": "Command objects support queuing, undo, and logging of actions."
          }
    ],
    drill: [
          "Explain the core idea of Module 4 \u2014 Behavioural patterns in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m5",
    number: 5,
    title: "Machine coding case studies",
    emoji: "\ud83d\ude97",
    summary: "",
    content: `## Module 5 — Machine coding case studies

`,
    quiz: [
          {
                "q": "For a parking lot LLD, ParkingSpot most likely relates to Vehicle as:",
                "options": [
                      "Inheritance",
                      "0..1 association",
                      "Composition",
                      "Aggregation of many"
                ],
                "answer": 1,
                "explanation": "A spot holds at most one vehicle at a time \u2014 a 0..1 association."
          },
          {
                "q": "Splitwise expense split is best modeled with:",
                "options": [
                      "Singleton",
                      "Strategy pattern",
                      "Observer",
                      "Prototype"
                ],
                "answer": 1,
                "explanation": "Different split types (equal, exact, percent) are interchangeable strategies."
          },
          {
                "q": "An elevator scheduler is essentially a:",
                "options": [
                      "Compiler",
                      "Strategy + State machine",
                      "Cache",
                      "Load balancer"
                ],
                "answer": 1,
                "explanation": "Elevators use strategies for scheduling and a state machine per car."
          }
    ],
    drill: [
          "Explain the core idea of Module 5 \u2014 Machine coding case studies in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
  {
    id: "lldPlacementModules-m6",
    number: 6,
    title: "Interview strategy and code quality",
    emoji: "\ud83c\udfaf",
    summary: "",
    content: `## Module 6 — Interview strategy and code quality

`,
    quiz: [
          {
                "q": "First step in a machine-coding round should be:",
                "options": [
                      "Start coding",
                      "Clarify requirements",
                      "Draw UML",
                      "Estimate storage"
                ],
                "answer": 1,
                "explanation": "Clarify inputs, scope and edge cases before designing."
          },
          {
                "q": "'Magic numbers' in code violate:",
                "options": [
                      "SRP",
                      "Clean-code readability",
                      "Singleton",
                      "MVC"
                ],
                "answer": 1,
                "explanation": "Use named constants instead of unexplained numeric literals."
          },
          {
                "q": "Extensibility is best judged by:",
                "options": [
                      "Line count",
                      "Adding a new feature without breaking existing code",
                      "Number of classes",
                      "Framework used"
                ],
                "answer": 1,
                "explanation": "Good LLD adds features via new classes / strategies, not edits."
          }
    ],
    drill: [
          "Explain the core idea of Module 6 \u2014 Interview strategy and code quality in 60 seconds out loud.",
          "Draw the UML class diagram from memory for the main example.",
          "List two SOLID principles this module reinforces and why.",
          "Write one Java or Python skeleton for the pattern / concept covered.",
          "Name one interview question where this module directly applies."
    ],
  },
];