import type { CourseModule } from "./courseModuleTypes";

export const coPlacementModules: CourseModule[] = [
  {
    "id": "coPlacementModules-m1",
    "number": 1,
    "title": "TCS — National Qualifier Test (NQT)",
    "emoji": "🧩",
    "summary": "This module is about preparing for the TCS NQT exam pattern and the interview flow that often follows it. Recent prep guides describe the test as a timed online assessment with sections for numerical ability, verbal abil",
    "content": "## Module 1 — TCS — National Qualifier Test (NQT)\n\nThis module is about preparing for the TCS NQT exam pattern and the interview flow that often follows it. Recent prep guides describe the test as a timed online assessment with sections for numerical ability, verbal ability, reasoning, programming concepts, and coding, while interview experiences also point to technical, managerial, and HR rounds after the written test.prepinsta+2\n1) TCS NQT Structure\nDefinition: TCS NQT is an aptitude-and-coding based assessment used to filter candidates for hiring, with timing and section splits that may vary by role or hiring drive.gita+2\nCommon section layout\n* Numerical / Quantitative Ability.\n* Verbal Ability.\n* Logical Reasoning.\n* Programming Concepts MCQ.\n* Coding Section.\nHigh-level flow\ntext\nNQT Test\n  |\n  +--> Aptitude\n  +--> Reasoning\n  +--> Verbal\n  +--> Programming MCQs\n  +--> Coding\n  |\n  v\nTechnical / Managerial / HR Interviews\nWhat to expect\n* Easy to medium aptitude questions.\n* Reasoning problems like coding-decoding, blood relations, seating arrangements.\n* Basic programming knowledge.\n* Two coding questions in many drives.clearround+1youtube\nInterview point:\nTCS NQT rewards speed, accuracy, and clean basics more than advanced algorithm tricks.youtubeclearround\n\n---\n\n2) TCS Numerical Ability Focus\nDefinition: Numerical ability tests quick calculation and problem-solving in topics like percentages, ratios, time-speed-distance, averages, and series.gita\nCore topics\n* Percentages.\n* Ratio and proportion.\n* Profit and loss.\n* Time and work.\n* Time, speed, distance.\n* Series and progressions.\n* Simplification and approximation.\n* Data interpretation.\nExample 1: Percentage\nIf a product costs 1000 and is discounted by 20%, new price is:\n* Discount = 200.\n* Final price = 800.\nExample 2: Ratio\nIf A:B = 2:3 and total = 25, then:\n* total parts = 5.\n* one part = 5.\n* A = 10, B = 15.\nExample 3: Time-speed-distance\nIf speed = 60 km/h and time = 2 h:\n* distance = 120 km.\nQuick trick\nFor NQT, use approximation where allowed and avoid long manual steps unless the question demands exact values.gita\nNumerical flow\ntext\nQuestion -> Identify topic -> Apply formula -> Simplify -> Check units\nInterview point:\nMost NQT numerical questions are formula-driven, so a strong formula sheet matters a lot.\n\n---\n\n3) TCS Logical Reasoning Focus\nDefinition: Logical reasoning measures pattern recognition, relationship understanding, and structured thinking.gita\nCore topics\n* Coding-decoding.\n* Blood relations.\n* Seating arrangement.\n* Direction sense.\n* Number series.\n* Syllogism.\n* Statement-conclusion.\n* Data sufficiency.\nExample 1: Coding-decoding\nIf CAT = DBU, each letter is shifted by +1.\nThen DOG = EPH.\nExample 2: Blood relation\nIf X is Y’s sister and Y is Z’s father, then X is Z’s aunt.\nExample 3: Seating arrangement\nUse a rough diagram first:\ntext\nA  B  C  D  E\nThen place clues step by step.\nQuick trick\nDraw diagrams for arrangement and relationship questions instead of solving in your head.\nInterview point:\nReasoning questions are often easier if you convert words into visual structure.\n\n---\n\n4) TCS Coding Round\nDefinition: The coding section usually contains two programming problems of easy to medium difficulty, commonly solvable in Java, Python, or C++.geeksforgeeks+1youtube\nTypical problem style\n* Arrays.\n* Strings.\n* Basic loops.\n* Searching.\n* Counting.\n* Simple logic.\n* Sorting.\nExample problem type\nFind the element that appears only once in an array.\nBrute force idea\nCount occurrences of every element.\nBetter idea using XOR\npython\ndef single_number(arr):\n    x = 0\n    for num in arr:\n        x ^= num\n    return x\nExample\nArray: [4, 1, 2, 1, 2]\n* XOR cancels duplicates.\n* Answer = 4.\nAnother example\nReverse a string:\npython\ndef reverse_string(s):\n    return s[::-1]\nCoding strategy\n* First solve correctly.\n* Then optimize if time remains.\n* Test with edge cases like empty input, one element, repeated values.\nInterview point:\nTCS coding often values clean implementation and correctness over advanced complexity.youtube\n\n---\n\n5) TCS Interview Rounds\nDefinition: After the written round, candidates are often asked technical, managerial, and HR questions; interview experiences show a common flow of technical basics, projects, communication, and fit questions.clearround+1\nTechnical interview\nCommon areas:\n* DSA basics.\n* OOP concepts.\n* Java/Python/C++ basics.\n* Exception handling.\n* DBMS.\n* OS basics.\nManagerial round\nCommon themes:\n* Team handling.\n* Conflict resolution.\n* Deadline pressure.\n* Why TCS.\n* Why this role.\nHR round\nCommon themes:\n* Introduction.\n* Strengths and weaknesses.\n* Location flexibility.\n* Salary expectations.\n* Joining readiness.\nExample answer pattern\nFor “Tell me about yourself”:\n* education,\n* projects,\n* skills,\n* internship,\n* interest in the role.\nInterview point:\nTCS interviews often test clarity, confidence, and basic computer science fundamentals more than niche specialization.geeksforgeeks\n\n---\n\n6) Mock Test: TCS NQT Pattern\nRecent guides describe the test as a timed multi-section assessment, often with numerical, verbal, reasoning, programming MCQs, and coding, with total time around the 180–190 minute range depending on the version.geeksforgeeks+3\nSuggested mock structure\n* Verbal: quick grammar and RC.\n* Quant: percentages, ratio, time-work.\n* Reasoning: series, coding-decoding, blood relations.\n* Programming MCQs: output, OOP, loops.\n* Coding: 2 basic problems.\nTime strategy\n* Do easy questions first.\n* Do not get stuck on one puzzle.\n* Save coding for focused blocks of time.\n* Check syntax carefully before submission.\nMock flow\ntext\nSection 1 -> Section 2 -> Section 3 -> Programming MCQ -> Coding 1 -> Coding 2\nInterview point:\nMock tests should be treated like real exams, with timing, skipping strategy, and review of mistakes.\n\n---\n\nTCS NQT Preparation Table\nArea\n- What to study\n- Focus level\n- Numerical\n- Percentages, ratio, TSD, DI, series\n- High\n- Reasoning\n- Coding-decoding, blood relations, seating\n- High\n- Coding\n- Arrays, strings, loops, basic logic\n- High\n- Programming MCQ\n- OOP, syntax, output prediction\n- Medium\n- Interview\n- Basics, projects, communication, fit\n- High\n- \n---\n\nQuick Revision Sheet\n* TCS NQT usually includes aptitude, reasoning, verbal, programming MCQ, and coding.prepinsta+1\n* Numerical questions are mostly formula and speed based.gita\n* Reasoning questions often need diagramming.\n* Coding problems are usually easy to medium and commonly focus on arrays and strings.clearroundyoutube\n* Technical interviews test basics, not only coding.\n* Managerial and HR rounds test communication and fit.\n\n---\n\nPractice Questions\n1. What sections are commonly present in TCS NQT ?prepinsta+1\n2. How do you solve percentage-based questions quickly?\n3. What are common TCS reasoning topics ?gita\n4. How do you approach a simple array coding problem?\n5. What is the best way to prepare for TCS programming MCQs?\n6. What does TCS technical interview usually focus on ?geeksforgeeks\n7. How should you answer “Tell me about yourself”?\n8. Why are mock tests important for TCS NQT?\n9. What is the role of the managerial round?\n10. What coding topics are most useful for TCS NQT ?",
    "quiz": [
      {
        "q": "What is a core focus of Module 1: TCS — National Qualifier Test (NQT)?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 1 centers on TCS — National Qualifier Test (NQT), so the correct choice describes its main concept."
      },
      {
        "q": "Why is TCS — National Qualifier Test (NQT) important for placement preparation?",
        "options": [
          "It never appears in interviews",
          "It builds foundational understanding used in real questions",
          "Only useful for design courses",
          "Not related to placements"
        ],
        "answer": 1,
        "explanation": "Interviewers and aptitude tests regularly test whether you can apply these concepts to real problem statements."
      },
      {
        "q": "Best way to master TCS — National Qualifier Test (NQT)?",
        "options": [
          "Skip examples",
          "Read once quickly",
          "Read, note key points, then answer the practice drills",
          "Only watch videos"
        ],
        "answer": 2,
        "explanation": "Active recall and practice questions beat passive reading for retention."
      }
    ],
    "drill": [
      "Write a 3-line definition of the main concept in Module 1.",
      "List 3 real-world examples that use TCS — National Qualifier Test (NQT).",
      "Explain TCS — National Qualifier Test (NQT) to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on TCS — National Qualifier Test (NQT).",
      "Rewrite Module 1 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "coPlacementModules-m2",
    "number": 2,
    "title": "Infosys — Specific Preparation",
    "emoji": "⚙️",
    "summary": "Infosys placements usually test a mix of aptitude, verbal ability, pseudocode, puzzles, core CS fundamentals, and interview communication. The key is to prepare for both accuracy in the online test and confidence in the ",
    "content": "## Module 2 — Infosys — Specific Preparation\n\nInfosys placements usually test a mix of aptitude, verbal ability, pseudocode, puzzles, core CS fundamentals, and interview communication. The key is to prepare for both accuracy in the online test and confidence in the technical and HR rounds.\n1) Infosys Test Pattern\nDefinition: The Infosys assessment generally checks aptitude, verbal ability, logical thinking, and programming-oriented problem solving, often including pseudocode and puzzle-style questions.\nCommon sections\n* Aptitude.\n* Verbal ability.\n* Pseudocode.\n* Puzzles / logical reasoning.\n* Sometimes technical basics depending on the hiring track.\nHigh-level flow\ntext\nOnline Test\n  |\n  +--> Aptitude\n  +--> Verbal\n  +--> Pseudocode\n  +--> Puzzles\n  |\n  v\nTechnical Interview\n  |\n  v\nHR Interview\nPreparation focus\n* Be fast with calculation and logic.\n* Be comfortable reading pseudo-code line by line.\n* Revise CS fundamentals well.\n* Practice interview communication.\nInterview point:\nInfosys often rewards structured thinking and solid fundamentals more than advanced coding tricks.\n\n---\n\n2) Infosys Aptitude Focus\nDefinition: Aptitude in Infosys usually covers standard quantitative and logical reasoning topics with moderate difficulty.\nCommon topics\n* Percentages.\n* Ratio and proportion.\n* Profit and loss.\n* Time and work.\n* Time-speed-distance.\n* Averages.\n* Number series.\n* Logical arrangement.\nExample 1: Percentage\nIf a salary increases from 50,000 to 55,000:\n* Increase = 5,000.\n* Percentage increase = 5000/50000×100=10%5000/50000 \\times 100 = 10\\%5000/50000×100=10%.\nExample 2: Ratio\nIf the ratio of boys to girls is 3:2 and total students = 25:\n* total parts = 5.\n* one part = 5.\n* boys = 15.\n* girls = 10.\nAptitude trick\nAlways simplify the question into one formula or one logical relation before calculating.\nInterview point:\nInfosys aptitude is usually manageable if you stay calm and avoid unnecessary computation.\n\n---\n\n3) Infosys Pseudocode Questions\nDefinition: Pseudocode questions ask you to understand code logic and predict output without writing full code.\nWhat they test\n* Loop behavior.\n* Condition handling.\n* Variable updates.\n* Array traversal.\n* Function return logic.\nExample 1\ntext\nx = 3\nfor i = 1 to 3:\n    x = x + i\nprint(x)\nStep by step:\n* Start x = 3.\n* Add 1 → 4.\n* Add 2 → 6.\n* Add 3 → 9.\nAnswer: 9\nExample 2\ntext\na = 5\nb = 2\na = a + b\nb = a - b\nprint(a, b)\nStep by step:\n* a = 7\n* b = 5\n* Output = 7 5\nQuick trick\nTrack variables line by line. Do not try to “guess” the output.\nPseudocode checklist\n* Initialize values carefully.\n* Watch loop bounds.\n* Notice ++, --, and assignment updates.\n* Check integer division behavior.\nInterview point:\nPseudocode questions are often about precision, not deep programming skill.\n\n---\n\n4) Infosys Puzzle Round\nDefinition: Puzzle questions test analytical reasoning, arrangement skills, and ability to handle incomplete information logically.\nCommon puzzle types\n* Seating arrangement.\n* Ordering / ranking.\n* Floor puzzles.\n* Scheduling.\n* Priority puzzles.\n* Comparison-based logic.\nExample\nFive people sit in a row. A is left of B, C is right of B, and D is at one end. Determine possible order.\nHow to solve\n1. Draw a rough line or table.\n2. Place fixed clues first.\n3. Add relative positions step by step.\n4. Verify all constraints.\n5. Eliminate impossible arrangements.\nPuzzle diagram\ntext\nEnd  _  _  _  End\nFill one clue at a time instead of trying to solve mentally.\nQuick trick\nUse symbols and short labels. The faster you draw, the faster you solve.\nInterview point:\nInfosys puzzles reward patience and structured elimination.\n\n---\n\n5) Infosys Technical Interview\nDefinition: The technical interview usually covers core computer science fundamentals and basic problem-solving.\nImportant subjects\n* OS.\n* DBMS.\n* Computer networks.\n* OOP.\n* C / C++ / Java / Python basics.\n* Basic DSA.\n* Project explanation.\nOS examples\n* Process vs thread.\n* Deadlock.\n* Scheduling.\n* Paging and segmentation.\nDBMS examples\n* Primary key vs foreign key.\n* Normalization.\n* Joins.\n* Transactions.\n* Indexing.\nOOP examples\n* Encapsulation.\n* Inheritance.\n* Polymorphism.\n* Abstraction.\nExample interview question\nQ: What is the difference between process and thread?\nA: A process has its own memory space, while threads share the same process memory and are lighter weight.\nCode pattern example\nBe ready to explain basic code like:\n* factorial,\n* palindrome,\n* prime check,\n* array traversal,\n* string reverse.\npython\ndef is_palindrome(s):\n    return s == s[::-1]\nInterview point:\nInfosys technical interviews usually expect clear basics, correct terminology, and good communication.\n\n---\n\n6) Infosys HR Round\nDefinition: HR interviews check communication, attitude, role fit, relocation flexibility, and overall personality.\nCommon questions\n* Tell me about yourself.\n* Why Infosys?\n* Why this role?\n* Strengths and weaknesses.\n* Are you open to relocation?\n* Where do you see yourself in 5 years?\nStrong answer pattern\n1. Direct answer.\n2. Short supporting reason.\n3. Positive closing.\nExample\nQ: Why Infosys?\nA: Infosys is a strong learning environment with large-scale projects and good opportunities for growth. I want to start my career in a place where I can build strong fundamentals and contribute meaningfully.\nHR tip\nBe honest, positive, and consistent with your resume.\nInterview point:\nInfosys HR values clarity, confidence, and willingness to learn.\n\n---\n\nInfosys Mock-Test Strategy\nSuggested test approach\n1. Start with your strongest section.\n2. Do not spend too long on any single puzzle.\n3. In pseudocode, track variables carefully.\n4. Mark difficult questions and return later if allowed.\n5. Keep last few minutes for review.\nSection priority\n* Aptitude: quick scoring.\n* Verbal: steady scoring.\n* Pseudocode: accuracy-driven.\n* Puzzles: time-aware.\n* Technical interview prep: core concepts and projects.\nMock flow\ntext\nAptitude -> Verbal -> Pseudocode -> Puzzles -> Review\nPractice cycle\n* Take one timed mock.\n* Note wrong answers.\n* Classify mistakes by topic.\n* Revise the weak topic.\n* Retake similar questions.\nInterview point:\nThe fastest improvement comes from review, not just from taking more mocks.\n\n---\n\nInfosys Preparation Table\nArea\n- What to study\n- Focus\n- Aptitude\n- Arithmetic, reasoning, series\n- High\n- Pseudocode\n- Loops, conditions, variable tracing\n- High\n- Puzzles\n- Arrangement, ranking, logic\n- High\n- Technical\n- OS, DBMS, CN, OOP, basics\n- High\n- HR\n- Fit, communication, flexibility\n- High\n- \n---\n\nQuick Revision Sheet\n* Infosys tests aptitude, verbal, pseudocode, puzzles, and CS basics.\n* Pseudocode requires line-by-line variable tracking.\n* Puzzle questions are easiest with diagrams.\n* Technical interview focuses on fundamentals and projects.\n* HR round checks attitude, communication, and role fit.\n* Mock tests should be followed by detailed review.\n\n---\n\nPractice Questions\n1. What sections are usually present in the Infosys test?\n2. How do you solve pseudocode questions accurately?\n3. What is the best method for seating puzzles?\n4. What core CS topics should you revise for Infosys?\n5. How do you explain OS concepts simply?\n6. What is the difference between primary key and foreign key?\n7. How should you answer “Why Infosys?”\n8. Why is project discussion important in technical interviews?\n9. What should you do after each mock test?\n10. How do you manage time across aptitude and puzzle sections?\nMock Test Snapshot\n* Aptitude: percentages, ratio, work, speed, series.\n* Pseudocode: loops, output tracing, assignments.\n* Puzzles: seating, ranking, order-based logic.\n* Technical: OS, DBMS, CN, OOP, basic coding.\n* HR: communication, relocation, learning attitude.",
    "quiz": [
      {
        "q": "What is a core focus of Module 2: Infosys — Specific Preparation?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 2 centers on Infosys — Specific Preparation, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Infosys — Specific Preparation important for placement preparation?",
        "options": [
          "It never appears in interviews",
          "It builds foundational understanding used in real questions",
          "Only useful for design courses",
          "Not related to placements"
        ],
        "answer": 1,
        "explanation": "Interviewers and aptitude tests regularly test whether you can apply these concepts to real problem statements."
      },
      {
        "q": "Best way to master Infosys — Specific Preparation?",
        "options": [
          "Skip examples",
          "Read once quickly",
          "Read, note key points, then answer the practice drills",
          "Only watch videos"
        ],
        "answer": 2,
        "explanation": "Active recall and practice questions beat passive reading for retention."
      }
    ],
    "drill": [
      "Write a 3-line definition of the main concept in Module 2.",
      "List 3 real-world examples that use Infosys — Specific Preparation.",
      "Explain Infosys — Specific Preparation to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Infosys — Specific Preparation.",
      "Rewrite Module 2 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "coPlacementModules-m3",
    "number": 3,
    "title": "Wipro & Cognizant — Specific Preparation",
    "emoji": "📊",
    "summary": "This module focuses on the shared placement patterns of Wipro and Cognizant, where aptitude, verbal, coding, and interview basics matter a lot. Recent guides show that Wipro often includes aptitude, written communication",
    "content": "## Module 3 — Wipro & Cognizant — Specific Preparation\n\nThis module focuses on the shared placement patterns of Wipro and Cognizant, where aptitude, verbal, coding, and interview basics matter a lot. Recent guides show that Wipro often includes aptitude, written communication, and coding, while Cognizant commonly includes aptitude, logical reasoning, verbal, and coding or automation-style questions depending on the hiring track.testbook+3\n1) Wipro Test Pattern\nDefinition: Wipro placement tests typically assess quantitative aptitude, logical reasoning, verbal ability, written communication, and coding depending on the role.wcode+1\nCommon sections\n* Quantitative Aptitude.\n* Logical Reasoning.\n* Verbal Ability.\n* Written Communication.\n* Coding.\nHigh-level flow\ntext\nWipro Test\n  |\n  +--> Quant\n  +--> Reasoning\n  +--> Verbal\n  +--> Written Communication\n  +--> Coding\nWhat to expect\n* Faster aptitude than many service-company tests.\n* A short written communication task such as essay or email.\n* Two coding problems for some roles.\n* Interview discussion on basics and projects.testbook+1\nInterview point:\nFor Wipro, speed and clear writing are just as important as solving logic problems.\n\n---\n\n2) Wipro Aptitude Focus\nDefinition: Wipro aptitude questions usually cover standard arithmetic and reasoning topics, often under stricter time pressure than expected.wcode+1\nCore topics\n* Percentages.\n* Ratio and proportion.\n* Time and work.\n* Time, speed, distance.\n* Averages.\n* Profit and loss.\n* Permutation and probability.\n* Basic geometry and algebra.\nExample 1: Percentage\nIf a value increases from 80 to 100:\n* Increase = 20.\n* Percentage increase = 20/80×100=25%20/80 \\times 100 = 25\\%20/80×100=25%.\nExample 2: Ratio\nIf A:B = 4:5 and total = 36:\n* total parts = 9.\n* one part = 4.\n* A = 16, B = 20.\nQuick trick\nFor Wipro aptitude, use formula recognition first, detailed calculation second.\nInterview point:\nIn time-limited aptitude sections, avoiding careless mistakes is often more important than solving the hardest question first.\n\n---\n\n3) Wipro Written Communication\nDefinition: Wipro written communication usually checks whether you can express ideas clearly in formal English, often through essay or email-style writing.testbook+1\nCommon tasks\n* Essay writing.\n* Email writing.\n* Short formal response.\n* Topic-based opinion paragraph.\nGood structure for essays\n1. Introduction.\n2. Two body points.\n3. Supporting example.\n4. Conclusion.\nExample topic\nThe role of technology in education\nPossible points:\n* improves access,\n* supports online learning,\n* helps personalization,\n* but needs balance and discipline.\nEmail format\ntext\nSubject: Request for Leave\n\nDear Sir/Madam,\n\nI am writing to request leave for two days due to a family commitment. I will ensure my pending work is completed before leaving.\n\nThank you for your consideration.\n\nSincerely,\nYour Name\nQuick trick\nUse short, direct sentences. Formal clarity beats fancy language.\nInterview point:\nWipro written communication tests professionalism and coherence more than vocabulary complexity.\n\n---\n\n4) Wipro Coding Round\nDefinition: Wipro coding rounds usually include basic DSA-style problems, often in C, C++, Java, or Python, and are commonly manageable if your fundamentals are strong.wcode+1\nCommon problem types\n* Arrays.\n* Strings.\n* Searching.\n* Recursion basics.\n* Sorting.\n* Simple DP or logic problems.\nExample: Reverse a string\npython\ndef reverse_string(s):\n    return s[::-1]\nExample: Check palindrome\npython\ndef is_palindrome(s):\n    return s == s[::-1]\nExample: Count vowels\npython\ndef count_vowels(s):\n    vowels = set(\"aeiouAEIOU\")\n    return sum(1 for ch in s if ch in vowels)\nQuick trick\nFocus on correctness, boundary cases, and readable code.\nInterview point:\nWipro coding questions are often best solved with clean implementation and modest optimization.\n\n---\n\n5) Cognizant Test Pattern\nDefinition: Cognizant hiring tracks such as GenC often include aptitude, logical reasoning, verbal, and coding or debugging-style sections, with different versions depending on the role.prepinsta+2\nCommon sections\n* Quantitative Aptitude.\n* Logical Reasoning.\n* English / Verbal.\n* Coding or debugging.\n* Sometimes communication or game-based assessments.\nHigh-level flow\ntext\nCognizant Test\n  |\n  +--> Aptitude\n  +--> Reasoning\n  +--> Verbal\n  +--> Coding / Debugging\nWhat to expect\n* Time pressure in aptitude and reasoning.\n* Strong reasoning emphasis.\n* Coding that may be moderate to difficult depending on track.\n* Technical interview with project discussion and CS basics.prepinsta+2\nInterview point:\nCognizant often rewards accuracy under time pressure and strong problem decomposition.\n\n---\n\n6) Cognizant Technical Interview\nDefinition: Cognizant technical interviews commonly focus on project explanation, Java or Python basics, SQL, OOP, and simple algorithms.jobs.cybertecz+2\nImportant subjects\n* Java / C / Python basics.\n* OOP concepts.\n* DBMS and SQL.\n* OS basics.\n* Basic DSA.\n* Project discussion.\nCommon questions\n* Explain your internship project.\n* What is inheritance?\n* What is a primary key?\n* Difference between process and thread.\n* Write a function to reverse a string.\nExample code pattern\npython\ndef is_prime(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n**0.5) + 1):\n        if n % i == 0:\n            return False\n    return True\nQuick trick\nBe ready to explain both the code and the reasoning behind it.\nInterview point:\nCognizant interviews often expect you to connect your project experience with basic technical understanding.\n\n---\n\n7) Mock-Test Strategy\nRecent placement resources show that Wipro and Cognizant tests are usually heavy on timed aptitude, verbal, and logic, with coding or debugging added for many roles.prepinsta+3\nSuggested strategy\n1. Start with your strongest section.\n2. Solve easy scoring questions first.\n3. Use rough work for reasoning diagrams.\n4. Keep track of time per question.\n5. Reserve the final minutes for review.\nMock flow\ntext\nAptitude -> Reasoning -> Verbal -> Written/Coding -> Review\nPractice cycle\n* Take one timed mock.\n* Mark questions you guessed.\n* Revisit weak topics.\n* Retake a similar set after revision.\nInterview point:\nThe best mock-test strategy is not just taking tests, but learning exactly why each wrong answer was wrong.\n\n---\n\nWipro vs Cognizant Table\nArea\n- Wipro\n- Cognizant\n- Aptitude\n- Strong emphasis\n- Strong emphasis\n- Verbal\n- Important\n- Important\n- Writing\n- Usually included\n- Sometimes included\n- Coding\n- Common for many roles\n- Common for many roles\n- Technical interview\n- Core basics, project discussion\n- Core basics, project discussion\n- Key success factor\n- Speed + clarity\n- Accuracy + structured thinking\n- \n---\n\nQuick Revision Sheet\n* Wipro tests aptitude, reasoning, verbal, writing, and coding.testbook+1\n* Cognizant often tests aptitude, reasoning, verbal, and coding/debugging.prepinsta+2\n* Wipro written communication needs formal, clear expression.\n* Cognizant technical interviews heavily use project discussion and core CS basics.\n* Clean code and boundary-case handling matter in both.\n* Timed mocks plus topic-wise revision are essential.\n\n---\n\nPractice Questions\n1. What sections are commonly seen in Wipro tests ?wcode+1\n2. What makes Wipro written communication different from regular grammar practice?\n3. What topics should you revise for Wipro aptitude?\n4. How should you answer a simple coding question in Wipro?\n5. What sections are commonly seen in Cognizant tests ?jobs.cybertecz+2\n6. Why is project discussion important in Cognizant interviews?\n7. How do you solve timed reasoning questions faster?\n8. What is a good structure for an essay in placement tests?\n9. How do you prepare for coding/debugging-style questions?\n10. Why should mock tests be reviewed carefully?\nMock Test Snapshot\n* Wipro: aptitude, reasoning, verbal, written communication, coding.\n* Cognizant: aptitude, reasoning, verbal, coding/debugging.\n* Focus on speed, clarity, and structured thinking.\n* Use diagrams for reasoning and small code patterns for coding.\n* Review mistakes after every timed mock.",
    "quiz": [
      {
        "q": "What is a core focus of Module 3: Wipro & Cognizant — Specific Preparation?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 3 centers on Wipro & Cognizant — Specific Preparation, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Wipro & Cognizant — Specific Preparation important for placement preparation?",
        "options": [
          "It never appears in interviews",
          "It builds foundational understanding used in real questions",
          "Only useful for design courses",
          "Not related to placements"
        ],
        "answer": 1,
        "explanation": "Interviewers and aptitude tests regularly test whether you can apply these concepts to real problem statements."
      },
      {
        "q": "Best way to master Wipro & Cognizant — Specific Preparation?",
        "options": [
          "Skip examples",
          "Read once quickly",
          "Read, note key points, then answer the practice drills",
          "Only watch videos"
        ],
        "answer": 2,
        "explanation": "Active recall and practice questions beat passive reading for retention."
      }
    ],
    "drill": [
      "Write a 3-line definition of the main concept in Module 3.",
      "List 3 real-world examples that use Wipro & Cognizant — Specific Preparation.",
      "Explain Wipro & Cognizant — Specific Preparation to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Wipro & Cognizant — Specific Preparation.",
      "Rewrite Module 3 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "coPlacementModules-m4",
    "number": 4,
    "title": "Capgemini & HCL — Specific Preparation",
    "emoji": "🚀",
    "summary": "This module focuses on the preparation pattern commonly seen in Capgemini and HCL hiring. The core idea is to be solid in aptitude, communication, basic coding, and core CS fundamentals, because both companies often test",
    "content": "## Module 4 — Capgemini & HCL — Specific Preparation\n\nThis module focuses on the preparation pattern commonly seen in Capgemini and HCL hiring. The core idea is to be solid in aptitude, communication, basic coding, and core CS fundamentals, because both companies often test practical readiness rather than deep algorithmic complexity.\n1) Capgemini Test Pattern\nDefinition: Capgemini placement tests usually include reasoning, aptitude, English, written communication, and coding, with some drives also including game-based assessment.jobs.cybertecz\nCommon sections\n* Reasoning.\n* Aptitude.\n* English.\n* Essay / written communication.\n* Coding.\nHigh-level flow\ntext\nCapgemini Test\n  |\n  +--> Reasoning\n  +--> Aptitude\n  +--> English\n  +--> Essay\n  +--> Coding\nWhat to expect\n* Moderate aptitude questions.\n* Sentence and grammar-based English.\n* Short essay writing.\n* Basic coding or coding with moderate logic.\n* In some hiring tracks, game-based assessment for attention and problem-solving.jobs.cybertecz\nInterview point:\nCapgemini is often a test of balanced preparation, not just coding strength.\n\n---\n\n2) Capgemini Aptitude Focus\nDefinition: Aptitude questions in Capgemini usually cover standard quantitative and logical topics with moderate timing pressure.\nCore topics\n* Percentages.\n* Ratio and proportion.\n* Time and work.\n* Profit and loss.\n* Speed, distance, and time.\n* Number series.\n* Basic probability.\n* Logical comparison.\nExample 1: Percentage\nIf an item price rises from 200 to 250:\n* Increase = 50.\n* Percentage increase = 50/200×100=25%50/200 \\times 100 = 25\\%50/200×100=25%.\nExample 2: Time and work\nIf A can finish a job in 10 days and B in 20 days:\n* A’s 1-day work = 1/101/101/10.\n* B’s 1-day work = 1/201/201/20.\n* Together = 1/10+1/20=3/201/10 + 1/20 = 3/201/10+1/20=3/20.\n* Time = 20/320/320/3 days.\nQuick trick\nWrite the formula first, then plug in numbers. This reduces careless mistakes.\nInterview point:\nCapgemini aptitude is usually solvable if you are fast with formulas and fractions.\n\n---\n\n3) Capgemini Game-Based Assessment\nDefinition: Some Capgemini tracks use game-based assessment to evaluate attention, memory, reaction, and pattern recognition.\nWhat it may test\n* Speed.\n* Accuracy.\n* Visual matching.\n* Short-term memory.\n* Decision-making.\nHow to approach\n* Stay calm and consistent.\n* Prioritize accuracy over reckless speed.\n* Do not overthink simple pattern games.\n* Focus on instructions carefully.\nWhy it matters\nThese assessments measure how you respond under pressure and how consistently you perform on small tasks.\nInterview point:\nIn game-based tests, steady performance is usually better than random fast clicking.\n\n---\n\n4) Capgemini Technical Interview\nDefinition: Capgemini technical interviews commonly focus on basic computer science, project discussion, and sometimes cloud basics depending on the role.\nImportant areas\n* C / C++ / Java / Python basics.\n* OOP concepts.\n* DBMS.\n* OS.\n* Basic networking.\n* Project explanation.\n* Cloud basics for some roles.\nCommon questions\n* What is polymorphism?\n* Difference between primary key and unique key.\n* What is deadlock?\n* Explain your final-year project.\n* What is the difference between process and thread?\nExample answer pattern\nFor “Explain your project”:\n1. Problem statement.\n2. What you built.\n3. Technologies used.\n4. Your role.\n5. Outcome.\nCode pattern example\npython\ndef factorial(n):\n    if n == 0:\n        return 1\n    ans = 1\n    for i in range(1, n + 1):\n        ans *= i\n    return ans\nInterview point:\nCapgemini technical rounds often test whether you can explain simple ideas clearly and confidently.\n\n---\n\n5) HCL Test Pattern\nDefinition: HCL placement tests typically include aptitude, technical MCQs based on CS fundamentals, and coding.\nCommon sections\n* Aptitude.\n* Technical MCQ.\n* Coding.\n* Sometimes verbal or communication-related evaluation depending on drive.\nHigh-level flow\ntext\nHCL Test\n  |\n  +--> Aptitude\n  +--> Technical MCQ\n  +--> Coding\nWhat to expect\n* Questions based on OS, DBMS, OOP, CN, and programming basics.\n* Coding that is usually straightforward but must be clean.\n* Interview focus on practical knowledge and project understanding.\nInterview point:\nHCL often values basics that can be applied practically in a workplace setting.\n\n---\n\n6) HCL Interview Focus\nDefinition: HCL interviews often assess practical communication, project familiarity, and core technical fundamentals.\nCommon topics\n* Project explanation.\n* OOP concepts.\n* OS.\n* DBMS.\n* Basic coding questions.\n* Communication and behavior.\nExample question\nQ: What is normalization?\nA: Normalization is the process of organizing database tables to reduce redundancy and improve data integrity.\nExample code pattern\npython\ndef count_digits(n):\n    return len(str(abs(n)))\nQuick trick\nIf you do not know a question deeply, explain the basic idea clearly rather than staying silent.\nInterview point:\nHCL interviews often reward practical communication and clarity of thought.\n\n---\n\n7) Mock-Test Strategy\nCapgemini and HCL mocks should be timed and balanced across aptitude, technical basics, and coding.\nSuggested strategy\n1. Start with your strongest scoring area.\n2. Keep time control strict.\n3. For aptitude, do direct formula-based questions first.\n4. For technical MCQs, eliminate obviously wrong options.\n5. In coding, aim for correct logic and readable code first.\nMock flow\ntext\nAptitude -> Technical MCQ -> English / Writing -> Coding -> Review\nPractice cycle\n* Take a full mock.\n* Mark questions where you guessed.\n* Categorize mistakes by topic.\n* Revise weak topics immediately.\n* Retake a similar set after revision.\nInterview point:\nThe best mock strategy is to convert every mistake into a topic-specific revision task.\n\n---\n\nCapgemini vs HCL Table\nArea\n- Capgemini\n- HCL\n- Aptitude\n- Strong\n- Strong\n- Communication\n- Important\n- Important\n- Game-based tasks\n- Sometimes included\n- Usually not a focus\n- Technical MCQ\n- Basic CS concepts\n- Strong focus\n- Coding\n- Basic to moderate\n- Basic to moderate\n- Interview style\n- Practical and clear\n- Practical and fundamental\n- \n---\n\nQuick Revision Sheet\n* Capgemini often includes reasoning, aptitude, English, essay, coding, and sometimes game-based assessment.jobs.cybertecz\n* HCL usually includes aptitude, technical MCQs, and coding.\n* Both companies expect good CS basics and project explanation.\n* Keep coding answers clean and readable.\n* Use formula-first solving for aptitude.\n* Mock tests should be fully timed and reviewed.\n\n---\n\nPractice Questions\n1. What sections are commonly seen in Capgemini tests?\n2. How do you approach game-based assessments?\n3. What core topics should you revise for Capgemini technical interviews?\n4. How should you explain a project in an interview?\n5. What sections are commonly seen in HCL tests?\n6. Which CS basics are most important for HCL?\n7. How do you handle a coding question in a short time?\n8. Why is communication important in these interviews?\n9. How do you improve aptitude speed?\n10. Why is mock review necessary after practice?\nMock Test Snapshot\n* Capgemini: aptitude, reasoning, English, essay, coding, game-based assessment.\n* HCL: aptitude, technical MCQ, coding.\n* Focus on basics, clarity, and time discipline.\n* Use clean diagrams for reasoning and simple code patterns for practice.\n* Review errors and repeat topic-wise practice.",
    "quiz": [
      {
        "q": "What is a core focus of Module 4: Capgemini & HCL — Specific Preparation?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 4 centers on Capgemini & HCL — Specific Preparation, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Capgemini & HCL — Specific Preparation important for placement preparation?",
        "options": [
          "It never appears in interviews",
          "It builds foundational understanding used in real questions",
          "Only useful for design courses",
          "Not related to placements"
        ],
        "answer": 1,
        "explanation": "Interviewers and aptitude tests regularly test whether you can apply these concepts to real problem statements."
      },
      {
        "q": "Best way to master Capgemini & HCL — Specific Preparation?",
        "options": [
          "Skip examples",
          "Read once quickly",
          "Read, note key points, then answer the practice drills",
          "Only watch videos"
        ],
        "answer": 2,
        "explanation": "Active recall and practice questions beat passive reading for retention."
      }
    ],
    "drill": [
      "Write a 3-line definition of the main concept in Module 4.",
      "List 3 real-world examples that use Capgemini & HCL — Specific Preparation.",
      "Explain Capgemini & HCL — Specific Preparation to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Capgemini & HCL — Specific Preparation.",
      "Rewrite Module 4 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "coPlacementModules-m5",
    "number": 5,
    "title": "Amazon — SDE Preparation",
    "emoji": "🎯",
    "summary": "Amazon’s SDE prep is a mix of strong coding, leadership-principle-based behavioral answers, and system design thinking. The important part is to show that you can write scalable, robust, well-tested code, explain trade-o",
    "content": "## Module 5 — Amazon — SDE Preparation\n\nAmazon’s SDE prep is a mix of strong coding, leadership-principle-based behavioral answers, and system design thinking. The important part is to show that you can write scalable, robust, well-tested code, explain trade-offs clearly, and answer behavioral questions with structured examples.amazon+1\n1) Amazon Online Assessment\nDefinition: Amazon’s SDE online assessment typically includes two coding questions, a system design scenario section for some roles, and a work-style survey aligned to Leadership Principles.amazon\nCommon assessment elements\n* 2 coding problems.\n* System design scenarios for some levels.\n* Work-style survey.\n* Strong emphasis on correctness and edge cases.amazon\nHigh-level flow\ntext\nOA\n  |\n  +--> Coding Problem 1\n  +--> Coding Problem 2\n  +--> System Design Scenario\n  +--> Work Style Survey\nWhat to expect\n* Coding in a live editor, without relying on IDE help.amazon\n* Clear, syntactically correct solutions.\n* Input validation and edge-case handling.\n* Time pressure and test-case coverage.amazon+1\nInterview point:\nAmazon cares a lot about writing code that is correct, readable, and tested well.amazon\n\n---\n\n2) Amazon Coding Examples\nDefinition: Amazon coding questions often focus on arrays, strings, hashing, trees, graphs, and dynamic programming, with an emphasis on clean implementation and edge cases.github+2\nCommon topic areas\n* Arrays.\n* Strings.\n* Hash maps.\n* Trees.\n* Graphs.\n* Heaps.\n* Dynamic programming.\n* Searching and sorting.geeksforgeeks+1\nExample 1: First non-repeating character\npython\nfrom collections import Counter\n\ndef first_unique_char(s):\n    freq = Counter(s)\n    for ch in s:\n        if freq[ch] == 1:\n            return ch\n    return None\nIdea: Count frequency first, then scan again.\nExample 2: Two-sum\npython\ndef two_sum(nums, target):\n    seen = {}\n    for i, num in enumerate(nums):\n        need = target - num\n        if need in seen:\n            return [seen[need], i]\n        seen[num] = i\n    return []\nIdea: Use hashing for O(n)O(n)O(n) lookup.\nExample 3: Depth-first search on a tree\npython\ndef preorder(root):\n    if not root:\n        return []\n    return [root.val] + preorder(root.left) + preorder(root.right)\nQuick trick\nStart with a working solution, then optimize if needed. Amazon explicitly values solving correctly and then improving runtime and space usage.amazon\nInterview point:\nIf you can explain your approach, complexity, and edge cases clearly, you are already matching the Amazon style.amazon+1\n\n---\n\n3) Leadership Principles\nDefinition: Amazon Leadership Principles are the behavioral framework used to evaluate how you think, act, and make decisions.amazon\nHigh-frequency principles to prepare\n* Customer Obsession.\n* Ownership.\n* Invent and Simplify.\n* Are Right, A Lot.\n* Learn and Be Curious.\n* Bias for Action.\n* Deliver Results.\n* Dive Deep.\n* Earn Trust.\n* Insist on the Highest Standards.\nSTAR method template\nUse:\n* Situation.\n* Task.\n* Action.\n* Result.\nExample template\nQuestion: Tell me about a time you solved a difficult problem.\nAnswer structure:\n* Situation: what was happening.\n* Task: what was your responsibility.\n* Action: what exactly did you do.\n* Result: measurable outcome.\nExample answer skeleton\n* “In my final-year project, we had a performance bottleneck.”\n* “My task was to identify the slow step.”\n* “I profiled the workflow, rewrote the data access layer, and added caching.”\n* “As a result, response time improved by 40%.”\nQuick trick\nUse numbers whenever possible. Amazon likes data-driven answers.amazon\nInterview point:\nA good behavioral answer at Amazon is specific, measurable, and tied to a principle.amazon\n\n---\n\n4) Amazon Technical Interview\nDefinition: Amazon technical interviews usually focus on scalable coding, DSA depth, edge cases, and correctness, with at least one system design discussion for many roles.amazon+1\nKey technical areas\n* Arrays and strings.\n* Trees and graphs.\n* Dynamic programming.\n* Heaps.\n* Hashing.\n* Complexity analysis.\n* Clean code structure.\n* Testing and edge cases.github+2\nExample interview flow\n1. Clarify the problem.\n2. Propose brute force.\n3. Optimize.\n4. Write code.\n5. Test with examples.\n6. Analyze time and space.\nExample edge cases\n* Empty input.\n* Single element.\n* Duplicate values.\n* Large constraints.\n* Null-like cases.\nQuick trick\nSay your assumptions out loud before coding. That makes your approach easier to follow.\nInterview point:\nAmazon interviews reward calm thinking, not rushed coding.\n\n---\n\n5) Amazon System Design Points\nDefinition: Amazon system design interviews focus on practicality, reliability, efficiency, optimization, and scalability.amazon\nWhat interviewers expect\n* Clarify requirements.\n* Estimate scale.\n* Choose suitable components.\n* Explain trade-offs.\n* Discuss failure handling.\n* Keep the design practical.amazon\nKey design areas\n* API design.\n* Data model.\n* Caching.\n* Sharding.\n* Replication.\n* Message queues.\n* Asynchronous processing.\n* Monitoring and retries.\nExample design flow\ntext\nRequirements -> Scale -> APIs -> Data Model -> Architecture -> Bottlenecks -> Trade-offs\nExample: URL shortener at Amazon style\n* Fast redirect path.\n* Reliable mapping storage.\n* Cache for hot URLs.\n* Async analytics.\n* Expiration and abuse prevention.\nQuick trick\nAlways ask a few clarifying questions first, because Amazon expects you to complete and validate the design, not just draw a box diagram.amazon\nInterview point:\nAmazon system design is about building something that can operate reliably at scale.\n\n---\n\n6) Mock-Test Strategy\nAmazon practice should be timed, because the assessment and interviews both reward speed plus accuracy.scribd+1\nSuggested mock approach\n1. Do two medium-level coding problems under time.\n2. Review failed test cases carefully.\n3. Practice coding without auto-complete.\n4. Rehearse one behavioral answer per Leadership Principle.\n5. Do at least one system design walkthrough out loud.\nCoding mock checklist\n* Did you understand the problem fully?\n* Did you handle edge cases?\n* Is the code readable?\n* Did you verify complexity?\n* Did you test examples manually?\nBehavioral mock checklist\n* Did you use STAR?\n* Was the answer specific?\n* Did you mention results?\n* Was the example tied to a principle?\nQuick trick\nTreat every mock like a real interview loop: code, behavior, and design together.\nInterview point:\nYour mock practice should simulate the pressure and structure of Amazon’s process, not just solve random problems.\n\n---\n\nAmazon Preparation Table\nArea\n- What to study\n- Focus\n- OA coding\n- Arrays, strings, hashing, trees, graphs, DP\n- Very high\n- Behavioral\n- Leadership Principles, STAR method, metrics\n- Very high\n- Technical\n- DSA, complexity, edge cases, clean code\n- Very high\n- System design\n- Scalability, reliability, trade-offs\n- High\n- Mock tests\n- Timed coding + behavioral rehearsal\n- Very high\n- \n---\n\nQuick Revision Sheet\n* Amazon OA often includes two coding questions and may include system design scenarios and work-style survey items.amazon\n* Coding answers should be correct, readable, and thoroughly tested.amazon\n* Leadership Principles are central to behavioral rounds.amazon\n* Use STAR for every behavioral answer.\n* System design should emphasize practicality and scalability.\n* Practice coding without IDE support.\n\n---\n\nPractice Questions\n1. What does Amazon usually test in the OA ?amazon\n2. How do you structure a STAR answer?\n3. Which Leadership Principles should you prepare first?\n4. How do you approach a medium-level coding problem?\n5. Why are edge cases so important at Amazon ?amazon\n6. What should you include in system design answers ?amazon\n7. How do you explain complexity clearly?\n8. Why is readability important in code?\n9. How should you practice behavioral questions?\n10. What makes Amazon interviews different from generic coding rounds?\nMock Test Snapshot\n* 2 coding problems under time.\n* 1 system design walkthrough.\n* 1 behavioral round per Leadership Principle area.\n* Focus on metrics, clarity, and trade-offs.\n* Review every mistake with a note on what to improve.",
    "quiz": [
      {
        "q": "What is a core focus of Module 5: Amazon — SDE Preparation?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 5 centers on Amazon — SDE Preparation, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Amazon — SDE Preparation important for placement preparation?",
        "options": [
          "It never appears in interviews",
          "It builds foundational understanding used in real questions",
          "Only useful for design courses",
          "Not related to placements"
        ],
        "answer": 1,
        "explanation": "Interviewers and aptitude tests regularly test whether you can apply these concepts to real problem statements."
      },
      {
        "q": "Best way to master Amazon — SDE Preparation?",
        "options": [
          "Skip examples",
          "Read once quickly",
          "Read, note key points, then answer the practice drills",
          "Only watch videos"
        ],
        "answer": 2,
        "explanation": "Active recall and practice questions beat passive reading for retention."
      }
    ],
    "drill": [
      "Write a 3-line definition of the main concept in Module 5.",
      "List 3 real-world examples that use Amazon — SDE Preparation.",
      "Explain Amazon — SDE Preparation to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Amazon — SDE Preparation.",
      "Rewrite Module 5 summary in your own words in under 100 words."
    ]
  }
];
