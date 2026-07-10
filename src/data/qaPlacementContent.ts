import type { CourseModule } from "./courseModuleTypes";

export const qaPlacementModules: CourseModule[] = [
  {
    "id": "qaPlacementModules-m1",
    "number": 1,
    "title": "Number System & Arithmetic Basics",
    "emoji": "🧩",
    "summary": "This module is the foundation of quantitative aptitude. If this is strong, the rest of arithmetic becomes much easier because most exam questions ultimately depend on number properties, simplification, and percentage log",
    "content": "## Module 1 — Number System & Arithmetic Basics\n\nThis module is the foundation of quantitative aptitude. If this is strong, the rest of arithmetic becomes much easier because most exam questions ultimately depend on number properties, simplification, and percentage logic.\n1. Number System\nTitle: Understanding how numbers behave\nThe number system includes integers, rational numbers, irrational numbers, fractions, and decimal forms. In placement exams, the focus is usually on how numbers are classified and how they interact in calculations.\nNumber types\n* Integers: ..., -2, -1, 0, 1, 2, ...\n* Rational numbers: can be written as pq\\frac{p}{q}qp​, where q≠0q \\neq 0q=0.\n* Irrational numbers: cannot be written as a simple fraction, such as 2\\sqrt{2}2​ or π\\piπ.\n* Natural numbers: 1, 2, 3, ...\n* Whole numbers: 0, 1, 2, 3, ...\nLCM and HCF\n* HCF is the greatest number that divides all given numbers.\n* LCM is the smallest number divisible by all given numbers.\nKey formulas\nIf two numbers are aaa and bbb, then:\na×b=HCF×LCMa \\times b = \\text{HCF} \\times \\text{LCM}a×b=HCF×LCM\nThis is very useful in direct exam questions.\nDivisibility rules\n* Divisible by 2: last digit even.\n* Divisible by 3: sum of digits divisible by 3.\n* Divisible by 4: last two digits divisible by 4.\n* Divisible by 5: last digit 0 or 5.\n* Divisible by 6: divisible by 2 and 3.\n* Divisible by 8: last three digits divisible by 8.\n* Divisible by 9: sum of digits divisible by 9.\n* Divisible by 11: difference between sums of alternating digits divisible by 11.\nTricks\n* For HCF, break numbers into prime factors.\n* For LCM, take the highest power of every prime factor.\n* If a number ends in 0, it is divisible by 2, 5, and 10.\n* Use digit-sum checks before doing full division.\nNumerical example\nFind HCF and LCM of 12 and 18.\n* 12=22×312 = 2^2 \\times 312=22×3\n* 18=2×3218 = 2 \\times 3^218=2×32\nSo:\n* HCF = 2×3=62 \\times 3 = 62×3=6\n* LCM = 22×32=362^2 \\times 3^2 = 3622×32=36\n\n---\n\n2. Simplification\nTitle: Reducing expressions quickly\nSimplification questions test arithmetic speed and order of operations.\nBODMAS rule\n* Brackets\n* Orders\n* Division\n* Multiplication\n* Addition\n* Subtraction\nSurds\nSurds are expressions involving roots that cannot be simplified into whole numbers.\nExamples:\n* 2\\sqrt{2}2​\n* 353\\sqrt{5}35​\nIndices\nRules:\n* am×an=am+na^m \\times a^n = a^{m+n}am×an=am+n\n* aman=am−n\\frac{a^m}{a^n} = a^{m-n}anam​=am−n\n* (am)n=amn(a^m)^n = a^{mn}(am)n=amn\n* a0=1a^0 = 1a0=1, where a≠0a \\neq 0a=0\nApproximation\nApproximation is used when exact calculation is not needed.\nExamples:\n* 49≈5049 \\approx 5049≈50\n* 101≈10\\sqrt{101} \\approx 10101​≈10\nTricks\n* Always simplify brackets first.\n* Convert surds into manageable parts.\n* Use approximation when options are far apart.\n* Estimate before calculating if time is short.\nNumerical example\n18+6×2=18+12=3018 + 6 \\times 2 = 18 + 12 = 3018+6×2=18+12=30\nnot\n(18+6)×2=48(18 + 6) \\times 2 = 48(18+6)×2=48\nBecause multiplication comes before addition.\n\n---\n\n3. Percentage\nTitle: A way to express parts of 100\nPercentage means “per hundred.” It is one of the most common topics in aptitude exams.\nFormula\nPercentage=PartWhole×100\\text{Percentage} = \\frac{\\text{Part}}{\\text{Whole}} \\times 100Percentage=WholePart​×100\nPercentage change\nPercentage change=New−OldOld×100\\text{Percentage change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100Percentage change=OldNew−Old​×100\nReverse percentage\nUsed when the final value is known and original value is needed.\nIf final value after a p%p\\%p% increase is FFF, then:\nOriginal=F1+p/100\\text{Original} = \\frac{F}{1 + p/100}Original=1+p/100F​\nIf final value after a p%p\\%p% decrease is FFF, then:\nOriginal=F1−p/100\\text{Original} = \\frac{F}{1 - p/100}Original=1−p/100F​\nUseful shortcuts\n* 10%=11010\\% = \\frac{1}{10}10%=101​\n* 20%=1520\\% = \\frac{1}{5}20%=51​\n* 25%=1425\\% = \\frac{1}{4}25%=41​\n* 50%=1250\\% = \\frac{1}{2}50%=21​\nNumerical example\nIf a value increases from 200 to 250:\n250−200200×100=25%\\frac{250-200}{200}\\times100 = 25\\%200250−200​×100=25%\n\n---\n\n4. Profit, Loss & Discount\nTitle: Business arithmetic basics\nThese questions are usually direct and formula-based.\nFormulas\n* Profit=SP−CP\\text{Profit} = \\text{SP} - \\text{CP}Profit=SP−CP\n* Loss=CP−SP\\text{Loss} = \\text{CP} - \\text{SP}Loss=CP−SP\n* Profit %=ProfitCP×100\\text{Profit \\%} = \\frac{\\text{Profit}}{\\text{CP}} \\times 100Profit %=CPProfit​×100\n* Loss %=LossCP×100\\text{Loss \\%} = \\frac{\\text{Loss}}{\\text{CP}} \\times 100Loss %=CPLoss​×100\nWhere:\n* CP = Cost Price\n* SP = Selling Price\n* MP = Marked Price\nDiscount\nDiscount=MP−SP\\text{Discount} = \\text{MP} - \\text{SP}Discount=MP−SP\nDiscount %=DiscountMP×100\\text{Discount \\%} = \\frac{\\text{Discount}}{\\text{MP}} \\times 100Discount %=MPDiscount​×100\nSuccessive discounts\nIf discounts of a%a\\%a% and b%b\\%b% are given, then total discount is:\na+b−ab100a + b - \\frac{ab}{100}a+b−100ab​\nMarkup\nMarkup means increasing the cost price to mark a higher price before offering discount.\nNumerical example\nIf CP = 400 and SP = 500:\n* Profit = 100\n* Profit % = 100400×100=25%\\frac{100}{400}\\times100 = 25\\%400100​×100=25%\nIf marked price is 1000 and discount is 10%:\n* SP = 900\nTrick\nA profit of x%x\\%x% and a loss of x%x\\%x% are not equal. The loss is always more impactful because it is calculated on a different base.\n\n---\n\nApproach for Module 1\nUse this flow in exams:\n1. Identify whether the question is about number properties, simplification, percentage, or profit-loss.\n2. Apply divisibility or factorization for number system questions.\n3. Use BODMAS carefully for simplification.\n4. Convert percentage questions into fraction logic where possible.\n5. For profit-loss and discount, keep CP, SP, and MP clear.\n6. Use approximations only when exact arithmetic is not necessary.\n\n---\n\nTips and Tricks\nNumber system\n* Prime factorization helps with LCM and HCF.\n* Use divisibility rules to save time.\n* Convert decimals and fractions quickly when needed.\nSimplification\n* Follow BODMAS strictly.\n* Handle powers and roots before addition and subtraction.\n* Use approximations to eliminate wrong options fast.\nPercentage\n* Memorize common fractions of percentages.\n* Reverse percentage is common in exam problems.\nProfit, loss, and discount\n* Keep the base price in mind.\n* Use successive discount formula for back-to-back discounts.\n* Profit and loss percentages always depend on CP.\n\n---\n\nQuick Formula Sheet\n* a×b=HCF×LCMa \\times b = \\text{HCF} \\times \\text{LCM}a×b=HCF×LCM\n* Percentage=PartWhole×100\\text{Percentage} = \\frac{\\text{Part}}{\\text{Whole}} \\times 100Percentage=WholePart​×100\n* Profit=SP−CP\\text{Profit} = \\text{SP} - \\text{CP}Profit=SP−CP\n* Loss=CP−SP\\text{Loss} = \\text{CP} - \\text{SP}Loss=CP−SP\n* Discount=MP−SP\\text{Discount} = \\text{MP} - \\text{SP}Discount=MP−SP\n* Successive discount = a+b−ab100a + b - \\frac{ab}{100}a+b−100ab​\n\n---\n\nModule 1 Revision Sheet\n* Know the types of numbers and divisibility rules.\n* HCF and LCM are built from prime factors.\n* Simplification depends on BODMAS, surds, and indices.\n* Percentage questions should be converted into fraction logic when possible.\n* Profit, loss, and discount depend on CP, SP, and MP.\n* Reverse percentage is a very common exam trick.\nPractice Drill\nTry these:\n1. Find HCF and LCM of two numbers.\n2. Check divisibility by 3, 9, and 11.\n3. Simplify an expression using BODMAS.\n4. Approximate a square root quickly.\n5. Find percentage increase and decrease.\n6. Solve a reverse percentage question.\n7. Calculate profit, loss, and discount.\n8. Solve one successive discount problem.",
    "quiz": [
      {
        "q": "What is a core focus of Module 1: Number System & Arithmetic Basics?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 1 centers on Number System & Arithmetic Basics, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Number System & Arithmetic Basics important for placement preparation?",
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
        "q": "Best way to master Number System & Arithmetic Basics?",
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
      "List 3 real-world examples that use Number System & Arithmetic Basics.",
      "Explain Number System & Arithmetic Basics to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Number System & Arithmetic Basics.",
      "Rewrite Module 1 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m2",
    "number": 2,
    "title": "Ratio, Average & Mixtures",
    "emoji": "⚙️",
    "summary": "This module is a core scoring area in quantitative aptitude because many problems can be reduced to proportional thinking. If you can move cleanly between ratios, weighted averages, and mixture logic, you can solve a lar",
    "content": "## Module 2 — Ratio, Average & Mixtures\n\nThis module is a core scoring area in quantitative aptitude because many problems can be reduced to proportional thinking. If you can move cleanly between ratios, weighted averages, and mixture logic, you can solve a large set of placement questions faster.\n1. Ratio & Proportion\nTitle: Comparing quantities\nA ratio compares two quantities of the same kind. Proportion means two ratios are equal.\nRatio form\nIf two quantities are aaa and bbb, their ratio is:\na:boraba:b \\quad \\text{or} \\quad \\frac{a}{b}a:borba​\nProportion form\nab=cd\\frac{a}{b} = \\frac{c}{d}ba​=dc​\nThis is also written as a:b::c:da:b::c:da:b::c:d.\nKey properties\n* Ratios should be in the same units.\n* Ratios can be simplified like fractions.\n* Compound ratio is obtained by multiplying corresponding terms.\nCompound ratio\nIf ratios are a:ba:ba:b and c:dc:dc:d, then compound ratio is:\nac:bdac : bdac:bd\nNumerical example\nIf a:b=2:3a:b = 2:3a:b=2:3 and b:c=4:5b:c = 4:5b:c=4:5, then make bbb common:\n* First ratio: 2:32:32:3\n* Second ratio: 4:54:54:5\nTake LCM of 3 and 4 = 12:\n* First becomes 8:128:128:12\n* Second becomes 12:1512:1512:15\nSo:\na:b:c=8:12:15a:b:c = 8:12:15a:b:c=8:12:15\nTricks\n* Always reduce ratios first.\n* Make units the same before comparing.\n* For compound ratio, multiply across rather than adding.\n\n---\n\n2. Partnership\nTitle: Profit sharing with capital and time\nPartnership questions use the idea that profit is divided based on both investment and time.\nFormula\nProfit share is proportional to:\nCapital×Time\\text{Capital} \\times \\text{Time}Capital×Time\nIf A invests C1C_1C1​ for T1T_1T1​, and B invests C2C_2C2​ for T2T_2T2​, then:\nA:B=C1T1:C2T2A:B = C_1T_1 : C_2T_2A:B=C1​T1​:C2​T2​\nNumerical example\n* A invests 5000 for 12 months.\n* B invests 6000 for 10 months.\nThen profit ratio:\n5000×12:6000×10=60000:60000=1:15000 \\times 12 : 6000 \\times 10 = 60000 : 60000 = 1:15000×12:6000×10=60000:60000=1:1\nTricks\n* If one person joins later, their time is shorter.\n* If one capital changes midway, split the period into parts.\n* Convert months and years carefully.\n\n---\n\n3. Averages\nTitle: Central value of a group\nAverage is the sum of values divided by the number of values.\nFormula\nAverage=Sum of observationsNumber of observations\\text{Average} = \\frac{\\text{Sum of observations}}{\\text{Number of observations}}Average=Number of observationsSum of observations​\nWeighted average\nUsed when different groups have different sizes.\nWeighted average=∑(wixi)∑wi\\text{Weighted average} = \\frac{\\sum (w_i x_i)}{\\sum w_i}Weighted average=∑wi​∑(wi​xi​)​\nwhere wiw_iwi​ are weights and xix_ixi​ are values.\nCombined average\nIf group A has average aaa and group B has average bbb, the combined average is:\nn1a+n2bn1+n2\\frac{n_1a + n_2b}{n_1+n_2}n1​+n2​n1​a+n2​b​\nAge-based problems\nIf average age changes after adding or removing a person, use total sum logic.\nNumerical example\nClass A has 10 students with average 60. Class B has 15 students with average 70.\nCombined average:\n10⋅60+15⋅7025=600+105025=66\\frac{10 \\cdot 60 + 15 \\cdot 70}{25} = \\frac{600 + 1050}{25} = 662510⋅60+15⋅70​=25600+1050​=66\nTricks\n* Always use total sum when possible.\n* Combined average lies between the two averages.\n* For age problems, think in terms of total age, not just average.\n\n---\n\n4. Mixtures & Alligation\nTitle: Mixing quantities with different values\nMixture problems involve combining two or more substances with different concentrations, prices, or qualities.\nAlligation idea\nIf two quantities with values C1C_1C1​ and C2C_2C2​ are mixed to get mean value MMM, then quantities are in inverse difference ratio:\nCheaper:Dearer=(C2−M):(M−C1)\\text{Cheaper} : \\text{Dearer} = (C_2 - M) : (M - C_1)Cheaper:Dearer=(C2​−M):(M−C1​)\nNumerical example\nMix milk costing 40 per litre and water costing 0 per litre to get a mixture worth 10 per litre.\nThen ratio:\nMilk:Water=(10−0):(40−10)=10:30=1:3\\text{Milk} : \\text{Water} = (10 - 0) : (40 - 10) = 10:30 = 1:3Milk:Water=(10−0):(40−10)=10:30=1:3\nKey idea\nAlligation is a fast cross method for mixture questions.\nTricks\n* Use alligation when only two components are involved.\n* If one quantity is replaced repeatedly, use replacement logic.\n* For concentration problems, treat percentage like strength.\n\n---\n\nApproach for Module 2\nUse this thinking sequence:\n1. Identify whether the question is about ratio, partnership, average, or mixture.\n2. Convert everything into the same unit or same base.\n3. For ratio problems, simplify and equalize common terms.\n4. For partnership, use capital × time.\n5. For average, use total sum and combined average.\n6. For mixtures, use alligation or weighted mean.\n7. Avoid doing long calculations when a ratio shortcut exists.\n\n---\n\nTips and Tricks\nRatio & proportion\n* Always reduce ratios before using them.\n* Keep units consistent.\n* Compound ratio is multiplication, not addition.\nPartnership\n* Profit share depends on both investment and duration.\n* If money is added later, split the time carefully.\nAverages\n* Use sum = average × count.\n* Combined average is a weighted mean.\n* Average is a midpoint measure, not just a simple total.\nMixtures\n* Alligation gives the ratio directly.\n* Weighted average works well for concentration and price problems.\n\n---\n\nQuick Formula Sheet\n* Ratio: a:b=aba:b = \\frac{a}{b}a:b=ba​\n* Proportion: ab=cd\\frac{a}{b} = \\frac{c}{d}ba​=dc​\n* Compound ratio: ac:bdac:bdac:bd\n* Partnership share: C×TC \\times TC×T\n* Average: sumcount\\frac{\\text{sum}}{\\text{count}}countsum​\n* Combined average: n1a+n2bn1+n2\\frac{n_1a+n_2b}{n_1+n_2}n1​+n2​n1​a+n2​b​\n* Alligation ratio: (Dearer−Mean):(Mean−Cheaper)(\\text{Dearer} - \\text{Mean}) : (\\text{Mean} - \\text{Cheaper})(Dearer−Mean):(Mean−Cheaper)\n\n---\n\nModule 2 Revision Sheet\n* Ratio compares quantities; proportion equates ratios.\n* Partnership uses capital multiplied by time.\n* Average is based on total sum and number of observations.\n* Weighted average is important for combined groups.\n* Alligation is the shortcut for mixture problems.\n* Keep units, time, and quantities aligned before calculating.\nPractice Drill\nTry these:\n1. Simplify a ratio and find a compound ratio.\n2. Solve a partnership profit-sharing problem.\n3. Find the average of a list of values.\n4. Calculate a combined average of two groups.\n5. Solve an age-based average problem.\n6. Use alligation for a mixture question.\n7. Convert a ratio problem into a proportion.\n8. Explain why weighted average is useful in aptitude problems.",
    "quiz": [
      {
        "q": "What is a core focus of Module 2: Ratio, Average & Mixtures?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 2 centers on Ratio, Average & Mixtures, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Ratio, Average & Mixtures important for placement preparation?",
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
        "q": "Best way to master Ratio, Average & Mixtures?",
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
      "List 3 real-world examples that use Ratio, Average & Mixtures.",
      "Explain Ratio, Average & Mixtures to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Ratio, Average & Mixtures.",
      "Rewrite Module 2 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m3",
    "number": 3,
    "title": "Time, Speed & Work",
    "emoji": "📊",
    "summary": "This module is one of the most formula-driven parts of quantitative aptitude. The key is to convert every problem into rates, then combine speed, time, and work logically instead of solving it by guesswork. 1. Time, Spee",
    "content": "## Module 3 — Time, Speed & Work\n\nThis module is one of the most formula-driven parts of quantitative aptitude. The key is to convert every problem into rates, then combine speed, time, and work logically instead of solving it by guesswork.\n1. Time, Speed & Distance\nTitle: Motion basics\nSpeed, distance, and time are linked by a simple relationship:\nSpeed=DistanceTime\\text{Speed} = \\frac{\\text{Distance}}{\\text{Time}}Speed=TimeDistance​\nFrom this:\nDistance=Speed×Time\\text{Distance} = \\text{Speed} \\times \\text{Time}Distance=Speed×Time\nTime=DistanceSpeed\\text{Time} = \\frac{\\text{Distance}}{\\text{Speed}}Time=SpeedDistance​\nUnits\n* Speed may be in km/h, m/s, or m/min.\n* Distance must match the time unit.\n* Convert units carefully before solving.\nRelative speed\nRelative speed is used when two objects move toward or away from each other.\n* Same direction:\nRelative speed=∣v1−v2∣\\text{Relative speed} = |v_1 - v_2|Relative speed=∣v1​−v2​∣\n* Opposite direction:\nRelative speed=v1+v2\\text{Relative speed} = v_1 + v_2Relative speed=v1​+v2​\nTrains\nTrain questions often involve:\n* Crossing a pole.\n* Crossing a platform.\n* Crossing another train.\nBoat and stream\n* Downstream speed:\nBoat speed+Stream speed\\text{Boat speed} + \\text{Stream speed}Boat speed+Stream speed\n* Upstream speed:\nBoat speed−Stream speed\\text{Boat speed} - \\text{Stream speed}Boat speed−Stream speed\nNumerical example\nA car travels 120 km in 3 hours.\nSpeed=1203=40 km/h\\text{Speed} = \\frac{120}{3} = 40 \\text{ km/h}Speed=3120​=40 km/h\nTricks\n* Convert km/h to m/s using:\n1 km/h=518 m/s1 \\text{ km/h} = \\frac{5}{18} \\text{ m/s}1 km/h=185​ m/s\n* Convert m/s to km/h using:\n1 m/s=185 km/h1 \\text{ m/s} = \\frac{18}{5} \\text{ km/h}1 m/s=518​ km/h\n* For relative motion, identify direction first.\n\n---\n\n2. Time & Work\nTitle: Work as a rate\nWork questions are based on how much of a task is completed in a given time.\nCore formula\nIf A completes a work in xxx days, then A’s 1-day work is:\n1x\\frac{1}{x}x1​\nIf A and B work together, their combined 1-day work is:\n1x+1y\\frac{1}{x} + \\frac{1}{y}x1​+y1​\nTotal work\nUsually assumed to be 1 unit unless otherwise stated.\nEfficiency\nEfficiency is the amount of work done per unit time.\n* More efficient person finishes more work in the same time.\n* If efficiency ratio is a:ba:ba:b, then work done ratio is also a:ba:ba:b.\nPipes and cisterns\nThese are work problems with filling and emptying tanks.\n* Inlet adds work.\n* Outlet removes work.\nNumerical example\nA can complete a task in 10 days, B in 15 days.\nCombined work per day:\n110+115=3+230=530=16\\frac{1}{10} + \\frac{1}{15} = \\frac{3+2}{30} = \\frac{5}{30} = \\frac{1}{6}101​+151​=303+2​=305​=61​\nSo together they finish in 6 days.\nTricks\n* Take LCM of days for easier calculation.\n* Use unit work method if fractions feel slow.\n* If one person is twice as efficient, they do twice the work in same time.\n\n---\n\n3. Simple Interest\nTitle: Interest on principal only\nSimple Interest is calculated only on the original principal.\nFormula\nSI=P×R×T100\\text{SI} = \\frac{P \\times R \\times T}{100}SI=100P×R×T​\nWhere:\n* PPP = Principal\n* RRR = Rate per annum\n* TTT = Time in years\nAmount\nA=P+SIA = P + SIA=P+SI\nNumerical example\nIf P=1000P = 1000P=1000, R=10%R = 10\\%R=10%, T=2T = 2T=2 years:\nSI=1000×10×2100=200SI = \\frac{1000 \\times 10 \\times 2}{100} = 200SI=1001000×10×2​=200\nA=1200A = 1200A=1200\nTricks\n* SI grows linearly with time.\n* If rate is fixed and time doubles, interest doubles.\n\n---\n\n4. Compound Interest\nTitle: Interest on interest\nCompound Interest is calculated on principal plus accumulated interest.\nFormula\nA=P(1+R100)TA = P\\left(1 + \\frac{R}{100}\\right)^TA=P(1+100R​)T\nThen:\nCI=A−PCI = A - PCI=A−P\nNumerical example\nIf P=1000P = 1000P=1000, R=10%R = 10\\%R=10%, T=2T = 2T=2:\nA=1000(1.1)2=1210A = 1000(1.1)^2 = 1210A=1000(1.1)2=1210\nCI=210CI = 210CI=210\nDifference between SI and CI\nFor 2 years, CI is usually more than SI because interest is added on interest.\nDoubling time\nApproximate doubling time can be estimated using the rule of 72:\nDoubling time≈72R\\text{Doubling time} \\approx \\frac{72}{R}Doubling time≈R72​\nFor a 12% rate:\n7212=6 years\\frac{72}{12} = 6 \\text{ years}1272​=6 years\nTricks\n* For 2 years, compare SI and CI using:\nCI−SI=PR21002CI - SI = \\frac{P R^2}{100^2}CI−SI=1002PR2​\n* Compound interest grows faster than simple interest.\n\n---\n\nApproach for Module 3\nUse this thinking sequence:\n1. Identify whether the problem is about motion or work.\n2. For motion, write the speed-distance-time formula first.\n3. For relative motion, determine direction before calculation.\n4. For work, convert everything into daily work rates.\n5. For pipes, treat inlet as positive and outlet as negative.\n6. For interest, use SI for linear growth and CI for compounding growth.\n\n---\n\nTips and Tricks\nTime, speed & distance\n* Always check units first.\n* Relative speed depends on direction.\n* Train problems become easy when you use relative speed and total length.\nTime & work\n* Convert the whole problem into fractions of work.\n* LCM helps when multiple people are involved.\n* Efficiency is inverse of time.\nSimple interest\n* Use direct formula.\n* Keep time in years unless stated otherwise.\nCompound interest\n* Use amount formula for quick calculations.\n* For repeated years, powers matter.\n* Rule of 72 gives a fast approximation.\n\n---\n\nQuick Formula Sheet\n* S=DTS = \\frac{D}{T}S=TD​\n* D=S×TD = S \\times TD=S×T\n* T=DST = \\frac{D}{S}T=SD​\n* Relative speed same direction: ∣v1−v2∣|v_1 - v_2|∣v1​−v2​∣\n* Relative speed opposite direction: v1+v2v_1 + v_2v1​+v2​\n* 1 km/h=518 m/s1 \\text{ km/h} = \\frac{5}{18} \\text{ m/s}1 km/h=185​ m/s\n* Work done by A in 1 day = 1x\\frac{1}{x}x1​ if A finishes in xxx days\n* SI=PRT100SI = \\frac{PRT}{100}SI=100PRT​\n* A=P(1+R100)TA = P(1 + \\frac{R}{100})^TA=P(1+100R​)T\n\n---\n\nModule 3 Revision Sheet\n* Speed, distance, and time are linked by a direct formula.\n* Relative speed changes based on movement direction.\n* Train and boat problems are just relative motion problems.\n* Work problems are easiest when converted into rates.\n* SI is linear; CI grows on accumulated interest.\n* Rule of 72 gives a fast doubling-time estimate.\nPractice Drill\nTry these:\n1. Find speed from distance and time.\n2. Solve a relative speed problem.\n3. Solve a train crossing problem.\n4. Find how long two people take together to finish a job.\n5. Solve a pipe and cistern question.\n6. Calculate simple interest for 3 years.\n7. Calculate compound interest for 2 years.\n8. Compare SI and CI for the same principal, rate, and time.",
    "quiz": [
      {
        "q": "What is a core focus of Module 3: Time, Speed & Work?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 3 centers on Time, Speed & Work, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Time, Speed & Work important for placement preparation?",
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
        "q": "Best way to master Time, Speed & Work?",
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
      "List 3 real-world examples that use Time, Speed & Work.",
      "Explain Time, Speed & Work to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Time, Speed & Work.",
      "Rewrite Module 3 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m4",
    "number": 4,
    "title": "Algebra & Equations",
    "emoji": "🚀",
    "summary": "This module is about turning words and relationships into mathematical expressions and solving them efficiently. In placement exams, algebra questions are usually straightforward if you define variables cleanly and keep ",
    "content": "## Module 4 — Algebra & Equations\n\nThis module is about turning words and relationships into mathematical expressions and solving them efficiently. In placement exams, algebra questions are usually straightforward if you define variables cleanly and keep track of signs, roots, and constraints.\n1. Linear Equations\nTitle: One-step and two-step algebra\nA linear equation is an equation where the highest power of the variable is 1.\nBasic form\nax+b=cax+b=cax+b=c\nSolving steps\n1. Collect variable terms on one side.\n2. Move constant terms to the other side.\n3. Divide by the coefficient of the variable.\nNumerical example\nSolve:\n3x+5=203x+5=203x+5=20\n3x=153x=153x=15\nx=5x=5x=5\nTwo-variable equations\nLinear equations with two variables represent lines.\nExample:\n2x+3y=122x+3y=122x+3y=12\nWord to equation conversion\nTranslate phrases into variables:\n* “sum of a number and 7” → x+7x+7x+7\n* “twice a number” → 2x2x2x\n* “difference between a number and 4” → x−4x-4x−4\nTricks\n* Change words into symbols carefully.\n* Keep both sides balanced.\n* Check solutions by substitution.\n\n---\n\n2. Quadratic Equations\nTitle: Equations with x2x^2x2\nA quadratic equation has the form:\nax2+bx+c=0ax^2+bx+c=0ax2+bx+c=0\nwhere a≠0a \\neq 0a=0.\nCommon methods\n* Factorisation.\n* Completing the square.\n* Quadratic formula.\nQuadratic formula\nx=−b±b2−4ac2ax=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}x=2a−b±b2−4ac​​\nDiscriminant\nD=b2−4acD=b^2-4acD=b2−4ac\nIt tells the nature of roots:\n* D>0D>0D>0: two distinct real roots\n* D=0D=0D=0: equal real roots\n* D<0D<0D<0: no real roots\nSum and product of roots\nIf roots are α\\alphaα and β\\betaβ, then:\nα+β=−ba\\alpha+\\beta = -\\frac{b}{a}α+β=−ab​\nαβ=ca\\alpha\\beta = \\frac{c}{a}αβ=ac​\nNumerical example\nSolve:\nx2−5x+6=0x^2-5x+6=0x2−5x+6=0\n(x−2)(x−3)=0(x-2)(x-3)=0(x−2)(x−3)=0\nSo x=2x=2x=2 or x=3x=3x=3.\nTricks\n* Try factorisation first if coefficients are small.\n* Use discriminant to check root type quickly.\n* Memorize sum/product relationships.\n\n---\n\n3. Inequalities\nTitle: Comparison statements\nInequalities compare two expressions using:\n* >>>\n* <<<\n* ≥\\ge≥\n* ≤\\le≤\nExample\n2x+3>72x+3>72x+3>7\n2x>42x>42x>4\nx>2x>2x>2\nImportant rule\nIf you multiply or divide by a negative number, the inequality sign reverses.\nExample:\n−2x<6-2x<6−2x<6\nDivide by -2:\nx>−3x>-3x>−3\nNumber line representation\nUse open circles for >>> or <<<, and closed circles for ≥\\ge≥ or ≤\\le≤.\nTricks\n* Always check sign reversal.\n* Express the answer clearly on a number line if needed.\n* Combine inequalities carefully when there are two conditions.\n\n---\n\n4. Progressions\nTitle: Arithmetic and geometric patterns\nProgressions are sequences with a logical pattern.\nArithmetic Progression (AP)\nIn AP, the difference between consecutive terms is constant.\nAP formulas\n* nth term:\nan=a+(n−1)da_n = a + (n-1)dan​=a+(n−1)d\n* Sum of first nnn terms:\nSn=n2[2a+(n−1)d]S_n = \\frac{n}{2}[2a+(n-1)d]Sn​=2n​[2a+(n−1)d]\nWhere:\n* aaa = first term\n* ddd = common difference\nGeometric Progression (GP)\nIn GP, the ratio between consecutive terms is constant.\nGP formulas\n* nth term:\nan=arn−1a_n = ar^{n-1}an​=arn−1\n* Sum of first nnn terms:\nSn=arn−1r−1(r≠1)S_n = a\\frac{r^n-1}{r-1} \\quad (r \\neq 1)Sn​=ar−1rn−1​(r=1)\nWhere:\n* rrr = common ratio\nHarmonic Mean\nIf two numbers are aaa and bbb, harmonic mean is:\nHM=2aba+bHM = \\frac{2ab}{a+b}HM=a+b2ab​\nNumerical example\nAP: 2,5,8,11,...2, 5, 8, 11, ...2,5,8,11,...\n* a=2a=2a=2, d=3d=3d=3\n* 5th term:\na5=2+(5−1)3=14a_5 = 2 + (5-1)3 = 14a5​=2+(5−1)3=14\nTricks\n* AP = add same number each time.\n* GP = multiply by same number each time.\n* For sums, use formulas rather than adding term by term.\n\n---\n\nApproach for Module 4\nUse this flow:\n1. Identify whether the problem is linear, quadratic, inequality-based, or sequence-based.\n2. For equations, isolate the variable step by step.\n3. For quadratics, try factorisation first.\n4. For inequalities, remember sign reversal with negative numbers.\n5. For AP/GP, identify the first term and common difference or ratio.\n6. Convert word problems into equations before solving.\n\n---\n\nTips and Tricks\nLinear equations\n* Move like terms together.\n* Verify answers by substitution.\n* Watch for fractions and brackets.\nQuadratic equations\n* Factorise quickly when possible.\n* Use discriminant to know the nature of roots.\n* Remember root sum and product formulas.\nInequalities\n* Flip the sign when multiplying or dividing by a negative.\n* Represent solutions on the number line.\nProgressions\n* Memorize AP and GP formulas.\n* Check whether the sequence is additive or multiplicative.\n* Use nth term formulas for missing-term questions.\n\n---\n\nQuick Formula Sheet\n* Linear equation: ax+b=cax+b=cax+b=c\n* Quadratic formula: −b±b2−4ac2a\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}2a−b±b2−4ac​​\n* Discriminant: D=b2−4acD=b^2-4acD=b2−4ac\n* Root sum: −ba-\\frac{b}{a}−ab​\n* Root product: ca\\frac{c}{a}ac​\n* AP nth term: a+(n−1)da+(n-1)da+(n−1)d\n* AP sum: n2[2a+(n−1)d]\\frac{n}{2}[2a+(n-1)d]2n​[2a+(n−1)d]\n* GP nth term: arn−1ar^{n-1}arn−1\n* GP sum: arn−1r−1a\\frac{r^n-1}{r-1}ar−1rn−1​\n* Harmonic mean: 2aba+b\\frac{2ab}{a+b}a+b2ab​\n\n---\n\nModule 4 Revision Sheet\n* Linear equations are solved by isolating the variable.\n* Quadratic equations can be solved by factorisation or formula.\n* Discriminant tells the nature of roots.\n* Inequalities reverse sign when multiplied or divided by a negative.\n* AP has constant difference; GP has constant ratio.\n* Harmonic mean is useful when average rate is involved.\nPractice Drill\nTry these:\n1. Solve a linear equation with brackets.\n2. Solve a quadratic by factorisation.\n3. Use the quadratic formula once.\n4. Determine the sign of an inequality after division by a negative.\n5. Find the 10th term of an AP.\n6. Find the sum of first 8 terms of an AP.\n7. Find the 5th term of a GP.\n8. Translate a word problem into an algebraic equation.",
    "quiz": [
      {
        "q": "What is a core focus of Module 4: Algebra & Equations?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 4 centers on Algebra & Equations, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Algebra & Equations important for placement preparation?",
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
        "q": "Best way to master Algebra & Equations?",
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
      "List 3 real-world examples that use Algebra & Equations.",
      "Explain Algebra & Equations to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Algebra & Equations.",
      "Rewrite Module 4 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m5",
    "number": 5,
    "title": "Permutation, Combination & Probability",
    "emoji": "🎯",
    "summary": "This module is about counting arrangements, choosing items, and measuring chance. It is very important in placement aptitude because many questions look tricky but reduce to a small set of counting rules. 1. Permutations",
    "content": "## Module 5 — Permutation, Combination & Probability\n\nThis module is about counting arrangements, choosing items, and measuring chance. It is very important in placement aptitude because many questions look tricky but reduce to a small set of counting rules.\n1. Permutations\nTitle: Arrangements where order matters\nPermutation means arranging items in a specific order. If the order changes, the arrangement changes.\nBasic formula\nIf you want to arrange rrr items out of nnn distinct items:\nnPr=n!(n−r)!{}^nP_r = \\frac{n!}{(n-r)!}nPr​=(n−r)!n!​\nFull arrangement\nIf all nnn items are arranged:\nn!n!n!\nWith repetition\nIf repetition is allowed, then:\nnrn^rnr\nCircular permutation\nIf nnn distinct objects are arranged in a circle:\n(n−1)!(n-1)!(n−1)!\nFor necklace-type arrangements, reflection may also matter depending on the question.\nNumerical example\nHow many ways can 3 people be arranged out of 5?\n5P3=5!2!=60{}^5P_3 = \\frac{5!}{2!} = 605P3​=2!5!​=60\nTricks\n* Order matters in permutation.\n* Use permutation when arranging seats, ranks, codes, or passwords.\n* If items repeat, divide by repeated factorials.\n\n---\n\n2. Combinations\nTitle: Selections where order does not matter\nCombination means choosing items where order is irrelevant.\nBasic formula\nnCr=n!r!(n−r)!{}^nC_r = \\frac{n!}{r!(n-r)!}nCr​=r!(n−r)!n!​\nRelation between permutation and combination\nnPr=nCr×r!{}^nP_r = {}^nC_r \\times r!nPr​=nCr​×r!\nNumerical example\nChoose 3 people from 5:\n5C3=5!3!2!=10{}^5C_3 = \\frac{5!}{3!2!} = 105C3​=3!2!5!​=10\nConstrained selection\nThese are common exam questions:\n* At least one.\n* At most one.\n* Exactly kkk.\n* No two adjacent.\nTricks\n* Selection problems usually use combinations.\n* If you only care about the group, not the order, use nCrnCrnCr.\n* Break constrained problems into cases if needed.\n\n---\n\n3. Probability\nTitle: Chance of an event\nProbability measures the chance that an event occurs.\nBasic formula\nP(E)=Favourable outcomesTotal outcomesP(E)=\\frac{\\text{Favourable outcomes}}{\\text{Total outcomes}}P(E)=Total outcomesFavourable outcomes​\nComplement rule\nP(not E)=1−P(E)P(\\text{not }E)=1-P(E)P(not E)=1−P(E)\nAddition rule\nFor mutually exclusive events:\nP(A or B)=P(A)+P(B)P(A \\text{ or } B)=P(A)+P(B)P(A or B)=P(A)+P(B)\nFor general events:\nP(A∪B)=P(A)+P(B)−P(A∩B)P(A \\cup B)=P(A)+P(B)-P(A \\cap B)P(A∪B)=P(A)+P(B)−P(A∩B)\nMultiplication rule\nIf two events are independent:\nP(A∩B)=P(A)⋅P(B)P(A \\cap B)=P(A)\\cdot P(B)P(A∩B)=P(A)⋅P(B)\nConditional probability\nP(A∣B)=P(A∩B)P(B)P(A|B)=\\frac{P(A \\cap B)}{P(B)}P(A∣B)=P(B)P(A∩B)​\nNumerical example\nA fair die is rolled. Probability of getting an even number:\n* Favourable outcomes = 3\n* Total outcomes = 6\nP=36=12P=\\frac{3}{6}=\\frac{1}{2}P=63​=21​\nTricks\n* Use complement when direct counting is hard.\n* Clearly check whether events are independent or dependent.\n* In “at least one” questions, complement is often faster.\n\n---\n\n4. Dice, Cards & Coins\nTitle: Standard probability models\nThese are very common in aptitude exams because the sample space is easy to define.\nCoins\n* One coin: 2 outcomes.\n* Two coins: 4 outcomes.\n* nnn coins: 2n2^n2n outcomes.\nDice\n* One die: 6 outcomes.\n* Two dice: 36 outcomes.\nCards\nA standard deck has 52 cards:\n* 13 cards each in 4 suits.\n* 4 kings, 4 queens, 4 aces, etc.\nCommon examples\n* Probability of heads in a coin toss.\n* Probability of getting 7 on two dice.\n* Probability of drawing a heart.\n* Probability of drawing a face card.\nTricks\n* Write the sample space first.\n* Use symmetry when outcomes are equally likely.\n* For cards, remember suit and rank counts.\n\n---\n\nApproach for Module 5\nUse this thinking sequence:\n1. Decide whether the question is arranging or selecting.\n2. If order matters, use permutation.\n3. If order does not matter, use combination.\n4. For probability, identify total outcomes and favourable outcomes.\n5. Use complement for “at least one” or “none” type problems.\n6. In dice, coins, and cards, count the sample space carefully.\n\n---\n\nTips and Tricks\nPermutations\n* Order matters.\n* Use for seating, arrangement, and code formation.\n* Circular arrangement usually becomes (n−1)!(n-1)!(n−1)!.\nCombinations\n* Order does not matter.\n* Use for choosing groups, teams, or committees.\n* Break into cases if restrictions exist.\nProbability\n* Simplify using total outcomes.\n* Use complement where direct counting is tough.\n* Check independence before multiplying probabilities.\nDice, cards, and coins\n* Memorize total sample space sizes.\n* Be careful with “at least one” and “exactly one” wording.\n\n---\n\nQuick Formula Sheet\n* Permutation:\nnPr=n!(n−r)!{}^nP_r = \\frac{n!}{(n-r)!}nPr​=(n−r)!n!​\n* Combination:\nnCr=n!r!(n−r)!{}^nC_r = \\frac{n!}{r!(n-r)!}nCr​=r!(n−r)!n!​\n* Relation:\nnPr=nCr×r!{}^nP_r = {}^nC_r \\times r!nPr​=nCr​×r!\n* Probability:\nP(E)=favourabletotalP(E)=\\frac{\\text{favourable}}{\\text{total}}P(E)=totalfavourable​\n* Complement:\n1−P(E)1-P(E)1−P(E)\n* Conditional probability:\nP(A∣B)=P(A∩B)P(B)P(A|B)=\\frac{P(A \\cap B)}{P(B)}P(A∣B)=P(B)P(A∩B)​\n\n---\n\nModule 5 Revision Sheet\n* Permutation = arrangement; order matters.\n* Combination = selection; order does not matter.\n* Probability = favourable outcomes divided by total outcomes.\n* Complement is a powerful shortcut for “at least one” problems.\n* Dice, cards, and coins have standard sample spaces.\n* Circular permutation is usually (n−1)!(n-1)!(n−1)!.\nPractice Drill\nTry these:\n1. Find the number of arrangements of 4 items out of 6.\n2. Find the number of ways to choose 3 people from 7.\n3. Solve one circular arrangement question.\n4. Calculate a basic probability from a die roll.\n5. Solve an “at least one” probability using complement.\n6. Find the probability of drawing a heart from a deck.\n7. Distinguish whether a question needs permutation or combination.\n8. Explain conditional probability in one line.",
    "quiz": [
      {
        "q": "What is a core focus of Module 5: Permutation, Combination & Probability?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 5 centers on Permutation, Combination & Probability, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Permutation, Combination & Probability important for placement preparation?",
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
        "q": "Best way to master Permutation, Combination & Probability?",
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
      "List 3 real-world examples that use Permutation, Combination & Probability.",
      "Explain Permutation, Combination & Probability to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Permutation, Combination & Probability.",
      "Rewrite Module 5 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m6",
    "number": 6,
    "title": "Data Interpretation",
    "emoji": "💡",
    "summary": "This module is about reading data quickly, extracting the right values, and making accurate comparisons under time pressure. In placement exams, the challenge is usually not the concept itself, but staying organized and ",
    "content": "## Module 6 — Data Interpretation\n\nThis module is about reading data quickly, extracting the right values, and making accurate comparisons under time pressure. In placement exams, the challenge is usually not the concept itself, but staying organized and avoiding calculation mistakes.\n1. Bar Charts & Line Graphs\nTitle: Reading trends and comparisons\nBar charts show values using bars, while line graphs show changes across time or sequence. These are among the most common DI formats in aptitude tests.\nBar chart use\n* Compare categories.\n* Identify highest and lowest values.\n* Compute differences and ratios.\nLine graph use\n* Track trends over time.\n* Identify increase, decrease, peaks, and dips.\nQuick approach\n1. Read title, axis labels, and units.\n2. Identify whether the chart is category-based or time-based.\n3. Note the highest and lowest values first.\n4. Calculate percentage change when needed.\n5. Compare values before doing any long arithmetic.\nPercentage change\nPercentage change=New−OldOld×100\\text{Percentage change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100Percentage change=OldNew−Old​×100\nNumerical example\nIf sales rise from 80 to 100:\n100−8080×100=25%\\frac{100-80}{80}\\times100 = 25\\%80100−80​×100=25%\nTricks\n* Use differences for quick comparison.\n* Use ratios when asked “how many times.”\n* Be careful with scale intervals on the axis.\n\n---\n\n2. Pie Charts\nTitle: Part-to-whole data\nPie charts represent data as parts of a whole.\nSector angle formula\nIf a category is x%x\\%x% of the total:\nAngle=x100×360∘\\text{Angle} = \\frac{x}{100} \\times 360^\\circAngle=100x​×360∘\nConverting percentage to value\nIf total value is TTT and category is x%x\\%x%:\nCategory value=x100×T\\text{Category value} = \\frac{x}{100} \\times TCategory value=100x​×T\nNumerical example\nIf a pie chart shows 25%:\nAngle=25100×360∘=90∘\\text{Angle} = \\frac{25}{100}\\times360^\\circ = 90^\\circAngle=10025​×360∘=90∘\nCombined pie charts\nSometimes two pie charts compare two different data sets. Then you may need to:\n* Compare categories across charts.\n* Convert percentages to actual values.\n* Compute total values from given sector shares.\nTricks\n* Always find the total first when possible.\n* Convert angles into percentages when needed.\n* Keep the whole circle in mind: 360∘360^\\circ360∘.\n\n---\n\n3. Tables & Caselets\nTitle: Multi-value data sets\nTables and caselets often include several rows and columns, sometimes with incomplete values.\nTable DI\nData is organized in rows and columns, such as:\n* Company-wise sales.\n* Year-wise revenue.\n* State-wise population.\nCaselet DI\nInformation is given in paragraph form and must be converted into a table mentally or on paper.\nQuick approach\n1. Convert all given facts into a structured format.\n2. Mark known and unknown values clearly.\n3. Use elimination when exact values are missing.\n4. Watch for ratios, differences, and percentages in the same set.\nTricks\n* Draw a compact table with labels.\n* Use placeholders for missing values.\n* Recheck units before comparing values.\n\n---\n\n4. Mixed DI Sets\nTitle: Two or more charts together\nMixed DI combines two or more forms, such as:\n* Bar chart + table.\n* Pie chart + line graph.\n* Table + caselet.\nThese sets are designed to test focus and speed.\nStrategy\n1. Read all charts once.\n2. Identify what each chart represents.\n3. Find the common base or common total.\n4. Solve easy direct questions first.\n5. Leave long calculation questions for later if time is limited.\nTime-pressure tip\nDo not start with the toughest question in the set. Secure quick marks first.\n\n---\n\n5. Calculation Shortcuts\nTitle: Speed tools for DI\nPercentage to fraction shortcuts\n* 10% = 1/10\n* 20% = 1/5\n* 25% = 1/4\n* 50% = 1/2\nApproximation\nUse approximation when answer choices are far apart.\nRatio comparison\nIf exact values are not needed, compare using ratios instead of finding absolute numbers.\nCross-multiplication\nUseful when comparing two fractions or proportions.\nExample\nCompare 35\\frac{3}{5}53​ and 47\\frac{4}{7}74​:\n* Cross multiply:\n   * 3×7=213 \\times 7 = 213×7=21\n   * 4×5=204 \\times 5 = 204×5=20\nSo 35>47\\frac{3}{5} > \\frac{4}{7}53​>74​\n\n---\n\nApproach for Module 6\nUse this sequence:\n1. Read the chart title and units first.\n2. Identify whether it is bar, line, pie, table, or caselet.\n3. Extract the base values carefully.\n4. Convert everything to the same unit before comparing.\n5. Use percentage, ratio, or difference as needed.\n6. In mixed sets, solve direct questions first.\n7. Keep rough calculations neat and organized.\n\n---\n\nTips and Tricks\nBar charts and line graphs\n* Check axis scale carefully.\n* Use differences for quick comparisons.\n* Trend questions are easier than exact-value questions.\nPie charts\n* Convert percentages to angles or values as needed.\n* Find the total first whenever possible.\n* Keep 360∘360^\\circ360∘ in mind.\nTables and caselets\n* Build a mini-table on paper.\n* Mark missing values clearly.\n* Use ratio and percentage logic to fill gaps.\nMixed DI\n* Look for a common base.\n* Do not waste time on long calculations too early.\n* Answer direct questions first.\n\n---\n\nQuick Formula Sheet\n* Percentage change:\nNew−OldOld×100\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100OldNew−Old​×100\n* Pie chart sector angle:\nx100×360∘\\frac{x}{100}\\times360^\\circ100x​×360∘\n* Category value from total:\nx100×T\\frac{x}{100}\\times T100x​×T\n* Cross-multiplication:\nab vs cd⇒ad vs bc\\frac{a}{b} \\text{ vs } \\frac{c}{d} \\Rightarrow ad \\text{ vs } bcba​ vs dc​⇒ad vs bc\n\n---\n\nModule 6 Revision Sheet\n* Bar charts compare categories; line graphs show trends.\n* Pie charts represent parts of a whole using 360 degrees.\n* Tables and caselets need organized extraction of data.\n* Mixed DI requires speed and selective solving.\n* Use ratios, percentages, and approximation to save time.\n* Read chart labels and units before calculating.\nPractice Drill\nTry these:\n1. Read a bar chart and find the difference between two values.\n2. Find percentage change from a line graph.\n3. Convert a pie chart percentage into an angle.\n4. Convert a pie chart share into actual value.\n5. Solve a table-based DI question.\n6. Convert a caselet into a table.\n7. Compare two fractions using cross-multiplication.\n8. Solve one mixed DI set under time limit.",
    "quiz": [
      {
        "q": "What is a core focus of Module 6: Data Interpretation?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 6 centers on Data Interpretation, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Data Interpretation important for placement preparation?",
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
        "q": "Best way to master Data Interpretation?",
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
      "Write a 3-line definition of the main concept in Module 6.",
      "List 3 real-world examples that use Data Interpretation.",
      "Explain Data Interpretation to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Data Interpretation.",
      "Rewrite Module 6 summary in your own words in under 100 words."
    ]
  },
  {
    "id": "qaPlacementModules-m7",
    "number": 7,
    "title": "Geometry, Mensuration & Speed Strategy",
    "emoji": "🏗️",
    "summary": "This module combines spatial formulas with exam-time decision-making. The geometry and mensuration part checks your concept clarity, while the speed strategy part helps you maximize attempts and accuracy in the actual te",
    "content": "## Module 7 — Geometry, Mensuration & Speed Strategy\n\nThis module combines spatial formulas with exam-time decision-making. The geometry and mensuration part checks your concept clarity, while the speed strategy part helps you maximize attempts and accuracy in the actual test.\n1. Geometry Basics\nTitle: Core shape and angle rules\nGeometry questions usually test lines, angles, triangles, and circles. The fastest way to solve them is to remember the standard properties and apply them cleanly.\nLines and angles\n* Straight angle = 180∘180^\\circ180∘\n* Full angle around a point = 360∘360^\\circ360∘\n* Complementary angles sum to 90∘90^\\circ90∘\n* Supplementary angles sum to 180∘180^\\circ180∘\nTriangle basics\n* Sum of interior angles of a triangle = 180∘180^\\circ180∘\n* Exterior angle of a triangle = sum of two opposite interior angles\n* In an isosceles triangle, two sides and two angles are equal\n* In an equilateral triangle, all sides and all angles are equal\nSimilarity and congruence\n* Congruent triangles: same shape and same size.\n* Similar triangles: same shape, proportional sides.\nCircle basics\n* Radius = distance from center to circle\n* Diameter = 2 × radius\n* Circumference:\n2πr2\\pi r2πr\n* Area:\nπr2\\pi r^2πr2\nTricks\n* In angle problems, draw the figure neatly and mark known values.\n* In triangles, start with the angle-sum property.\n* In circle questions, always identify radius, diameter, chord, and tangent carefully.\n\n---\n\n2. Mensuration\nTitle: Area, perimeter, surface area, and volume\nMensuration is about measuring geometric figures. It is often formula-based and can be scored quickly if you remember the standard results.\n2D shapes\nRectangle\n* Perimeter:\n2(l+b)2(l+b)2(l+b)\n* Area:\nl×bl \\times bl×b\nSquare\n* Perimeter:\n4a4a4a\n* Area:\na2a^2a2\nTriangle\n* Area:\n12×b×h\\frac{1}{2} \\times b \\times h21​×b×h\nCircle\n* Circumference:\n2πr2\\pi r2πr\n* Area:\nπr2\\pi r^2πr2\n3D solids\nCuboid\n* Volume:\nl×b×hl \\times b \\times hl×b×h\n* LSA:\n2h(l+b)2h(l+b)2h(l+b)\n* TSA:\n2(lb+bh+hl)2(lb+bh+hl)2(lb+bh+hl)\nCube\n* Volume:\na3a^3a3\n* TSA:\n6a26a^26a2\nCylinder\n* Volume:\nπr2h\\pi r^2 hπr2h\n* Curved surface area:\n2πrh2\\pi rh2πrh\n* Total surface area:\n2πr(r+h)2\\pi r(r+h)2πr(r+h)\nTricks\n* Convert units carefully before calculating.\n* For volume problems, remember the third dimension.\n* For surface area, focus on exposed area only.\n\n---\n\n3. Coordinate Geometry\nTitle: Geometry on the coordinate plane\nCoordinate geometry uses algebra to solve geometry problems on a plane.\nDistance formula\nDistance between (x1,y1)(x_1, y_1)(x1​,y1​) and (x2,y2)(x_2, y_2)(x2​,y2​):\n(x2−x1)2+(y2−y1)2\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}(x2​−x1​)2+(y2​−y1​)2​\nMidpoint formula\nMidpoint of two points:\n(x1+x22,y1+y22)\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)(2x1​+x2​​,2y1​+y2​​)\nSection formula\nIf a point divides a line segment in ratio m:nm:nm:n, then its coordinates are:\n(mx2+nx1m+n,my2+ny1m+n)\\left(\\frac{mx_2 + nx_1}{m+n}, \\frac{my_2 + ny_1}{m+n}\\right)(m+nmx2​+nx1​​,m+nmy2​+ny1​​)\nSlope\nSlope of a line:\nm=y2−y1x2−x1m = \\frac{y_2-y_1}{x_2-x_1}m=x2​−x1​y2​−y1​​\nTricks\n* Use distance formula for straight-line length.\n* Use midpoint when the point lies exactly between two endpoints.\n* Use slope to check parallel or perpendicular lines.\n\n---\n\n4. Speed & Accuracy Strategy\nTitle: Smart attempt planning\nGeometry and mensuration questions are only part of the module. In real exams, speed strategy matters just as much as formulas.\nAttempt order\n1. Solve the easiest formula-based questions first.\n2. Skip long diagram questions initially.\n3. Return to moderate ones after securing marks.\n4. Avoid spending too long on one tough geometry problem.\nElimination\nIf options are available, estimate using rough values to remove obviously wrong choices.\nTime management\n* Do not redraw figures repeatedly.\n* Write formulas directly.\n* Use approximation when the exact answer is not required.\nAccuracy habits\n* Label all known lengths and angles.\n* Recheck units.\n* Watch for radius vs diameter confusion.\n* Confirm whether the question asks for area, perimeter, volume, or surface area.\n\n---\n\nApproach for Module 7\nUse this step-by-step method:\n1. Identify the shape or figure involved.\n2. Write the correct formula first.\n3. Mark given values clearly.\n4. Convert units before substituting.\n5. For coordinate questions, use formulas directly instead of drawing extra steps.\n6. In the exam, solve simple formula questions first and leave longer ones for later.\n\n---\n\nTips and Tricks\nGeometry basics\n* Triangle angle sum is always 180∘180^\\circ180∘.\n* Exterior angle equals the sum of two opposite interior angles.\n* Similar triangles have proportional sides.\nMensuration\n* Memorize rectangle, square, triangle, circle, cuboid, cube, and cylinder formulas.\n* Volume means 3D space occupied.\n* TSA means all outer surfaces together.\nCoordinate geometry\n* Distance, midpoint, section, and slope are the four most used formulas.\n* Slope helps detect line relationships quickly.\nSpeed strategy\n* Go for quick wins first.\n* Use estimation to save time.\n* Do not overdraw or overthink figures.\n\n---\n\nQuick Formula Sheet\n* Triangle angle sum:\n180∘180^\\circ180∘\n* Circle circumference:\n2πr2\\pi r2πr\n* Circle area:\nπr2\\pi r^2πr2\n* Rectangle area:\nl×bl \\times bl×b\n* Rectangle perimeter:\n2(l+b)2(l+b)2(l+b)\n* Square area:\na2a^2a2\n* Square perimeter:\n4a4a4a\n* Distance formula:\n(x2−x1)2+(y2−y1)2\\sqrt{(x_2-x_1)^2 + (y_2-y_1)^2}(x2​−x1​)2+(y2​−y1​)2​\n* Midpoint formula:\n(x1+x22,y1+y22)\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)(2x1​+x2​​,2y1​+y2​​)\n* Slope:\ny2−y1x2−x1\\frac{y_2-y_1}{x_2-x_1}x2​−x1​y2​−y1​​\n\n---\n\nModule 7 Revision Sheet\n* Geometry starts with lines, angles, triangles, and circles.\n* Mensuration covers area, perimeter, surface area, and volume.\n* Coordinate geometry uses distance, midpoint, section, and slope.\n* Always match the formula to the shape and the asked quantity.\n* In exams, attempt easy formula questions first.\n* Use estimation and elimination to improve speed.\nPractice Drill\nTry these:\n1. Solve one triangle angle question.\n2. Find the area and perimeter of a rectangle.\n3. Find the area of a circle.\n4. Find the volume of a cuboid.\n5. Use the distance formula for two points.\n6. Find the midpoint of a line segment.\n7. Find the slope of a line.\n8. Practice choosing the fastest question order in a mock test.",
    "quiz": [
      {
        "q": "What is a core focus of Module 7: Geometry, Mensuration & Speed Strategy?",
        "options": [
          "Unrelated topic",
          "The main concept of the module",
          "Random syntax",
          "Marketing content"
        ],
        "answer": 1,
        "explanation": "Module 7 centers on Geometry, Mensuration & Speed Strategy, so the correct choice describes its main concept."
      },
      {
        "q": "Why is Geometry, Mensuration & Speed Strategy important for placement preparation?",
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
        "q": "Best way to master Geometry, Mensuration & Speed Strategy?",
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
      "Write a 3-line definition of the main concept in Module 7.",
      "List 3 real-world examples that use Geometry, Mensuration & Speed Strategy.",
      "Explain Geometry, Mensuration & Speed Strategy to a friend without technical jargon.",
      "Note down 5 interview questions you would ask on Geometry, Mensuration & Speed Strategy.",
      "Rewrite Module 7 summary in your own words in under 100 words."
    ]
  }
];
