export interface AptitudeTopic {
  id: string;
  title: string;
  points: string[];
  difficulty: "Easy" | "Medium" | "Hard";
  frequency: "Very High" | "High" | "Medium";
  companies: string[];
}

export interface AptitudeGroup {
  id: string;
  title: string;
  emoji: string;
  note?: string;
  topics: AptitudeTopic[];
}

export interface AptitudeSection {
  id: string;
  title: string;
  short: string;
  tagline: string;
  accent: string;
  groups: AptitudeGroup[];
}

// Every topic page will carry these study blocks.
export const topicBlocks = [
  "Definition & core idea",
  "Key formulas sheet",
  "Concepts explained",
  "Shortcuts & tricks",
  "Common traps",
  "Solved examples",
  "Practice sets (Easy / Medium / Hard)",
  "Company-wise previous questions",
] as const;

export const approachChecklist = [
  "Read the question fully and note what is actually asked",
  "Write down given values with units and convert if needed",
  "Pick the formula or pattern that matches the given data",
  "Try a shortcut / ratio method before long calculation",
  "Estimate the answer range to eliminate options",
  "Check the trap: percentage base, time unit, inclusive counting",
  "Verify with a quick reverse substitution",
  "Time-box: move on after 90 seconds and revisit",
] as const;

const T = (
  id: string,
  title: string,
  points: string[],
  difficulty: AptitudeTopic["difficulty"],
  frequency: AptitudeTopic["frequency"],
  companies: string[],
): AptitudeTopic => ({ id, title, points, difficulty, frequency, companies });

export const aptitudeSections: AptitudeSection[] = [
  {
    id: "quantitative",
    title: "Quantitative Aptitude",
    short: "Quant",
    tagline: "Arithmetic, algebra, advanced math and data interpretation",
    accent: "pink",
    groups: [
      {
        id: "arithmetic",
        title: "Arithmetic",
        emoji: "🧮",
        note: "Highest frequency in placement tests",
        topics: [
          T("number-system", "Number System", [
            "Divisibility rules, factors & multiples, HCF & LCM",
            "Remainders, unit digits, last two digits, factorials",
            "Fractions, decimals, surds (basic)",
          ], "Medium", "Very High", ["TCS", "Infosys", "Wipro", "Amazon"]),
          T("percentages", "Percentages", [
            "% change, successive percentages, population/price problems",
            "Applications in profit/loss, SI/CI and DI",
          ], "Easy", "Very High", ["TCS", "Accenture", "Cognizant"]),
          T("ratio-proportion", "Ratio, Proportion & Variation", [
            "Direct and inverse variation",
            "Partnership, coins and mixture ratio setups",
          ], "Easy", "Very High", ["Infosys", "Capgemini", "Wipro"]),
          T("averages", "Averages", [
            "Simple & weighted averages",
            "Replacement problems, age averages",
          ], "Easy", "High", ["TCS", "Accenture"]),
          T("profit-loss", "Profit, Loss & Discount", [
            "CP / SP / MP relations",
            "Discount chains, faulty weights, successive discounts",
          ], "Medium", "Very High", ["TCS", "Cognizant", "Infosys"]),
          T("si-ci", "Simple & Compound Interest", [
            "SI / CI formulas, difference between CI and SI",
            "Instalments, population growth and decay",
          ], "Medium", "High", ["Wipro", "Capgemini", "TCS"]),
          T("time-work", "Time & Work", [
            "Work = rate × time, efficiency comparisons",
            "Man–days, wages, alternate-day work",
          ], "Medium", "Very High", ["TCS", "Infosys", "Amazon"]),
          T("pipes-cisterns", "Pipes & Cisterns", [
            "Filling and emptying rates",
            "Leaks and combined pipes",
          ], "Medium", "High", ["Wipro", "Accenture"]),
          T("tsd", "Time, Speed & Distance", [
            "Average speed and relative speed",
            "Trains, platforms and meeting-point problems",
          ], "Medium", "Very High", ["TCS", "Amazon", "Infosys"]),
          T("boats-streams", "Boats & Streams", [
            "Upstream / downstream speed",
            "Time and distance relations",
          ], "Easy", "High", ["Cognizant", "Capgemini"]),
          T("mixtures-alligation", "Mixtures & Alligation", [
            "Replacement and concentration problems",
            "Repeated dilution, cost mixing",
          ], "Hard", "High", ["TCS", "Wipro"]),
          T("ages", "Problems on Ages", [
            "Linear equations in age contexts",
            "Ratio changes over time",
          ], "Easy", "High", ["Infosys", "Accenture"]),
        ],
      },
      {
        id: "algebra",
        title: "Algebra & Modern Math",
        emoji: "📐",
        topics: [
          T("equations", "Linear & Quadratic Equations", [
            "Forming equations from word problems",
            "Roots, sum and product of roots",
          ], "Medium", "High", ["Amazon", "TCS", "Microsoft"]),
          T("inequalities", "Inequalities & Modulus (basic)", [
            "Linear inequalities",
            "Absolute value cases at placement level",
          ], "Medium", "Medium", ["Amazon", "Google"]),
          T("progressions", "Progressions (Sequences & Series)", [
            "AP, GP and special series",
            "Sum formulas and word problems",
          ], "Medium", "High", ["TCS", "Infosys"]),
          T("pnc", "Permutations & Combinations", [
            "Counting principles, arrangements, selections",
            "Circular arrangements and restrictions",
          ], "Hard", "Very High", ["Amazon", "Microsoft", "TCS"]),
          T("probability", "Probability", [
            "Basic and conditional probability",
            "Dice, cards, coins and complementary events",
          ], "Hard", "Very High", ["Amazon", "Google", "Infosys"]),
          T("logarithms", "Logarithms & Indices", [
            "Laws of logs and change of base",
            "Simple logarithmic equations",
          ], "Easy", "Medium", ["TCS", "Wipro"]),
        ],
      },
      {
        id: "geometry",
        title: "Geometry, Mensuration & Coordinate Basics",
        emoji: "📏",
        topics: [
          T("geometry-basics", "Geometry (Triangles, Circles, Polygons)", [
            "Angle properties and similarity",
            "Basic theorems used in aptitude tests",
          ], "Medium", "High", ["TCS", "Cognizant"]),
          T("mensuration", "Mensuration 2D & 3D", [
            "Areas and perimeters",
            "Surface area & volume of cube, cuboid, cylinder, cone, sphere, hemisphere",
          ], "Medium", "High", ["Infosys", "Wipro", "TCS"]),
          T("coordinate-geometry", "Coordinate Geometry (light)", [
            "Distance, midpoint and slope",
            "Equation of a line in placement-relevant forms",
          ], "Easy", "Medium", ["Accenture", "Capgemini"]),
        ],
      },
      {
        id: "di",
        title: "Data Interpretation",
        emoji: "📊",
        topics: [
          T("di-tables", "Tables & Caselets", [
            "Tabular data reading speed",
            "Caselet to table conversion",
          ], "Medium", "Very High", ["TCS", "Infosys", "Accenture"]),
          T("di-bar", "Bar Graphs & Column Charts", [
            "Single, grouped and stacked bars",
            "Comparison and growth questions",
          ], "Easy", "Very High", ["Cognizant", "Wipro"]),
          T("di-line", "Line Graphs & Multiple Line Graphs", [
            "Trend reading and intersections",
            "Multi-series comparisons",
          ], "Medium", "High", ["TCS", "Capgemini"]),
          T("di-pie", "Pie Charts & Combined DI", [
            "Degree to value conversion",
            "Pie + table and bar + line combinations",
          ], "Medium", "High", ["Infosys", "Accenture"]),
          T("di-arithmetic", "Arithmetic-based DI", [
            "Percent, ratio and average inside DI",
            "Multi-step calculation control",
          ], "Hard", "High", ["Amazon", "TCS"]),
        ],
      },
    ],
  },
  {
    id: "reasoning",
    title: "Logical Reasoning",
    short: "Reasoning",
    tagline: "Analytical reasoning, verbal logic and puzzles",
    accent: "orange",
    groups: [
      {
        id: "analytical",
        title: "Analytical & Pattern Reasoning",
        emoji: "🧩",
        topics: [
          T("series", "Number Series & Letter Series", [
            "Difference, product and mixed patterns",
            "Alphabet position based series",
          ], "Easy", "Very High", ["TCS", "Infosys", "Wipro"]),
          T("coding-decoding", "Coding–Decoding", [
            "Letter shift, number coding, symbol coding",
            "Conditional coding rules",
          ], "Easy", "Very High", ["Infosys", "Cognizant"]),
          T("analogies", "Analogies", [
            "Number, letter and word analogies",
            "Relationship classification",
          ], "Easy", "High", ["TCS", "Accenture"]),
          T("odd-one-out", "Odd One Out", [
            "Numbers, letters, words and figures",
            "Elimination logic",
          ], "Easy", "High", ["Wipro", "Capgemini"]),
          T("classification", "Classification & Grouping", [
            "Grouping by shared property",
            "Multi-criteria classification",
          ], "Easy", "Medium", ["Accenture"]),
        ],
      },
      {
        id: "puzzles",
        title: "Arrangements & Puzzles",
        emoji: "🪑",
        note: "High weightage in most tests",
        topics: [
          T("blood-relations", "Blood Relations", [
            "Family tree method",
            "Coded relations and pointing-to puzzles",
          ], "Medium", "Very High", ["TCS", "Infosys"]),
          T("direction-sense", "Direction Sense", [
            "Turns and shortest path",
            "Shadow-based direction questions",
          ], "Easy", "High", ["Wipro", "Cognizant"]),
          T("seating", "Seating Arrangement", [
            "Linear, circular and rectangular setups",
            "Single & double row, facing inward/outward",
          ], "Hard", "Very High", ["TCS", "Amazon", "Infosys"]),
          T("puzzles-logical", "Puzzles & Logical Arrangements", [
            "Scheduling by days and months",
            "Floors, boxes, colours and professions",
          ], "Hard", "Very High", ["Amazon", "TCS", "Accenture"]),
          T("ranking-order", "Ranking & Order", [
            "Position from left / right",
            "Interchange of positions",
          ], "Easy", "High", ["Capgemini", "Wipro"]),
        ],
      },
      {
        id: "deduction",
        title: "Syllogism & Logical Deduction",
        emoji: "🔎",
        topics: [
          T("syllogism", "Syllogisms", [
            "Venn diagram method",
            "Some / all / no cases and possibility",
          ], "Medium", "Very High", ["TCS", "Infosys", "Cognizant"]),
          T("assumptions-conclusions", "Statements–Assumptions & Conclusions", [
            "Implicit assumption identification",
            "Valid conclusion drawing",
          ], "Medium", "High", ["Accenture", "Wipro"]),
          T("arguments-cause-effect", "Statements–Arguments & Cause–Effect", [
            "Strong vs weak arguments",
            "Cause and effect ordering",
          ], "Medium", "Medium", ["Cognizant"]),
          T("data-sufficiency", "Data Sufficiency", [
            "Quant-style sufficiency",
            "Reasoning-style sufficiency",
          ], "Hard", "High", ["Amazon", "TCS"]),
        ],
      },
      {
        id: "clocks-misc",
        title: "Clocks, Calendars & Miscellaneous",
        emoji: "🕰️",
        topics: [
          T("clocks", "Clocks", [
            "Angle between hands and meeting times",
            "Faulty / wrong clock problems",
          ], "Medium", "High", ["TCS", "Infosys"]),
          T("calendars", "Calendars", [
            "Odd days and day on a given date",
            "Leap year logic",
          ], "Medium", "High", ["TCS", "Wipro"]),
          T("cubes-dice", "Cubes & Dice", [
            "Unfolded nets and opposite faces",
            "Painted cube counting",
          ], "Medium", "High", ["Infosys", "Capgemini"]),
          T("non-verbal", "Non-Verbal Reasoning", [
            "Figure series, mirror and water images",
            "Paper folding and cutting",
          ], "Medium", "Medium", ["Accenture", "Cognizant"]),
        ],
      },
    ],
  },
  {
    id: "verbal",
    title: "Verbal Ability",
    short: "Verbal",
    tagline: "Grammar, vocabulary, reading and writing logic",
    accent: "purple",
    groups: [
      {
        id: "reading",
        title: "Reading & Comprehension",
        emoji: "📖",
        topics: [
          T("reading-comprehension", "Reading Comprehension", [
            "Inference, tone and main idea",
            "Vocabulary in context and para summary",
          ], "Medium", "Very High", ["TCS", "Infosys", "Amazon"]),
        ],
      },
      {
        id: "grammar",
        title: "Grammar & Usage",
        emoji: "✍️",
        topics: [
          T("subject-verb", "Subject–Verb Agreement", [
            "Singular / plural agreement rules",
            "Tricky collective and compound subjects",
          ], "Easy", "Very High", ["TCS", "Wipro"]),
          T("tenses", "Tenses", [
            "Error spotting with tense shifts",
            "Fill-in-the-blank tense selection",
          ], "Easy", "Very High", ["Infosys", "Cognizant"]),
          T("parts-of-speech", "Parts of Speech", [
            "Focused on common error types",
            "Word-form confusion",
          ], "Easy", "High", ["Accenture"]),
          T("articles-prepositions", "Articles, Prepositions & Conjunctions", [
            "Article usage rules",
            "Preposition and connector selection",
          ], "Easy", "High", ["TCS", "Capgemini"]),
          T("modifiers-parallelism", "Modifiers & Parallelism", [
            "Misplaced and dangling modifiers",
            "Parallel structure in lists",
          ], "Medium", "Medium", ["Amazon", "Cognizant"]),
          T("sentence-correction", "Sentence Correction / Error Spotting", [
            "Segment-wise error detection",
            "No-error option handling",
          ], "Medium", "Very High", ["TCS", "Infosys"]),
          T("phrase-replacement", "Phrase Replacement & Sentence Improvement", [
            "Idiomatic and concise rewriting",
            "Best-option comparison",
          ], "Medium", "High", ["Wipro", "Accenture"]),
        ],
      },
      {
        id: "vocabulary",
        title: "Vocabulary & Usage",
        emoji: "📚",
        topics: [
          T("synonyms-antonyms", "Synonyms & Antonyms", [
            "High-frequency placement word lists",
            "Context-based meaning selection",
          ], "Easy", "Very High", ["TCS", "Infosys"]),
          T("one-word", "One Word Substitution", [
            "Common substitution sets",
            "Root-based recall",
          ], "Easy", "High", ["Wipro", "Cognizant"]),
          T("idioms", "Idioms & Phrases", [
            "Frequently tested idioms",
            "Usage in sentence context",
          ], "Easy", "High", ["Accenture", "TCS"]),
          T("spellings", "Spelling Errors & Confusable Words", [
            "Commonly misspelt words",
            "Homophone and near-word pairs",
          ], "Easy", "Medium", ["Capgemini"]),
        ],
      },
      {
        id: "para-logic",
        title: "Paragraph & Sentence Logic",
        emoji: "🧷",
        topics: [
          T("para-jumbles", "Para Jumbles", [
            "Opening sentence identification",
            "Link words and pronoun chains",
          ], "Medium", "Very High", ["TCS", "Amazon"]),
          T("para-completion", "Para Completion / Inference", [
            "Last sentence and missing sentence",
            "Tone continuity",
          ], "Medium", "High", ["Infosys", "Amazon"]),
          T("cloze-test", "Cloze Test", [
            "Grammar plus vocabulary in a passage",
            "Sequential blank dependency",
          ], "Medium", "High", ["Wipro", "TCS"]),
          T("fill-blanks", "Sentence Equivalence & Fill in the Blanks", [
            "Single and double blanks",
            "Meaning-pair matching",
          ], "Medium", "High", ["Cognizant", "Accenture"]),
        ],
      },
      {
        id: "verbal-reasoning",
        title: "Verbal Reasoning",
        emoji: "🧠",
        topics: [
          T("verbal-analogies", "Verbal Analogies", [
            "Relationship types between word pairs",
            "Elimination strategy",
          ], "Easy", "High", ["TCS", "Infosys"]),
          T("verbal-classification", "Verbal Classification", [
            "Odd word out",
            "Category grouping",
          ], "Easy", "Medium", ["Wipro"]),
          T("logical-sequence-words", "Logical Sequence of Words", [
            "Process and size ordering",
            "Life-cycle sequences",
          ], "Easy", "Medium", ["Accenture", "Capgemini"]),
        ],
      },
    ],
  },
];

export interface AptitudeAddon {
  title: string;
  description: string;
}

export const aptitudeAddons: AptitudeAddon[] = [
  { title: "Data Sufficiency (Quant + Reasoning)", description: "Both question styles with a shared decision framework." },
  { title: "Basic Statistics for DI", description: "Mean, median and mode used inside data interpretation sets." },
  { title: "Elementary Set Theory", description: "Venn diagrams for 2–3 sets with min/max cases." },
  { title: "Company Pattern Pages", description: "TCS NQT, Infosys, Wipro, Amazon, Accenture, Cognizant: topic weightage and time strategy." },
];

export const aptitudeStats = (() => {
  const topics = aptitudeSections.reduce(
    (sum, s) => sum + s.groups.reduce((g, grp) => g + grp.topics.length, 0),
    0,
  );
  const groups = aptitudeSections.reduce((sum, s) => sum + s.groups.length, 0);
  return { sections: aptitudeSections.length, groups, topics };
})();
