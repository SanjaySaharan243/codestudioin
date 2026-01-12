// 101 Essential DSA Problems for Interview Preparation
// Format: Status, Title, Difficulty, Topics, Notes, YouTube Solution, Blog Solution

export interface DSA101Problem {
  id: number;
  title: string;
  leetcodeLink: string;
  difficulty: "Easy" | "Medium" | "Hard";
  topics: string[];
  frequency?: number;
  acceptance?: number;
  youtubeLink?: string;
  blogLink?: string;
}

export const dsa101Problems: DSA101Problem[] = [
  { id: 1, title: "Two Sum", leetcodeLink: "https://leetcode.com/problems/two-sum", difficulty: "Easy", topics: ["Array", "Hash Table"], frequency: 100, acceptance: 55.8 },
  { id: 2, title: "Best Time to Buy and Sell Stock", leetcodeLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock", difficulty: "Easy", topics: ["Array", "Dynamic Programming"], frequency: 92.5, acceptance: 55.3 },
  { id: 3, title: "LRU Cache", leetcodeLink: "https://leetcode.com/problems/lru-cache", difficulty: "Medium", topics: ["Hash Table", "Linked List", "Design"], frequency: 92.5, acceptance: 45.2 },
  { id: 4, title: "Number of Islands", leetcodeLink: "https://leetcode.com/problems/number-of-islands", difficulty: "Medium", topics: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix", "Union Find"], frequency: 92.5, acceptance: 62.3 },
  { id: 5, title: "Reorganize String", leetcodeLink: "https://leetcode.com/problems/reorganize-string", difficulty: "Medium", topics: ["Hash Table", "String", "Greedy", "Sorting", "Heap", "Counting"], frequency: 92.5, acceptance: 56.2 },
  { id: 6, title: "Maximum Frequency After Subarray Operation", leetcodeLink: "https://leetcode.com/problems/maximum-frequency-after-subarray-operation", difficulty: "Medium", topics: ["Array", "Hash Table", "Dynamic Programming", "Greedy", "Prefix Sum", "Sliding Window"], frequency: 88.8, acceptance: 26.6 },
  { id: 7, title: "Longest Palindromic Substring", leetcodeLink: "https://leetcode.com/problems/longest-palindromic-substring", difficulty: "Medium", topics: ["Two Pointers", "String", "Dynamic Programming"], frequency: 86.7, acceptance: 35.8 },
  { id: 8, title: "Add Two Numbers", leetcodeLink: "https://leetcode.com/problems/add-two-numbers", difficulty: "Medium", topics: ["Linked List", "Math", "Recursion"], frequency: 79.2, acceptance: 46.2 },
  { id: 9, title: "Koko Eating Bananas", leetcodeLink: "https://leetcode.com/problems/koko-eating-bananas", difficulty: "Medium", topics: ["Array", "Binary Search"], frequency: 79.2, acceptance: 49.1 },
  { id: 10, title: "Longest Substring Without Repeating Characters", leetcodeLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters", difficulty: "Medium", topics: ["Hash Table", "String", "Sliding Window"], frequency: 79.2, acceptance: 36.9 },
  { id: 11, title: "Find First and Last Position of Element in Sorted Array", leetcodeLink: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array", difficulty: "Medium", topics: ["Array", "Binary Search"], frequency: 79.2, acceptance: 46.8 },
  { id: 12, title: "Trapping Rain Water", leetcodeLink: "https://leetcode.com/problems/trapping-rain-water", difficulty: "Hard", topics: ["Array", "Two Pointers", "Dynamic Programming", "Stack", "Monotonic Stack"], frequency: 79.2, acceptance: 65.1 },
  { id: 13, title: "Top K Frequent Elements", leetcodeLink: "https://leetcode.com/problems/top-k-frequent-elements", difficulty: "Medium", topics: ["Array", "Hash Table", "Divide and Conquer", "Sorting", "Heap", "Bucket Sort", "Counting", "Quickselect"], frequency: 76.2, acceptance: 64.6 },
  { id: 14, title: "Merge k Sorted Lists", leetcodeLink: "https://leetcode.com/problems/merge-k-sorted-lists", difficulty: "Hard", topics: ["Linked List", "Divide and Conquer", "Heap (Priority Queue)", "Merge Sort"], frequency: 72.7, acceptance: 56.8 },
  { id: 15, title: "Jump Game II", leetcodeLink: "https://leetcode.com/problems/jump-game-ii", difficulty: "Medium", topics: ["Array", "Dynamic Programming", "Greedy"], frequency: 72.7, acceptance: 41.5 },
  { id: 16, title: "Merge Intervals", leetcodeLink: "https://leetcode.com/problems/merge-intervals", difficulty: "Medium", topics: ["Array", "Sorting"], frequency: 72.7, acceptance: 49.4 },
  { id: 17, title: "Group Anagrams", leetcodeLink: "https://leetcode.com/problems/group-anagrams", difficulty: "Medium", topics: ["Array", "Hash Table", "String", "Sorting"], frequency: 72.7, acceptance: 70.9 },
  { id: 18, title: "Lowest Common Ancestor of a Binary Tree", leetcodeLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree", difficulty: "Medium", topics: ["Tree", "Depth-First Search", "Binary Tree"], frequency: 72.7, acceptance: 66.8 },
  { id: 19, title: "Longest Repeating Character Replacement", leetcodeLink: "https://leetcode.com/problems/longest-repeating-character-replacement", difficulty: "Medium", topics: ["Hash Table", "String", "Sliding Window"], frequency: 72.7, acceptance: 57.2 },
  { id: 20, title: "Candy", leetcodeLink: "https://leetcode.com/problems/candy", difficulty: "Hard", topics: ["Array", "Greedy"], frequency: 68.7, acceptance: 46.7 },
  { id: 21, title: "Meeting Rooms II", leetcodeLink: "https://leetcode.com/problems/meeting-rooms-ii", difficulty: "Medium", topics: ["Array", "Two Pointers", "Greedy", "Sorting", "Heap", "Prefix Sum"], frequency: 68.7, acceptance: 52.1 },
  { id: 22, title: "Valid Parentheses", leetcodeLink: "https://leetcode.com/problems/valid-parentheses", difficulty: "Easy", topics: ["String", "Stack"], frequency: 68.7, acceptance: 42.3 },
  { id: 23, title: "Minimum Window Substring", leetcodeLink: "https://leetcode.com/problems/minimum-window-substring", difficulty: "Hard", topics: ["Hash Table", "String", "Sliding Window"], frequency: 68.7, acceptance: 45.4 },
  { id: 24, title: "House Robber", leetcodeLink: "https://leetcode.com/problems/house-robber", difficulty: "Medium", topics: ["Array", "Dynamic Programming"], frequency: 68.7, acceptance: 52.3 },
  { id: 25, title: "Median of Two Sorted Arrays", leetcodeLink: "https://leetcode.com/problems/median-of-two-sorted-arrays", difficulty: "Hard", topics: ["Array", "Binary Search", "Divide and Conquer"], frequency: 68.7, acceptance: 43.8 },
  { id: 26, title: "Min Stack", leetcodeLink: "https://leetcode.com/problems/min-stack", difficulty: "Medium", topics: ["Stack", "Design"], frequency: 64, acceptance: 56.4 },
  { id: 27, title: "Rotate Image", leetcodeLink: "https://leetcode.com/problems/rotate-image", difficulty: "Medium", topics: ["Array", "Math", "Matrix"], frequency: 64, acceptance: 77.9 },
  { id: 28, title: "Best Time to Buy and Sell Stock II", leetcodeLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-ii", difficulty: "Medium", topics: ["Array", "Dynamic Programming", "Greedy"], frequency: 64, acceptance: 69.5 },
  { id: 29, title: "Concatenated Words", leetcodeLink: "https://leetcode.com/problems/concatenated-words", difficulty: "Hard", topics: ["Array", "String", "Dynamic Programming", "Depth-First Search", "Trie"], frequency: 64, acceptance: 49.4 },
  { id: 30, title: "Generate Parentheses", leetcodeLink: "https://leetcode.com/problems/generate-parentheses", difficulty: "Medium", topics: ["String", "Dynamic Programming", "Backtracking"], frequency: 64, acceptance: 77.1 },
  { id: 31, title: "Search a 2D Matrix", leetcodeLink: "https://leetcode.com/problems/search-a-2d-matrix", difficulty: "Medium", topics: ["Array", "Binary Search", "Matrix"], frequency: 64, acceptance: 52.3 },
  { id: 32, title: "Coin Change", leetcodeLink: "https://leetcode.com/problems/coin-change", difficulty: "Medium", topics: ["Array", "Dynamic Programming", "Breadth-First Search"], frequency: 64, acceptance: 46.5 },
  { id: 33, title: "Unique Paths", leetcodeLink: "https://leetcode.com/problems/unique-paths", difficulty: "Medium", topics: ["Math", "Dynamic Programming", "Combinatorics"], frequency: 64, acceptance: 65.8 },
  { id: 34, title: "LFU Cache", leetcodeLink: "https://leetcode.com/problems/lfu-cache", difficulty: "Hard", topics: ["Hash Table", "Linked List", "Design", "Doubly-Linked List"], frequency: 64, acceptance: 46.6 },
  { id: 35, title: "Search in Rotated Sorted Array", leetcodeLink: "https://leetcode.com/problems/search-in-rotated-sorted-array", difficulty: "Medium", topics: ["Array", "Binary Search"], frequency: 64, acceptance: 42.8 },
  { id: 36, title: "Next Permutation", leetcodeLink: "https://leetcode.com/problems/next-permutation", difficulty: "Medium", topics: ["Array", "Two Pointers"], frequency: 64, acceptance: 43.1 },
  { id: 37, title: "Rotting Oranges", leetcodeLink: "https://leetcode.com/problems/rotting-oranges", difficulty: "Medium", topics: ["Array", "Breadth-First Search", "Matrix"], frequency: 64, acceptance: 56.6 },
  { id: 38, title: "Insert Delete GetRandom O(1)", leetcodeLink: "https://leetcode.com/problems/insert-delete-getrandom-o1", difficulty: "Medium", topics: ["Array", "Hash Table", "Math", "Design", "Randomized"], frequency: 64, acceptance: 55.0 },
  { id: 39, title: "Flood Fill", leetcodeLink: "https://leetcode.com/problems/flood-fill", difficulty: "Easy", topics: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"], frequency: 64, acceptance: 66.5 },
  { id: 40, title: "Fizz Buzz", leetcodeLink: "https://leetcode.com/problems/fizz-buzz", difficulty: "Easy", topics: ["Math", "String", "Simulation"], frequency: 64, acceptance: 74.4 },
  { id: 41, title: "Top K Frequent Words", leetcodeLink: "https://leetcode.com/problems/top-k-frequent-words", difficulty: "Medium", topics: ["Array", "Hash Table", "String", "Trie", "Sorting", "Heap", "Bucket Sort", "Counting"], frequency: 58.2, acceptance: 59.3 },
  { id: 42, title: "Integer to Roman", leetcodeLink: "https://leetcode.com/problems/integer-to-roman", difficulty: "Medium", topics: ["Hash Table", "Math", "String"], frequency: 58.2, acceptance: 68.6 },
  { id: 43, title: "Invert Binary Tree", leetcodeLink: "https://leetcode.com/problems/invert-binary-tree", difficulty: "Easy", topics: ["Tree", "Depth-First Search", "Breadth-First Search", "Binary Tree"], frequency: 58.2, acceptance: 79.0 },
  { id: 44, title: "Move Zeroes", leetcodeLink: "https://leetcode.com/problems/move-zeroes", difficulty: "Easy", topics: ["Array", "Two Pointers"], frequency: 58.2, acceptance: 62.8 },
  { id: 45, title: "Basic Calculator", leetcodeLink: "https://leetcode.com/problems/basic-calculator", difficulty: "Hard", topics: ["Math", "String", "Stack", "Recursion"], frequency: 58.2, acceptance: 45.6 },
  { id: 46, title: "Find All Possible Recipes from Given Supplies", leetcodeLink: "https://leetcode.com/problems/find-all-possible-recipes-from-given-supplies", difficulty: "Medium", topics: ["Array", "Hash Table", "String", "Graph", "Topological Sort"], frequency: 58.2, acceptance: 56.5 },
  { id: 47, title: "String to Integer (atoi)", leetcodeLink: "https://leetcode.com/problems/string-to-integer-atoi", difficulty: "Medium", topics: ["String"], frequency: 58.2, acceptance: 19.2 },
  { id: 48, title: "Capacity To Ship Packages Within D Days", leetcodeLink: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days", difficulty: "Medium", topics: ["Array", "Binary Search"], frequency: 58.2, acceptance: 72.1 },
  { id: 49, title: "Roman to Integer", leetcodeLink: "https://leetcode.com/problems/roman-to-integer", difficulty: "Easy", topics: ["Hash Table", "Math", "String"], frequency: 58.2, acceptance: 64.9 },
  { id: 50, title: "Palindrome Number", leetcodeLink: "https://leetcode.com/problems/palindrome-number", difficulty: "Easy", topics: ["Math"], frequency: 58.2, acceptance: 59.2 },
  { id: 51, title: "Maximum Subarray", leetcodeLink: "https://leetcode.com/problems/maximum-subarray", difficulty: "Medium", topics: ["Array", "Divide and Conquer", "Dynamic Programming"], frequency: 58.2, acceptance: 52.1 },
  { id: 52, title: "Word Search", leetcodeLink: "https://leetcode.com/problems/word-search", difficulty: "Medium", topics: ["Array", "String", "Backtracking", "Matrix"], frequency: 58.2, acceptance: 45.3 },
  { id: 53, title: "Edit Distance", leetcodeLink: "https://leetcode.com/problems/edit-distance", difficulty: "Medium", topics: ["String", "Dynamic Programming"], frequency: 58.2, acceptance: 58.8 },
  { id: 54, title: "Kth Largest Element in an Array", leetcodeLink: "https://leetcode.com/problems/kth-largest-element-in-an-array", difficulty: "Medium", topics: ["Array", "Divide and Conquer", "Sorting", "Heap", "Quickselect"], frequency: 58.2, acceptance: 68.0 },
  { id: 55, title: "Minimum Equal Sum of Two Arrays After Replacing Zeros", leetcodeLink: "https://leetcode.com/problems/minimum-equal-sum-of-two-arrays-after-replacing-zeros", difficulty: "Medium", topics: ["Array", "Greedy"], frequency: 50.9, acceptance: 50.2 },
  { id: 56, title: "Majority Element", leetcodeLink: "https://leetcode.com/problems/majority-element", difficulty: "Easy", topics: ["Array", "Hash Table", "Divide and Conquer", "Sorting", "Counting"], frequency: 50.9, acceptance: 65.7 },
  { id: 57, title: "Maximum Profit in Job Scheduling", leetcodeLink: "https://leetcode.com/problems/maximum-profit-in-job-scheduling", difficulty: "Hard", topics: ["Array", "Binary Search", "Dynamic Programming", "Sorting"], frequency: 50.9, acceptance: 54.4 },
  { id: 58, title: "Contains Duplicate", leetcodeLink: "https://leetcode.com/problems/contains-duplicate", difficulty: "Easy", topics: ["Array", "Hash Table", "Sorting"], frequency: 50.9, acceptance: 63.2 },
  { id: 59, title: "Product of Array Except Self", leetcodeLink: "https://leetcode.com/problems/product-of-array-except-self", difficulty: "Medium", topics: ["Array", "Prefix Sum"], frequency: 50.9, acceptance: 67.8 },
  { id: 60, title: "Combination Sum", leetcodeLink: "https://leetcode.com/problems/combination-sum", difficulty: "Medium", topics: ["Array", "Backtracking"], frequency: 50.9, acceptance: 74.7 },
  { id: 61, title: "Container With Most Water", leetcodeLink: "https://leetcode.com/problems/container-with-most-water", difficulty: "Medium", topics: ["Array", "Two Pointers", "Greedy"], frequency: 50.9, acceptance: 57.8 },
  { id: 62, title: "Number of Provinces", leetcodeLink: "https://leetcode.com/problems/number-of-provinces", difficulty: "Medium", topics: ["Depth-First Search", "Breadth-First Search", "Union Find", "Graph"], frequency: 50.9, acceptance: 68.7 },
  { id: 63, title: "Reverse Integer", leetcodeLink: "https://leetcode.com/problems/reverse-integer", difficulty: "Medium", topics: ["Math"], frequency: 50.9, acceptance: 30.3 },
  { id: 64, title: "Single Number", leetcodeLink: "https://leetcode.com/problems/single-number", difficulty: "Easy", topics: ["Array", "Bit Manipulation"], frequency: 50.9, acceptance: 76.0 },
  { id: 65, title: "Pascal's Triangle", leetcodeLink: "https://leetcode.com/problems/pascals-triangle", difficulty: "Easy", topics: ["Array", "Dynamic Programming"], frequency: 50.9, acceptance: 77.0 },
  { id: 66, title: "Min Cost Climbing Stairs", leetcodeLink: "https://leetcode.com/problems/min-cost-climbing-stairs", difficulty: "Easy", topics: ["Array", "Dynamic Programming"], frequency: 50.9, acceptance: 67.2 },
  { id: 67, title: "Word Search II", leetcodeLink: "https://leetcode.com/problems/word-search-ii", difficulty: "Hard", topics: ["Array", "String", "Backtracking", "Trie", "Matrix"], frequency: 50.9, acceptance: 37.3 },
  { id: 68, title: "Next Greater Element I", leetcodeLink: "https://leetcode.com/problems/next-greater-element-i", difficulty: "Easy", topics: ["Array", "Hash Table", "Stack", "Monotonic Stack"], frequency: 50.9, acceptance: 74.5 },
  { id: 69, title: "Analyze User Website Visit Pattern", leetcodeLink: "https://leetcode.com/problems/analyze-user-website-visit-pattern", difficulty: "Medium", topics: ["Array", "Hash Table", "Sorting"], frequency: 50.9, acceptance: 43.7 },
  { id: 70, title: "Sliding Window Maximum", leetcodeLink: "https://leetcode.com/problems/sliding-window-maximum", difficulty: "Hard", topics: ["Array", "Queue", "Sliding Window", "Heap", "Monotonic Queue"], frequency: 50.9, acceptance: 47.6 },
  { id: 71, title: "Word Ladder", leetcodeLink: "https://leetcode.com/problems/word-ladder", difficulty: "Hard", topics: ["Hash Table", "String", "Breadth-First Search"], frequency: 50.9, acceptance: 42.8 },
  { id: 72, title: "Valid Sudoku", leetcodeLink: "https://leetcode.com/problems/valid-sudoku", difficulty: "Medium", topics: ["Array", "Hash Table", "Matrix"], frequency: 50.9, acceptance: 62.3 },
  { id: 73, title: "Integer to English Words", leetcodeLink: "https://leetcode.com/problems/integer-to-english-words", difficulty: "Hard", topics: ["Math", "String", "Recursion"], frequency: 50.9, acceptance: 34.4 },
  { id: 74, title: "Course Schedule II", leetcodeLink: "https://leetcode.com/problems/course-schedule-ii", difficulty: "Medium", topics: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"], frequency: 50.9, acceptance: 53.4 },
  { id: 75, title: "Pacific Atlantic Water Flow", leetcodeLink: "https://leetcode.com/problems/pacific-atlantic-water-flow", difficulty: "Medium", topics: ["Array", "Depth-First Search", "Breadth-First Search", "Matrix"], frequency: 50.9, acceptance: 57.5 },
  { id: 76, title: "Jump Game", leetcodeLink: "https://leetcode.com/problems/jump-game", difficulty: "Medium", topics: ["Array", "Dynamic Programming", "Greedy"], frequency: 50.9, acceptance: 39.5 },
  { id: 77, title: "Validate Binary Search Tree", leetcodeLink: "https://leetcode.com/problems/validate-binary-search-tree", difficulty: "Medium", topics: ["Tree", "Depth-First Search", "Binary Search Tree", "Binary Tree"], frequency: 50.9, acceptance: 34.4 },
  { id: 78, title: "Sudoku Solver", leetcodeLink: "https://leetcode.com/problems/sudoku-solver", difficulty: "Hard", topics: ["Array", "Hash Table", "Backtracking", "Matrix"], frequency: 50.9, acceptance: 63.9 },
  { id: 79, title: "Find the Duplicate Number", leetcodeLink: "https://leetcode.com/problems/find-the-duplicate-number", difficulty: "Medium", topics: ["Array", "Two Pointers", "Binary Search", "Bit Manipulation"], frequency: 50.9, acceptance: 62.8 },
  { id: 80, title: "String Compression", leetcodeLink: "https://leetcode.com/problems/string-compression", difficulty: "Medium", topics: ["Two Pointers", "String"], frequency: 50.9, acceptance: 58.1 },
  { id: 81, title: "Course Schedule", leetcodeLink: "https://leetcode.com/problems/course-schedule", difficulty: "Medium", topics: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"], frequency: 50.9, acceptance: 49.2 },
  { id: 82, title: "Maximize Distance to Closest Person", leetcodeLink: "https://leetcode.com/problems/maximize-distance-to-closest-person", difficulty: "Medium", topics: ["Array"], frequency: 50.9, acceptance: 49.0 },
  { id: 83, title: "Spiral Matrix", leetcodeLink: "https://leetcode.com/problems/spiral-matrix", difficulty: "Medium", topics: ["Array", "Matrix", "Simulation"], frequency: 40.6, acceptance: 53.9 },
  { id: 84, title: "Magnetic Force Between Two Balls", leetcodeLink: "https://leetcode.com/problems/magnetic-force-between-two-balls", difficulty: "Medium", topics: ["Array", "Binary Search", "Sorting"], frequency: 40.6, acceptance: 71.3 },
  { id: 85, title: "Happy Number", leetcodeLink: "https://leetcode.com/problems/happy-number", difficulty: "Easy", topics: ["Hash Table", "Math", "Two Pointers"], frequency: 40.6, acceptance: 58.1 },
  { id: 86, title: "Convert Sorted Array to Binary Search Tree", leetcodeLink: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree", difficulty: "Easy", topics: ["Array", "Divide and Conquer", "Tree", "Binary Search Tree", "Binary Tree"], frequency: 40.6, acceptance: 74.1 },
  { id: 87, title: "Distribute Candies Among Children II", leetcodeLink: "https://leetcode.com/problems/distribute-candies-among-children-ii", difficulty: "Medium", topics: ["Math", "Combinatorics", "Enumeration"], frequency: 40.6, acceptance: 56.1 },
  { id: 88, title: "Find Eventual Safe States", leetcodeLink: "https://leetcode.com/problems/find-eventual-safe-states", difficulty: "Medium", topics: ["Depth-First Search", "Breadth-First Search", "Graph", "Topological Sort"], frequency: 40.6, acceptance: 68.6 },
  { id: 89, title: "Combinations", leetcodeLink: "https://leetcode.com/problems/combinations", difficulty: "Medium", topics: ["Backtracking"], frequency: 40.6, acceptance: 72.9 },
  { id: 90, title: "Design Parking System", leetcodeLink: "https://leetcode.com/problems/design-parking-system", difficulty: "Easy", topics: ["Design", "Simulation", "Counting"], frequency: 40.6, acceptance: 87.1 },
  { id: 91, title: "Divisible and Non-divisible Sums Difference", leetcodeLink: "https://leetcode.com/problems/divisible-and-non-divisible-sums-difference", difficulty: "Easy", topics: ["Math"], frequency: 40.6, acceptance: 91.3 },
  { id: 92, title: "Rotate List", leetcodeLink: "https://leetcode.com/problems/rotate-list", difficulty: "Medium", topics: ["Linked List", "Two Pointers"], frequency: 40.6, acceptance: 39.9 },
  { id: 93, title: "Largest Rectangle in Histogram", leetcodeLink: "https://leetcode.com/problems/largest-rectangle-in-histogram", difficulty: "Hard", topics: ["Array", "Stack", "Monotonic Stack"], frequency: 40.6, acceptance: 47.4 },
  { id: 94, title: "Design In-Memory File System", leetcodeLink: "https://leetcode.com/problems/design-in-memory-file-system", difficulty: "Hard", topics: ["Hash Table", "String", "Design", "Trie", "Sorting"], frequency: 40.6, acceptance: 48.2 },
  { id: 95, title: "Decode String", leetcodeLink: "https://leetcode.com/problems/decode-string", difficulty: "Medium", topics: ["String", "Stack", "Recursion"], frequency: 40.6, acceptance: 61.2 },
  { id: 96, title: "Binary Tree Level Order Traversal", leetcodeLink: "https://leetcode.com/problems/binary-tree-level-order-traversal", difficulty: "Medium", topics: ["Tree", "Breadth-First Search", "Binary Tree"], frequency: 40.6, acceptance: 70.6 },
  { id: 97, title: "Subarray Sum Equals K", leetcodeLink: "https://leetcode.com/problems/subarray-sum-equals-k", difficulty: "Medium", topics: ["Array", "Hash Table", "Prefix Sum"], frequency: 40.6, acceptance: 45.5 },
  { id: 98, title: "Count Zero Request Servers", leetcodeLink: "https://leetcode.com/problems/count-zero-request-servers", difficulty: "Medium", topics: ["Array", "Hash Table", "Sliding Window", "Sorting"], frequency: 40.6, acceptance: 34.1 },
  { id: 99, title: "K Closest Points to Origin", leetcodeLink: "https://leetcode.com/problems/k-closest-points-to-origin", difficulty: "Medium", topics: ["Array", "Math", "Divide and Conquer", "Geometry", "Sorting", "Heap", "Quickselect"], frequency: 40.6, acceptance: 67.9 },
  { id: 100, title: "Evaluate Division", leetcodeLink: "https://leetcode.com/problems/evaluate-division", difficulty: "Medium", topics: ["Array", "Depth-First Search", "Breadth-First Search", "Union Find", "Graph", "Shortest Path"], frequency: 40.6, acceptance: 63.1 },
  { id: 101, title: "Top K Frequent Words", leetcodeLink: "https://leetcode.com/problems/top-k-frequent-words", difficulty: "Medium", topics: ["Array", "Hash Table", "String", "Trie", "Sorting", "Heap", "Bucket Sort", "Counting"], frequency: 100, acceptance: 59.3 },
];

// Get counts by difficulty
export const getDifficultyCounts = (problems: DSA101Problem[]) => {
  return {
    easy: problems.filter(p => p.difficulty === "Easy").length,
    medium: problems.filter(p => p.difficulty === "Medium").length,
    hard: problems.filter(p => p.difficulty === "Hard").length,
  };
};

// Get unique topics
export const getAllTopics = (problems: DSA101Problem[]): string[] => {
  const topicsSet = new Set<string>();
  problems.forEach(p => p.topics.forEach(t => topicsSet.add(t)));
  return Array.from(topicsSet).sort();
};
