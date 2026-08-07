import type { CourseModule } from "./courseModuleTypes";

export const aptitudeFreeModules: CourseModule[] = [
  {
    id: "aptitude-free-m1",
    number: 1,
    title: "Module 1 – Quantitative Aptitude Fundamentals · Profit, Loss, and Discount",
    emoji: "📘",
    summary: "Covers Quantitative Aptitude Fundamentals, Profit, Loss, and Discount, Ratio and Proportion, Average.",
    content: `## Module 1 – Quantitative Aptitude Fundamentals

### Quantitative Aptitude Fundamentals

- Percentage means a value per hundred.
x%=x100x\\%=x100x%=100x​
- To convert a fraction into a percentage:
Percentage=Fraction×100{Percentage}={Fraction}100Percentage=Fraction×100
- To convert a percentage into a fraction:
x%=x100x\\%=x100x%=100x​
- If a number increases from AAA to BBB:
Increase percentage=B−AA×100{Increase percentage} = {B-A}{A}100Increase percentage=AB−A​×100
- If a number decreases from AAA to BBB:
Decrease percentage=A−BA×100{Decrease percentage} = {A-B}{A}100Decrease percentage=AA−B​×100
- A 20% increase followed by a 20% decrease does not give the original value.
- Net percentage change for successive changes a%a\\%a% and b%b\\%b%:
a+b+ab100a+b+{ab}{100}a+b+100ab​
Use a negative sign for a decrease.
- A 10% increase followed by a 10% decrease gives:
10−100=−1%10-100=-1\\%10−100​=−1%
- If the price increases by x%x\\%x%, the required consumption reduction to maintain expenditure is:
x100+x×100{x}{100+x}100+xx​×100
- If the price decreases by x%x\\%x%, consumption can increase by:
x100−x×100{x}{100-x}100−xx​×100

### Profit, Loss, and Discount

- Cost Price (CP) is the price paid to purchase an item.
- Selling Price (SP) is the price at which an item is sold.
- Profit occurs when:
SP>CP
- Profit:
Profit=SP−CP{Profit}=SP-CPProfit=SP−CP
- Profit percentage:
Profit%=ProfitCP×100Profit\\% = ProfitCP100Profit%=CPProfit​×100
- Loss occurs when:
SP<CP
- Loss:
Loss=CP−SP{Loss}=CP-SPLoss=CP−SP
- Loss percentage:
Loss%=LossCP×100Loss\\% = LossCP100Loss%=CPLoss​×100
- If profit is p%p\\%p%:
SP=CP(1+p100)SP=CP(1+{p}{100})SP=CP(1+100p​)
- If loss is l%l\\%l%:
SP=CP(1−l100)SP=CP(1-{l}{100})SP=CP(1−100l​)
- Marked Price (MP) is the displayed price.
- Discount is the reduction from marked price.
- Discount:
Discount=MP−SP{Discount}=MP-SPDiscount=MP−SP
- Discount percentage:
Discount%=DiscountMP×100Discount\\% = DiscountMP100Discount%=MPDiscount​×100
- Successive discounts a%a\\%a% and b%b\\%b%:
Net discount=a+b−ab100{Net discount} = a+b-{ab}{100}Net discount=a+b−100ab​

**Example**
An item costs ₹800 and is sold for ₹920.
Profit=920−800=120{Profit}=920-800=120Profit=920−800=120
Profit%=120800×100=15%Profit\\%=120800100=15\\%Profit%=800120​×100=15%
Answer: 15% profit.

### Ratio and Proportion

- A ratio compares two quantities of the same type.
- Ratio a:b means:
ab{a}{b}ba​
- Ratios must use the same units.
- If a:b=2:3, then a=2k and b=3k.
- If a:b=3:4 and b:c=8:9, make the common term bbb equal.
- In direct proportion, both quantities increase or decrease together.
x1y1=x2y2{x_1}{y_1}={x_2}{y_2}y1​x1​​=y2​x2​​
- In inverse proportion, one quantity increases while the other decreases.
x1y1=x2y2x_1y_1=x_2y_2x1​y1​=x2​y2​
- If 5 pens cost ₹100, 8 pens cost:
1005×8=160{100}{5}8=1605100​×8=160
- If 5 workers complete a task in 12 days, 10 workers may complete it in:
5×1210=6 days{512}{10}=6{ days}105×12​=6 days
assuming equal efficiency.
- In partnership problems, profit share is proportional to:
Investment×Time{Investment}{Time}Investment×Time
- If A invests ₹5000 for 12 months and B invests ₹8000 for 6 months:
A:B=5000×12:8000×6A:B=500012:80006A:B=5000×12:8000×6
=60000:48000=5:4

### Average

- Average is:
Average=Sum of valuesNumber of values{Average} = {{Sum of values}}{{Number of values}}Average=Number of valuesSum of values​
- Sum of values:
Sum=Average×Number of values{Sum}={Average}{Number of values}Sum=Average×Number of values
- If one value is replaced:
New sum=Old sum−Old value+New value{New sum} = {Old sum}-{Old value}+{New value}New sum=Old sum−Old value+New value
- If the average of 5 numbers is 20, their sum is:
5×20=100520=1005×20=100
- If a new number xxx is added to nnn values with average AAA:
New average=nA+xn+1{New average} = {nA+x}{n+1}New average=n+1nA+x​
- Weighted average is used when groups have different sizes.
Weighted average=∑(value×weight)∑weights{Weighted average} = {({value}{weight})} {{weights}}Weighted average=∑weights∑(value×weight)​
- Average speed is not always the arithmetic average of speeds.
- For equal distances at speeds xxx and yyy:
Average speed=2xyx+y{Average speed} = {2xy}{x+y}Average speed=x+y2xy​

**Example**
Average of 6 numbers is 25. If one number 30 is replaced by 42:

**Old sum**
6×25=150625=1506×25=150

**New sum**
150−30+42=162150-30+42=162150−30+42=162

**New average**
1626=27{162}{6}=276162​=27`,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "South-west",
                  "No. The black animals may not be cats",
                  "Contract or shrink",
                  "Effect"
            ],
            "answer": 0,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "South-west",
                  "No. The black animals may not be cats",
                  "Contract or shrink",
                  "Fast or quick"
            ],
            "answer": 1,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "Contract or shrink",
                  "No. The black animals may not be cats",
                  "Effect",
                  "South-west"
            ],
            "answer": 2,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "Fast or quick",
                  "Contract or shrink",
                  "No. The black animals may not be cats",
                  "South-west"
            ],
            "answer": 1,
            "explanation": "Correct answer: Contract or shrink."
      },
      {
            "q": "What is the synonym of “rapid”?",
            "options": [
                  "South-west",
                  "Effect",
                  "Fast or quick",
                  "Contract or shrink"
            ],
            "answer": 2,
            "explanation": "Correct answer: Fast or quick."
      }
],
    drill: [
      "Revise: Quantitative Aptitude Fundamentals",
      "Revise: Profit, Loss, and Discount",
      "Revise: Ratio and Proportion",
      "Revise: Average",
      "Answer from memory: What is the opposite direction of north-east?",
      "Answer from memory: If all cats are animals and some animals are black, can we conclude some cats are black?",
      "Answer from memory: Choose the correct word: “The effect/affect of the decision was significant.”"
],
  },
  {
    id: "aptitude-free-m2",
    number: 2,
    title: "Module 2 – Simple and Compound Interest · Time, Speed, and Distance",
    emoji: "⚡",
    summary: "Covers Simple and Compound Interest, Time, Speed, and Distance, Time and Work.",
    content: `## Module 2 – Simple and Compound Interest

### Simple and Compound Interest

- Principal (P) is the initial amount invested or borrowed.
- Rate (R) is the percentage interest per year.
- Time (T) is the investment or loan period.
- Simple Interest:
SI=P×R×T100SI={P R T}{100}SI=100P×R×T​
- Amount under simple interest:
A=P+SI
- Compound interest is calculated on principal plus previously accumulated interest.
- Compound amount:
A=P(1+R100)TA=P(1+{R}{100})^TA=P(1+100R​)T
- Compound interest:
CI=A−PCI=A-PCI=A−P
- For two years, the difference between compound and simple interest is:
P(R100)2P({R}{100})^2P(100R​)2
- If interest is compounded half-yearly:
- Rate becomes R/2.
- Time periods become 2T2T2T.
- If interest is compounded quarterly:
- Rate becomes R/4.
- Number of periods becomes 4T4T4T.

**Example**
Find simple interest on ₹5000 at 8% for 2 years:
SI=5000×8×2100=800SI={500082}{100}=800SI=1005000×8×2​=800

**Amount**
5000+800=5800

### Time, Speed, and Distance

- Basic formula:
Distance=Speed×Time{Distance}={Speed}{Time}Distance=Speed×Time
- Speed:
Speed=DistanceTime{Speed}={{Distance}}{{Time}}Speed=TimeDistance​
- Time:
Time=DistanceSpeed{Time}={{Distance}}{{Speed}}Time=SpeedDistance​
- Conversion:
1 m/s=185 km/h1{ m/s}={18}{5}{ km/h}1 m/s=518​ km/h
- Conversion:
1 km/h=518 m/s1{ km/h}={5}{18}{ m/s}1 km/h=185​ m/s
- Relative speed in opposite directions:
v1+v2v_1+v_2v1​+v2​
- Relative speed in the same direction:
∣v1−v2∣|v_1-v_2|∣v1​−v2​∣
- Time to cross a pole:
Length of trainSpeed{{Length of train}}{{Speed}}SpeedLength of train​
- Time to cross a platform:
Train length+Platform lengthSpeed{{Train length}+{Platform length}} {{Speed}}SpeedTrain length+Platform length​
- A boat’s downstream speed:
Boat speed+Stream speed{Boat speed}+{Stream speed}Boat speed+Stream speed
- A boat’s upstream speed:
Boat speed−Stream speed{Boat speed}-{Stream speed}Boat speed−Stream speed
- If downstream speed is ddd and upstream speed is uuu:
Boat speed=d+u2{Boat speed}={d+u}{2}Boat speed=2d+u​
- Stream speed:
d−u2{d-u}{2}2d−u​

**Example**
A train of length 120 m moves at 12 m/s. Time to cross a pole:
12012=10 seconds{120}{12}=10{ seconds}12120​=10 seconds

### Time and Work

- If a person completes a task in xxx days, one-day work is:
1x{1}{x}x1​
- If A completes work in xxx days and B in yyy days, combined one-day work is:
1x+1y{1}{x}+{1}{y}x1​+y1​
- Combined time:
xyx+y{xy}{x+y}x+yxy​
for two workers working together.
- If A is twice as efficient as B, A takes half the time taken by B.
- Efficiency and time are inversely proportional.
- If A and B work together for ddd days:
Work completed=d(1x+1y){Work completed} = d({1}{x}+{1}{y})Work completed=d(x1​+y1​)
- If a worker leaves after some time, calculate work completed first, then remaining work.
- Pipes and cisterns follow the same work-rate principle.
- An inlet contributes positive work.
- An outlet contributes negative work.
- If a pipe fills a tank in xxx hours, its rate is 1/x.
- If an outlet empties it in yyy hours, its rate is −1/y-1/y−1/y.

**Example**
A completes work in 10 days and B in 15 days.

**Combined rate**
110+115=3+230=16{1}{10}+{1}{15} = {3+2}{30} = {1}{6}101​+151​=303+2​=61​

**Combined time**
\`\`\`text
6 days
\`\`\``,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "Contract or shrink",
                  "South-west",
                  "Effect",
                  "Fast or quick"
            ],
            "answer": 1,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "South-west",
                  "No. The black animals may not be cats",
                  "Fast or quick",
                  "Effect"
            ],
            "answer": 1,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "Effect",
                  "Contract or shrink",
                  "Fast or quick",
                  "South-west"
            ],
            "answer": 0,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "Fast or quick",
                  "Contract or shrink",
                  "South-west",
                  "No. The black animals may not be cats"
            ],
            "answer": 1,
            "explanation": "Correct answer: Contract or shrink."
      }
],
    drill: [
      "Revise: Simple and Compound Interest",
      "Revise: Time, Speed, and Distance",
      "Revise: Time and Work"
],
  },
  {
    id: "aptitude-free-m3",
    number: 3,
    title: "Module 3 – Number System · Permutation and Combination",
    emoji: "🧠",
    summary: "Covers Number System, Permutation and Combination, Probability.",
    content: `## Module 3 – Number System

### Number System

- Natural numbers generally begin with 1.
- Whole numbers include 0.
- Integers include positive numbers, negative numbers, and zero.
- A prime number has exactly two positive divisors: 1 and itself.
- 1 is neither prime nor composite.
- A composite number has more than two positive divisors.
- A number divisible by 2 is even.
- A number divisible by 3 has digit sum divisible by 3.
- A number divisible by 4 has its last two digits divisible by 4.
- A number divisible by 5 ends in 0 or 5.
- A number divisible by 6 is divisible by both 2 and 3.
- A number divisible by 8 has its last three digits divisible by 8.
- A number divisible by 9 has digit sum divisible by 9.
- A number divisible by 10 ends in 0.
- A number divisible by 11 has an alternating digit-sum difference divisible by 11.
- HCF/GCD is the greatest common divisor.
- LCM is the least common multiple.
- For two positive numbers:
HCF×LCM=Product of the numbers{HCF}{LCM} = {Product of the numbers}HCF×LCM=Product of the numbers
- Euclidean algorithm calculates GCD efficiently.
- A number is a perfect square if its square root is an integer.

**Example**

**Find GCD of 84 and 30**
\`\`\`text
84 MOD 30 = 24
30 MOD 24 = 6
24 MOD 6 = 0
\`\`\`

**Answer**
\`\`\`text
GCD = 6
\`\`\`

### Permutation and Combination

- A permutation is an arrangement where order matters.
- A combination is a selection where order does not matter.
- Permutation formula:
nPr=n!(n−r)!{}^nP_r={n!}{(n-r)!}nPr​=(n−r)!n!​
- Combination formula:
nCr=n!r!(n−r)!{}^nC_r={n!}{r!(n-r)!}nCr​=r!(n−r)!n!​
- Relationship:
nPr=nCr×r!{}^nP_r={}^nC_r r!nPr​=nCr​×r!
- Number of arrangements of nnn distinct objects:
n!n!n!
- Number of arrangements of repeated objects:
n!p!q!r!{n!}{p!q!r!}p!q!r!n!​
- Circular arrangements of nnn distinct objects:
(n−1)!(n-1)!(n−1)!
- Combinations are useful when selecting teams or groups.
- Permutations are useful when arranging people or objects.

**Example**

**Number of ways to select 2 people from 5**
5C2=5!2!3!=10{}^5C_2={5!}{2!3!}=105C2​=2!3!5!​=10

**Number of ways to arrange 2 people from 5**
5P2=5!3!=20{}^5P_2={5!}{3!}=205P2​=3!5!​=20

### Probability

- Probability measures the likelihood of an event.
- Probability of event EEE:
P(E)=Favorable outcomesTotal equally likely outcomesP(E)={{Favorable outcomes}} {{Total equally likely outcomes}}P(E)=Total equally likely outcomesFavorable outcomes​
- Probability lies between 0 and 1.
- Impossible event has probability 0.
- Certain event has probability 1.
- Complement probability:
P(not E)=1−P(E)P({not }E)=1-P(E)P(not E)=1−P(E)
- For mutually exclusive events:
P(A∪B)=P(A)+P(B)P(A B)=P(A)+P(B)P(A∪B)=P(A)+P(B)
- General addition rule:
P(A∪B)=P(A)+P(B)−P(A∩B)P(A B) = P(A)+P(B)-P(A B)P(A∪B)=P(A)+P(B)−P(A∩B)
- For independent events:
P(A∩B)=P(A)×P(B)P(A B)=P(A) P(B)P(A∩B)=P(A)×P(B)
- Conditional probability:
P(A∣B)=P(A∩B)P(A|B)={P(A B)}{P(B)}P(A∣B)=P(B)P(A∩B)​
- At least one event is often solved using complement:
P(at least one)=1−P(none)P({at least one}) = 1-P({none})P(at least one)=1−P(none)

**Example**
A coin is tossed twice. Probability of at least one head:

**Total outcomes**
\`\`\`text
HH, HT, TH, TT
No head:
\`\`\`
\`\`\`text
TT
P(at least one head)=1−14=34P(\\text{at least one head}) = 1-\\frac{1}{4} = \\frac{3}{4}P(at least one head)=1−41​=43​
\`\`\``,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "Contract or shrink",
                  "No. The black animals may not be cats",
                  "Fast or quick",
                  "South-west"
            ],
            "answer": 3,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "No. The black animals may not be cats",
                  "Effect",
                  "South-west",
                  "Contract or shrink"
            ],
            "answer": 0,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "Effect",
                  "Fast or quick",
                  "No. The black animals may not be cats",
                  "Contract or shrink"
            ],
            "answer": 0,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "No. The black animals may not be cats",
                  "Effect",
                  "South-west",
                  "Contract or shrink"
            ],
            "answer": 3,
            "explanation": "Correct answer: Contract or shrink."
      }
],
    drill: [
      "Revise: Number System",
      "Revise: Permutation and Combination",
      "Revise: Probability"
],
  },
  {
    id: "aptitude-free-m4",
    number: 4,
    title: "Module 4 – Logical Reasoning · Syllogisms",
    emoji: "🔧",
    summary: "Covers Logical Reasoning, Syllogisms, Data Sufficiency.",
    content: `## Module 4 – Logical Reasoning

### Logical Reasoning

- Logical reasoning tests the ability to identify patterns and relationships.
- Common topics include:
- Number series.
- Alphabet series.
- Coding-decoding.
- Blood relations.
- Direction sense.
- Syllogisms.
- Seating arrangements.
- Data sufficiency.
- Statements and conclusions.
- Analogies.
- In series questions, calculate differences first.
- If differences are not constant, check second differences.
- Multiplication or division patterns may also be used.
- Alphabet positions are:
\`\`\`text
A=1, B=2, ..., Z=26
128. Reverse alphabet positions are:
A=26, B=25,…, Z=1A=26,\\ B=25,\\ldots,\\ Z=1A=26, B=25,…, Z=1
129. In coding-decoding, identify how letters or words are transformed.
130. For direction problems, draw a coordinate diagram.
131. North is positive vertical direction.
132. East is positive horizontal direction.
133. South and west are opposite directions.
134. In blood-relation questions, draw a family tree.
135. Do not assume gender unless explicitly given.
136. In seating arrangements, fix one person first to remove rotational duplicates.
137. In circular seating, clockwise and anticlockwise positions must be handled carefully.
138. In syllogisms, convert statements into set relationships.
139. “All A are B” does not imply “All B are A.”
140. “Some A are B” does not imply “Some B are not A.”

Number-Series Example
\`\`\`
\`\`\`text
2, 6, 12, 20, 30, ?
Differences:
\`\`\`
\`\`\`text
4, 6, 8, 10
Next difference:
\`\`\`
\`\`\`text
12
Next term:
\`\`\`
\`\`\`text
30 + 12 = 42
Answer:
\`\`\`
\`\`\`text
42
Alternative pattern:
1×2, 2×3, 3×4, 4×5, 5×6, 6×71\\times2,\\ 2\\times3,\\ 3\\times4,\\ 4\\times5,\\ 5\\times6,\\ 6\\times71×2, 2×3, 3×4, 4×5, 5×6, 6×7

Alphabet-Series Example
\`\`\`
\`\`\`text
A, C, F, J, O, ?
Positions:
\`\`\`
\`\`\`text
1, 3, 6, 10, 15
Differences:
\`\`\`
\`\`\`text
2, 3, 4, 5
Next difference:
\`\`\`
\`\`\`text
6
Next position:
\`\`\`
\`\`\`text
21 = U
Answer:
\`\`\`
\`\`\`text
U
\`\`\`

### Syllogisms

- A syllogism contains statements and conclusions.
- Use diagrams to test whether conclusions necessarily follow.
- “All dogs are animals” means the dog set lies inside the animal set.
- “No A is B” means A and B do not overlap.
- “Some A are B” means at least one object belongs to both groups.
- A conclusion is valid only if it is true in every possible interpretation of the statements.

**Example**

**Statements**
\`\`\`text
All programmers are logical.
Some students are programmers.
Conclusion:
\`\`\`
\`\`\`text
Some students are logical.
This follows because the students who are programmers must be logical.
\`\`\`

### Data Sufficiency

- Data sufficiency asks whether the provided information is enough to answer a question.
- Do not necessarily calculate the final answer.
- Determine whether:
- Statement I alone is sufficient.
- Statement II alone is sufficient.
- Both together are sufficient.
- Neither is sufficient.
- A statement may be sufficient even if it does not produce a numerical answer immediately.
- Avoid adding assumptions not given in the question.`,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "Fast or quick",
                  "South-west",
                  "Effect",
                  "Contract or shrink"
            ],
            "answer": 1,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "Contract or shrink",
                  "Fast or quick",
                  "No. The black animals may not be cats",
                  "Effect"
            ],
            "answer": 2,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "Contract or shrink",
                  "South-west",
                  "Effect",
                  "No. The black animals may not be cats"
            ],
            "answer": 2,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "Fast or quick",
                  "No. The black animals may not be cats",
                  "Contract or shrink",
                  "South-west"
            ],
            "answer": 2,
            "explanation": "Correct answer: Contract or shrink."
      }
],
    drill: [
      "Revise: Logical Reasoning",
      "Revise: Syllogisms",
      "Revise: Data Sufficiency"
],
  },
  {
    id: "aptitude-free-m5",
    number: 5,
    title: "Module 5 – Verbal Ability · Aptitude MCQs",
    emoji: "🎯",
    summary: "Covers Verbal Ability, Aptitude MCQs, Tricky Aptitude Concepts.",
    content: `## Module 5 – Verbal Ability

### Verbal Ability

- Reading comprehension tests understanding of a passage.
- Read the question first when the passage is long.
- Answer from the passage, not from outside assumptions.
- Identify the central idea.
- Distinguish facts from opinions.
- For inference questions, choose the conclusion best supported by the passage.
- Avoid options containing extreme words such as “always” or “never” unless clearly supported.
- Synonyms are words with similar meanings.
- Antonyms are words with opposite meanings.
- Context determines the correct meaning of a word.
- A homonym has the same spelling or pronunciation but a different meaning.
- A prefix appears before a root word.
- A suffix appears after a root word.
- Subject-verb agreement requires the verb to agree with the subject.
- Singular subjects generally take singular verbs.
- Plural subjects generally take plural verbs.
- Use has with singular subjects and have with plural subjects in the present perfect tense.
- Use was with singular subjects and were with plural subjects in simple past forms of “be.”
- A pronoun should clearly refer to its antecedent.
- Avoid ambiguous pronoun references.
- Use articles a, an, and the correctly.
- Use an before a vowel sound, not necessarily a vowel letter.
- Use the for something specific or previously mentioned.
- A preposition expresses relationships such as time, place, direction, or method.
- Common confusing words include:
- Affect/effect.
- Accept/except.
- Principle/principal.
- Their/there/they’re.
- Its/it’s.
- Complement/compliment.
- Active voice emphasizes the performer of an action.
- Passive voice emphasizes the receiver of an action.
- A sentence fragment is not a complete sentence.
- A run-on sentence incorrectly joins independent clauses.
- A comma splice joins independent clauses using only a comma.
- Para-jumble questions require arranging sentences logically.
- Find the opening sentence by identifying the topic introduction.
- Pronouns such as “this,” “that,” and “they” usually refer to earlier information.
- Concluding sentences often contain words such as “therefore,” “thus,” or “finally.”

### Aptitude MCQs

Q1. A number increases from 200 to 250. What is the percentage increase?
50200×100=25%50200100=25\\%20050​×100=25%
Answer: 25%.

Q2. An item costing ₹500 is sold for ₹575. Find the profit percentage.

**Profit**
575−500=75575-500=75575−500=75
75500×100=15%75500100=15\\%50075​×100=15%
Answer: 15%.

Q3. Find the average of 12, 18, and 30.
12+18+303=20{12+18+30}{3}=20312+18+30​=20
Answer: 20.

Q4. A does a task in 10 days and B in 15 days. How long together?
10×1510+15=6{1015}{10+15}=610+1510×15​=6
Answer: 6 days.

Q5. Convert 72 km/h into m/s.
72×518=2072{5}{18}=2072×185​=20
Answer: 20 m/s.

Q6. Find the simple interest on ₹4000 at 5% for 3 years.
SI=4000×5×3100=600SI={400053}{100}=600SI=1004000×5×3​=600
Answer: ₹600.

Q7. Find the next number: 3, 6, 12, 24, ?
Each number is doubled.
Answer: 48.

Q8. What is the probability of getting an even number on a die?

**Even outcomes**
\`\`\`text
2, 4, 6
P=36=12P=\\frac{3}{6}=\\frac{1}{2}P=63​=21​
Answer: 1/21/21/2.

Q9. How many ways can 3 people be selected from 7?
7C3=7!3!4!=35{}^7C_3=\\frac{7!}{3!4!}=357C3​=3!4!7!​=35
Answer: 35.

Q10. Find the LCM of 12 and 18.
\`\`\`

**Prime factors**
\`\`\`text
12 = 2² × 3
18 = 2 × 3²
LCM=22×32=36LCM=2^2\\times3^2=36LCM=22×32=36
Answer: 36.

Q11. If A:B = 2:3 and B:C = 4:5, find A:B:C.
\`\`\`

**Make B equal**
\`\`\`text
A:B = 8:12
B:C = 12:15
Answer: 8:12:158:12:158:12:15.

Q12. Find the next term: 1, 4, 9, 16, ?
\`\`\`

**These are squares**
\`\`\`text
1², 2², 3², 4²
Answer: 25.

Q13. What is the opposite direction of north-east?
Answer: South-west.

Q14. If all cats are animals and some animals are black, can we conclude some cats are black?
Answer: No. The black animals may not be cats.

Q15. Choose the correct word: “The effect/affect of the decision was significant.”
Answer: Effect.

Q16. Choose the correct sentence.
A. She have completed the work.
B. She has completed the work.
Answer: B.

Q17. What is the antonym of “expand”?
Answer: Contract or shrink.

Q18. What is the synonym of “rapid”?
Answer: Fast or quick.

Q19. A train travels 180 km in 3 hours. Find its speed.
1803=60 km/h\\frac{180}{3}=60\\text{ km/h}3180​=60 km/h
Answer: 60 km/h.

Q20. What is the next number: 2, 5, 10, 17, 26, ?
\`\`\`

**Differences**
\`\`\`text
3, 5, 7, 9
Next difference:
\`\`\`
\`\`\`text
11
Answer:
\`\`\`
\`\`\`text
37
\`\`\`

### Tricky Aptitude Concepts

Trick 1: Successive Percentage Changes
A 20% increase followed by a 20% decrease results in a 4% decrease, not zero change.
20−20×20100=−4%20-2020100=-4\\%20−10020×20​=−4%

Trick 2: Average Speed
For equal distances, do not use the simple average of speeds.

**Speeds 30 km/h and 60 km/h**
Average speed=2(30)(60)30+60=40 km/h{Average speed} = {2(30)(60)}{30+60} = 40{ km/h}Average speed=30+602(30)(60)​=40 km/h

Trick 3: Profit Percentage
Profit percentage is calculated on cost price, not selling price.

Trick 4: Discount Percentage
Discount percentage is calculated on marked price, not cost price.

Trick 5: Work Problems
Work rate is the reciprocal of time.
A person completing a task in 8 days has a daily rate of:
18{1}{8}81​

Trick 6: Probability of “At Least One”

**Use the complement**
P(at least one)=1−P(none)P({at least one}) = 1-P({none})P(at least one)=1−P(none)

Trick 7: Permutation vs Combination
- Arrangement: permutation.
- Selection: combination.

Trick 8: Syllogism
“All A are B” does not mean “All B are A.”

Trick 9: Series

**Always check**
- Difference.
- Second difference.
- Multiplication.
- Division.
- Alternating pattern.
- Squares or cubes.
- Prime numbers.

Trick 10: Reading Comprehension
The correct answer must be supported by the passage. A generally true statement may still be wrong if the passage does not support it.`,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "Fast or quick",
                  "Effect",
                  "No. The black animals may not be cats",
                  "South-west"
            ],
            "answer": 3,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "Contract or shrink",
                  "Effect",
                  "No. The black animals may not be cats",
                  "South-west"
            ],
            "answer": 2,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "South-west",
                  "Effect",
                  "No. The black animals may not be cats",
                  "Contract or shrink"
            ],
            "answer": 1,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "Contract or shrink",
                  "Fast or quick",
                  "South-west",
                  "Effect"
            ],
            "answer": 0,
            "explanation": "Correct answer: Contract or shrink."
      }
],
    drill: [
      "Revise: Verbal Ability",
      "Revise: Aptitude MCQs",
      "Revise: Tricky Aptitude Concepts"
],
  },
  {
    id: "aptitude-free-m6",
    number: 6,
    title: "Module 6 – Exam Strategy · Seven-Day Aptitude Plan",
    emoji: "🚀",
    summary: "Covers Exam Strategy, Seven-Day Aptitude Plan, Final Aptitude Revision Priority.",
    content: `## Module 6 – Exam Strategy

### Exam Strategy

- Solve direct percentage, average, ratio, and number-system questions first.
- Skip long questions temporarily.
- Do not spend several minutes on one puzzle.
- Estimate options when exact calculation is unnecessary.
- Memorize fraction-percentage conversions:

**Fraction**

**Percentage**
1/2
50%
1/3
33.33%
1/4
25%
1/5
20%
1/8
12.5%
1/10
10%
1/20
5%
1/25
4%
6.
Memorize squares from 121^212 to 30230^2302.
- Memorize cubes from 131^313 to 15315^3153.
- Practice mental multiplication and division.
- For logical reasoning, draw diagrams instead of relying on imagination.
- For verbal questions, eliminate grammatically impossible options.
- In reading comprehension, avoid unsupported assumptions.
- If there is no negative marking, attempt educated guesses after solving known questions.
- Keep the final minutes for unanswered questions.
- Practice with a timer because Virtusa’s aptitude section is speed-oriented.

### Seven-Day Aptitude Plan

**Day 1**
- Percentages.
- Profit and loss.
- Discount.
- 30 timed questions.

**Day 2**
- Ratio and proportion.
- Averages.
- Mixtures.
- Partnership.

**Day 3**
- Time, speed, and distance.
- Trains.
- Boats and streams.
- 25 timed questions.

**Day 4**
- Time and work.
- Pipes and cisterns.
- Simple and compound interest.

**Day 5**
- Number system.
- HCF and LCM.
- Permutations.
- Combinations.
- Probability.

**Day 6**
- Number series.
- Alphabet series.
- Coding-decoding.
- Directions.
- Blood relations.
- Syllogisms.

**Day 7**
- Grammar.
- Vocabulary.
- Reading comprehension.
- Para jumbles.
- One complete timed aptitude mock.

### Final Aptitude Revision Priority

For the Virtusa assessment, revise these topics first:
- Percentages.
- Profit, loss, and discount.
- Ratio and proportion.
- Averages.
- Time, speed, and distance.
- Time and work.
- Simple and compound interest.
- HCF and LCM.
- Number system and divisibility.
- Permutations and combinations.
- Probability.
- Number series.
- Alphabet series.
- Coding-decoding.
- Direction sense.
- Blood relations.
- Syllogisms.
- Data sufficiency.
- Grammar and sentence correction.
- Reading comprehension and vocabulary.`,
    quiz: [
      {
            "q": "What is the opposite direction of north-east?",
            "options": [
                  "Effect",
                  "South-west",
                  "Fast or quick",
                  "No. The black animals may not be cats"
            ],
            "answer": 1,
            "explanation": "Correct answer: South-west."
      },
      {
            "q": "If all cats are animals and some animals are black, can we conclude some cats are black?",
            "options": [
                  "South-west",
                  "Effect",
                  "Contract or shrink",
                  "No. The black animals may not be cats"
            ],
            "answer": 3,
            "explanation": "Correct answer: No. The black animals may not be cats."
      },
      {
            "q": "Choose the correct word: “The effect/affect of the decision was significant.”",
            "options": [
                  "Fast or quick",
                  "South-west",
                  "No. The black animals may not be cats",
                  "Effect"
            ],
            "answer": 3,
            "explanation": "Correct answer: Effect."
      },
      {
            "q": "What is the antonym of “expand”?",
            "options": [
                  "Contract or shrink",
                  "Effect",
                  "No. The black animals may not be cats",
                  "South-west"
            ],
            "answer": 0,
            "explanation": "Correct answer: Contract or shrink."
      }
],
    drill: [
      "Revise: Exam Strategy",
      "Revise: Seven-Day Aptitude Plan",
      "Revise: Final Aptitude Revision Priority"
],
  },
];
