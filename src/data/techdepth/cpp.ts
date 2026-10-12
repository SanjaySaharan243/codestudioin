import type { TechDepthCourseData } from "./types";

// Edit lesson Markdown and interview answers below. Code uses fenced language blocks.
export const cppCourse: TechDepthCourseData = {
  slug: "cpp",
  name: "C++",
  category: "Programming languages",
  introduction: `C++ Programming: From OOP to Modern C++ Mastery  
C++ is not just “C with classes.” It combines low-level control with high-level abstractions, object-oriented programming, generic programming, the STL, RAII-based resource management, templates, modern memory safety tools, and concurrency.  
This TechDepth module should help a student confidently defend C++ on their resume—whether they use it for DSA, competitive programming, backend/system software, game development, or performance-sensitive applications.  
C++ TechDepth: Learn to write efficient, safe, object-oriented C++—and explain the internals in an interview.  
\`\`\`text
Level: Beginner → Advanced
Core modules: 16
Interview questions: 45
Code examples: 45+
Practice quizzes: 5
Estimated deep-learning time: 16–22 hours
\`\`\`
\`\`\`text
[Start Learning]   [Quick Revision]   [Practice Interview]
Learning outcomes
After completing this sheet, a student should be able to:
Explain the C++ compilation process and basic program structure.
Use classes, objects, constructors, destructors, access modifiers, and encapsulation correctly.
Explain inheritance, polymorphism, virtual functions, abstract classes, and interfaces.
Differentiate function overloading from function overriding.
Use pointers, references, dynamic memory, and smart pointers appropriately.
Explain shallow copy, deep copy, copy constructors, copy assignment, move constructors, and move assignment.
Apply the Rule of Three, Rule of Five, and Rule of Zero.
Use STL containers, iterators, algorithms, and comparators effectively.
Understand templates, exception handling, namespaces, and file handling.
Explain modern C++ concepts such as RAII, move semantics, auto, lambdas, constexpr, and smart pointers.
Avoid common C++ interview traps: object slicing, memory leaks, dangling references, undefined behavior, accidental copies, and virtual-destructor issues.
\`\`\`

Learning map  
\`\`\`text
C++ Fundamentals
   ↓
Functions, References and Memory
   ↓
Classes and Objects
   ↓
Constructors and Destructors
   ↓
Encapsulation and Static Members
   ↓
Inheritance
   ↓
Polymorphism and Virtual Functions
   ↓
Abstraction and Interfaces
   ↓
Copying, Moving and Resource Ownership
   ↓
STL Containers, Iterators and Algorithms
   ↓
Templates and Generic Programming
   ↓
Exception Handling
   ↓
Modern C++ Features
   ↓
Concurrency Basics
   ↓
Common Bugs and Interview Practice
\`\`\``,
  revision: `C++ quick revision sheet  
Core OOP concepts  
Concept  
Meaning  
Encapsulation  
Combine data and methods; control access to internals  
Abstraction  
Show essential behavior and hide implementation details  
Inheritance  
Build a derived class from a base class  
Polymorphism  
Same interface, different behavior  
Constructor  
Initializes object  
Destructor  
Runs when object lifetime ends  
Virtual function  
Enables runtime polymorphism  
Pure virtual function  
Makes class abstract  
override  
Verifies correct overriding at compile time  
Virtual destructor  
Required for safe polymorphic deletion  

Special member functions  
Function  
Purpose  
Default constructor  
Creates default object  
Parameterized constructor  
Creates object with supplied values  
Copy constructor  
Creates object from another object  
Copy assignment  
Assigns to existing object from another  
Move constructor  
Creates object by transferring resource  
Move assignment  
Transfers resource to existing object  
Destructor  
Releases owned resources  

Rule summary  
Rule  
Meaning  
Rule of Three  
If managing resources manually, define destructor, copy constructor, copy assignment  
Rule of Five  
Add move constructor and move assignment in modern C++  
Rule of Zero  
Prefer standard RAII types so you define none of them  

Pointer and ownership guide  
Type  
Meaning  
T*  
Raw pointer; typically non-owning observer  
T&  
Reference; must refer to an existing object  
const T&  
Read-only reference without copying  
std::unique_ptr<T>  
Exclusive heap ownership  
std::shared_ptr<T>  
Shared ownership  
std::weak_ptr<T>  
Non-owning observer of shared object  
nullptr  
Null pointer literal  

Important STL complexities  
Container  
Access  
Insert/delete  
Lookup  
vector  
O(1)O(1)O(1) by index  
End: amortized O(1)O(1)O(1); middle: O(n)O(n)O(n)  
O(n)O(n)O(n)  
deque  
O(1)O(1)O(1)  
Ends: O(1)O(1)O(1)  
O(n)O(n)O(n)  
list  
O(n)O(n)O(n)  
At known iterator: O(1)O(1)O(1)  
O(n)O(n)O(n)  
set  
O(log⁡n)O(\\log n)O(logn)  
O(log⁡n)O(\\log n)O(logn)  
O(log⁡n)O(\\log n)O(logn)  
unordered_set  
No indexed access  
Average O(1)O(1)O(1)  
Average O(1)O(1)O(1)  
map  
Key lookup  
O(log⁡n)O(\\log n)O(logn)  
O(log⁡n)O(\\log n)O(logn)  
unordered_map  
Key lookup  
Average O(1)O(1)O(1)  
Average O(1)O(1)O(1)  
priority_queue  
Top: O(1)O(1)O(1)  
Push/pop: O(log⁡n)O(\\log n)O(logn)  
Not arbitrary lookup  `,
  resources: `Premium feature: C++ Resume Readiness Checklist  
Level 1: Basic C++ familiarity  
You can write:  
\`\`\`text
C++ — Familiar
If you can:
Write variables, loops, functions, arrays, and strings.
Use cin, cout, conditions, and loops.
Solve beginner DSA problems.
Use vector, stack, queue, and basic map.
Level 2: Working knowledge
You can write:
\`\`\`
\`\`\`text
C++ — Working knowledge
If you can also:
Create classes and objects.
Use constructors and destructors.
Apply encapsulation.
Use inheritance and polymorphism.
Explain references and pointers.
Use STL containers and common algorithms.
Use const, auto, and range-based loops correctly.
Level 3: Resume-ready
You can write:
\`\`\`
\`\`\`text
C++ — Proficient
If you can also:
Explain virtual functions, abstract classes, and virtual destructors.
Explain shallow versus deep copy.
Explain copy constructor and assignment operator.
Use unique_ptr and understand shared ownership.
Explain RAII and the Rule of Zero.
Use templates and lambda expressions.
Build and explain at least one significant C++ project.
Level 4: Interview-validated
Mark C++ as interview-validated only when you can:
Score 70% or more on the C++ TechDepth assessment.
Answer OOP and STL questions without memorized wording.
Explain RAII, smart pointers, copy/move semantics, and virtual destructors.
Solve 3–5 medium-level C++/STL coding tasks.
Defend a C++ project in a mock interview.
\`\`\`

Premium feature: Common C++ traps  
Trap 1: Missing virtual destructor  
\`\`\`cpp
class Base {
\`\`\`
public:  
    ~Base() = default;  
};  

class Derived : public Base {  
public:  
    ~Derived() {  
        // Derived cleanup  
    }  
};  

Base* object = new Derived();  
delete object;  
Correct:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    virtual ~Base() = default;  
};  
Trap 2: Object slicing  
\`\`\`cpp
void process(Base object);
\`\`\`
Passing a derived object by value removes the derived portion.  
Correct:  
\`\`\`cpp
void process(const Base& object);
\`\`\`
Trap 3: Returning a reference to a local object  
\`\`\`cpp
const std::string& get_name() {
    std::string name = "CodeStudio";
    return name; // Dangling reference
}
\`\`\`
Correct:  
\`\`\`cpp
std::string get_name() {
    return "CodeStudio";
}
\`\`\`
Trap 4: Raw ownership confusion  
\`\`\`cpp
User* user = new User();

/* Exception or early return occurs here */

delete user;
\`\`\`
Prefer:  
\`\`\`cpp
auto user = std::make_unique<User>();
\`\`\`
Trap 5: delete versus delete[]  
\`\`\`cpp
int* values = new int[10];
\`\`\`

delete values; // Wrong  
Correct:  
\`\`\`cpp
delete[] values;
\`\`\`
Better:  
\`\`\`cpp
std::vector<int> values(10);
\`\`\`
Trap 6: Passing large objects by value  
\`\`\`cpp
void display(std::vector<int> values);
\`\`\`
This copies the entire vector.  
Better:  
\`\`\`cpp
void display(const std::vector<int>& values);
\`\`\`
Trap 7: Using std::move() and then assuming old value remains  
\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);

/* Do not assume first still contains "CodeStudio" */
\`\`\`
Moved-from objects must remain valid, but their exact content is not guaranteed.  
Trap 8: map[key] accidentally inserts data  
\`\`\`cpp
std::map<std::string, int> scores;

if (scores["Sanjay"] == 0) {
    // This inserts "Sanjay" if missing.
}
\`\`\`
Use find() or contains() in modern C++ when you only want to check presence.  
\`\`\`cpp
if (scores.find("Sanjay") != scores.end()) {
    // Key exists
}
\`\`\`

Premium feature: Project ideas  
Project  
Key concepts  
Difficulty  
Library Management System  
Classes, objects, STL, file handling  
Beginner  
Student Record System  
OOP, vectors, searching, file persistence  
Beginner  
Banking Application  
Encapsulation, inheritance, exceptions, files  
Intermediate  
Parking Lot System  
OOP, inheritance, polymorphism, STL  
Intermediate  
E-commerce Cart Engine  
Classes, templates, STL, file handling  
Intermediate  
Text Editor  
Strings, files, stacks, undo/redo  
Intermediate  
Mini File System Simulator  
Trees, files, OOP, memory concepts  
Advanced  
Multi-threaded Task Scheduler  
Threads, mutexes, queues, RAII  
Advanced  
LRU Cache  
unordered_map, list, smart pointers  
Advanced  
Chat Server  
Networking, threads, sockets, OOP  
Advanced  

Best project for TechDepth: Library Management System  
Features  
\`\`\`text
Add book
Remove book
Search book
Issue and return book
Register student
Track issued books
Save and load data
Role-based admin/student actions
Concepts demonstrated
\`\`\`
\`\`\`text
Classes and objects
Encapsulation
Inheritance
Polymorphism
STL vector/map
File handling
Exception handling
Modular code
Resume bullet
Built a C++ Library Management System using OOP, STL containers, file handling, and exception handling to manage books, users, issuing/return workflows, and persistent records.
\`\`\`

Suggested TechDepth page structure  
\`\`\`text
Overview
Learn Deeply
OOP Lab
STL Lab
Modern C++
Quick Revision
Interview Q&A
Common Traps
Projects
Quiz
Mock Interview
My Progress
Best content sequence for launch
Publish C++ TechDepth in this progression:
\`\`\`
\`\`\`text
1. C++ basics and functions
2. Classes, objects and encapsulation
3. Constructors, destructors and this pointer
4. Inheritance and polymorphism
5. Abstract classes, virtual functions and friend functions
6. Pointers, references and dynamic memory
7. Smart pointers and RAII
8. Copy constructor, move semantics and Rule of Zero
9. STL containers and algorithms
10. Templates and lambdas
11. Exceptions and files
12. 45 interview questions
13. Quizzes and mock interview
14. Project guide
\`\`\``,
  modules: [
    {
      number: 1,
      title: "C++ foundations",
      summary: "C++ foundations",
      content: `What is C++?  
C++ is a compiled, general-purpose programming language that supports multiple programming styles:  
Procedural programming.  
Object-oriented programming.  
Generic programming.  
Functional-style programming with lambdas and algorithms.  
Systems programming.  
Resource-constrained and performance-sensitive programming.  
C++ is used in:  
DSA and competitive programming.  
Game engines.  
Operating systems and systems software.  
Browsers.  
Databases.  
Trading systems.  
Embedded systems.  
Robotics.  
High-performance backend components.  
Computer graphics.  
Simulation software.  
Basic C++ program  
\`\`\`cpp
#include <iostream>

int main() {
    std::cout << "Hello, CodeStudio!\\n";
    return 0;
}
\`\`\`
Explanation  
\`\`\`cpp
#include <iostream>
\`\`\`
Includes the input/output stream library.  
\`\`\`cpp
std::cout
\`\`\`
Writes output to the console.  
\`\`\`cpp
std::endl
\`\`\`
Prints a newline and flushes the output stream. In most normal cases, prefer '\\n' because it avoids an unnecessary flush.  
\`\`\`cpp
std::cout << "Hello\\n";
\`\`\`
Compilation  
Example command:  
\`\`\`bash
g++ -std=c++20 -Wall -Wextra -Wpedantic main.cpp -o main
\`\`\`
Useful flags:  
Flag  
Purpose  
-std=c++20  
Uses C++20 language features  
-Wall  
Enables common compiler warnings  
-Wextra  
Enables additional useful warnings  
-Wpedantic  
Warns about non-standard constructs  
-g  
Adds debugging information  
-O2  
Enables optimized compilation  

For learning and debugging:  
\`\`\`bash
g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o main
\`\`\`
For checking memory-related problems during development with GCC or Clang:  
\`\`\`bash
g++ -std=c++20 -Wall -Wextra -g \\
    -fsanitize=address,undefined main.cpp -o main
\`\`\`
AddressSanitizer and UndefinedBehaviorSanitizer can help catch memory errors and undefined behavior during testing. They are development tools, not replacements for correct program design.  `,
    },
    {
      number: 2,
      title: "Variables, data types, and references",
      summary: "Variables, data types, and references",
      content: `Fundamental types  
Type  
Common purpose  
bool  
true or false  
char  
Character / small integer  
int  
General integer  
long long  
Large integer values  
float  
Single-precision decimal  
double  
Double-precision decimal  
wchar_t, char8_t, char16_t, char32_t  
Character encodings and Unicode-related representations  
void  
No value / generic pointer base  

Example:  
\`\`\`cpp
int age = 20;
long long population = 8'000'000'000LL;
double price = 499.99;
bool is_ready = true;
char grade = 'A';
\`\`\`
auto  
auto lets the compiler deduce the type from the initializer.  
\`\`\`cpp
auto count = 10;          // int
auto price = 99.99;       // double
auto name = "CodeStudio"; // const char*
\`\`\`
Use auto when the type is obvious from the right-hand side or when writing the full type harms readability.  
Good example:  
\`\`\`cpp
std::vector<std::pair<int, std::string>> students;

for (const auto& student : students) {
    // Read-only access without copying.
}
\`\`\`
Avoid auto when it hides an important type conversion or makes code confusing.  
const  
\`\`\`cpp
const int max_users = 100;
\`\`\`
A const object cannot be modified after initialization.  
\`\`\`cpp
const std::string platform = "CodeStudio";

/* platform = "Other";  // Compilation error */
\`\`\`
References  
A reference is an alias for an existing object.  
\`\`\`cpp
int score = 90;
int& score_ref = score;

score_ref = 95;

std::cout << score << '\\n';  // 95
\`\`\`
A reference must be initialized when declared and ordinarily cannot be reseated to refer to another object.  
Pass by value  
\`\`\`cpp
void increase(int value) {
    value++;
}
\`\`\`
The function receives a copy.  
Pass by reference  
\`\`\`cpp
void increase(int& value) {
    value++;
}
\`\`\`
The function can modify the original object.  
Pass by const reference  
\`\`\`cpp
void print_name(const std::string& name) {
    std::cout << name << '\\n';
}
\`\`\`
This avoids copying a potentially large object and prevents the function from modifying it.  
For large read-only objects, const T& is a common and efficient parameter style.  `,
    },
    {
      number: 3,
      title: "Functions and overloading",
      summary: "Functions and overloading",
      content: `Function declaration and definition  
\`\`\`cpp
#include <iostream>

int add(int a, int b);

int main() {
    std::cout << add(10, 20) << '\\n';
    return 0;
}

int add(int a, int b) {
    return a + b;
}
\`\`\`
Default arguments  
\`\`\`cpp
#include <iostream>
#include <string>

void greet(const std::string& name = "Student") {
    std::cout << "Hello, " << name << '\\n';
}

int main() {
    greet();
    greet("Sanjay");
}
\`\`\`
Output:  
\`\`\`text
Hello, Student
Hello, Sanjay
Default arguments should normally be declared once—usually in the function declaration, not repeated in the definition.
Function overloading
Function overloading means defining multiple functions with the same name but different parameter lists.
\`\`\`
\`\`\`cpp
#include <iostream>
#include <string>

void print(int value) {
    std::cout << "Integer: " << value << '\\n';
}

void print(double value) {
    std::cout << "Double: " << value << '\\n';
}

void print(const std::string& value) {
    std::cout << "String: " << value << '\\n';
}
\`\`\`
The compiler chooses the correct function based on argument types and parameter count.  
Return type alone cannot overload a function:  
\`\`\`cpp
int get_value();
\`\`\`
double get_value(); // Invalid: only return type differs  
Inline functions  
\`\`\`cpp
inline int square(int value) {
    return value * value;
}
\`\`\`
inline is not a command that forces the compiler to insert function code directly at the call site. In modern C++, compilers decide whether to inline based on optimization decisions. The language-level role of inline is also related to allowing compatible definitions across translation units.  `,
    },
    {
      number: 4,
      title: "Classes and objects",
      summary: "Classes and objects",
      content: `What is a class?  
A class is a user-defined type that combines data and functions that operate on that data.  
\`\`\`cpp
#include <iostream>
#include <string>

class Student {
\`\`\`
public:  
    std::string name;  
    int roll_number;  

    void introduce() const {  
        std::cout << "I am " << name  
                  << ", roll number " << roll_number << '\\n';  
    }  
};  

int main() {  
    Student student;  

    student.name = "Sanjay";  
    student.roll_number = 101;  

    student.introduce();  
}  
Object  
An object is an instance of a class.  
\`\`\`cpp
Student student;
\`\`\`
student is an object of class Student.  
Access modifiers  
Access modifier  
Accessible from  
public  
Anywhere where the object is accessible  
private  
Only member functions and friends of the class  
protected  
Class members, friends, and derived classes  

Encapsulation  
Encapsulation means keeping data and related behavior together while controlling direct access to internal state.  
\`\`\`cpp
#include <iostream>
#include <stdexcept>

class BankAccount {
\`\`\`
private:  
    double balance;  

public:  
    explicit BankAccount(double initial_balance)  
        : balance(initial_balance) {  
        if (initial_balance < 0) {  
            throw std::invalid_argument("Balance cannot be negative");  
        }  
    }  

    void deposit(double amount) {  
        if (amount <= 0) {  
            throw std::invalid_argument("Deposit must be positive");  
        }  

        balance += amount;  
    }  

    bool withdraw(double amount) {  
        if (amount <= 0 || amount > balance) {  
            return false;  
        }  

        balance -= amount;  
        return true;  
    }  

    double get_balance() const {  
        return balance;  
    }  
};  
A user cannot directly write:  
\`\`\`cpp
/* account.balance = -1000;  // Not allowed: balance is private */
\`\`\`
Instead, the class protects its own invariant: balance should not become invalid through uncontrolled access.  
class versus struct  
In C++, class and struct are almost identical. The key difference is the default access level.  
\`\`\`cpp
struct User {
    int id;  // public by default
};
\`\`\`
\`\`\`cpp
class User {
    int id;  // private by default
};
\`\`\`
Common convention:  
Use struct for simple data-centric types.  
Use class for types with encapsulation, invariants, and behavior.  `,
    },
    {
      number: 5,
      title: "Constructors and destructors",
      summary: "Constructors and destructors",
      content: `Constructor  
A constructor initializes an object when it is created.  
\`\`\`cpp
#include <iostream>
#include <string>

class Student {
\`\`\`
private:  
    std::string name;  
    int roll_number;  

public:  
    Student(const std::string& student_name, int student_roll_number)  
        : name(student_name), roll_number(student_roll_number) {  
    }  

    void display() const {  
        std::cout << name << " - " << roll_number << '\\n';  
    }  
};  
\`\`\`cpp
Student student("Sanjay", 101);
\`\`\`
Member initializer list  
\`\`\`cpp
Student(const std::string& student_name, int student_roll_number)
    : name(student_name), roll_number(student_roll_number) {
}
\`\`\`
This is preferable to assigning inside the constructor body in many cases because members are initialized directly.  
It is mandatory for:  
Reference members.  
const data members.  
Base-class construction.  
Member objects with no default constructor.  
Default constructor  
\`\`\`cpp
class Counter {
\`\`\`
public:  
    Counter() : value(0) {  
    }  

private:  
    int value;  
};  
A default constructor takes no arguments.  
Parameterized constructor  
\`\`\`cpp
class Counter {
\`\`\`
public:  
    explicit Counter(int initial_value)  
        : value(initial_value) {  
    }  

private:  
    int value;  
};  
Why explicit matters  
A single-argument constructor can otherwise enable unwanted implicit conversions.  
\`\`\`cpp
class Score {
\`\`\`
public:  
    Score(int value) : value(value) {  
    }  

private:  
    int value;  
};  
Without explicit, this can compile:  
\`\`\`cpp
Score score = 95;
\`\`\`
Prefer:  
\`\`\`cpp
class Score {
\`\`\`
public:  
    explicit Score(int value) : value(value) {  
    }  

private:  
    int value;  
};  
Now the caller must write:  
\`\`\`cpp
Score score(95);
\`\`\`
Copy constructor  
A copy constructor creates a new object from an existing object.  
\`\`\`cpp
class Student {
\`\`\`
public:  
    Student(const Student& other)  
        : name(other.name), roll_number(other.roll_number) {  
    }  

private:  
    std::string name;  
    int roll_number;  
};  
In many classes composed of well-behaved standard library types, the compiler-generated copy constructor is sufficient.  
Destructor  
A destructor runs automatically when an object’s lifetime ends.  
\`\`\`cpp
class Logger {
\`\`\`
public:  
    Logger() {  
        std::cout << "Logger started\\n";  
    }  

    ~Logger() {  
        std::cout << "Logger stopped\\n";  
    }  
};  
\`\`\`cpp
int main() {
    Logger logger;
} // Destructor runs here automatically
\`\`\`
A destructor has:  
No return type.  
No parameters.  
A name beginning with ~.  
No overloading.  
RAII: Resource Acquisition Is Initialization  
RAII is one of the most important C++ concepts.  
It means:  
Acquire a resource during object construction.  
Release the resource during object destruction.  
Let scope control cleanup.  
Resources can include:  
Heap memory.  
Files.  
Locks.  
Network sockets.  
Database connections.  
Thread handles.  
\`\`\`cpp
#include <fstream>
#include <stdexcept>
#include <string>

void write_message(const std::string& message) {
    std::ofstream file("log.txt");

    if (!file) {
        throw std::runtime_error("Could not open file");
    }

    file << message << '\\n';
} // file closes automatically when file leaves scope
\`\`\`
RAII makes cleanup happen even when an exception occurs. Modern C++ encourages representing resource ownership with RAII wrappers, such as standard containers, file streams, locks, and smart pointers.cppreference+1  `,
    },
    {
      number: 6,
      title: "this pointer and static members",
      summary: "this pointer and static members",
      content: `this pointer  
Inside a non-static member function, this points to the current object.  
\`\`\`cpp
class User {
\`\`\`
private:  
    std::string name;  

public:  
    User(const std::string& name)  
        : name(name) {  
    }  

    void print_name() const {  
        std::cout << this->name << '\\n';  
    }  
};  
this->name refers to the member variable of the current object.  
Use cases:  
Resolving naming conflicts.  
Returning *this for method chaining.  
Passing the current object to another function.  
Comparing object identity.  
\`\`\`cpp
class Counter {
\`\`\`
private:  
    int value = 0;  

public:  
    Counter& increment() {  
        ++value;  
        return *this;  
    }  

    Counter& decrement() {  
        --value;  
        return *this;  
    }  

    int get_value() const {  
        return value;  
    }  
};  
\`\`\`cpp
Counter counter;
counter.increment().increment().decrement();
\`\`\`
Static data member  
A static data member belongs to the class, not each individual object.  
\`\`\`cpp
#include <iostream>

class User {
\`\`\`
private:  
    static int total_users;  

public:  
    User() {  
        total_users++;  
    }  

    static int get_total_users() {  
        return total_users;  
    }  
};  

int User::total_users = 0;  
\`\`\`cpp
int main() {
    User a;
    User b;

    std::cout << User::get_total_users() << '\\n'; // 2
}
\`\`\`
Static member function  
A static member function belongs to the class and has no this pointer.  
\`\`\`cpp
class Math {
\`\`\`
public:  
    static int square(int value) {  
        return value * value;  
    }  
};  
\`\`\`cpp
int result = Math::square(5);
\`\`\`
A static member function can directly access only static members because it does not belong to a particular object.  `,
    },
    {
      number: 7,
      title: "Inheritance",
      summary: "Inheritance",
      content: `What is inheritance?  
Inheritance allows a derived class to reuse and extend the behavior of a base class.  
\`\`\`cpp
#include <iostream>
#include <string>

class Person {
\`\`\`
protected:  
    std::string name;  

public:  
    Person(const std::string& name)  
        : name(name) {  
    }  

    void introduce() const {  
        std::cout << "Name: " << name << '\\n';  
    }  
};  

class Student : public Person {  
private:  
    int roll_number;  

public:  
    Student(const std::string& name, int roll_number)  
        : Person(name), roll_number(roll_number) {  
    }  

    void show_details() const {  
        introduce();  
        std::cout << "Roll number: " << roll_number << '\\n';  
    }  
};  
\`\`\`cpp
Student student("Sanjay", 101);
student.show_details();
\`\`\`
Types of inheritance  
Type  
Meaning  
Single inheritance  
One derived class inherits from one base class  
Multilevel inheritance  
A class inherits from a derived class  
Hierarchical inheritance  
Multiple derived classes inherit from one base class  
Multiple inheritance  
A class inherits from multiple base classes  
Hybrid inheritance  
Combination of inheritance types  

Inheritance access modes  
\`\`\`cpp
class Derived : public Base {
};
\`\`\`
Inheritance mode  
Public base member becomes  
Protected base member becomes  
public  
Public  
Protected  
protected  
Protected  
Protected  
private  
Private  
Private  

For an “is-a” relationship, public inheritance is usually the correct choice.  
\`\`\`text
Student is a Person
Car is a Vehicle
SavingsAccount is an Account
Constructor and destructor order
For a derived object:
Base-class constructor runs first.
Derived-class constructor runs second.
Derived-class destructor runs first.
Base-class destructor runs last.
\`\`\`
\`\`\`cpp
class Base {
\`\`\`
public:  
    Base() {  
        std::cout << "Base constructor\\n";  
    }  

    ~Base() {  
        std::cout << "Base destructor\\n";  
    }  
};  

class Derived : public Base {  
public:  
    Derived() {  
        std::cout << "Derived constructor\\n";  
    }  

    ~Derived() {  
        std::cout << "Derived destructor\\n";  
    }  
};  
Output when a Derived object is created and destroyed:  
\`\`\`text
Base constructor
Derived constructor
Derived destructor
Base destructor
\`\`\``,
    },
    {
      number: 8,
      title: "Polymorphism and virtual functions",
      summary: "Polymorphism and virtual functions",
      content: `What is polymorphism?  
Polymorphism means “many forms.” In C++, it usually refers to the ability to use a common interface while invoking behavior specific to the actual object type.  
Two major types:  
Type  
Resolved when?  
Examples  
Compile-time polymorphism  
Compile time  
Function overloading, operator overloading, templates  
Runtime polymorphism  
Runtime  
Virtual functions and overriding  

Function overriding  
A derived class provides its own implementation of a base-class virtual function.  
\`\`\`cpp
#include <iostream>
#include <memory>

class Shape {
\`\`\`
public:  
    virtual void draw() const {  
        std::cout << "Drawing a generic shape\\n";  
    }  

    virtual ~Shape() = default;  
};  

class Circle : public Shape {  
public:  
    void draw() const override {  
        std::cout << "Drawing a circle\\n";  
    }  
};  

class Rectangle : public Shape {  
public:  
    void draw() const override {  
        std::cout << "Drawing a rectangle\\n";  
    }  
};  
\`\`\`cpp
int main() {
    std::unique_ptr<Shape> shape = std::make_unique<Circle>();
    shape->draw();
}
\`\`\`
Output:  
\`\`\`text
Drawing a circle
Virtual function
A virtual function is a member function declared with virtual in the base class. It supports runtime polymorphism when called through a base-class pointer or reference.
\`\`\`
\`\`\`cpp
class Animal {
\`\`\`
public:  
    virtual void sound() const {  
        std::cout << "Animal makes a sound\\n";  
    }  
};  
\`\`\`cpp
class Dog : public Animal {
\`\`\`
public:  
    void sound() const override {  
        std::cout << "Dog barks\\n";  
    }  
};  
\`\`\`cpp
Animal& animal = dog;
animal.sound(); // Calls Dog::sound()
\`\`\`
Why override should be used  
\`\`\`cpp
void sound() const override {
    std::cout << "Dog barks\\n";
}
\`\`\`
override tells the compiler that the function is intended to override a base virtual function. If the signature is wrong, the compiler catches the error.  
\`\`\`cpp
class Dog : public Animal {
\`\`\`
public:  
    void sound(int volume) override { // Compile-time error if no matching base virtual exists  
    }  
};  
Pure virtual function and abstract class  
A pure virtual function has = 0.  
\`\`\`cpp
class PaymentProcessor {
\`\`\`
public:  
    virtual bool process(double amount) = 0;  
    virtual ~PaymentProcessor() = default;  
};  
A class containing at least one pure virtual function is an abstract class. You cannot create objects of an abstract class directly.  
\`\`\`cpp
/* PaymentProcessor processor;  // Invalid */
\`\`\`
A derived class must implement the pure virtual function to become concrete.  
\`\`\`cpp
class CardPaymentProcessor : public PaymentProcessor {
\`\`\`
public:  
    bool process(double amount) override {  
        return amount > 0;  
    }  
};  
Virtual destructor  
If a class is intended to be used polymorphically, give it a virtual destructor.  
Wrong:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    ~Base() {  
        std::cout << "Base destroyed\\n";  
    }  
};  

class Derived : public Base {  
public:  
    ~Derived() {  
        std::cout << "Derived destroyed\\n";  
    }  
};  

Base* object = new Derived();  
delete object; // Undefined behavior / incomplete cleanup risk  
Correct:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    virtual ~Base() = default;  
};  
Now deleting through a Base* correctly invokes the derived destructor first.  
Object slicing  
Object slicing happens when a derived object is copied into a base-class object by value.  
\`\`\`cpp
class Animal {
\`\`\`
public:  
    virtual void sound() const {  
        std::cout << "Generic animal\\n";  
    }  
};  

class Dog : public Animal {  
public:  
    void sound() const override {  
        std::cout << "Bark\\n";  
    }  
};  

void make_sound(Animal animal) {  
    animal.sound();  
}  
\`\`\`cpp
Dog dog;
\`\`\`
make_sound(dog); // Derived portion is sliced away  
Use a reference or pointer for polymorphic behavior:  
\`\`\`cpp
void make_sound(const Animal& animal) {
    animal.sound();
}
\`\`\``,
    },
    {
      number: 9,
      title: "Abstraction, interfaces, and friend functions",
      summary: "Abstraction, interfaces, and friend functions",
      content: `Abstraction  
Abstraction means exposing essential behavior while hiding unnecessary implementation details.  
For example, a user of a payment system should call:  
\`\`\`cpp
processor.process(499.0);
\`\`\`
They do not need to know every internal networking, validation, logging, or encryption detail.  
In C++, abstraction is commonly implemented using:  
Classes.  
Private members.  
Public methods.  
Abstract classes.  
Pure virtual functions.  
Interfaces.  
Interface-style design  
C++ does not have a separate interface keyword like Java. A class containing only pure virtual functions is commonly used as an interface.  
\`\`\`cpp
class Notifier {
\`\`\`
public:  
    virtual void send(const std::string& message) = 0;  
    virtual ~Notifier() = default;  
};  
\`\`\`cpp
class EmailNotifier : public Notifier {
\`\`\`
public:  
    void send(const std::string& message) override {  
        std::cout << "Email: " << message << '\\n';  
    }  
};  
\`\`\`cpp
class SMSNotifier : public Notifier {
\`\`\`
public:  
    void send(const std::string& message) override {  
        std::cout << "SMS: " << message << '\\n';  
    }  
};  
This lets the application depend on the abstract Notifier interface instead of a specific delivery method.  
Friend function  
A friend function is not a member of a class, but it can access the class’s private and protected members.  
\`\`\`cpp
#include <iostream>

class Box {
\`\`\`
private:  
    int width;  

public:  
    explicit Box(int width)  
        : width(width) {  
    }  

    friend void print_width(const Box& box);  
};  

void print_width(const Box& box) {  
    std::cout << "Width: " << box.width << '\\n';  
}  
Use friend functions carefully. They deliberately weaken encapsulation, so prefer public methods unless friendship is genuinely needed.  
Common valid uses:  
Operator overloading.  
Closely related helper functions.  
Symmetric operations that need access to internals.  
Serialization or testing in carefully controlled designs.  `,
    },
    {
      number: 10,
      title: "Dynamic memory and smart pointers",
      summary: "Dynamic memory and smart pointers",
      content: `Raw dynamic memory  
\`\`\`cpp
int* value = new int(42);

std::cout << *value << '\\n';

delete value;
value = nullptr;
\`\`\`
For arrays:  
\`\`\`cpp
int* values = new int[10];

delete[] values;
values = nullptr;
\`\`\`
Common raw-pointer mistakes  
\`\`\`cpp
int* data = new int[10];
\`\`\`

delete data; // Wrong: must use delete[] for array allocation  
Correct:  
\`\`\`cpp
delete[] data;
\`\`\`
However, in modern C++, direct use of new and delete should be rare in application code.  
Why raw new and delete are risky  
Manual ownership creates risks:  
Memory leaks.  
Double deletion.  
Use-after-free.  
Exception-safety failures.  
Confusing ownership.  
Dangling pointers.  
Modern C++ encourages using RAII types, standard containers, and smart pointers to express ownership. The C++ Core Guidelines recommend unique_ptr for exclusive ownership and shared_ptr for intentional shared ownership.isocpp.github  
std::unique_ptr  
std::unique_ptr<T> represents exclusive ownership.  
\`\`\`cpp
#include <iostream>
#include <memory>

class User {
\`\`\`
public:  
    void greet() const {  
        std::cout << "Hello from CodeStudio\\n";  
    }  
};  

int main() {  
    auto user = std::make_unique<User>();  

    user->greet();  

} // User object is automatically deleted  
Key facts:  
Cannot be copied.  
Can be moved.  
Automatically destroys its owned object when it leaves scope.  
Best default smart pointer for heap ownership.  
\`\`\`cpp
auto first = std::make_unique<int>(10);

/* auto second = first;  // Invalid: unique_ptr cannot be copied */

auto second = std::move(first);
\`\`\`
After moving, first no longer owns the object.  
std::shared_ptr  
std::shared_ptr<T> represents shared ownership.  
\`\`\`cpp
#include <memory>

auto first = std::make_shared<int>(42);
auto second = first;
\`\`\`
The object remains alive while at least one shared_ptr owns it.  
Use shared_ptr only when ownership is truly shared. It has reference-counting overhead and can create cycles.  
std::weak_ptr  
std::weak_ptr<T> is a non-owning observer of an object managed by shared_ptr.  
It helps break ownership cycles.  
\`\`\`cpp
#include <memory>

struct Parent;

struct Child {
    std::weak_ptr<Parent> parent;
};

struct Parent {
    std::shared_ptr<Child> child;
};
\`\`\`
Without weak_ptr, if parent and child both held shared_ptr to each other, their reference counts might never reach zero.  
Smart pointer ownership guide  
Type  
Ownership  
Copyable?  
Typical use  
Raw pointer T*  
Usually non-owning observer  
Yes  
Access without ownership transfer  
Reference T&  
Non-owning alias  
Not reseatable  
Required valid object  
std::unique_ptr<T>  
Exclusive ownership  
No, move-only  
Default heap ownership  
std::shared_ptr<T>  
Shared ownership  
Yes  
Multiple independent owners  
std::weak_ptr<T>  
Non-owning weak observation  
Yes  
Break shared ownership cycles  

Use smart pointers to communicate ownership, not merely because raw pointers exist.isocpp.github  `,
    },
    {
      number: 11,
      title: "Copy semantics, move semantics, and rules of ownership",
      summary: "Copy semantics, move semantics, and rules of ownership",
      content: `Shallow copy versus deep copy  
A shallow copy copies pointer addresses.  
\`\`\`cpp
class BadArray {
\`\`\`
public:  
    int* data;  

    BadArray(int value)  
        : data(new int(value)) {  
    }  
};  
The compiler-generated copy constructor copies the pointer itself:  
\`\`\`cpp
BadArray first(10);
BadArray second = first;
\`\`\`
Now both objects point to the same memory. If both destructors call delete data, the program may double-delete the same object.  
A deep copy allocates separate memory and copies the underlying value.  
\`\`\`cpp
class SafeArray {
\`\`\`
private:  
    int* data;  

public:  
    explicit SafeArray(int value)  
        : data(new int(value)) {  
    }  

    SafeArray(const SafeArray& other)  
        : data(new int(*other.data)) {  
    }  

    ~SafeArray() {  
        delete data;  
    }  
};  
However, modern C++ often avoids this manual implementation by using std::vector, std::string, std::unique_ptr, and other RAII types.  
Copy constructor  
\`\`\`cpp
ClassName(const ClassName& other);
\`\`\`
It runs when a new object is created from an existing object.  
\`\`\`cpp
Student first("Sanjay", 101);
Student second = first;
\`\`\`
Copy assignment operator  
\`\`\`cpp
ClassName& operator=(const ClassName& other);
\`\`\`
It runs when an already existing object is assigned from another object.  
\`\`\`cpp
Student first("Sanjay", 101);
Student second("Aman", 102);

second = first;
\`\`\`
Move constructor  
A move constructor transfers resources from a temporary or expiring object.  
\`\`\`cpp
ClassName(ClassName&& other) noexcept;
\`\`\`
Move assignment operator  
\`\`\`cpp
ClassName& operator=(ClassName&& other) noexcept;
\`\`\`
Why move semantics matter  
Copying large resources can be expensive. Moving transfers ownership instead of creating a full copy.  
Example analogy:  
Copying: You photocopy every page from one notebook to another.  
Moving: You hand over the notebook and stop owning it.  
C++ move semantics support efficient transfer of resources and ownership while preserving resource safety through RAII.cppreference  
std::move  
\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
std::move does not itself move anything. It casts its argument to an rvalue reference, allowing move operations to be selected if available.
\`\`\`
After a move, the source object remains valid but is in a valid, unspecified state. Do not assume it still contains its old value.  
\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);

/* first is valid, but do not rely on its content */
\`\`\`
Rule of Three  
If a class manually defines any one of these, it often needs all three:  
Destructor.  
Copy constructor.  
Copy assignment operator.  
This usually applies to a class managing a raw resource, such as heap memory.  
Rule of Five  
With move semantics, if a class defines one of the following, it may need to define all five:  
Destructor.  
Copy constructor.  
Copy assignment operator.  
Move constructor.  
Move assignment operator.  
Rule of Zero  
Best modern practice:  
Design classes so they do not manually manage resources. Use RAII members such as std::vector, std::string, smart pointers, and file-stream objects.  
Then the compiler-generated special member functions are usually correct.  
\`\`\`cpp
#include <string>
#include <vector>

class Course {
\`\`\`
private:  
    std::string title;  
    std::vector<std::string> topics;  
};  
This class generally needs no custom destructor, copy constructor, or assignment operator.  
The Rule of Three, Rule of Five, and Rule of Zero are recognized C++ design principles for resource-managing types.cppreference  `,
    },
    {
      number: 12,
      title: "STL",
      summary: "STL",
      content: `What is STL?  
STL stands for Standard Template Library. In modern usage, students often use “STL” to refer broadly to the C++ standard library facilities used in DSA and general development.  
Important categories:  
\`\`\`text
Containers
Iterators
Algorithms
Function objects
Utilities
Allocators
Containers
std::vector
A dynamic array.
\`\`\`
\`\`\`cpp
#include <vector>

std::vector<int> numbers = {10, 20, 30};

numbers.push_back(40);
numbers.pop_back();

std::cout << numbers[0] << '\\n';
std::cout << numbers.at(0) << '\\n';
\`\`\`
Operation  
Typical time complexity  
Access by index  
O(1)O(1)O(1)  
push_back()  
Amortized O(1)O(1)O(1)  
pop_back()  
O(1)O(1)O(1)  
Insert/delete at end  
Amortized O(1)O(1)O(1)  
Insert/delete in middle  
O(n)O(n)O(n)  
Search  
O(n)O(n)O(n)  

operator[] does not perform bounds checking. at() checks bounds and throws std::out_of_range on invalid index.  
std::array  
Fixed-size array wrapper.  
\`\`\`cpp
#include <array>

std::array<int, 3> values = {10, 20, 30};
std::deque
\`\`\`
Double-ended queue, efficient for insertion/removal at both front and back.  
\`\`\`cpp
#include <deque>

std::deque<int> values;

values.push_front(10);
values.push_back(20);
std::list
\`\`\`
Doubly linked list.  
\`\`\`cpp
#include <list>

std::list<int> values = {10, 20, 30};
\`\`\`
Efficient insertion/deletion when you already have an iterator to the position, but no constant-time random index access and usually worse cache locality than vectors.  
std::stack  
LIFO container adaptor.  
\`\`\`cpp
#include <stack>

std::stack<int> stack;

stack.push(10);
stack.push(20);

std::cout << stack.top() << '\\n';
stack.pop();
std::queue
\`\`\`
FIFO container adaptor.  
\`\`\`cpp
#include <queue>

std::queue<int> queue;

queue.push(10);
queue.push(20);

std::cout << queue.front() << '\\n';
queue.pop();
std::priority_queue
\`\`\`
Heap-based priority queue. By default, it is a max heap.  
\`\`\`cpp
#include <queue>
#include <vector>

std::priority_queue<int> max_heap;

max_heap.push(10);
max_heap.push(50);
max_heap.push(20);

std::cout << max_heap.top() << '\\n'; // 50
\`\`\`
Min heap:  
\`\`\`cpp
std::priority_queue<
    int,
    std::vector<int>,
    std::greater<int>
> min_heap;
std::set
\`\`\`
Stores unique sorted values, commonly implemented as a balanced binary search tree.  
\`\`\`cpp
#include <set>

std::set<int> values = {30, 10, 20, 20};

for (int value : values) {
    std::cout << value << ' ';
}
\`\`\`
Output:  
\`\`\`text
10 20 30
Typical operations: O(log⁡n)O(\\log n)O(logn).
std::unordered_set
Stores unique values using hashing.
\`\`\`
\`\`\`cpp
#include <unordered_set>

std::unordered_set<int> values = {30, 10, 20, 20};
\`\`\`
Average lookup, insertion, and deletion: O(1)O(1)O(1).  
Worst case can be O(n)O(n)O(n).  
std::map  
Stores sorted key-value pairs.  
\`\`\`cpp
#include <map>
#include <string>

std::map<std::string, int> scores;

scores["Sanjay"] = 95;
scores["Aman"] = 90;
\`\`\`
Typical lookup, insertion, deletion: O(log⁡n)O(\\log n)O(logn).  
std::unordered_map  
Hash table key-value container.  
\`\`\`cpp
#include <unordered_map>
#include <string>

std::unordered_map<std::string, int> scores;

scores["Sanjay"] = 95;
\`\`\`
Average lookup, insertion, deletion: O(1)O(1)O(1).  
Container selection guide  
Need  
Best first choice  
Dynamic indexed sequence  
vector  
Fixed-size sequence  
array  
Push/pop from both ends  
deque  
LIFO  
stack  
FIFO  
queue  
Highest/lowest priority first  
priority_queue  
Unique sorted values  
set  
Unique fast lookup  
unordered_set  
Sorted key-value mapping  
map  
Fast average key-value lookup  
unordered_map  

In most application and DSA cases, start with std::vector unless you have a specific reason not to.  
Iterators  
Iterators provide a generalized way to traverse containers.  
\`\`\`cpp
#include <vector>
#include <iostream>

int main() {
    std::vector<int> values = {10, 20, 30};

    for (auto it = values.begin(); it != values.end(); ++it) {
        std::cout << *it << ' ';
    }
}
\`\`\`
Modern range-based loop:  
\`\`\`cpp
for (int value : values) {
    std::cout << value << ' ';
}
\`\`\`
Read-only without copying:  
\`\`\`cpp
for (const auto& value : values) {
    std::cout << value << ' ';
}
\`\`\`
Algorithms  
\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<int> values = {4, 1, 5, 2, 3};

std::sort(values.begin(), values.end());
\`\`\`
Useful algorithms:  
Algorithm  
Use  
sort()  
Sort range  
reverse()  
Reverse range  
find()  
Linear search  
binary_search()  
Search sorted range  
lower_bound()  
First value not less than target  
upper_bound()  
First value greater than target  
max_element()  
Largest element  
min_element()  
Smallest element  
count()  
Count equal values  
accumulate()  
Sum / fold values  
remove()  
Rearrange elements marked for removal  
unique()  
Remove consecutive duplicates after sorting  
next_permutation()  
Generate next lexicographic permutation  

Custom comparator  
\`\`\`cpp
#include <algorithm>
#include <vector>

std::vector<int> values = {4, 1, 5, 2, 3};

std::sort(values.begin(), values.end(),
          [](int a, int b) {
              return a > b;
          });
\`\`\`
This sorts in descending order.  `,
    },
    {
      number: 13,
      title: "Templates and generic programming",
      summary: "Templates and generic programming",
      content: `What is a template?  
A template lets you write code that works with many types.  
Function template  
\`\`\`cpp
#include <iostream>

template <typename T>
T maximum(T first, T second) {
    return (first > second) ? first : second;
}

int main() {
    std::cout << maximum(10, 20) << '\\n';
    std::cout << maximum(4.5, 2.3) << '\\n';
}
\`\`\`
The compiler generates suitable versions based on the types used.  
Class template  
\`\`\`cpp
template <typename T>
class Box {
\`\`\`
private:  
    T value;  

public:  
    explicit Box(const T& value)  
        : value(value) {  
    }  

    const T& get() const {  
        return value;  
    }  
};  
\`\`\`cpp
Box<int> number_box(42);
Box<std::string> text_box("CodeStudio");
\`\`\`
Why templates matter  
Templates power much of the C++ standard library:  
\`\`\`cpp
std::vector<int>
std::vector<std::string>
std::unordered_map<std::string, int>
std::priority_queue<int>
\`\`\`
Templates provide compile-time generic programming, type safety, and zero-overhead abstractions when used well.  
typename versus class  
In most template parameter contexts, these are equivalent:  
\`\`\`cpp
template <typename T>
\`\`\`
\`\`\`cpp
template <class T>
\`\`\`
Modern style often uses typename because it reads more clearly as “this is a type parameter.”  `,
    },
    {
      number: 14,
      title: "Exception handling",
      summary: "Exception handling",
      content: `Basic syntax  
\`\`\`cpp
#include <iostream>
#include <stdexcept>

int divide(int numerator, int denominator) {
    if (denominator == 0) {
        throw std::invalid_argument("Cannot divide by zero");
    }

    return numerator / denominator;
}

int main() {
    try {
        std::cout << divide(10, 0) << '\\n';
    } catch (const std::exception& error) {
        std::cerr << "Error: " << error.what() << '\\n';
    }
}
\`\`\`
Keywords  
Keyword  
Purpose  
try  
Block that may throw an exception  
throw  
Signals an exception  
catch  
Handles an exception  
noexcept  
States that a function should not throw  

Exception handling rules  
Throw objects by value.  
Catch exceptions by const reference.  
Use standard exception types when appropriate.  
Do not use exceptions for ordinary control flow.  
Prefer RAII so resources are cleaned up automatically during stack unwinding.  
\`\`\`cpp
catch (const std::exception& error) {
    std::cerr << error.what() << '\\n';
}
\`\`\`
noexcept  
\`\`\`cpp
void cleanup() noexcept {
    // This function promises not to throw.
}
\`\`\`
noexcept matters for correctness and can help optimization. It is especially relevant for move operations used by containers.  
\`\`\`cpp
class Resource {
\`\`\`
public:  
    Resource(Resource&& other) noexcept {  
        // Move resource  
    }  
};  `,
    },
    {
      number: 15,
      title: "Modern C++ essentials",
      summary: "Modern C++ essentials",
      content: `nullptr  
Use nullptr instead of NULL or 0 for null pointers.  
\`\`\`cpp
int* ptr = nullptr;
\`\`\`
nullptr has a dedicated type and avoids overload ambiguity.  
Range-based for  
\`\`\`cpp
std::vector<int> values = {10, 20, 30};

for (int value : values) {
    std::cout << value << '\\n';
}
\`\`\`
Modify elements:  
\`\`\`cpp
for (int& value : values) {
    value *= 2;
}
\`\`\`
Read without copying:  
\`\`\`cpp
for (const int& value : values) {
    std::cout << value << '\\n';
}
\`\`\`
Lambda expressions  
A lambda is an anonymous function object.  
\`\`\`cpp
auto add = [](int a, int b) {
    return a + b;
};

std::cout << add(10, 20) << '\\n';
\`\`\`
Capture list  
\`\`\`cpp
int multiplier = 2;

auto multiply = [multiplier](int value) {
    return value * multiplier;
};
\`\`\`
Capture by reference:  
\`\`\`cpp
int count = 0;

auto increment = [&count]() {
    count++;
};
\`\`\`
Lambda with std::sort  
\`\`\`cpp
#include <algorithm>
#include <string>
#include <vector>

std::vector<std::string> names = {
    "Ravi", "Sanjay", "Aman"
};

std::sort(names.begin(), names.end(),
          [](const std::string& first,
             const std::string& second) {
              return first.size() < second.size();
          });
\`\`\`
constexpr  
constexpr indicates that a value or function can be evaluated at compile time when given compile-time inputs.  
\`\`\`cpp
constexpr int square(int value) {
    return value * value;
}

constexpr int result = square(5);
\`\`\`
enum class  
Prefer scoped enumerations:  
\`\`\`cpp
enum class Role {
    Student,
    Mentor,
    Admin
};
\`\`\`
Usage:  
\`\`\`cpp
Role role = Role::Student;
\`\`\`
Unlike old-style enums, names do not leak into the surrounding scope and implicit conversion to integers is more restricted.  
std::optional  
Represents a value that may or may not exist.  
\`\`\`cpp
#include <optional>
#include <string>

std::optional<std::string> find_user(int id) {
    if (id == 101) {
        return "Sanjay";
    }

    return std::nullopt;
}
std::variant
\`\`\`
Represents one value from a fixed set of types.  
\`\`\`cpp
#include <string>
#include <variant>

std::variant<int, std::string> value;

value = 42;
value = std::string("CodeStudio");
std::string_view
\`\`\`
A non-owning view over character data.  
\`\`\`cpp
#include <string_view>

void print_title(std::string_view title) {
    std::cout << title << '\\n';
}
\`\`\`
Use carefully: std::string_view does not own the underlying text, so it must not outlive the source string data.  `,
    },
    {
      number: 16,
      title: "Concurrency basics",
      summary: "Concurrency basics",
      content: `C++ provides standard threading tools.  
\`\`\`cpp
#include <iostream>
#include <thread>

void greet() {
    std::cout << "Hello from worker thread\\n";
}

int main() {
    std::thread worker(greet);

    worker.join();
}
\`\`\`
Important concepts  
Concept  
Meaning  
Thread  
Independent flow of execution within a process  
Race condition  
Program result depends on uncontrolled timing between threads  
Mutex  
Mutual exclusion lock  
Deadlock  
Threads wait forever for each other’s resources  
std::lock_guard  
RAII wrapper that locks/unlocks a mutex automatically  
Atomic  
Type providing indivisible operations for certain use cases  
join()  
Wait for a thread to finish  
detach()  
Let a thread run independently; must be used very carefully  

Mutex example  
\`\`\`cpp
#include <iostream>
#include <mutex>
#include <thread>

std::mutex counter_mutex;
int counter = 0;

void increment() {
    std::lock_guard<std::mutex> lock(counter_mutex);
    counter++;
}

int main() {
    std::thread first(increment);
    std::thread second(increment);

    first.join();
    second.join();

    std::cout << counter << '\\n';
}
std::lock_guard follows RAII: it locks the mutex at construction and unlocks it automatically when it goes out of scope.
\`\`\`
Do not make C++ multithreading your first TechDepth priority for fresher students. Cover the concepts and examples, then create a separate advanced “C++ Concurrency” module later.  `,
    },
  ],
  questions: [
    {
      number: 1,
      question: "What is C++ and how is it different from C?",
      answer: `C++ is a compiled, multi-paradigm programming language that supports procedural programming, object-oriented programming, generic programming through templates, and modern resource management through RAII.  
C++ extends C-style programming with features such as:  
Classes and objects.  
Encapsulation, inheritance, abstraction, and polymorphism.  
Function and operator overloading.  
Templates.  
Exception handling.  
References.  
STL containers and algorithms.  
Smart pointers.  
Move semantics.  
Concurrency support.  
Interview-ready answer:  
C++ is a high-performance, statically typed language that supports both low-level memory control and high-level abstractions. Compared with C, it adds object-oriented programming, templates, the standard library, exception handling, RAII, and modern memory-management features such as smart pointers.  `,
    },
    {
      number: 2,
      question: "What are the four pillars of OOP?",
      answer: `The four pillars are:  
Pillar  
Meaning  
Encapsulation  
Bundling data and methods together while protecting internal state  
Abstraction  
Exposing only essential behavior while hiding implementation details  
Inheritance  
Reusing and extending behavior from a base class  
Polymorphism  
Using a common interface with different implementations  

Example:  
\`\`\`cpp
class Shape {
\`\`\`
public:  
    virtual double area() const = 0;  
    virtual ~Shape() = default;  
};  
Abstraction: Shape exposes the concept of area.  
Polymorphism: Circle and Rectangle can implement area() differently.  
Encapsulation: Each class manages its own internal data.  
Inheritance: Derived classes inherit from Shape.  `,
    },
    {
      number: 3,
      question: "What is the difference between a class and an object?",
      answer: `A class is a blueprint or user-defined type. An object is an instance of that class.  
\`\`\`cpp
class Student {
\`\`\`
public:  
    std::string name;  
    int roll_number;  
};  

Student student;  
Here:  
Student is a class.  
student is an object.  
A class defines what data and behavior objects will have. Each object has its own state.  `,
    },
    {
      number: 4,
      question: "What is the difference between class and struct in C++?",
      answer: `The main language-level difference is default access:  
\`\`\`cpp
struct User {
    int id; // public by default
};
\`\`\`
\`\`\`cpp
class User {
    int id; // private by default
};
\`\`\`
Also:  
A struct inherits publicly by default.  
A class inherits privately by default.  
In practice:  
Use struct for simple data objects.  
Use class for encapsulated types with behavior and invariants.  `,
    },
    {
      number: 5,
      question: "What is a constructor?",
      answer: `A constructor is a special member function that runs automatically when an object is created. It initializes the object.  
\`\`\`cpp
class Student {
\`\`\`
private:  
    std::string name;  

public:  
    explicit Student(const std::string& name)  
        : name(name) {  
    }  
};  
\`\`\`cpp
Student student("Sanjay");
\`\`\`
Constructors:  
Have the same name as the class.  
Have no return type.  
Can be overloaded.  
Can use member initializer lists.  
Can be default, parameterized, copy, or move constructors.  `,
    },
    {
      number: 6,
      question: "Why should member initializer lists be preferred?",
      answer: `A member initializer list initializes members directly before the constructor body executes.  
\`\`\`cpp
class Student {
\`\`\`
private:  
    std::string name;  
    const int id;  

public:  
    Student(const std::string& name, int id)  
        : name(name), id(id) {  
    }  
};  
Benefits:  
Required for const members.  
Required for reference members.  
Required when a member has no default constructor.  
More efficient for class-type members because it avoids default construction followed by assignment.  
Used to initialize base classes.  `,
    },
    {
      number: 7,
      question: "What is a destructor?",
      answer: `A destructor is a special member function that runs automatically when an object is destroyed.  
\`\`\`cpp
class FileLogger {
\`\`\`
public:  
    ~FileLogger() {  
        // Release owned resource if necessary  
    }  
};  
Properties:  
Named ~ClassName().  
Has no return type.  
Takes no parameters.  
Cannot be overloaded.  
Is useful for RAII cleanup.  
In modern C++, avoid manually releasing raw resources whenever possible. Use RAII types such as std::vector, std::string, smart pointers, and file streams.  `,
    },
    {
      number: 8,
      question: "What is the difference between constructor and destructor?",
      answer: `Constructor  
Destructor  
Initializes object  
Cleans up object  
Runs when object is created  
Runs when object is destroyed  
Can be overloaded  
Cannot be overloaded  
Can take parameters  
Takes no parameters  
Class can have several constructors  
Class has one destructor  
No ~ prefix  
Uses ~ClassName() syntax  `,
    },
    {
      number: 9,
      question: "What is encapsulation?",
      answer: `Encapsulation means combining data and methods in a class and restricting direct access to internal data.  
\`\`\`cpp
class BankAccount {
\`\`\`
private:  
    double balance;  

public:  
    explicit BankAccount(double initial_balance)  
        : balance(initial_balance) {  
    }  

    void deposit(double amount) {  
        if (amount > 0) {  
            balance += amount;  
        }  
    }  

    double get_balance() const {  
        return balance;  
    }  
};  
The balance field is private. External code cannot modify it directly, so the class can enforce rules such as “balance cannot be negative.”  `,
    },
    {
      number: 10,
      question: "What is abstraction?",
      answer: `Abstraction means exposing what an object can do while hiding unnecessary implementation details.  
\`\`\`cpp
class PaymentProcessor {
\`\`\`
public:  
    virtual bool process(double amount) = 0;  
    virtual ~PaymentProcessor() = default;  
};  
Code using PaymentProcessor only needs to know that it can call process(). It does not need to know how card processing, UPI processing, logging, retries, or validation are implemented internally.  
Abstraction is commonly implemented using private members, public methods, and abstract classes.  `,
    },
    {
      number: 11,
      question: "What is inheritance?",
      answer: `Inheritance lets one class reuse and extend another class.  
\`\`\`cpp
class Person {
\`\`\`
public:  
    void introduce() const {  
        std::cout << "I am a person\\n";  
    }  
};  

class Student : public Person {  
public:  
    void study() const {  
        std::cout << "I am studying\\n";  
    }  
};  
Student inherits introduce() from Person and adds study().  
Public inheritance should represent an “is-a” relationship:  
\`\`\`text
Student is a Person
Car is a Vehicle
Manager is an Employee
\`\`\``,
    },
    {
      number: 12,
      question: "What is the difference between public, protected, and private inheritance?",
      answer: `Inheritance mode  
Public members of base become  
Protected members of base become  
public inheritance  
Public  
Protected  
protected inheritance  
Protected  
Protected  
private inheritance  
Private  
Private  

For normal object-oriented “is-a” relationships, use public inheritance:  
\`\`\`cpp
class Student : public Person {
};
\`\`\`
Private inheritance is more like “implemented in terms of” rather than “is-a,” and composition is frequently a clearer alternative.  `,
    },
    {
      number: 13,
      question: "What is polymorphism?",
      answer: `Polymorphism allows the same interface to produce different behavior depending on the object.  
Compile-time polymorphism  
Resolved by the compiler:  
Function overloading.  
Operator overloading.  
Templates.  
Runtime polymorphism  
Resolved at runtime through virtual functions:  
\`\`\`cpp
class Shape {
\`\`\`
public:  
    virtual void draw() const {  
        std::cout << "Generic shape\\n";  
    }  

    virtual ~Shape() = default;  
};  

class Circle : public Shape {  
public:  
    void draw() const override {  
        std::cout << "Circle\\n";  
    }  
};  
\`\`\`cpp
Shape& shape = circle;
shape.draw(); // Calls Circle::draw()
\`\`\``,
    },
    {
      number: 14,
      question: "What is the difference between function overloading and function overriding?",
      answer: `Function overloading  
Function overriding  
Same function name, different parameters  
Derived class redefines base-class virtual function  
Usually in same scope/class  
Requires inheritance  
Compile-time polymorphism  
Runtime polymorphism  
Return type alone cannot differ  
Function signature must match compatible base virtual function  
No virtual required  
Base function should be virtual  

Example of overloading:  
\`\`\`cpp
void print(int value);
void print(double value);
\`\`\`
Example of overriding:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    virtual void display() const;  
};  

class Derived : public Base {  
public:  
    void display() const override;  
};  `,
    },
    {
      number: 15,
      question: "What is a virtual function?",
      answer: `A virtual function is a base-class member function declared with virtual. It enables runtime polymorphism when called through a base pointer or reference.  
\`\`\`cpp
class Animal {
\`\`\`
public:  
    virtual void sound() const {  
        std::cout << "Generic sound\\n";  
    }  

    virtual ~Animal() = default;  
};  

class Dog : public Animal {  
public:  
    void sound() const override {  
        std::cout << "Bark\\n";  
    }  
};  
\`\`\`cpp
Dog dog;
Animal& animal = dog;
\`\`\`

animal.sound(); // Bark  
The call is resolved based on the actual object type (Dog), not only the reference type (Animal).  `,
    },
    {
      number: 16,
      question: "What is a pure virtual function and abstract class?",
      answer: `A pure virtual function is declared with = 0.  
\`\`\`cpp
class Shape {
\`\`\`
public:  
    virtual double area() const = 0;  
    virtual ~Shape() = default;  
};  
A class with at least one pure virtual function is called an abstract class.  
You cannot instantiate it directly:  
\`\`\`cpp
/* Shape shape; // Invalid */
\`\`\`
Derived classes must implement the pure virtual function to become concrete.  
\`\`\`cpp
class Circle : public Shape {
\`\`\`
private:  
    double radius;  

public:  
    explicit Circle(double radius)  
        : radius(radius) {  
    }  

    double area() const override {  
        return 3.14159 * radius * radius;  
    }  
};  `,
    },
    {
      number: 17,
      question: "Why should a base class have a virtual destructor?",
      answer: `If you delete a derived object through a base-class pointer, the base class needs a virtual destructor for correct polymorphic cleanup.  
Incorrect design:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    ~Base() = default;  
};  

class Derived : public Base {  
public:  
    ~Derived() {  
        // Release derived resource  
    }  
};  

Base* object = new Derived();  
delete object; // Problem: derived destructor may not run correctly  
Correct:  
\`\`\`cpp
class Base {
\`\`\`
public:  
    virtual ~Base() = default;  
};  
Rule of thumb:  
If a class has any virtual function or is intended to be used polymorphically, give it a virtual destructor.  `,
    },
    {
      number: 18,
      question: "What is object slicing?",
      answer: `Object slicing occurs when a derived object is copied into a base object by value, discarding its derived-specific part.  
\`\`\`cpp
class Animal {
\`\`\`
public:  
    virtual void sound() const {  
        std::cout << "Animal\\n";  
    }  
};  

class Dog : public Animal {  
public:  
    void sound() const override {  
        std::cout << "Bark\\n";  
    }  
};  

void make_sound(Animal animal) {  
    animal.sound();  
}  
\`\`\`cpp
Dog dog;
\`\`\`
make_sound(dog); // The Dog part is sliced away  
Correct:  
\`\`\`cpp
void make_sound(const Animal& animal) {
    animal.sound();
}
\`\`\`
Use references or pointers for polymorphic objects.  `,
    },
    {
      number: 19,
      question: "What is a friend function?",
      answer: `A friend function is not a class member but can access that class’s private and protected members.  
\`\`\`cpp
class Box {
\`\`\`
private:  
    int width;  

public:  
    explicit Box(int width)  
        : width(width) {  
    }  

    friend void print_width(const Box& box);  
};  

void print_width(const Box& box) {  
    std::cout << box.width << '\\n';  
}  
Use friend functions carefully because they bypass encapsulation. They are useful for operator overloading and tightly coupled helper operations, but public member functions are often preferable.  `,
    },
    {
      number: 20,
      question: "What is the this pointer?",
      answer: `this is an implicit pointer available inside non-static member functions. It points to the current object.  
\`\`\`cpp
class User {
\`\`\`
private:  
    std::string name;  

public:  
    User(const std::string& name)  
        : name(name) {  
    }  

    void print() const {  
        std::cout << this->name << '\\n';  
    }  
};  
this is unavailable in static member functions because static functions are not associated with a specific object.  `,
    },
    {
      number: 21,
      question: "What is the difference between a pointer and a reference?",
      answer: `Pointer  
Reference  
Stores an address  
Alias to an existing object  
Can be nullptr  
Normally must refer to a valid object  
Can be reseated  
Cannot normally be reseated  
Requires dereference using *  
Used like the original variable  
Can use pointer arithmetic  
No reference arithmetic  
Can represent optional access  
Usually represents required access  

Example:  
\`\`\`cpp
int value = 10;

int* pointer = &value;
int& reference = value;

*pointer = 20;
reference = 30;
\`\`\`
Both modify value.  `,
    },
    {
      number: 22,
      question: "What is pass by value, pass by reference, and pass by pointer?",
      answer: `Pass by value  
\`\`\`cpp
void increment(int value) {
    value++;
}
\`\`\`
Copies the argument. Original does not change.  
Pass by reference  
\`\`\`cpp
void increment(int& value) {
    value++;
}
\`\`\`
Modifies the original object.  
Pass by pointer  
\`\`\`cpp
void increment(int* value) {
    if (value != nullptr) {
        (*value)++;
    }
}
\`\`\`
Modifies the original object through an address and can represent “no object” with nullptr.  
Use const T& for large read-only arguments.  
\`\`\`cpp
void print_user(const User& user);
\`\`\``,
    },
    {
      number: 23,
      question: "What is dynamic memory allocation in C++?",
      answer: `Dynamic memory allocation creates objects during runtime on free store memory, commonly called the heap.  
\`\`\`cpp
int* value = new int(42);

delete value;
value = nullptr;
\`\`\`
For arrays:  
\`\`\`cpp
int* values = new int[10];

delete[] values;
values = nullptr;
\`\`\`
However, modern C++ prefers standard containers and smart pointers over manual new and delete.  
\`\`\`cpp
auto value = std::make_unique<int>(42);
std::vector<int> values(10);
\`\`\`
These use RAII and reduce memory-management errors.  `,
    },
    {
      number: 24,
      question: "What is the difference between new/delete and malloc/free?",
      answer: `new / delete  
malloc / free  
C++ operators  
C library functions  
new constructs objects  
malloc allocates raw bytes  
delete destroys objects  
free releases raw allocated block  
Type-aware  
Returns void* in C and raw untyped storage conceptually  
Calls constructors/destructors  
Does not call constructors/destructors  
Throws std::bad_alloc by default on failure  
Returns NULL on allocation failure  

Example:  
\`\`\`cpp
Student* student = new Student("Sanjay", 101);
delete student;
\`\`\`
new calls the constructor and delete calls the destructor.  
Do not mix them:  
\`\`\`cpp
/* int* p = new int;
\`\`\`
free(p);       // Wrong */  

/* int* q = static_cast<int*>(malloc(sizeof(int)));  
delete q;      // Wrong */  `,
    },
    {
      number: 25,
      question: "What are smart pointers?",
      answer: `Smart pointers are RAII objects that manage dynamically allocated memory automatically.  
Main types:  
Smart pointer  
Ownership model  
std::unique_ptr<T>  
Exclusive ownership  
std::shared_ptr<T>  
Shared ownership  
std::weak_ptr<T>  
Non-owning observer of shared_ptr object  

Example:  
\`\`\`cpp
auto user = std::make_unique<User>();
\`\`\`
When user goes out of scope, the User object is automatically deleted.  
The Core Guidelines recommend using smart pointers to express ownership: unique_ptr for exclusive ownership and shared_ptr only for genuine shared ownership.isocpp.github  `,
    },
    {
      number: 26,
      question: "What is the difference between unique_ptr, shared_ptr, and weak_ptr?",
      answer: `Type  
Ownership  
Key behavior  
unique_ptr  
One owner  
Move-only; automatically deletes resource  
shared_ptr  
Multiple owners  
Reference-counted; deletes when final owner disappears  
weak_ptr  
No ownership  
Observes shared_ptr object without increasing ownership count  

Use unique_ptr as the default when one object owns another.  
Use shared_ptr only where separate components truly need shared lifetime ownership.  
Use weak_ptr to avoid cycles such as parent and child holding shared_ptr to each other.  `,
    },
    {
      number: 27,
      question: "What is shallow copy and deep copy?",
      answer: `A shallow copy duplicates member values directly. If a member is a raw pointer, both objects may point to the same allocation.  
\`\`\`cpp
class Bad {
\`\`\`
public:  
    int* data;  

    Bad(int value)  
        : data(new int(value)) {  
    }  
};  
Copying Bad with the default copy constructor copies the pointer address, not a separate integer allocation.  
A deep copy allocates a new resource and copies the underlying content.  
\`\`\`cpp
class Good {
\`\`\`
private:  
    int* data;  

public:  
    explicit Good(int value)  
        : data(new int(value)) {  
    }  

    Good(const Good& other)  
        : data(new int(*other.data)) {  
    }  

    ~Good() {  
        delete data;  
    }  
};  
In modern C++, prefer std::vector, std::string, or smart pointers so manual deep-copy code is usually unnecessary.  `,
    },
    {
      number: 28,
      question: "What is a copy constructor?",
      answer: `A copy constructor initializes a new object from an existing object.  
\`\`\`cpp
class User {
\`\`\`
public:  
    User(const User& other)  
        : name(other.name) {  
    }  

private:  
    std::string name;  
};  
It can be called when:  
\`\`\`cpp
User second = first;
\`\`\`
or when objects are passed or returned by value, though compiler optimizations such as copy elision may avoid actual copying in many cases.  `,
    },
    {
      number: 29,
      question: "What is the difference between a copy constructor and copy assignment operator?",
      answer: `Copy constructor  
Copy assignment operator  
Creates a new object  
Assigns into an existing object  
ClassName(const ClassName&)  
ClassName& operator=(const ClassName&)  
Runs during initialization  
Runs after object already exists  

\`\`\`cpp
User first("Sanjay");

User second = first; // Copy constructor

User third("Aman");
third = first; // Copy assignment operator
\`\`\``,
    },
    {
      number: 30,
      question: "What is move semantics?",
      answer: `Move semantics allow a resource to be transferred rather than copied.  
\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
\`\`\`
Instead of copying the internal character buffer, second may take ownership of it.  
Move semantics are especially valuable for objects that manage large memory buffers, files, sockets, containers, and other resources. C++ uses move semantics broadly in standard containers and algorithms to reduce unnecessary copying.cppreference  `,
    },
    {
      number: 31,
      question: "What does std::move() do?",
      answer: `std::move() does not physically move an object by itself. It casts an expression into an rvalue reference, making move constructor or move assignment overloads eligible.  
\`\`\`cpp
std::string first = "CodeStudio";
std::string second = std::move(first);
\`\`\`
After moving:  
second receives the resource when possible.  
first remains valid.  
The value inside first is valid but unspecified.  
Do not assume that first is empty, though many standard-library implementations leave moved-from strings empty.  `,
    },
    {
      number: 32,
      question: "Explain Rule of Three, Rule of Five, and Rule of Zero.",
      answer: `Rule of Three  
If a class manually manages a resource and defines one of:  
Destructor.  
Copy constructor.  
Copy assignment operator.  
It likely needs all three.  
Rule of Five  
With C++11 move semantics, resource-owning classes may need:  
Destructor.  
Copy constructor.  
Copy assignment operator.  
Move constructor.  
Move assignment operator.  
Rule of Zero  
Prefer designing classes with RAII members such as std::vector, std::string, and smart pointers so that the compiler-generated special member functions are correct.  
Rule of Zero is usually the preferred modern design because it avoids manual resource-management mistakes.cppreference  `,
    },
    {
      number: 33,
      question: "What is RAII?",
      answer: `RAII stands for Resource Acquisition Is Initialization.  
It is a C++ technique where a resource’s lifetime is tied to an object’s lifetime:  
Resource acquired in constructor.  
Resource released in destructor.  
Scope automatically controls cleanup.  
Examples of RAII types:  
std::vector manages dynamic array memory.  
std::string manages character storage.  
std::unique_ptr manages a heap object.  
std::lock_guard manages a mutex lock.  
std::ofstream manages a file handle.  
RAII ensures cleanup even if a function exits early or throws an exception.cppreference+1  `,
    },
    {
      number: 34,
      question: "What is STL?",
      answer: `STL commonly refers to the C++ Standard Template Library facilities used for generic programming.  
Its major components are:  
Containers.  
Iterators.  
Algorithms.  
Function objects.  
Utilities.  
Examples:  
\`\`\`cpp
std::vector<int> values;
std::unordered_map<std::string, int> scores;
std::sort(values.begin(), values.end());
\`\`\`
The standard library uses templates, which allow these components to work with many types while preserving compile-time type checking.  `,
    },
    {
      number: 35,
      question: "What is the difference between vector and array?",
      answer: `C-style array  
std::vector  
Fixed size  
Dynamic size  
Manual size handling  
Knows its own size  
Limited functionality  
Rich member functions  
No bounds checking with []  
at() provides checked access  
Raw memory behavior  
RAII-managed memory  
Cannot easily resize  
Can grow and shrink  

\`\`\`cpp
int values[3] = {1, 2, 3};
\`\`\`
\`\`\`cpp
std::vector<int> values = {1, 2, 3};
values.push_back(4);
\`\`\`
For most modern C++ code, use std::vector instead of manual dynamic arrays.  `,
    },
    {
      number: 36,
      question: "What is the difference between map and unordered_map?",
      answer: `map  
unordered_map  
Usually balanced tree-based  
Hash table-based  
Keys kept sorted  
No sorted order  
Lookup average/worst O(log⁡n)O(\\log n)O(logn)  
Average O(1)O(1)O(1), worst O(n)O(n)O(n)  
Supports ordered traversal and range queries  
Best for fast average key lookup  
Uses comparison ordering  
Uses hash function and equality  

Use map when sorted order, lower_bound, ordered iteration, or predictable logarithmic behavior matters.  
Use unordered_map when fast average lookup is the main requirement and order does not matter.  `,
    },
    {
      number: 37,
      question: "What is the difference between set and unordered_set?",
      answer: `set  
unordered_set  
Stores sorted unique elements  
Stores unique elements in no guaranteed order  
Usually tree-based  
Hash-table based  
O(log⁡n)O(\\log n)O(logn) lookup/insertion/deletion  
Average O(1)O(1)O(1), worst O(n)O(n)O(n)  
Supports ordered range operations  
Optimized for average membership checks  `,
    },
    {
      number: 38,
      question: "What are iterators?",
      answer: `Iterators are objects that provide a generalized way to access and traverse elements in containers.  
\`\`\`cpp
std::vector<int> values = {10, 20, 30};

for (auto it = values.begin(); it != values.end(); ++it) {
    std::cout << *it << '\\n';
}
\`\`\`
Iterators are used with standard algorithms:  
\`\`\`cpp
std::sort(values.begin(), values.end());
\`\`\`
Different containers support different iterator capabilities. For example, vectors offer random-access iterators, while linked lists do not support direct indexed traversal.  `,
    },
    {
      number: 39,
      question: "What is a template?",
      answer: `A template is a blueprint for generating generic functions or classes for different types.  
\`\`\`cpp
template <typename T>
T maximum(T first, T second) {
    return first > second ? first : second;
}
\`\`\`
\`\`\`cpp
maximum(10, 20);
maximum(4.5, 2.3);
\`\`\`
Templates support generic programming and power standard-library types such as std::vector<T>, std::map<Key, Value>, and std::unique_ptr<T>.  `,
    },
    {
      number: 40,
      question: "What is exception handling in C++?",
      answer: `Exception handling lets a program signal and handle exceptional errors separately from normal control flow.  
\`\`\`cpp
try {
    if (denominator == 0) {
        throw std::invalid_argument("Division by zero");
    }
} catch (const std::exception& error) {
    std::cerr << error.what() << '\\n';
}
\`\`\`
Best practices:  
Throw by value.  
Catch by const reference.  
Use standard exception classes when possible.  
Use RAII so all resources are released correctly during stack unwinding.  
Do not use exceptions for common expected conditions such as normal loop termination.  `,
    },
    {
      number: 41,
      question: "What is the difference between nullptr, NULL, and 0?",
      answer: `nullptr  
Modern C++ null pointer literal.  
\`\`\`cpp
int* ptr = nullptr;
\`\`\`
NULL  
A legacy macro, historically often defined as 0 or a null pointer constant.  
0  
An integer literal that can also be used as a null pointer constant in older C++ code.  
Prefer nullptr because it is type-safe and avoids overload ambiguity.  
\`\`\`cpp
void process(int);
void process(int*);

process(nullptr); // Calls process(int*)
\`\`\``,
    },
    {
      number: 42,
      question: "What is a lambda expression?",
      answer: `A lambda is an anonymous function object.  
\`\`\`cpp
auto square = [](int value) {
    return value * value;
};
\`\`\`
Lambdas are useful for:  
Custom sorting.  
Callbacks.  
Event handlers.  
Algorithm predicates.  
Local one-time operations.  
Example:  
\`\`\`cpp
std::sort(values.begin(), values.end(),
          [](int a, int b) {
              return a > b;
          });
\`\`\`
The capture list controls access to variables from the enclosing scope:  
\`\`\`cpp
int multiplier = 2;

auto multiply = [multiplier](int value) {
    return value * multiplier;
};
\`\`\``,
    },
    {
      number: 43,
      question: "What is const correctness?",
      answer: `Const correctness means using const to express and enforce whether an object or function is allowed to modify data.  
\`\`\`cpp
class Student {
\`\`\`
public:  
    std::string get_name() const {  
        return name;  
    }  

private:  
    std::string name;  
};  
The const after a member function means it does not modify the observable state of the object.  
For parameters:  
\`\`\`cpp
void print(const std::string& text);
\`\`\`
This avoids copying and prevents modification.  
Const correctness improves API clarity, catches mistakes at compile time, and allows functions to work with const objects.  `,
    },
    {
      number: 44,
      question: "What is undefined behavior in C++?",
      answer: `Undefined behavior occurs when code violates a rule for which the C++ standard provides no required result.  
Examples:  
Dereferencing a null pointer.  
Accessing an array out of bounds.  
Using an object after it is deleted.  
Signed integer overflow.  
Data races.  
Returning a reference or pointer to a local object.  
Deleting a derived object through a base pointer without an appropriate virtual destructor.  
Undefined behavior is dangerous because the compiler may optimize under the assumption that undefined behavior does not occur. A program may seem to work in one build and fail in another.cppreference  `,
    },
    {
      number: 45,
      question: "How should you explain C++ on your resume in an interview?",
      answer: `Avoid saying only:  
“I know C++.”  
A better answer:  
“I use C++ primarily for DSA and object-oriented programming. I understand classes, constructors, destructors, encapsulation, inheritance, polymorphism, virtual functions, abstract classes, pointers and references, STL containers and algorithms, templates, and modern C++ concepts such as smart pointers, RAII, and move semantics. I also understand common issues such as object slicing, memory leaks, dangling pointers, and shallow versus deep copying.”  
If you have a project:  
“I built a C++ library management system using classes for books and users, encapsulation for data validation, STL containers for record management, file handling for persistence, and exception handling for invalid input.”  
That answer is stronger because it connects concepts, tools, implementation decisions, and real project usage.  `,
    },
  ],
};
