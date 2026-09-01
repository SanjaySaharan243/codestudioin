export interface Playlist {
  id: string;
  title: string;
  creator: string;
  bestFor: string;
  level: "Beginner" | "Beginner to Intermediate" | "Intermediate" | "Intermediate to Advanced";
  patterns: string[];
  /** Leave empty to render a "source not verified yet" state instead of a dead link. */
  url: string;
  thumbnail?: string;
  why: string[];
}

const COMMON_WHY = [
  "Learn the visual intuition first, before touching code.",
  "Pause the video and solve the problem independently.",
  "Return to the editorial for implementation details and edge cases.",
  "Add every mistake you made to your revision notes.",
];

export const PLAYLISTS: Playlist[] = [
  {
    id: "arrays-placement",
    title: "Arrays for Placement Preparation",
    creator: "Striver / takeUforward, GeeksforGeeks, NeetCode",
    bestFor: "Building the core array toolkit from scratch",
    level: "Beginner to Intermediate",
    patterns: ["Hashing", "Two Pointers", "Sliding Window", "Prefix Sum", "Kadane"],
    url: "",
    why: COMMON_WHY,
  },
  {
    id: "strings-interviews",
    title: "Strings for Coding Interviews",
    creator: "Striver / takeUforward, NeetCode, CodeHelp",
    bestFor: "Frequency maps, windows, parsing and palindromes",
    level: "Beginner to Intermediate",
    patterns: ["Frequency maps", "Sliding Window", "Parsing", "Palindrome"],
    url: "",
    why: COMMON_WHY,
  },
  {
    id: "binary-search-answers",
    title: "Binary Search on Answers",
    creator: "Striver / takeUforward, NeetCode",
    bestFor: "Minimum-capacity and minimum-speed style questions",
    level: "Intermediate",
    patterns: ["Binary Search"],
    url: "",
    why: [
      "Write the feasible(x) predicate before writing the search loop.",
      ...COMMON_WHY.slice(1),
    ],
  },
  {
    id: "monotonic-stack",
    title: "Monotonic Stack Masterclass",
    creator: "NeetCode, GeeksforGeeks",
    bestFor: "Next Greater Element, Daily Temperatures, Stock Span, Subarray Minimums",
    level: "Intermediate",
    patterns: ["Monotonic Stack"],
    url: "",
    why: COMMON_WHY,
  },
  {
    id: "string-dp",
    title: "Dynamic Programming for Strings",
    creator: "Striver / takeUforward, Aditya Verma",
    bestFor: "Word Break, LCS, Edit Distance, Distinct Subsequences",
    level: "Intermediate to Advanced",
    patterns: ["String DP"],
    url: "",
    why: COMMON_WHY,
  },
  {
    id: "pattern-revision",
    title: "Interview Pattern Revision Playlist",
    creator: "Mixed sources",
    bestFor: "Quick revisions, common traps, dry runs and complexity analysis",
    level: "Intermediate",
    patterns: ["All patterns"],
    url: "",
    why: COMMON_WHY,
  },
];
