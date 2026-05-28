export type CompanyTier = "FAANG" | "Product" | "Indian IT" | "Startup";

export interface CompanyProblem {
  name: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topic: string;
  link: string;
}

export interface CompanyData {
  slug: string;
  name: string;
  tier: CompanyTier;
  count: number;
  topics: { name: string; pct: number }[];
  split: { easy: number; medium: number; hard: number };
  problems: CompanyProblem[];
}

const lc = (slug: string) => `https://leetcode.com/problems/${slug}/`;

export const companies: CompanyData[] = [
  {
    slug: "amazon", name: "Amazon", tier: "FAANG", count: 180,
    topics: [{ name: "Arrays", pct: 32 }, { name: "Trees", pct: 22 }, { name: "DP", pct: 18 }, { name: "Graphs", pct: 15 }, { name: "Strings", pct: 13 }],
    split: { easy: 30, medium: 55, hard: 15 },
    problems: [
      { name: "Two Sum", difficulty: "Easy", topic: "Arrays", link: lc("two-sum") },
      { name: "LRU Cache", difficulty: "Medium", topic: "Design", link: lc("lru-cache") },
      { name: "Word Ladder", difficulty: "Hard", topic: "Graphs", link: lc("word-ladder") },
      { name: "Merge Intervals", difficulty: "Medium", topic: "Arrays", link: lc("merge-intervals") },
      { name: "Meeting Rooms II", difficulty: "Medium", topic: "Heap", link: lc("meeting-rooms-ii") },
      { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Strings", link: lc("longest-substring-without-repeating-characters") },
      { name: "Binary Tree Level Order Traversal", difficulty: "Medium", topic: "Trees", link: lc("binary-tree-level-order-traversal") },
      { name: "Number of Islands", difficulty: "Medium", topic: "Graphs", link: lc("number-of-islands") },
    ],
  },
  {
    slug: "microsoft", name: "Microsoft", tier: "FAANG", count: 160,
    topics: [{ name: "Arrays", pct: 28 }, { name: "Trees", pct: 25 }, { name: "Graphs", pct: 20 }, { name: "Strings", pct: 15 }, { name: "DP", pct: 12 }],
    split: { easy: 25, medium: 60, hard: 15 },
    problems: [
      { name: "Reverse Linked List", difficulty: "Easy", topic: "Linked List", link: lc("reverse-linked-list") },
      { name: "LRU Cache", difficulty: "Medium", topic: "Design", link: lc("lru-cache") },
      { name: "Serialize and Deserialize Binary Tree", difficulty: "Hard", topic: "Trees", link: lc("serialize-and-deserialize-binary-tree") },
      { name: "Find All Anagrams in a String", difficulty: "Medium", topic: "Strings", link: lc("find-all-anagrams-in-a-string") },
      { name: "Maximum Subarray", difficulty: "Easy", topic: "DP", link: lc("maximum-subarray") },
      { name: "Course Schedule", difficulty: "Medium", topic: "Graphs", link: lc("course-schedule") },
    ],
  },
  {
    slug: "google", name: "Google", tier: "FAANG", count: 200,
    topics: [{ name: "DP", pct: 25 }, { name: "Graphs", pct: 22 }, { name: "Arrays", pct: 20 }, { name: "Strings", pct: 18 }, { name: "Trees", pct: 15 }],
    split: { easy: 20, medium: 55, hard: 25 },
    problems: [
      { name: "Word Break", difficulty: "Medium", topic: "DP", link: lc("word-break") },
      { name: "Trapping Rain Water", difficulty: "Hard", topic: "Arrays", link: lc("trapping-rain-water") },
      { name: "Alien Dictionary", difficulty: "Hard", topic: "Graphs", link: lc("alien-dictionary") },
      { name: "Minimum Window Substring", difficulty: "Hard", topic: "Strings", link: lc("minimum-window-substring") },
      { name: "Jump Game", difficulty: "Medium", topic: "Greedy", link: lc("jump-game") },
      { name: "Regular Expression Matching", difficulty: "Hard", topic: "DP", link: lc("regular-expression-matching") },
    ],
  },
  {
    slug: "meta", name: "Meta (Facebook)", tier: "FAANG", count: 155,
    topics: [{ name: "Arrays", pct: 30 }, { name: "Strings", pct: 25 }, { name: "Trees", pct: 20 }, { name: "DP", pct: 15 }, { name: "Graphs", pct: 10 }],
    split: { easy: 25, medium: 55, hard: 20 },
    problems: [
      { name: "Valid Palindrome", difficulty: "Easy", topic: "Strings", link: lc("valid-palindrome") },
      { name: "Merge k Sorted Lists", difficulty: "Hard", topic: "Heap", link: lc("merge-k-sorted-lists") },
      { name: "Binary Tree Maximum Path Sum", difficulty: "Hard", topic: "Trees", link: lc("binary-tree-maximum-path-sum") },
      { name: "Longest Consecutive Sequence", difficulty: "Medium", topic: "Hashing", link: lc("longest-consecutive-sequence") },
      { name: "Clone Graph", difficulty: "Medium", topic: "Graphs", link: lc("clone-graph") },
    ],
  },
  {
    slug: "apple", name: "Apple", tier: "FAANG", count: 90,
    topics: [{ name: "Arrays", pct: 35 }, { name: "Strings", pct: 25 }, { name: "Trees", pct: 20 }, { name: "DP", pct: 12 }],
    split: { easy: 30, medium: 55, hard: 15 },
    problems: [
      { name: "3Sum", difficulty: "Medium", topic: "Arrays", link: lc("3sum") },
      { name: "Valid Parentheses", difficulty: "Easy", topic: "Stack", link: lc("valid-parentheses") },
      { name: "LRU Cache", difficulty: "Medium", topic: "Design", link: lc("lru-cache") },
      { name: "Merge Sorted Array", difficulty: "Easy", topic: "Arrays", link: lc("merge-sorted-array") },
    ],
  },
  {
    slug: "adobe", name: "Adobe", tier: "Product", count: 85,
    topics: [{ name: "Arrays", pct: 40 }, { name: "Strings", pct: 28 }, { name: "Trees", pct: 18 }, { name: "DP", pct: 14 }],
    split: { easy: 30, medium: 55, hard: 15 },
    problems: [
      { name: "Trapping Rain Water", difficulty: "Hard", topic: "Arrays", link: lc("trapping-rain-water") },
      { name: "Word Search", difficulty: "Medium", topic: "Backtracking", link: lc("word-search") },
      { name: "Next Permutation", difficulty: "Medium", topic: "Arrays", link: lc("next-permutation") },
      { name: "Maximal Rectangle", difficulty: "Hard", topic: "DP", link: lc("maximal-rectangle") },
    ],
  },
  {
    slug: "flipkart", name: "Flipkart", tier: "Product", count: 70,
    topics: [{ name: "Arrays", pct: 35 }, { name: "DP", pct: 25 }, { name: "Trees", pct: 22 }, { name: "Graphs", pct: 18 }],
    split: { easy: 25, medium: 60, hard: 15 },
    problems: [
      { name: "Best Time to Buy and Sell Stock", difficulty: "Easy", topic: "DP", link: lc("best-time-to-buy-and-sell-stock") },
      { name: "Shortest Path in Binary Matrix", difficulty: "Medium", topic: "BFS", link: lc("shortest-path-in-binary-matrix") },
      { name: "Validate Binary Search Tree", difficulty: "Medium", topic: "Trees", link: lc("validate-binary-search-tree") },
      { name: "Kth Largest Element in an Array", difficulty: "Medium", topic: "Heap", link: lc("kth-largest-element-in-an-array") },
    ],
  },
  {
    slug: "paytm", name: "Paytm", tier: "Product", count: 65,
    topics: [{ name: "Arrays", pct: 30 }, { name: "Strings", pct: 25 }, { name: "SQL", pct: 20 }, { name: "DP", pct: 15 }],
    split: { easy: 35, medium: 50, hard: 15 },
    problems: [
      { name: "Find the Duplicate Number", difficulty: "Medium", topic: "Arrays", link: lc("find-the-duplicate-number") },
      { name: "Longest Palindromic Substring", difficulty: "Medium", topic: "DP", link: lc("longest-palindromic-substring") },
      { name: "Second Highest Salary", difficulty: "Medium", topic: "SQL", link: lc("second-highest-salary") },
    ],
  },
  {
    slug: "zoho", name: "Zoho", tier: "Product", count: 60,
    topics: [{ name: "Arrays", pct: 40 }, { name: "Strings", pct: 30 }, { name: "OOP", pct: 15 }, { name: "SQL", pct: 15 }],
    split: { easy: 45, medium: 45, hard: 10 },
    problems: [
      { name: "Contains Duplicate", difficulty: "Easy", topic: "Arrays", link: lc("contains-duplicate") },
      { name: "Implement Stack using Queues", difficulty: "Easy", topic: "Stack", link: lc("implement-stack-using-queues") },
      { name: "Spiral Matrix", difficulty: "Medium", topic: "Matrix", link: lc("spiral-matrix") },
      { name: "Pascal's Triangle", difficulty: "Easy", topic: "Arrays", link: lc("pascals-triangle") },
    ],
  },
  {
    slug: "atlassian", name: "Atlassian", tier: "Product", count: 75,
    topics: [{ name: "Arrays", pct: 32 }, { name: "Graphs", pct: 28 }, { name: "Trees", pct: 22 }, { name: "Strings", pct: 18 }],
    split: { easy: 25, medium: 60, hard: 15 },
    problems: [
      { name: "Number of Islands", difficulty: "Medium", topic: "Graphs", link: lc("number-of-islands") },
      { name: "Course Schedule", difficulty: "Medium", topic: "Graphs", link: lc("course-schedule") },
      { name: "Min Cost to Connect All Points", difficulty: "Medium", topic: "MST", link: lc("min-cost-to-connect-all-points") },
    ],
  },
  {
    slug: "uber", name: "Uber", tier: "Startup", count: 80,
    topics: [{ name: "Graphs", pct: 30 }, { name: "Arrays", pct: 25 }, { name: "DP", pct: 22 }, { name: "Trees", pct: 23 }],
    split: { easy: 20, medium: 60, hard: 20 },
    problems: [
      { name: "Network Delay Time", difficulty: "Medium", topic: "Graphs", link: lc("network-delay-time") },
      { name: "Cheapest Flights Within K Stops", difficulty: "Medium", topic: "Graphs", link: lc("cheapest-flights-within-k-stops") },
      { name: "Find Median from Data Stream", difficulty: "Hard", topic: "Heap", link: lc("find-median-from-data-stream") },
    ],
  },
  {
    slug: "tcs", name: "TCS", tier: "Indian IT", count: 120,
    topics: [{ name: "Aptitude", pct: 40 }, { name: "Arrays", pct: 25 }, { name: "Strings", pct: 20 }, { name: "Basic Algo", pct: 15 }],
    split: { easy: 60, medium: 35, hard: 5 },
    problems: [
      { name: "Reverse String", difficulty: "Easy", topic: "Strings", link: lc("reverse-string") },
      { name: "Fibonacci Number", difficulty: "Easy", topic: "DP", link: lc("fibonacci-number") },
      { name: "Palindrome Number", difficulty: "Easy", topic: "Math", link: lc("palindrome-number") },
      { name: "Power of Two", difficulty: "Easy", topic: "Bit", link: lc("power-of-two") },
    ],
  },
  {
    slug: "infosys", name: "Infosys", tier: "Indian IT", count: 100,
    topics: [{ name: "Aptitude", pct: 35 }, { name: "Arrays", pct: 30 }, { name: "Strings", pct: 20 }, { name: "Recursion", pct: 15 }],
    split: { easy: 60, medium: 35, hard: 5 },
    problems: [
      { name: "Climbing Stairs", difficulty: "Easy", topic: "DP", link: lc("climbing-stairs") },
      { name: "Reverse Integer", difficulty: "Medium", topic: "Math", link: lc("reverse-integer") },
      { name: "Plus One", difficulty: "Easy", topic: "Arrays", link: lc("plus-one") },
    ],
  },
  {
    slug: "wipro", name: "Wipro", tier: "Indian IT", count: 90,
    topics: [{ name: "Aptitude", pct: 45 }, { name: "Strings", pct: 25 }, { name: "Arrays", pct: 20 }, { name: "Recursion", pct: 10 }],
    split: { easy: 65, medium: 30, hard: 5 },
    problems: [
      { name: "Valid Anagram", difficulty: "Easy", topic: "Strings", link: lc("valid-anagram") },
      { name: "Move Zeroes", difficulty: "Easy", topic: "Arrays", link: lc("move-zeroes") },
    ],
  },
  {
    slug: "accenture", name: "Accenture", tier: "Indian IT", count: 80,
    topics: [{ name: "Reasoning", pct: 40 }, { name: "Verbal", pct: 30 }, { name: "Coding", pct: 30 }],
    split: { easy: 70, medium: 25, hard: 5 },
    problems: [
      { name: "Two Sum", difficulty: "Easy", topic: "Arrays", link: lc("two-sum") },
      { name: "Roman to Integer", difficulty: "Easy", topic: "Strings", link: lc("roman-to-integer") },
    ],
  },
  // Additional companies with minimal data
  ...["Goldman Sachs", "DE Shaw", "Oracle", "Samsung", "Swiggy", "Zomato", "CRED", "Meesho", "PhonePe", "Razorpay", "Freshworks", "Thoughtworks"].map((n, i) => ({
    slug: n.toLowerCase().replace(/\s+/g, "-"),
    name: n,
    tier: (i < 4 ? "Product" : "Startup") as CompanyTier,
    count: 40 + (i * 5),
    topics: [{ name: "Arrays", pct: 30 }, { name: "Strings", pct: 25 }, { name: "DP", pct: 20 }, { name: "Trees", pct: 25 }],
    split: { easy: 30, medium: 55, hard: 15 },
    problems: [
      { name: "Two Sum", difficulty: "Easy" as const, topic: "Arrays", link: lc("two-sum") },
      { name: "Valid Parentheses", difficulty: "Easy" as const, topic: "Stack", link: lc("valid-parentheses") },
      { name: "Maximum Subarray", difficulty: "Easy" as const, topic: "DP", link: lc("maximum-subarray") },
    ],
  })),
];
