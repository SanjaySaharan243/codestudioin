import type { Course } from "./courseData";

const generateTopics = (moduleId: number, topicNames: string[]) =>
  topicNames.map((name, i) => ({
    id: moduleId * 100 + i + 1,
    title: name,
    difficulty: (["Easy", "Medium", "Hard"] as const)[i % 3],
    readTime: 8 + (i % 5) * 3,
    content: `## ${name}\n\nThis topic covers the fundamentals and advanced concepts of **${name}**. Understanding this is crucial for technical interviews and real-world applications.\n\n### Key Ideas\n\n- Core concept behind ${name}\n- Common patterns and approaches\n- Time and space complexity analysis\n- Edge cases to watch out for\n\n### Detailed Explanation\n\nWhen approaching ${name}, it's important to break the problem into smaller parts. Start by understanding the base case, then build up to the general solution.\n\n\`\`\`java\n// Example approach for ${name}\npublic void solve() {\n    // Step 1: Initialize\n    // Step 2: Process\n    // Step 3: Return result\n}\n\`\`\`\n\n### Common Mistakes\n\n- Not handling edge cases (empty input, single element)\n- Off-by-one errors in loop bounds\n- Forgetting to consider negative numbers\n\n---\n\n**Practice Tip:** Try solving 2-3 problems related to ${name} before moving on.`,
    resources: [
      { label: `${name} - Video Explanation`, url: "https://youtube.com", type: "video" as const },
      { label: `${name} - Detailed Article`, url: "https://geeksforgeeks.org", type: "article" as const },
      { label: `Practice: ${name}`, url: "https://leetcode.com", type: "practice" as const },
    ],
    quiz: [
      {
        q: `What is the primary use case of ${name}?`,
        options: ["Sorting data efficiently", "Searching in optimal time", "Optimizing space usage", "Pattern recognition"],
        answer: i % 4,
        explanation: `${name} is commonly used in scenarios requiring efficient problem-solving techniques.`,
      },
      {
        q: `What is the typical time complexity for ${name}?`,
        options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
        answer: (i + 1) % 4,
        explanation: `The complexity depends on the specific implementation and data structure used.`,
      },
    ],
  }));

export const dsaCourse: Course = {
  id: "dsa",
  title: "DSA (Data Structures & Algorithms)",
  category: "DSA",
  categoryColor: "amber",
  stats: ["18 Modules", "160+ Topics", "18 Quizzes", "400+ Problems"],
  syllabusLink: "https://docs.google.com/document/d/1bMJdIGb4oXgQm6VloMSfWvbr1Ww4a-3w/edit",
  modules: [
    { id: 1,  title: "Arrays & Strings",           emoji: "📊", topics: generateTopics(1,  ["Two Pointer Technique", "Sliding Window", "Prefix Sum", "Kadane's Algorithm", "Dutch National Flag", "Array Rotation", "Matrix Traversal", "String Matching", "Anagram Check"]) },
    { id: 2,  title: "Searching & Sorting",        emoji: "🔍", topics: generateTopics(2,  ["Binary Search", "Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort", "Search in Rotated Array", "Aggressive Cows", "Book Allocation"]) },
    { id: 3,  title: "Linked Lists",               emoji: "🔗", topics: generateTopics(3,  ["Singly Linked List", "Doubly Linked List", "Cycle Detection", "Reverse a Linked List", "Merge Two Sorted Lists", "LRU Cache", "Flatten a Linked List"]) },
    { id: 4,  title: "Stacks & Queues",            emoji: "📚", topics: generateTopics(4,  ["Stack Using Array", "Queue Using Stack", "Next Greater Element", "Valid Parentheses", "Min Stack", "Sliding Window Maximum", "Celebrity Problem"]) },
    { id: 5,  title: "Trees",                      emoji: "🌳", topics: generateTopics(5,  ["Binary Tree Traversals", "BST Operations", "Height of Tree", "Lowest Common Ancestor", "Diameter of Tree", "Level Order Traversal", "Serialize/Deserialize", "Morris Traversal"]) },
    { id: 6,  title: "Graphs",                     emoji: "🕸️", topics: generateTopics(6,  ["BFS & DFS", "Dijkstra's Algorithm", "Topological Sort", "Union Find", "Kruskal's MST", "Bellman-Ford", "Floyd-Warshall", "Cycle Detection in Graph"]) },
    { id: 7,  title: "Dynamic Programming",        emoji: "🧠", topics: generateTopics(7,  ["Fibonacci Variants", "0/1 Knapsack", "Longest Common Subsequence", "Longest Increasing Subsequence", "Matrix Chain Multiplication", "Coin Change", "Edit Distance", "Partition Equal Subset"]) },
    { id: 8,  title: "Recursion & Backtracking",   emoji: "🔄", topics: generateTopics(8,  ["Subset Generation", "Permutations", "N-Queens", "Sudoku Solver", "Rat in a Maze", "Word Search", "Combination Sum"]) },
    { id: 9,  title: "Greedy Algorithms",          emoji: "💰", topics: generateTopics(9,  ["Activity Selection", "Fractional Knapsack", "Job Scheduling", "Huffman Coding", "Minimum Platforms", "Candy Distribution"]) },
    { id: 10, title: "Hashing",                    emoji: "#️⃣", topics: generateTopics(10, ["Hash Maps", "Hash Sets", "Two Sum", "Group Anagrams", "Longest Consecutive Sequence", "Subarray Sum Equals K"]) },
    { id: 11, title: "Heaps & Priority Queues",    emoji: "⛰️", topics: generateTopics(11, ["Min Heap", "Max Heap", "Kth Largest Element", "Merge K Sorted Lists", "Top K Frequent Elements", "Median in Stream"]) },
    { id: 12, title: "Tries",                      emoji: "🌲", topics: generateTopics(12, ["Trie Implementation", "Word Search II", "Auto-Complete", "Longest Common Prefix", "Count Distinct Substrings"]) },
    { id: 13, title: "Segment Trees",              emoji: "🎯", topics: generateTopics(13, ["Range Sum Query", "Range Min Query", "Lazy Propagation", "Interval Updates"]) },
    { id: 14, title: "Bit Manipulation",           emoji: "🔢", topics: generateTopics(14, ["Single Number", "Power of Two", "Counting Bits", "XOR Queries", "Subset using Bits"]) },
    { id: 15, title: "Math & Number Theory",       emoji: "🔣", topics: generateTopics(15, ["GCD & LCM", "Sieve of Eratosthenes", "Modular Arithmetic", "Fast Exponentiation", "Catalan Numbers"]) },
    { id: 16, title: "String Algorithms",          emoji: "✏️", topics: generateTopics(16, ["KMP Algorithm", "Rabin-Karp", "Z-Algorithm", "Manacher's Algorithm", "Suffix Arrays"]) },
    { id: 17, title: "Advanced DP",                emoji: "🧩", topics: generateTopics(17, ["DP on Trees", "DP with Bitmask", "Digit DP", "Profile DP", "SOS DP"]) },
    { id: 18, title: "Miscellaneous",              emoji: "🎲", topics: generateTopics(18, ["Reservoir Sampling", "Bloom Filters", "Skip Lists", "Disjoint Set Union"]) },
  ],
};

