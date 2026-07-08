// AUTO-GENERATED — company detail data with logo domains, overview, strategy, patterns and must-solve set.
export interface CompanyGroup { topic: string; problems: { name: string; link: string }[] }
export interface CompanyDetail {
  slug: string; name: string; domain: string; brandColor: string;
  tier: 'FAANG' | 'Product' | 'Indian IT' | 'Startup';
  overview: string; strategy: string; tips: string[]; prep: string[];
  topics: string[]; patterns: string[]; year: string[]; checklist: string[];
  groups: CompanyGroup[]; table: [string,string][];
  totalProblems: number;
}

export const companyDetails: CompanyDetail[] = [
  {
    slug: "amazon", name: "Amazon", domain: "amazon.com", brandColor: "#FF9900", tier: "FAANG",
    overview: "Amazon coding rounds heavily favor trees, arrays/strings, graphs, linked lists, heaps, and design-style problems, with strong emphasis on practical problem solving and clean edge-case handling. For your website, the best Amazon page should feel less like a raw list and more like a study roadmap with high-frequency patterns, target problems, and revision checkpoints.",
    strategy: "Amazon interviews usually reward candidates who can break a problem into cases, explain trade-offs clearly, and write production-friendly code. Their questions often feel practical rather than overly theoretical, and many candidates report repeated exposure to tree, graph, and design problems.",
    tips: ["Prefer clean, direct solutions over over-engineered code.", "If the problem has multiple cases, write them explicitly.", "Watch for recursion + memoization opportunities.", "In graph/tree problems, clarify whether the graph is directed, weighted, or rooted before coding.", "For array problems, always test duplicates, empty inputs, and boundary values."],
    prep: ["Focus first on arrays, strings, trees, graphs, heaps, linked lists, and dynamic programming.", "Practice explaining brute force first, then improving it.", "Pay special attention to recursion, BFS/DFS, binary search, sliding window, and hash maps.", "Review design-style questions such as LRU Cache, time-based key-value store, and browser history."],
    topics: ["Arrays and strings", "Trees and BST", "Graphs", "Linked lists", "Heaps / priority queues", "Sliding window and prefix sum", "Binary search", "Dynamic programming", "Recursion and backtracking", "Design / data-structure implementation"],
    patterns: ["Tree traversal and subtree logic", "BFS / DFS on grids and graphs", "Heap-based selection and scheduling", "Hash map counting and frequency tracking", "Sliding window for subarray/string problems", "Binary search on answer", "Linked list pointer manipulation", "Dynamic programming for counting and optimization", "Interval and scheduling logic", "Basic design with maps, stacks, queues, and linked lists"],
    year: ["2026 focus: recent company-wise Amazon lists and current trend questions.", "2025 focus: stable repeat patterns from Amazon-tagged interview collections.", "Older evergreen questions: problems that remain high-value because the pattern repeats often."],
    checklist: ["Trees: preorder, inorder, level order, LCA, subtree", "Graphs: BFS, DFS, shortest path, cycle detection", "Arrays: two sum, sliding window, prefix sum, binary search", "Linked list: reverse, cycle, merge, copy random list", "Heap: top K, kth element, median, merging lists", "DP: house robber, climbing stairs, unique paths, coin change", "Design: LRU cache, browser history, snapshot array"],
    totalProblems: 78,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Move Zeroes", link: "https://leetcode.com/problems/move-zeroes/" },
      { name: "Merge Sorted Array", link: "https://leetcode.com/problems/merge-sorted-array/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Peak Index in a Mountain Array", link: "https://leetcode.com/problems/peak-index-in-a-mountain-array/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" },
      { name: "Capacity To Ship Packages Within D Days", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Middle of the Linked List", link: "https://leetcode.com/problems/middle-of-the-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Online Stock Span", link: "https://leetcode.com/problems/online-stock-span/" },
      { name: "Maximum Frequency Stack", link: "https://leetcode.com/problems/maximum-frequency-stack/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ] },
    { topic: "Trees", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Preorder Traversal", link: "https://leetcode.com/problems/binary-tree-preorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Symmetric Tree", link: "https://leetcode.com/problems/symmetric-tree/" },
      { name: "Subtree of Another Tree", link: "https://leetcode.com/problems/subtree-of-another-tree/" },
      { name: "All Nodes Distance K in Binary Tree", link: "https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/" },
      { name: "Binary Tree Cameras", link: "https://leetcode.com/problems/binary-tree-cameras/" },
      { name: "Maximum Difference Between Node and Ancestor", link: "https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/" }
    ] },
    { topic: "BST", problems: [
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Search in a Binary Search Tree", link: "https://leetcode.com/problems/search-in-a-binary-search-tree/" },
      { name: "Insert into a Binary Search Tree", link: "https://leetcode.com/problems/insert-into-a-binary-search-tree/" },
      { name: "Delete Node in a BST", link: "https://leetcode.com/problems/delete-node-in-a-bst/" },
      { name: "Lowest Common Ancestor of a Binary Search Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "K Closest Points to Origin", link: "https://leetcode.com/problems/k-closest-points-to-origin/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Rotting Oranges", link: "https://leetcode.com/problems/rotting-oranges/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Critical Connections in a Network", link: "https://leetcode.com/problems/critical-connections-in-a-network/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Partition Equal Subset Sum", link: "https://leetcode.com/problems/partition-equal-subset-sum/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" }
    ] },
    { topic: "Greedy and Scheduling", problems: [
      { name: "Activity Selection / Maximum Number of Events That Can Be Attended", link: "https://leetcode.com/problems/activity-selection-maximum-number-of-events-that-can-be-attended/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Minimum Number of Arrows to Burst Balloons", link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" },
      { name: "Jump Game", link: "https://leetcode.com/problems/jump-game/" },
      { name: "Jump Game II", link: "https://leetcode.com/problems/jump-game-ii/" }
    ] },
    { topic: "Design-style Amazon picks", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "Time Based Key-Value Store", link: "https://leetcode.com/problems/time-based-key-value-store/" },
      { name: "Design Browser History", link: "https://leetcode.com/problems/design-browser-history/" },
      { name: "Design Underground System", link: "https://leetcode.com/problems/design-underground-system/" },
      { name: "Snapshot Array", link: "https://leetcode.com/problems/snapshot-array/" },
      { name: "Design Parking System", link: "https://leetcode.com/problems/design-parking-system/" }
    ] }
    ],
    table: [
    ["Interview style", "Practical, pattern-based, clean implementation"],
    ["Top topics", "Trees, graphs, arrays, heaps, linked list, DP"],
    ["Best first practice", "BFS, DFS, binary search, sliding window, heap, recursion"],
    ["Common traps", "Edge cases, recursion mistakes, missed null handling"],
    ["High-value problem types", "Design, tree traversal, graph traversal, scheduling"],
    ["Prep goal", "Solve patterns, not memorize only titles"]
    ],
  },
  {
    slug: "google", name: "Google", domain: "google.com", brandColor: "#4285F4", tier: "FAANG",
    overview: "Google tends to ask problems that test clean reasoning, strong fundamentals, and the ability to optimize from a brute-force approach to an elegant solution. For a website module, Google should feel like a high-signal preparation page with the most repeated patterns, a curated must-do list, and a clear strategy for how to solve Google-style rounds.",
    strategy: "Google rounds often include at least one problem where the main challenge is finding the right pattern quickly, not just writing code. Recent company-wise summaries show strong recurrence of classic patterns such as sliding window, linked list, heap, stack, binary search, recursion, and graph traversal.",
    tips: ["Start with the simplest correct solution.", "Identify whether the problem is sorted, state-based, or graph-like.", "If there is repetition, think hash map, prefix sum, or DP.", "If there is dependency order, think topological sort or tree recursion.", "If a search space is monotonic, binary search on answer may apply."],
    prep: ["Master arrays, strings, binary search, recursion, trees, graphs, heaps, and DP.r", "Be comfortable with medium problems that combine two patterns.", "Practice explaining why a solution is correct, not only how it works.", "Expect follow-up questions that change constraints or require an optimization."],
    topics: ["Arrays and strings", "Sliding window and prefix sum", "Binary search", "Linked lists", "Stack and recursion", "Trees and BST", "Graphs", "Heaps", "Dynamic programming", "Intervals and scheduling", "Backtracking"],
    patterns: ["Two pointers and sliding window", "Prefix sum with hash map", "Heap for top-K or merge problems", "BFS/DFS for graph and tree traversal", "Recursive decomposition", "Binary search on sorted or monotonic answer space", "Interval merging and meeting-room style scheduling", "DP for optimization and counting"],
    year: ["2026: current Google interview trends and recent most-asked questions.", "2025: repeatable Google patterns and evergreen interview staples.", "Older evergreen questions: classic problems that remain relevant because Google keeps returning to the same structures."],
    checklist: ["Sliding window on strings and arrays", "Binary search on sorted arrays and answer space", "BFS/DFS on graphs and trees", "Recursion and backtracking basics", "Heap for top-K and merge problems", "DP on counting and optimization", "Microsoft interviews often emphasize clean implementation, medium-to-hard DSA patterns, and strong fundamentals across arrays, strings, linked lists, trees, graphs, heaps, and dynamic programming", "For your site, Microsoft works best as a structured module with a clear topic split, a problem list, and a short prep roadmap that helps users know what to practice first"],
    totalProblems: 59,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Subarray Sum Equals K", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Insert Interval", link: "https://leetcode.com/problems/insert-interval/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Median of Two Sorted Arrays", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" },
      { name: "Capacity To Ship Packages Within D Days", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Add Two Numbers", link: "https://leetcode.com/problems/add-two-numbers/" },
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Reorder List", link: "https://leetcode.com/problems/reorder-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Stack and Recursion", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Basic Calculator", link: "https://leetcode.com/problems/basic-calculator/" }
    ] },
    { topic: "Trees", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Serialize and Deserialize Binary Tree", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Pattern-heavy, optimization-focused"],
    ["Top topics", "Arrays, strings, graphs, trees, DP, heaps"],
    ["Best first practice", "Sliding window, binary search, DFS/BFS, recursion"],
    ["Common traps", "Missing edge cases, weak proof, wrong optimization"],
    ["High-value problem types", "Merged patterns, follow-ups, design-lite questions"],
    ["Prep goal", "Recognize pattern fast and justify solution cleanly"]
    ],
  },
  {
    slug: "microsoft", name: "Microsoft", domain: "microsoft.com", brandColor: "#00A4EF", tier: "FAANG",
    overview: "Microsoft-style questions often reward strong basics plus solid optimization. Recent company-wise sources show Microsoft repeatedly appearing in curated interview lists, with common focus on binary search, greedy, graphs, trees, and standard coding patterns.",
    strategy: "Microsoft interviews usually prefer solutions that are correct, readable, and well-justified. Candidates should be ready for both classic DSA questions and problems that combine two or more patterns.",
    tips: ["Use hash maps for frequency and lookup problems.", "Use heaps for repeated min/max retrieval.", "Use DFS/BFS for tree and graph traversal.", "Use binary search whenever the problem is monotonic or sorted.", "Use DP when subproblems overlap and optimal choices matter."],
    prep: ["Start with arrays, strings, linked lists, trees, and binary search.", "Move next to graphs, heaps, recursion, and DP.", "Practice edge cases carefully; Microsoft interviewers often test corner conditions.", "Be prepared to explain time and space trade-offs clearly."],
    topics: ["Arrays and strings", "Binary search", "Linked lists", "Trees and BST", "Graphs", "Heaps", "Dynamic programming", "Greedy", "Stack and queue", "Recursion and backtracking"],
    patterns: ["Binary search on arrays and on answer", "Tree recursion and traversal", "Graph traversal and shortest path", "Heap-based selection", "Linked list pointer manipulation", "String parsing and counting", "DP on sequences and grids", "Interval and scheduling logic"],
    year: ["2026: recent Microsoft company-wise repetitions and fresh practice lists.", "2025: common Microsoft patterns and repeated classics.", "Older evergreen questions: timeless interview staples that still show up."],
    checklist: ["Binary search and rotated arrays", "Trees, BST, and recursion", "Graph traversal and topological sort", "Heap and top-K questions", "DP on common sequence and grid problems", "Linked list reversal and cycle detection", "Greedy interval and scheduling questions", "Meta interviews are known for high-frequency DSA questions across arrays, strings, linked lists, trees, graphs, recursion, and dynamic programming, with a strong tilt toward clean, optimized solutions", "For your site, Meta should be positioned as a pattern-rich company module with a large curated list and clear topic buckets that match how Meta questions repeatedly show up in recent company-wise datasets"],
    totalProblems: 62,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Move Zeroes", link: "https://leetcode.com/problems/move-zeroes/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" },
      { name: "Capacity To Ship Packages Within D Days", link: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Reorder List", link: "https://leetcode.com/problems/reorder-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
      { name: "Sliding Window Maximum", link: "https://leetcode.com/problems/sliding-window-maximum/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Invert Binary Tree", link: "https://leetcode.com/problems/invert-binary-tree/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" }
    ] },
    { topic: "Greedy and Intervals", problems: [
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { name: "Minimum Number of Arrows to Burst Balloons", link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" },
      { name: "Jump Game", link: "https://leetcode.com/problems/jump-game/" },
      { name: "Jump Game II", link: "https://leetcode.com/problems/jump-game-ii/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Clean, fundamental, medium-heavy"],
    ["Top topics", "Arrays, binary search, trees, graphs, DP"],
    ["Best first practice", "Binary search, DFS/BFS, linked list, heap"],
    ["Common traps", "Edge cases, missed null handling, bad complexity"],
    ["High-value problem types", "Traversal, selection, scheduling, optimization"],
    ["Prep goal", "Write correct, readable, well-explained code"]
    ],
  },
  {
    slug: "meta", name: "Meta", domain: "meta.com", brandColor: "#0866FF", tier: "FAANG",
    overview: "Meta-style interviews often include medium-difficulty problems that test pattern recognition more than exotic tricks. Recent public Meta question collections show repeated emphasis on arrays/strings, trees/graphs, recursion, sorting/searching, and DP.m",
    strategy: "Meta rounds usually reward candidates who can derive an efficient solution quickly and then explain why it works. The company’s question sets tend to feature many classic LeetCode staples that are reused in different forms, so your page should help users identify the underlying pattern fast.",
    tips: ["Use hash maps for frequency and lookup.", "Use two pointers and sliding window for string/array problems.", "Use DFS/BFS for graph and tree traversal.", "Use recursion with pruning for backtracking.", "Use DP for counting and optimization questions."],
    prep: ["Master arrays, strings, linked lists, trees, graphs, recursion, and DP.m", "Practice medium-level questions that mix two ideas.", "Be strong on follow-up variations.", "Focus on correctness, complexity, and edge cases."],
    topics: ["From Meta company-wise collections and recent meta-interview summaries, the most repeated topics are:v", "Arrays and strings", "Linked lists", "Trees and binary trees", "Graphs", "Recursion and backtracking", "Sorting and searching", "Dynamic programming", "Stack and queue", "Design / data-structure implementation"],
    patterns: ["Meta problems repeatedly use these patterns:g", "Sliding window", "Prefix sum", "Two pointers", "Tree recursion and traversal", "Graph cloning and traversal", "Linked list manipulation", "String parsing and transformation", "Backtracking and enumeration", "DP on strings and sequences", "Binary search in sorted/rotated arrays"],
    year: ["2026: recent Meta company-wise repeats and fresh interview patterns.", "2025: common Meta list items from company question dumps.", "Older evergreen questions: classic Meta staples that continue to recur."],
    checklist: ["Sliding window and prefix sum", "Linked list pointer manipulation", "Tree traversal and subtree recursion", "Graph cloning and BFS/DFS", "Backtracking on strings and subsets", "DP on sequences and strings", "Binary search and interval merging", "Apple interview questions often emphasize clean reasoning, trade-off awareness, and strong fundamentals, with recurring focus on dynamic programming, divide and conquer, arrays, strings, trees, and binary search", "A good Apple page for your site should therefore be more than a raw problem list: it should teach users what Apple tends to value, what patterns repeat, and how to think through problems with clear engineering judgment"],
    totalProblems: 63,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Merge Sorted Array", link: "https://leetcode.com/problems/merge-sorted-array/" },
      { name: "Move Zeroes", link: "https://leetcode.com/problems/move-zeroes/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Minimum Window Substring", link: "https://leetcode.com/problems/minimum-window-substring/" },
      { name: "Subarray Sum Equals K", link: "https://leetcode.com/problems/subarray-sum-equals-k/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
      { name: "Reorder List", link: "https://leetcode.com/problems/reorder-list/" }
    ] },
    { topic: "Trees and Graphs", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Flatten Binary Tree to Linked List", link: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/" },
      { name: "Binary Tree Right Side View", link: "https://leetcode.com/problems/binary-tree-right-side-view/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Accounts Merge", link: "https://leetcode.com/problems/accounts-merge/" },
      { name: "Is Graph Bipartite?", link: "https://leetcode.com/problems/is-graph-bipartite/" }
    ] },
    { topic: "Recursion and Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Permutations II", link: "https://leetcode.com/problems/permutations-ii/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Letter Combinations of a Phone Number", link: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/" },
      { name: "Remove Invalid Parentheses", link: "https://leetcode.com/problems/remove-invalid-parentheses/" }
    ] },
    { topic: "Sorting and Searching", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Find Peak Element", link: "https://leetcode.com/problems/find-peak-element/" },
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Insert Interval", link: "https://leetcode.com/problems/insert-interval/" },
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Decode Ways", link: "https://leetcode.com/problems/decode-ways/" },
      { name: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Basic Calculator II", link: "https://leetcode.com/problems/basic-calculator-ii/" }
    ] },
    { topic: "Design-style Meta picks", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "Time Based Key-Value Store", link: "https://leetcode.com/problems/time-based-key-value-store/" },
      { name: "Design Browser History", link: "https://leetcode.com/problems/design-browser-history/" },
      { name: "Design Underground System", link: "https://leetcode.com/problems/design-underground-system/" }
    ] }
    ],
    table: [
    ["Interview style", "Pattern-heavy, medium-dominant"],
    ["Top topics", "Arrays, strings, trees, graphs, DP"],
    ["Best first practice", "Sliding window, recursion, BFS/DFS, binary search"],
    ["Common traps", "Missing follow-up cases, incorrect window logic, tree edge cases"],
    ["High-value problem types", "String transformation, tree recursion, graph traversal"],
    ["Prep goal", "Find the pattern quickly and code cleanly"]
    ],
  },
  {
    slug: "apple", name: "Apple", domain: "apple.com", brandColor: "#A2AAAD", tier: "FAANG",
    overview: "Apple-style interviews often include problems that look simple but require careful handling of edge cases and thoughtful optimization. Public Apple-focused lists show continued emphasis on DP, divide and conquer, arrays, strings, and classic interview staples that test precision more than gimmicks.",
    strategy: "Apple interviewers often care about the rationale behind your approach, not only the final answer. Recent preparation summaries specifically note that Apple interviewers ask about trade-offs even on easy problems, such as why you would choose a hash map over sorting.",
    tips: ["If the input is sorted or can be sorted, consider binary search or two pointers.", "If the problem asks for optimal cost, count, or path, think DP.", "If a problem can be split into smaller parts, consider divide and conquer.", "If there are repeated subproblems, memoization is a strong candidate.", "Write concise, readable code with strong edge-case handling."],
    prep: ["Focus on arrays, strings, binary search, trees, DP, and divide and conquer.", "Practice explaining why your solution is the best fit.", "Pay close attention to constraints and boundary cases.", "Be ready to compare multiple approaches."],
    topics: ["From Apple-focused company-wise sources and public question sets, the most important topics are:v", "Dynamic programming", "Divide and conquer", "Arrays and strings", "Binary search", "Trees and BST", "Recursion and backtracking", "Graphs", "Linked lists", "Heaps", "Stack and queue"],
    patterns: ["DP on sequences, grids, and subsets", "Binary search on sorted data and answer space", "Tree recursion and subtree analysis", "Divide and conquer on arrays", "Hash map counting and lookup", "Two pointers and sliding window", "Heap-based selection and ranking", "Graph traversal and connectivity"],
    year: ["2026: recent Apple interview collections and current pattern trends.", "2025: common Apple question themes in company-wise datasets.", "Older evergreen questions: classic Apple staples that still reappear."],
    checklist: ["Dynamic programming fundamentals", "Divide and conquer patterns", "Binary search and sorted-array logic", "Tree recursion and BST rules", "String and array edge cases", "Linked list pointer basics", "Heap and top-K problems", "Netflix interviews often lean toward strong coding fluency, data-structure design, and clean implementation of practical patterns. Recent company-wise lists show repeat appearances of cache problems, interval merging, graph scheduling, string problems, heaps, and dynamic programming", "For your site, Netflix is a great page for combining classic LeetCode patterns with design-heavy questions like LRU Cache, LFU Cache, and Time Based Key-Value Store"],
    totalProblems: 61,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/" },
      { name: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" }
    ] },
    { topic: "Binary Search and Sorting", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Median of Two Sorted Arrays", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Decode Ways", link: "https://leetcode.com/problems/decode-ways/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" }
    ] },
    { topic: "Divide and Conquer", problems: [
      { name: "Merge Sort", link: "https://leetcode.com/problems/merge-sort/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Pow(x, n)", link: "https://leetcode.com/problems/pow-x-n/" },
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Invert Binary Tree", link: "https://leetcode.com/problems/invert-binary-tree/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Thoughtful, trade-off-driven, precise"],
    ["Top topics", "DP, divide and conquer, arrays, strings, trees"],
    ["Best first practice", "Binary search, recursion, DP, traversal"],
    ["Common traps", "Weak explanation, missed edge cases, wrong approach choice"],
    ["High-value problem types", "Optimization, recursion, sorted data, subtree logic"],
    ["Prep goal", "Choose the right approach and justify it well"]
    ],
  },
  {
    slug: "netflix", name: "Netflix", domain: "netflix.com", brandColor: "#E50914", tier: "Product",
    overview: "Netflix-style questions tend to mix algorithmic thinking with practical system-flavored problem solving. Public Netflix question lists repeatedly surface cache design, scheduling, interval problems, graph dependencies, and string/array patterns.",
    strategy: "Netflix interviews often reward candidates who can implement a robust solution quickly and handle real-world constraints cleanly. The problem set is especially friendly to candidates who are strong with hashing, heaps, graphs, and classic design data structures.",
    tips: ["Use hash maps for fast lookup and frequency tracking.", "Use heaps for top-K and streaming problems.", "Use BFS/DFS and topological sort for dependency-style questions.", "Use sliding window for string and subarray tasks.", "Use ordered maps or binary search for time-based queries."],
    prep: ["Focus on arrays, strings, graphs, heaps, intervals, and cache design.", "Practice problems that combine multiple patterns.", "Be comfortable with topological ordering and dependency resolution.", "Review design structures such as LRU, LFU, hit counter, and time-based storage."],
    topics: ["From Netflix company-wise sources, the most repeated topics are:v", "Cache and design problems", "Arrays and strings", "Graphs and topological sort", "Intervals and scheduling", "Heaps", "Dynamic programming", "Hash maps and sets", "Sliding window", "Binary search", "Backtracking"],
    patterns: ["LRU/LFU cache logic", "Time-based retrieval", "Interval merging and room scheduling", "Dependency resolution with DAGs", "String sliding window", "Heap-based ranking", "Graph traversal and course ordering", "DP on sequences and subarrays"],
    year: ["2026: newest Netflix question trends and fresh recency-based lists.", "2025: stable repeated Netflix interview staples.", "Older evergreen questions: recurring classics that remain highly relevant."],
    checklist: ["LRU/LFU cache", "Topological sort and DAG problems", "Interval merging and meeting-room variants", "Sliding window on strings", "Heap-based top-K problems", "Time-based map queries", "DP on common patterns", "Uber interviews often surface graph problems, traversal, interval logic, heaps, and medium-to-hard LeetCode staples, with some company-wise lists also showing strong frequency for arrays, strings, linked lists, and dynamic programming", "For your site, Uber is a great module to position as a “real interview patterns” page because it has both classic algorithm questions and practical graph/scheduling-style problems"],
    totalProblems: 50,
    groups: [
    { topic: "Cache and Design", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "LFU Cache", link: "https://leetcode.com/problems/lfu-cache/" },
      { name: "Time Based Key-Value Store", link: "https://leetcode.com/problems/time-based-key-value-store/" },
      { name: "Design Hit Counter", link: "https://leetcode.com/problems/design-hit-counter/" },
      { name: "Design Search Autocomplete System", link: "https://leetcode.com/problems/design-search-autocomplete-system/" },
      { name: "Design Browser History", link: "https://leetcode.com/problems/design-browser-history/" },
      { name: "Snapshot Array", link: "https://leetcode.com/problems/snapshot-array/" }
    ] },
    { topic: "Arrays and Strings", problems: [
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "Contains Duplicate", link: "https://leetcode.com/problems/contains-duplicate/" },
      { name: "Contains Duplicate II", link: "https://leetcode.com/problems/contains-duplicate-ii/" },
      { name: "Contains Duplicate III", link: "https://leetcode.com/problems/contains-duplicate-iii/" },
      { name: "Fruit Into Baskets", link: "https://leetcode.com/problems/fruit-into-baskets/" },
      { name: "String to Integer (atoi)", link: "https://leetcode.com/problems/string-to-integer-atoi/" },
      { name: "Summary Ranges", link: "https://leetcode.com/problems/summary-ranges/" }
    ] },
    { topic: "Intervals and Scheduling", problems: [
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Insert Interval", link: "https://leetcode.com/problems/insert-interval/" },
      { name: "Meeting Rooms", link: "https://leetcode.com/problems/meeting-rooms/" },
      { name: "Meeting Rooms II", link: "https://leetcode.com/problems/meeting-rooms-ii/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { name: "Parallel Courses", link: "https://leetcode.com/problems/parallel-courses/" }
    ] },
    { topic: "Graphs and Dependency Ordering", problems: [
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "All Paths From Source to Target", link: "https://leetcode.com/problems/all-paths-from-source-to-target/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" },
      { name: "Reconstruct Itinerary", link: "https://leetcode.com/problems/reconstruct-itinerary/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" },
      { name: "Maximum Length of Repeated Subarray", link: "https://leetcode.com/problems/maximum-length-of-repeated-subarray/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Find Peak Element", link: "https://leetcode.com/problems/find-peak-element/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] }
    ],
    table: [
    ["Interview style", "Practical, design-heavy, pattern-driven"],
    ["Top topics", "Caches, graphs, intervals, heaps, strings"],
    ["Best first practice", "LRU/LFU, topological sort, merge intervals, sliding window"],
    ["Common traps", "Incorrect cache updates, cycle handling, edge timing cases"],
    ["High-value problem types", "Streaming, scheduling, dependency resolution, design"],
    ["Prep goal", "Build robust solutions for practical interview problems"]
    ],
  },
  {
    slug: "uber", name: "Uber", domain: "uber.com", brandColor: "#000000", tier: "Product",
    overview: "Uber-style questions often combine core DSA with problem-solving under realistic constraints. Public Uber question lists repeatedly show recurring patterns like islands/graphs, merge intervals, BFS/DFS, heap, and string/array basics.",
    strategy: "Uber interviews often favor candidates who can move quickly from brute force to an optimized solution. Many Uber-tagged problem sets include both easy warmups and medium/hard questions that test graph traversal, two pointers, hashing, and DP.v",
    tips: ["For grid problems, ask whether it is BFS, DFS, or union-find.", "For scheduling and time-based problems, think intervals or heaps.", "For string questions, use sliding window and hash maps first.", "For tree questions, write recursive helper functions cleanly.", "For optimization questions, check if the answer space is monotonic."],
    prep: ["Focus on graphs, trees, arrays, strings, heaps, and intervals.", "Practice BFS/DFS and shortest-path style thinking.", "Be fluent in hashing and sliding window.", "Review binary search, recursion, and dynamic programming."],
    topics: ["From Uber company-wise collections and recent interview summaries, the most repeated topics are:r", "Graphs and grid traversal", "Arrays and strings", "Linked lists", "Heap / priority queue", "Intervals and scheduling", "Trees and BST", "Dynamic programming", "Binary search", "Backtracking", "Hash map / set patterns"],
    patterns: ["BFS/DFS on islands and grids", "Shortest path and reachability", "Merge intervals and meeting-style scheduling", "Heap for top-K and streaming", "Sliding window for string problems", "Hash map counting", "Tree recursion and traversal", "Binary search on answer", "DP on sequences and substrings"],
    year: ["2026: current Uber pattern collections and recency-based lists.", "2025: repeated Uber staples from company-tagged datasets.", "Older evergreen questions: classic problems that continue to recur."],
    checklist: ["BFS and DFS on grids", "Interval merging and scheduling", "Heap and priority queue basics", "Tree recursion and BST", "Sliding window and hashing", "Binary search and answer-space search", "DP on classic interview problems", "Adobe interviews often skew toward strong fundamentals with a noticeable emphasis on arrays, strings, stacks, sliding window, binary search, trees, graph basics, and dynamic programming", "For your site, Adobe is a strong company page because it has a clear frequency pattern and enough repeated classics to make a rich, user-friendly module"],
    totalProblems: 62,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Container With Most Water", link: "https://leetcode.com/problems/container-with-most-water/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Subarray Sum Equals K", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Add Two Numbers", link: "https://leetcode.com/problems/add-two-numbers/" },
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" }
    ] },
    { topic: "Graphs and Grid Problems", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Max Area of Island", link: "https://leetcode.com/problems/max-area-of-island/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Evaluate Division", link: "https://leetcode.com/problems/evaluate-division/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" }
    ] },
    { topic: "Intervals and Scheduling", problems: [
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Insert Interval", link: "https://leetcode.com/problems/insert-interval/" },
      { name: "Meeting Rooms", link: "https://leetcode.com/problems/meeting-rooms/" },
      { name: "Meeting Rooms II", link: "https://leetcode.com/problems/meeting-rooms-ii/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Find Peak Element", link: "https://leetcode.com/problems/find-peak-element/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" },
      { name: "Word Search II", link: "https://leetcode.com/problems/word-search-ii/" }
    ] },
    { topic: "Design-style Uber picks", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "Time Based Key-Value Store", link: "https://leetcode.com/problems/time-based-key-value-store/" },
      { name: "Design Hit Counter", link: "https://leetcode.com/problems/design-hit-counter/" },
      { name: "Design Browser History", link: "https://leetcode.com/problems/design-browser-history/" }
    ] }
    ],
    table: [
    ["Interview style", "Practical, medium-heavy, graph-friendly"],
    ["Top topics", "Graphs, intervals, arrays, heaps, trees"],
    ["Best first practice", "BFS/DFS, merge intervals, sliding window, heap"],
    ["Common traps", "Bad visited-state handling, off-by-one, wrong path logic"],
    ["High-value problem types", "Grid traversal, dependency graph, scheduling"],
    ["Prep goal", "Recognize traversal/scheduling patterns fast"]
    ],
  },
  {
    slug: "adobe", name: "Adobe", domain: "adobe.com", brandColor: "#FF0000", tier: "Product",
    overview: "Adobe-style questions often reward clean implementation, strong case handling, and efficient use of standard patterns. Public Adobe-specific lists show repeated appearances of classic LeetCode problems such as Plus One, Valid Parentheses, 3Sum, Longest Substring Without Repeating Characters, Median of Two Sorted Arrays, and course/tree/graph staples.",
    strategy: "Adobe interviews often mix straightforward coding with one or two questions that require deeper optimization or careful edge-case handling. The best prep approach is to build fluency in core DSA patterns first, then practice medium questions that combine two techniques.",
    tips: ["Use two pointers and sliding window for string/array problems.", "Use stacks for parentheses, parsing, and monotonic behavior.", "Use binary search for sorted or monotonic input.", "Use DFS/BFS for graph and tree traversal.", "Use DP when subproblems overlap or the problem asks for an optimum."],
    prep: ["Focus on arrays, strings, stacks, sliding window, binary search, trees, graphs, and DP.h", "Practice both easy and medium questions, because Adobe commonly mixes them.", "Be ready to explain why your approach is better than a simpler brute-force method.", "Review common interview classics that appear repeatedly across company-wise lists."],
    topics: ["From Adobe-focused sources, the highest-yield topics are:l", "Arrays and strings", "Stack", "Sliding window", "Binary search", "Trees and BST", "Graphs", "Dynamic programming", "Backtracking", "Linked lists", "Heaps"],
    patterns: ["Array manipulation with edge cases", "String scanning and window logic", "Stack-based validation and parsing", "Two-pointer optimization", "Tree traversal and subtree logic", "Graph traversal and dependency checks", "DP for subsequences and path problems", "Binary search on sorted arrays or answer space"],
    year: ["2026: recent Adobe question trends and fresh company-wise lists.", "2025: repeated Adobe staples from public company datasets.", "Older evergreen questions: classic, still-relevant interview problems."],
    checklist: ["Array manipulation classics", "Stack and monotonic patterns", "Binary search variants", "Tree traversal and BST rules", "Graph traversal basics", "DP on paths and sequences", "Backtracking fundamentals", "LinkedIn interview questions often lean toward medium-heavy LeetCode-style problems, with a strong bias toward linked lists, trees, graphs, stacks, arrays, and a few hard design-style questions. Public LinkedIn-specific sources also show a relatively high share of medium and hard problems, which makes it a strong page for focused interview prep..s", "For your site, LinkedIn works best as a premium-style module: fewer gimmicks, more core patterns, and a compact high-signal problem set"],
    totalProblems: 57,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Plus One", link: "https://leetcode.com/problems/plus-one/" },
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Container With Most Water", link: "https://leetcode.com/problems/container-with-most-water/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Median of Two Sorted Arrays", link: "https://leetcode.com/problems/median-of-two-sorted-arrays/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Invert Binary Tree", link: "https://leetcode.com/problems/invert-binary-tree/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" }
    ] }
    ],
    table: [
    ["Interview style", "Balanced, classic, pattern-based"],
    ["Top topics", "Arrays, strings, stack, binary search, trees"],
    ["Best first practice", "Sliding window, stack, binary search, traversal"],
    ["Common traps", "Edge cases, carry/overflow issues, wrong window logic"],
    ["High-value problem types", "Parsing, array tricks, tree traversal, graph basics"],
    ["Prep goal", "Solve standard patterns fast and accurately"]
    ],
  },
  {
    slug: "linkedin", name: "LinkedIn", domain: "linkedin.com", brandColor: "#0A66C2", tier: "Product",
    overview: "LinkedIn-style rounds frequently include classic coding interview staples, but the selection is often more filtered toward clean, balanced DSA questions rather than overly obscure tricks. A good LinkedIn module should therefore focus on the repeated interview structures: stacks, heaps, trees, graphs, linked lists, and string/array optimization.",
    strategy: "LinkedIn interviews often reward strong fundamentals and well-structured code. The question mix from available LinkedIn collections suggests a strong concentration of medium problems, plus a smaller number of hard questions that often involve data structure design or multi-step reasoning..s",
    tips: ["Use hash maps for lookup and counting.", "Use recursion for trees and graphs.", "Use heaps for ranking and top-K tasks.", "Use sliding window for subarray/string problems.", "Use DP for sequence and optimization problems.", "Use binary search if the input is sorted or the answer is monotonic."],
    prep: ["Focus on arrays, strings, linked lists, stacks, heaps, trees, graphs, and DP.i", "Practice a mix of medium and hard questions.", "Be ready to explain trade-offs and edge cases clearly.", "Revise design-style data structures like stack, heap, and randomized collections."],
    topics: ["From LinkedIn-specific sources, the most repeated topics are:articles", "Linked lists", "Trees and BST", "Graphs", "Arrays and strings", "Stack and queue", "Heaps", "Dynamic programming", "Binary search", "Backtracking", "Design-style data structure questions"],
    patterns: ["Tree recursion and traversal", "Graph path finding and ordering", "Heap for top-K and streaming", "Stack-based expression and bracket logic", "Linked list pointer manipulation", "Array scanning and sliding window", "DP on sequences and substrings", "Nested structure traversal and parsing"],
    year: ["2026: recent LinkedIn interview collections and ranked question lists..shadecoder", "2025: company-wise lists and curated question dumps.", "Older evergreen questions: classic staples that keep reappearing."],
    checklist: ["Linked list manipulation", "Tree recursion and BST", "Graph traversal and word ladder style problems", "Heap and top-K tasks", "Stack and queue design", "DP on sequences and grids", "Design-style data structure questions", "Walmart Labs interview collections show a strong mix of arrays, strings, linked lists, graphs, heaps, intervals, and dynamic programming, with many questions landing in the medium-difficulty range", "For your site, Walmart Labs is a great module because it has enough problem variety to support a large list and a very practical prep strategy"],
    totalProblems: 58,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Add Two Numbers", link: "https://leetcode.com/problems/add-two-numbers/" },
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" },
      { name: "Reorder List", link: "https://leetcode.com/problems/reorder-list/" },
      { name: "Flatten a Multilevel Doubly Linked List", link: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" },
      { name: "Max Stack", link: "https://leetcode.com/problems/max-stack/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Find Leaves of Binary Tree", link: "https://leetcode.com/problems/find-leaves-of-binary-tree/" }
    ] },
    { topic: "Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Word Ladder", link: "https://leetcode.com/problems/word-ladder/" },
      { name: "Network Delay Time", link: "https://leetcode.com/problems/network-delay-time/" },
      { name: "Is Graph Bipartite?", link: "https://leetcode.com/problems/is-graph-bipartite/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" }
    ] },
    { topic: "Design-style questions", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "All Oone Data Structure", link: "https://leetcode.com/problems/all-oone-data-structure/" },
      { name: "Insert Delete GetRandom O(1)", link: "https://leetcode.com/problems/insert-delete-getrandom-o-1/" },
      { name: "Insert Delete GetRandom O(1) - Duplicates allowed", link: "https://leetcode.com/problems/insert-delete-getrandom-o-1-duplicates-allowed/" },
      { name: "Design Hit Counter", link: "https://leetcode.com/problems/design-hit-counter/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Medium-heavy, practical, high-signal"],
    ["Top topics", "Linked lists, trees, graphs, heaps, design"],
    ["Best first practice", "Traversal, heap, stack, pointer logic, DP"],
    ["Common traps", "Nested structure handling, pointer mistakes, graph cycles"],
    ["High-value problem types", "Design, traversal, ordering, sequence DP"],
    ["Prep goal", "Solve solid interview patterns with strong explanations"]
    ],
  },
  {
    slug: "walmart", name: "Walmart Labs", domain: "walmartlabs.com", brandColor: "#0071CE", tier: "Product",
    overview: "Walmart Labs-style questions often combine standard DSA patterns with practical interview problems like logging, scheduling, graph traversal, and string processing. Public Walmart Labs sources also show a noticeably broad spread of easy, medium, and hard questions, with medium problems making up the largest share in recent lists.",
    strategy: "Walmart Labs interviews typically reward candidates who can handle arrays, hashing, prefix logic, graphs, and interval-style questions confidently. The company also appears to ask a fair number of “real-world” problems involving streams, event counting, and scheduling, so the prep page should include those patterns prominently.",
    tips: ["Use hash maps for counting, grouping, and lookup.", "Use BFS/DFS for graph and grid traversal.", "Use heaps for rank/top-K problems.", "Use prefix sums for subarray counting.", "Use dynamic programming for counting and optimization.", "Use sorting before greedy or interval solutions when helpful."],
    prep: ["Focus on arrays, hash maps, strings, graphs, intervals, and dynamic programming.", "Practice both frequency-based and traversal-based problems.", "Review topological sort, heap, and binary search patterns.", "Be comfortable with medium questions that combine multiple ideas."],
    topics: ["From Walmart Labs company-wise sources, the most repeated topics are:c", "Arrays and strings", "Hash maps and prefix sums", "Graphs and grids", "Linked lists", "Heaps", "Intervals and scheduling", "Dynamic programming", "Binary search", "Trees and BST", "Stack and queue"],
    patterns: ["Hashing and frequency counting", "Prefix sum on arrays", "BFS/DFS on grids and graphs", "Interval merging and meeting-room style logic", "Heap-based selection and scheduling", "Tree traversal and LCA-like problems", "DP on sequences, subsequences, and grids", "String grouping and parsing"],
    year: ["2026: current Walmart Labs question trends and recency-based lists.", "2025: frequently repeated medium-heavy interview problems.", "Older evergreen questions: long-standing classics from company-wise sheets."],
    checklist: ["Prefix sum and hashing", "Graph traversal and grid problems", "Heap and top-K patterns", "Interval merging and scheduling", "Tree and BST basics", "DP on classic interview problems", "Linked list pointer handling", "Salesforce interview collections show a strong tilt toward greedy, dynamic programming, arrays, strings, trees, and graph-style problems, with a broad frequency set that is useful for building a full company-wise page", "For your site, Salesforce is a great module because it has both standard interview staples and a few more practical, real-world style problems that make the page feel useful rather than repetitive"],
    totalProblems: 70,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Merge Sorted Array", link: "https://leetcode.com/problems/merge-sorted-array/" },
      { name: "Longest Common Prefix", link: "https://leetcode.com/problems/longest-common-prefix/" }
    ] },
    { topic: "Hashing and Prefix Sum", problems: [
      { name: "Subarray Sum Equals K", link: "https://leetcode.com/problems/subarray-sum-equals-k/" },
      { name: "Contiguous Array", link: "https://leetcode.com/problems/contiguous-array/" },
      { name: "Find Pivot Index", link: "https://leetcode.com/problems/find-pivot-index/" },
      { name: "Two Sum II - Input Array Is Sorted", link: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
      { name: "Subarray Sums Divisible by K", link: "https://leetcode.com/problems/subarray-sums-divisible-by-k/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Graphs and Grids", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Number of Islands II", link: "https://leetcode.com/problems/number-of-islands-ii/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Evaluate Division", link: "https://leetcode.com/problems/evaluate-division/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Pacific Atlantic Water Flow", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" }
    ] },
    { topic: "Intervals and Scheduling", problems: [
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Insert Interval", link: "https://leetcode.com/problems/insert-interval/" },
      { name: "Meeting Rooms", link: "https://leetcode.com/problems/meeting-rooms/" },
      { name: "Meeting Rooms II", link: "https://leetcode.com/problems/meeting-rooms-ii/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" },
      { name: "Maximum Profit in Job Scheduling", link: "https://leetcode.com/problems/maximum-profit-in-job-scheduling/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Find Peak Element", link: "https://leetcode.com/problems/find-peak-element/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find First and Last Position of Element in Sorted Array", link: "https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Practical, medium-heavy, well-rounded"],
    ["Top topics", "Arrays, hashing, graphs, intervals, DP"],
    ["Best first practice", "Prefix sum, BFS/DFS, heap, interval merge"],
    ["Common traps", "Missing duplicates, wrong visit state, edge interval logic"],
    ["High-value problem types", "Counting, scheduling, traversal, design-lite"],
    ["Prep goal", "Build strong fundamentals with frequent patterns"]
    ],
  },
  {
    slug: "salesforce", name: "Salesforce", domain: "salesforce.com", brandColor: "#00A1E0", tier: "Product",
    overview: "Salesforce-style interviews often combine classic coding questions with practical problem solving. Public sources for Salesforce show repeated emphasis on greedy and DP, while actual interview experiences also include tree traversal, dictionary/word counting, grid/graph-style search, and design-flavored follow-ups.",
    strategy: "Salesforce interviews often reward candidates who can reason clearly about constraints and choose the right pattern quickly. The company-wise datasets suggest a balanced mix of easy-to-medium classics and a smaller number of harder problems, so a good prep page should mix fundamentals with a few more advanced topics.",
    tips: ["Use greedy when local optimal choices lead to a global answer.", "Use DP for path, count, and subsequence problems.", "Use DFS/BFS for trees and grids.", "Use hash maps for word counts and frequency logic.", "Use recursion carefully for tree-based problems."],
    prep: ["Focus on greedy, DP, arrays, strings, trees, and graphs.", "Practice a lot of medium problems.", "Review design-style discussion for system or LLD-flavored rounds.", "Be ready for word/dictionary counting and board/grid traversal problems."],
    topics: ["From Salesforce-focused company sources, the most repeated topics are:c", "Greedy algorithms", "Dynamic programming", "Arrays and strings", "Trees and BST", "Graphs and grids", "Hash maps", "Binary search", "Backtracking", "Linked lists", "Stack and queue"],
    patterns: ["Greedy scheduling and selection", "DP on sequences and paths", "Tree recursion and traversal", "Grid and board traversal", "Hash map counting and grouping", "Interval merging and event logic", "String parsing and dictionary-based problems"],
    year: ["2026: current Salesforce company-wise patterns and frequency-based lists.", "2025: repeated Salesforce interview staples from public datasets.", "Older evergreen questions: classic problems that still recur."],
    checklist: ["Greedy selection and scheduling", "DP on sequences and grid paths", "Tree recursion and BST rules", "Graph and grid traversal", "Hash map counting", "Binary search and intervals", "Backtracking basics"],
    totalProblems: 64,
    groups: [
    { topic: "Arrays and Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Best Time to Buy and Sell Stock", link: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" },
      { name: "Maximum Subarray", link: "https://leetcode.com/problems/maximum-subarray/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Valid Anagram", link: "https://leetcode.com/problems/valid-anagram/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" }
    ] },
    { topic: "Greedy", problems: [
      { name: "Jump Game", link: "https://leetcode.com/problems/jump-game/" },
      { name: "Jump Game II", link: "https://leetcode.com/problems/jump-game-ii/" },
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Non-overlapping Intervals", link: "https://leetcode.com/problems/non-overlapping-intervals/" },
      { name: "Gas Station", link: "https://leetcode.com/problems/gas-station/" },
      { name: "Minimum Number of Arrows to Burst Balloons", link: "https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Climbing Stairs", link: "https://leetcode.com/problems/climbing-stairs/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Unique Paths", link: "https://leetcode.com/problems/unique-paths/" },
      { name: "Minimum Path Sum", link: "https://leetcode.com/problems/minimum-path-sum/" },
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Common Subsequence", link: "https://leetcode.com/problems/longest-common-subsequence/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Decode Ways", link: "https://leetcode.com/problems/decode-ways/" },
      { name: "Word Break", link: "https://leetcode.com/problems/word-break/" }
    ] },
    { topic: "Trees and BST", problems: [
      { name: "Binary Tree Inorder Traversal", link: "https://leetcode.com/problems/binary-tree-inorder-traversal/" },
      { name: "Binary Tree Level Order Traversal", link: "https://leetcode.com/problems/binary-tree-level-order-traversal/" },
      { name: "Maximum Depth of Binary Tree", link: "https://leetcode.com/problems/maximum-depth-of-binary-tree/" },
      { name: "Diameter of Binary Tree", link: "https://leetcode.com/problems/diameter-of-binary-tree/" },
      { name: "Lowest Common Ancestor of a Binary Tree", link: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/" },
      { name: "Validate Binary Search Tree", link: "https://leetcode.com/problems/validate-binary-search-tree/" },
      { name: "Kth Smallest Element in a BST", link: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/" },
      { name: "Path Sum", link: "https://leetcode.com/problems/path-sum/" }
    ] },
    { topic: "Graphs and Grids", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Clone Graph", link: "https://leetcode.com/problems/clone-graph/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Course Schedule II", link: "https://leetcode.com/problems/course-schedule-ii/" },
      { name: "Rotting Oranges", link: "https://leetcode.com/problems/rotting-oranges/" },
      { name: "Shortest Path in Binary Matrix", link: "https://leetcode.com/problems/shortest-path-in-binary-matrix/" },
      { name: "Pacific Atlantic Water Flow", link: "https://leetcode.com/problems/pacific-atlantic-water-flow/" },
      { name: "Evaluate Division", link: "https://leetcode.com/problems/evaluate-division/" }
    ] },
    { topic: "Linked List", problems: [
      { name: "Reverse Linked List", link: "https://leetcode.com/problems/reverse-linked-list/" },
      { name: "Merge Two Sorted Lists", link: "https://leetcode.com/problems/merge-two-sorted-lists/" },
      { name: "Linked List Cycle", link: "https://leetcode.com/problems/linked-list-cycle/" },
      { name: "Remove Nth Node From End of List", link: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/" },
      { name: "Copy List with Random Pointer", link: "https://leetcode.com/problems/copy-list-with-random-pointer/" }
    ] },
    { topic: "Stack and Queue", problems: [
      { name: "Valid Parentheses", link: "https://leetcode.com/problems/valid-parentheses/" },
      { name: "Min Stack", link: "https://leetcode.com/problems/min-stack/" },
      { name: "Daily Temperatures", link: "https://leetcode.com/problems/daily-temperatures/" },
      { name: "Decode String", link: "https://leetcode.com/problems/decode-string/" },
      { name: "Implement Queue using Stacks", link: "https://leetcode.com/problems/implement-queue-using-stacks/" }
    ] },
    { topic: "Heaps", problems: [
      { name: "Kth Largest Element in an Array", link: "https://leetcode.com/problems/kth-largest-element-in-an-array/" },
      { name: "Top K Frequent Elements", link: "https://leetcode.com/problems/top-k-frequent-elements/" },
      { name: "Find Median from Data Stream", link: "https://leetcode.com/problems/find-median-from-data-stream/" },
      { name: "Merge k Sorted Lists", link: "https://leetcode.com/problems/merge-k-sorted-lists/" },
      { name: "Task Scheduler", link: "https://leetcode.com/problems/task-scheduler/" }
    ] },
    { topic: "Binary Search", problems: [
      { name: "Binary Search", link: "https://leetcode.com/problems/binary-search/" },
      { name: "Search in Rotated Sorted Array", link: "https://leetcode.com/problems/search-in-rotated-sorted-array/" },
      { name: "Find Peak Element", link: "https://leetcode.com/problems/find-peak-element/" },
      { name: "Find Minimum in Rotated Sorted Array", link: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
      { name: "Koko Eating Bananas", link: "https://leetcode.com/problems/koko-eating-bananas/" }
    ] },
    { topic: "Backtracking", problems: [
      { name: "Subsets", link: "https://leetcode.com/problems/subsets/" },
      { name: "Permutations", link: "https://leetcode.com/problems/permutations/" },
      { name: "Combination Sum", link: "https://leetcode.com/problems/combination-sum/" },
      { name: "Generate Parentheses", link: "https://leetcode.com/problems/generate-parentheses/" },
      { name: "Word Search", link: "https://leetcode.com/problems/word-search/" }
    ] }
    ],
    table: [
    ["Interview style", "Balanced, practical, pattern-driven"],
    ["Top topics", "Greedy, DP, trees, graphs, arrays"],
    ["Best first practice", "Traversal, counting, interval, recursion"],
    ["Common traps", "Weak greedy proof, wrong DP state, tree edge cases"],
    ["High-value problem types", "Scheduling, path, count, selection"],
    ["Prep goal", "Solve standard patterns with confidence"]
    ],
  },
  {
    slug: "flipkart", name: "Flipkart", domain: "flipkart.com", brandColor: "#2874F0", tier: "Product",
    overview: "Flipkart’s interviews mix classic DSA with practical scaling and design questions, focusing on arrays, DP, graphs and system design at the SDE level.",
    strategy: "Rounds tend to be pattern-heavy with clean brute-force to optimised walk-throughs. Machine coding rounds appear at SDE-2+.",
    tips: ["Discuss brute force before optimising.", "Watch out for edge cases in intervals and DP transitions.", "Prefer readable, modular code for machine coding."],
    prep: ["Cover arrays, strings, trees, graphs, DP thoroughly.", "Practice machine coding: parking lot, splitwise, cache.", "Do 15+ HLD case studies before onsite."],
    topics: ["Arrays and strings", "Trees and graphs", "Dynamic programming", "Heaps", "Backtracking", "Design (LLD/HLD)"],
    patterns: ["Sliding window", "BFS/DFS", "Interval merging", "Heap top-K", "DP on grids and sequences", "Trie + prefix search"],
    year: ["2026 focus: recent SDE-1/2 Flipkart drives.", "2025 focus: repeat classics + machine coding.", "Evergreen: LRU cache, splitwise, event-based systems."],
    checklist: ["Two pointer, sliding window", "BFS/DFS templates", "Interval merging", "LRU/LFU", "DP: LIS, LCS, knapsack"],
    totalProblems: 20,
    groups: [
    { topic: "Arrays & Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "3Sum", link: "https://leetcode.com/problems/3sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Group Anagrams", link: "https://leetcode.com/problems/group-anagrams/" },
      { name: "Product of Array Except Self", link: "https://leetcode.com/problems/product-of-array-except-self/" },
      { name: "Trapping Rain Water", link: "https://leetcode.com/problems/trapping-rain-water/" }
    ] },
    { topic: "Trees & Graphs", problems: [
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" },
      { name: "Word Ladder", link: "https://leetcode.com/problems/word-ladder/" },
      { name: "LCA of a Binary Tree", link: "https://leetcode.com/problems/lca-of-a-binary-tree/" },
      { name: "Serialize and Deserialize Binary Tree", link: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/" }
    ] },
    { topic: "Dynamic Programming", problems: [
      { name: "Coin Change", link: "https://leetcode.com/problems/coin-change/" },
      { name: "Longest Increasing Subsequence", link: "https://leetcode.com/problems/longest-increasing-subsequence/" },
      { name: "Edit Distance", link: "https://leetcode.com/problems/edit-distance/" },
      { name: "House Robber", link: "https://leetcode.com/problems/house-robber/" },
      { name: "Partition Equal Subset Sum", link: "https://leetcode.com/problems/partition-equal-subset-sum/" }
    ] },
    { topic: "Design", problems: [
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" },
      { name: "Design Twitter", link: "https://leetcode.com/problems/design-twitter/" },
      { name: "Design Hit Counter", link: "https://leetcode.com/problems/design-hit-counter/" },
      { name: "Design Snake Game", link: "https://leetcode.com/problems/design-snake-game/" }
    ] }
    ],
    table: [
    ["Interview style", "Pragmatic, pattern + design mix"],
    ["Top topics", "Arrays, trees, graphs, DP, LLD"],
    ["Best first practice", "Sliding window, BFS/DFS, DP, LRU"],
    ["Common traps", "Missed edge cases, poor OOP structure"],
    ["Prep goal", "Clear reasoning + clean machine coding"]
    ],
  },
  {
    slug: "paytm", name: "Paytm", domain: "paytm.com", brandColor: "#00BAF2", tier: "Product",
    overview: "Paytm interviews emphasise DSA fundamentals, SQL, and backend design with real fintech-flavoured problems.",
    strategy: "Expect a mix of DSA, SQL joins/aggregations, and design questions on payment flows and idempotency.",
    tips: ["Practice SQL joins, group-by, window functions.", "Discuss idempotency and retry logic in design.", "Master hashing and sliding window."],
    prep: ["Solid DSA on arrays, strings, trees, graphs, DP.", "SQL: analytics queries, ranking, joins.", "Design: rate limiter, payment gateway, wallet."],
    topics: ["Arrays and strings", "SQL & DBMS", "Trees and graphs", "Dynamic programming", "Backend design", "System design fundamentals"],
    patterns: ["Hash map counting", "Sliding window", "BFS/DFS", "DP on sequences", "Two pointer", "SQL window functions"],
    year: ["2026 focus: fintech-oriented SDE drives.", "2025 focus: repeat DSA + SQL classics.", "Evergreen: rate limiter, wallet, payment flows."],
    checklist: ["SQL joins & window functions", "Sliding window & prefix sum", "LRU / rate limiter design", "Tree traversal & LCA", "DP staples"],
    totalProblems: 18,
    groups: [
    { topic: "Arrays & Strings", problems: [
      { name: "Two Sum", link: "https://leetcode.com/problems/two-sum/" },
      { name: "Longest Substring Without Repeating Characters", link: "https://leetcode.com/problems/longest-substring-without-repeating-characters/" },
      { name: "Move Zeroes", link: "https://leetcode.com/problems/move-zeroes/" },
      { name: "Merge Intervals", link: "https://leetcode.com/problems/merge-intervals/" },
      { name: "Container With Most Water", link: "https://leetcode.com/problems/container-with-most-water/" }
    ] },
    { topic: "SQL Practice", problems: [
      { name: "Nth highest salary", link: "https://leetcode.com/problems/nth-highest-salary/" },
      { name: "Employees earning more than manager", link: "https://leetcode.com/problems/employees-earning-more-than-manager/" },
      { name: "Duplicate emails", link: "https://leetcode.com/problems/duplicate-emails/" },
      { name: "Rank within department", link: "https://leetcode.com/problems/rank-within-department/" },
      { name: "Top-N per group", link: "https://leetcode.com/problems/top-n-per-group/" }
    ] },
    { topic: "Trees & Graphs", problems: [
      { name: "Level Order Traversal", link: "https://leetcode.com/problems/level-order-traversal/" },
      { name: "Number of Islands", link: "https://leetcode.com/problems/number-of-islands/" },
      { name: "LCA", link: "https://leetcode.com/problems/lca/" },
      { name: "Course Schedule", link: "https://leetcode.com/problems/course-schedule/" }
    ] },
    { topic: "Design", problems: [
      { name: "Design Rate Limiter", link: "https://leetcode.com/problems/design-rate-limiter/" },
      { name: "Design URL Shortener", link: "https://leetcode.com/problems/design-url-shortener/" },
      { name: "Design Wallet", link: "https://leetcode.com/problems/design-wallet/" },
      { name: "LRU Cache", link: "https://leetcode.com/problems/lru-cache/" }
    ] }
    ],
    table: [
    ["Interview style", "DSA + SQL + backend design"],
    ["Top topics", "DSA fundamentals, SQL, design"],
    ["Best first practice", "Hashing, sliding window, SQL joins"],
    ["Common traps", "Weak SQL, ignoring idempotency"],
    ["Prep goal", "Correct logic + clean SQL + design reasoning"]
    ],
  },
  {
    slug: "zoho", name: "Zoho", domain: "zoho.com", brandColor: "#E42527", tier: "Product",
    overview: "Zoho screens with logic-heavy programming rounds (multi-stage: written, coding, advanced coding). Emphasis on clean code, arrays, strings, matrices, and OOP.",
    strategy: "Zoho’s rounds are structured — logical MCQs → pattern/programming → advanced problem-solving. Correctness and clean output beat micro-optimisation.",
    tips: ["Practice matrix and pattern printing problems.", "Write clean, well-formatted output — Zoho grades on exact match.", "Brush up OOP basics for the final round."],
    prep: ["Arrays, strings, matrices, sorting.", "Basic OOP + real-world modelling.", "SQL basics for support/dev roles."],
    topics: ["Arrays and matrices", "Strings", "Sorting and searching", "OOP", "Basic SQL", "Pattern printing"],
    patterns: ["Nested loops on matrices", "Sorting comparators", "Two pointer", "String tokenisation", "OOP class design", "Simple recursion"],
    year: ["2026 focus: recent Zoho batch coding problems.", "2025 focus: matrix + string classics.", "Evergreen: pattern printing, calendar/date problems."],
    checklist: ["Matrix traversal patterns", "String parsing", "Sorting comparators", "Basic OOP design", "SQL SELECT + JOIN"],
    totalProblems: 12,
    groups: [
    { topic: "Arrays & Matrices", problems: [
      { name: "Spiral Matrix", link: "https://leetcode.com/problems/spiral-matrix/" },
      { name: "Rotate Image", link: "https://leetcode.com/problems/rotate-image/" },
      { name: "Set Matrix Zeroes", link: "https://leetcode.com/problems/set-matrix-zeroes/" },
      { name: "Search a 2D Matrix", link: "https://leetcode.com/problems/search-a-2d-matrix/" }
    ] },
    { topic: "Strings", problems: [
      { name: "Reverse Words in a String", link: "https://leetcode.com/problems/reverse-words-in-a-string/" },
      { name: "Longest Palindromic Substring", link: "https://leetcode.com/problems/longest-palindromic-substring/" },
      { name: "Valid Palindrome", link: "https://leetcode.com/problems/valid-palindrome/" },
      { name: "Compare Version Numbers", link: "https://leetcode.com/problems/compare-version-numbers/" }
    ] },
    { topic: "OOP Design (Round 3)", problems: [
      { name: "Design a Snake Game", link: "https://leetcode.com/problems/design-a-snake-game/" },
      { name: "Design a Calendar", link: "https://leetcode.com/problems/design-a-calendar/" },
      { name: "Design a Bank Account", link: "https://leetcode.com/problems/design-a-bank-account/" },
      { name: "Design a Deck of Cards", link: "https://leetcode.com/problems/design-a-deck-of-cards/" }
    ] }
    ],
    table: [
    ["Interview style", "Multi-round, logic + clean code"],
    ["Top topics", "Arrays, matrices, strings, OOP"],
    ["Best first practice", "Matrix, patterns, sorting, OOP"],
    ["Common traps", "Wrong output format, hidden edge cases"],
    ["Prep goal", "Correct output + readable, modular code"]
    ],
  },
  {
    slug: "tcs", name: "TCS", domain: "tcs.com", brandColor: "#0070C0", tier: "Indian IT",
    overview: "TCS NQT is aptitude + coding heavy — the coding section favours short, focused DSA problems in C/C++/Java/Python.",
    strategy: "Clear the aptitude section, then focus on 1–2 clean, well-tested coding solutions in the coding round.",
    tips: ["Time yourself on aptitude MCQs.", "Practice basic string/array manipulation in your chosen language.", "Test with sample I/O — TCS graders are strict on format."],
    prep: ["Quant, verbal, logical reasoning.", "Basic DSA: arrays, strings, math, sorting.", "Basic SQL and DBMS concepts."],
    topics: ["Aptitude (quant + verbal + logical)", "Basic DSA", "Strings", "Math and number theory", "Basic SQL", "C / Java / Python fundamentals"],
    patterns: ["Nested loops", "String iteration", "Prime / factor math", "Sorting basics", "Simple recursion", "Simulation"],
    year: ["2026 focus: TCS NQT 2026 slot pattern.", "2025 focus: NQT 2025 repeats.", "Evergreen: math and pattern-printing classics."],
    checklist: ["Quant formulas", "String manipulation", "Basic sorting", "Simple recursion", "SQL SELECT + JOIN"],
    totalProblems: 13,
    groups: [
    { topic: "Coding Basics", problems: [
      { name: "Reverse a String", link: "https://leetcode.com/problems/reverse-a-string/" },
      { name: "Check Palindrome", link: "https://leetcode.com/problems/check-palindrome/" },
      { name: "Sum of Digits", link: "https://leetcode.com/problems/sum-of-digits/" },
      { name: "Prime Number Check", link: "https://leetcode.com/problems/prime-number-check/" },
      { name: "Fibonacci Series", link: "https://leetcode.com/problems/fibonacci-series/" }
    ] },
    { topic: "Arrays & Strings", problems: [
      { name: "Remove Duplicates", link: "https://leetcode.com/problems/remove-duplicates/" },
      { name: "Find Second Largest", link: "https://leetcode.com/problems/find-second-largest/" },
      { name: "Count Vowels", link: "https://leetcode.com/problems/count-vowels/" },
      { name: "Longest Word", link: "https://leetcode.com/problems/longest-word/" }
    ] },
    { topic: "Math", problems: [
      { name: "GCD / LCM", link: "https://leetcode.com/problems/gcd-lcm/" },
      { name: "Armstrong Number", link: "https://leetcode.com/problems/armstrong-number/" },
      { name: "Perfect Number", link: "https://leetcode.com/problems/perfect-number/" },
      { name: "Factorial", link: "https://leetcode.com/problems/factorial/" }
    ] }
    ],
    table: [
    ["Interview style", "Aptitude + short coding"],
    ["Top topics", "Aptitude, basic DSA, math"],
    ["Best first practice", "Aptitude, strings, math"],
    ["Common traps", "Wrong I/O format, silly quant mistakes"],
    ["Prep goal", "Speed + accuracy in short problems"]
    ],
  },
  {
    slug: "infosys", name: "Infosys", domain: "infosys.com", brandColor: "#007CC3", tier: "Indian IT",
    overview: "Infosys placement rounds test aptitude, basic DSA, and communication. Coding is beginner-friendly with clean logic.",
    strategy: "Aptitude section is elimination-heavy; coding rewards clean, well-commented solutions.",
    tips: ["Cover aptitude thoroughly — it eliminates most candidates.", "Write clear, commented code.", "Prepare for HR round with STAR examples."],
    prep: ["Quant, logical, verbal aptitude.", "Basic DSA and simple string/array problems.", "HR + puzzles."],
    topics: ["Aptitude", "Basic DSA", "Strings", "Simple math", "Basic SQL", "HR + puzzles"],
    patterns: ["Loops + conditionals", "String iteration", "Sorting basics", "Basic recursion", "Simulation", "Frequency counting"],
    year: ["2026 focus: Infosys HackWithInfy pattern.", "2025 focus: NQT-style repeats.", "Evergreen: puzzles and simple DSA."],
    checklist: ["Aptitude drill sets", "Basic DSA staples", "SQL fundamentals", "Puzzle patterns", "HR STAR examples"],
    totalProblems: 9,
    groups: [
    { topic: "Coding", problems: [
      { name: "Reverse Number", link: "https://leetcode.com/problems/reverse-number/" },
      { name: "Palindrome String", link: "https://leetcode.com/problems/palindrome-string/" },
      { name: "Count Occurrences", link: "https://leetcode.com/problems/count-occurrences/" },
      { name: "Simple Interest", link: "https://leetcode.com/problems/simple-interest/" },
      { name: "Sort an Array", link: "https://leetcode.com/problems/sort-an-array/" }
    ] },
    { topic: "Strings", problems: [
      { name: "Anagram Check", link: "https://leetcode.com/problems/anagram-check/" },
      { name: "Longest Word", link: "https://leetcode.com/problems/longest-word/" },
      { name: "Character Frequency", link: "https://leetcode.com/problems/character-frequency/" },
      { name: "Remove Spaces", link: "https://leetcode.com/problems/remove-spaces/" }
    ] }
    ],
    table: [
    ["Interview style", "Aptitude + basic coding + HR"],
    ["Top topics", "Aptitude, basic DSA, HR"],
    ["Best first practice", "Aptitude, strings, math"],
    ["Common traps", "Time pressure, weak HR answers"],
    ["Prep goal", "Well-rounded score across all rounds"]
    ],
  },
  {
    slug: "wipro", name: "Wipro", domain: "wipro.com", brandColor: "#341C53", tier: "Indian IT",
    overview: "Wipro Elite NLTH tests verbal, quant, logical, and coding. Coding round is beginner-to-intermediate.",
    strategy: "Focus on aptitude and communication; coding round rewards correct solutions on 2 problems.",
    tips: ["Verbal section carries strong weight — practice reading comprehension.", "Attempt both coding questions with clean logic.", "Prepare 3–4 solid HR answers."],
    prep: ["Verbal + quant + logical aptitude.", "Basic-to-intermediate DSA.", "SQL basics and OOP concepts."],
    topics: ["Verbal ability", "Quantitative aptitude", "Logical reasoning", "Basic DSA", "SQL", "OOP basics"],
    patterns: ["Loops", "String parsing", "Sorting basics", "Simple recursion", "Simulation", "Frequency counting"],
    year: ["2026 focus: NLTH 2026 pattern.", "2025 focus: NLTH 2025 repeats.", "Evergreen: aptitude and short DSA."],
    checklist: ["Verbal RC + grammar", "Quant shortcuts", "Logical puzzles", "Basic DSA", "SQL SELECT + JOIN"],
    totalProblems: 9,
    groups: [
    { topic: "Coding", problems: [
      { name: "Sum of Array", link: "https://leetcode.com/problems/sum-of-array/" },
      { name: "Reverse String", link: "https://leetcode.com/problems/reverse-string/" },
      { name: "Prime Check", link: "https://leetcode.com/problems/prime-check/" },
      { name: "Second Largest Element", link: "https://leetcode.com/problems/second-largest-element/" },
      { name: "Bubble Sort", link: "https://leetcode.com/problems/bubble-sort/" }
    ] },
    { topic: "Strings", problems: [
      { name: "Anagram Check", link: "https://leetcode.com/problems/anagram-check/" },
      { name: "Palindrome", link: "https://leetcode.com/problems/palindrome/" },
      { name: "Vowel Count", link: "https://leetcode.com/problems/vowel-count/" },
      { name: "Longest Word", link: "https://leetcode.com/problems/longest-word/" }
    ] }
    ],
    table: [
    ["Interview style", "Aptitude + verbal + coding"],
    ["Top topics", "Verbal, quant, basic DSA"],
    ["Best first practice", "Verbal, quant, strings"],
    ["Common traps", "Slow reading, weak grammar"],
    ["Prep goal", "Balanced score across sections"]
    ],
  },
];

export const getCompanyBySlug = (slug: string) => companyDetails.find(c => c.slug === slug);