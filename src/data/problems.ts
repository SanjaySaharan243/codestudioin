// Complete DSA Problems data organized by categories

// NeetCode 75 - Full problem list
export const neetcode75 = [
  // Arrays & Hashing
  { id: 1, topic: "Arrays & Hashing", problem: "Two Sum", practiceLink: "https://leetcode.com/problems/two-sum/", difficulty: "Easy" as const, note: "Use hashmap for O(n)" },
  { id: 2, topic: "Arrays & Hashing", problem: "Contains Duplicate", practiceLink: "https://leetcode.com/problems/contains-duplicate/", difficulty: "Easy" as const, note: "Use hashset to track seen elements" },
  { id: 3, topic: "Arrays & Hashing", problem: "Valid Anagram", practiceLink: "https://leetcode.com/problems/valid-anagram/", difficulty: "Easy" as const, note: "Count character frequencies" },
  { id: 4, topic: "Arrays & Hashing", problem: "Group Anagrams", practiceLink: "https://leetcode.com/problems/group-anagrams/", difficulty: "Medium" as const, note: "Sort each string as key" },
  { id: 5, topic: "Arrays & Hashing", problem: "Top K Frequent Elements", practiceLink: "https://leetcode.com/problems/top-k-frequent-elements/", difficulty: "Medium" as const, note: "Bucket sort or heap" },
  { id: 6, topic: "Arrays & Hashing", problem: "Product of Array Except Self", practiceLink: "https://leetcode.com/problems/product-of-array-except-self/", difficulty: "Medium" as const, note: "Prefix and suffix products" },
  { id: 7, topic: "Arrays & Hashing", problem: "Valid Sudoku", practiceLink: "https://leetcode.com/problems/valid-sudoku/", difficulty: "Medium" as const, note: "Use sets for rows, cols, boxes" },
  { id: 8, topic: "Arrays & Hashing", problem: "Encode and Decode Strings", practiceLink: "https://leetcode.com/problems/encode-and-decode-strings/", difficulty: "Medium" as const, note: "Length prefix encoding" },
  { id: 9, topic: "Arrays & Hashing", problem: "Longest Consecutive Sequence", practiceLink: "https://leetcode.com/problems/longest-consecutive-sequence/", difficulty: "Medium" as const, note: "Use set, find sequence starts" },
  
  // Two Pointers
  { id: 10, topic: "Two Pointers", problem: "Valid Palindrome", practiceLink: "https://leetcode.com/problems/valid-palindrome/", difficulty: "Easy" as const, note: "Two pointers from ends" },
  { id: 11, topic: "Two Pointers", problem: "Two Sum II", practiceLink: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", difficulty: "Medium" as const, note: "Two pointers on sorted array" },
  { id: 12, topic: "Two Pointers", problem: "3Sum", practiceLink: "https://leetcode.com/problems/3sum/", difficulty: "Medium" as const, note: "Sort + two pointers for each element" },
  { id: 13, topic: "Two Pointers", problem: "Container With Most Water", practiceLink: "https://leetcode.com/problems/container-with-most-water/", difficulty: "Medium" as const, note: "Shrinking window with two pointers" },
  { id: 14, topic: "Two Pointers", problem: "Trapping Rain Water", practiceLink: "https://leetcode.com/problems/trapping-rain-water/", difficulty: "Hard" as const, note: "Two pointers or DP with max heights" },
  
  // Sliding Window
  { id: 15, topic: "Sliding Window", problem: "Best Time to Buy and Sell Stock", practiceLink: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", difficulty: "Easy" as const, note: "Track min price seen so far" },
  { id: 16, topic: "Sliding Window", problem: "Longest Substring Without Repeating", practiceLink: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", difficulty: "Medium" as const, note: "Sliding window with set" },
  { id: 17, topic: "Sliding Window", problem: "Longest Repeating Character Replacement", practiceLink: "https://leetcode.com/problems/longest-repeating-character-replacement/", difficulty: "Medium" as const, note: "Window size - max freq <= k" },
  { id: 18, topic: "Sliding Window", problem: "Permutation in String", practiceLink: "https://leetcode.com/problems/permutation-in-string/", difficulty: "Medium" as const, note: "Fixed size sliding window" },
  { id: 19, topic: "Sliding Window", problem: "Minimum Window Substring", practiceLink: "https://leetcode.com/problems/minimum-window-substring/", difficulty: "Hard" as const, note: "Expand and contract window" },
  { id: 20, topic: "Sliding Window", problem: "Sliding Window Maximum", practiceLink: "https://leetcode.com/problems/sliding-window-maximum/", difficulty: "Hard" as const, note: "Monotonic decreasing deque" },
  
  // Stack
  { id: 21, topic: "Stack", problem: "Valid Parentheses", practiceLink: "https://leetcode.com/problems/valid-parentheses/", difficulty: "Easy" as const, note: "Push opening, pop and match closing" },
  { id: 22, topic: "Stack", problem: "Min Stack", practiceLink: "https://leetcode.com/problems/min-stack/", difficulty: "Medium" as const, note: "Store min with each element" },
  { id: 23, topic: "Stack", problem: "Evaluate Reverse Polish Notation", practiceLink: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", difficulty: "Medium" as const, note: "Stack for operands" },
  { id: 24, topic: "Stack", problem: "Generate Parentheses", practiceLink: "https://leetcode.com/problems/generate-parentheses/", difficulty: "Medium" as const, note: "Backtracking with open/close count" },
  { id: 25, topic: "Stack", problem: "Daily Temperatures", practiceLink: "https://leetcode.com/problems/daily-temperatures/", difficulty: "Medium" as const, note: "Monotonic decreasing stack" },
  { id: 26, topic: "Stack", problem: "Car Fleet", practiceLink: "https://leetcode.com/problems/car-fleet/", difficulty: "Medium" as const, note: "Sort by position, stack for fleets" },
  { id: 27, topic: "Stack", problem: "Largest Rectangle in Histogram", practiceLink: "https://leetcode.com/problems/largest-rectangle-in-histogram/", difficulty: "Hard" as const, note: "Monotonic increasing stack" },
  
  // Binary Search
  { id: 28, topic: "Binary Search", problem: "Binary Search", practiceLink: "https://leetcode.com/problems/binary-search/", difficulty: "Easy" as const, note: "Classic binary search" },
  { id: 29, topic: "Binary Search", problem: "Search a 2D Matrix", practiceLink: "https://leetcode.com/problems/search-a-2d-matrix/", difficulty: "Medium" as const, note: "Treat as 1D sorted array" },
  { id: 30, topic: "Binary Search", problem: "Koko Eating Bananas", practiceLink: "https://leetcode.com/problems/koko-eating-bananas/", difficulty: "Medium" as const, note: "Binary search on answer" },
  { id: 31, topic: "Binary Search", problem: "Find Minimum in Rotated Sorted Array", practiceLink: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", difficulty: "Medium" as const, note: "Binary search, check which half sorted" },
  { id: 32, topic: "Binary Search", problem: "Search in Rotated Sorted Array", practiceLink: "https://leetcode.com/problems/search-in-rotated-sorted-array/", difficulty: "Medium" as const, note: "Binary search with pivot" },
  { id: 33, topic: "Binary Search", problem: "Time Based Key-Value Store", practiceLink: "https://leetcode.com/problems/time-based-key-value-store/", difficulty: "Medium" as const, note: "Binary search on timestamps" },
  { id: 34, topic: "Binary Search", problem: "Median of Two Sorted Arrays", practiceLink: "https://leetcode.com/problems/median-of-two-sorted-arrays/", difficulty: "Hard" as const, note: "Binary search on smaller array" },
  
  // Linked List
  { id: 35, topic: "Linked List", problem: "Reverse Linked List", practiceLink: "https://leetcode.com/problems/reverse-linked-list/", difficulty: "Easy" as const, note: "Iterative with prev pointer" },
  { id: 36, topic: "Linked List", problem: "Merge Two Sorted Lists", practiceLink: "https://leetcode.com/problems/merge-two-sorted-lists/", difficulty: "Easy" as const, note: "Compare and link nodes" },
  { id: 37, topic: "Linked List", problem: "Linked List Cycle", practiceLink: "https://leetcode.com/problems/linked-list-cycle/", difficulty: "Easy" as const, note: "Floyd's cycle detection" },
  { id: 38, topic: "Linked List", problem: "Reorder List", practiceLink: "https://leetcode.com/problems/reorder-list/", difficulty: "Medium" as const, note: "Find mid, reverse second half, merge" },
  { id: 39, topic: "Linked List", problem: "Remove Nth Node From End", practiceLink: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", difficulty: "Medium" as const, note: "Two pointers n apart" },
  { id: 40, topic: "Linked List", problem: "Copy List with Random Pointer", practiceLink: "https://leetcode.com/problems/copy-list-with-random-pointer/", difficulty: "Medium" as const, note: "Hashmap old to new nodes" },
  { id: 41, topic: "Linked List", problem: "Add Two Numbers", practiceLink: "https://leetcode.com/problems/add-two-numbers/", difficulty: "Medium" as const, note: "Simulate addition with carry" },
  { id: 42, topic: "Linked List", problem: "LRU Cache", practiceLink: "https://leetcode.com/problems/lru-cache/", difficulty: "Medium" as const, note: "Hashmap + doubly linked list" },
  { id: 43, topic: "Linked List", problem: "Merge K Sorted Lists", practiceLink: "https://leetcode.com/problems/merge-k-sorted-lists/", difficulty: "Hard" as const, note: "Min heap or divide and conquer" },
  { id: 44, topic: "Linked List", problem: "Reverse Nodes in K-Group", practiceLink: "https://leetcode.com/problems/reverse-nodes-in-k-group/", difficulty: "Hard" as const, note: "Reverse k nodes at a time" },
  
  // Trees
  { id: 45, topic: "Trees", problem: "Invert Binary Tree", practiceLink: "https://leetcode.com/problems/invert-binary-tree/", difficulty: "Easy" as const, note: "Swap left and right recursively" },
  { id: 46, topic: "Trees", problem: "Maximum Depth of Binary Tree", practiceLink: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", difficulty: "Easy" as const, note: "Recursive DFS" },
  { id: 47, topic: "Trees", problem: "Diameter of Binary Tree", practiceLink: "https://leetcode.com/problems/diameter-of-binary-tree/", difficulty: "Easy" as const, note: "Left depth + right depth at each node" },
  { id: 48, topic: "Trees", problem: "Balanced Binary Tree", practiceLink: "https://leetcode.com/problems/balanced-binary-tree/", difficulty: "Easy" as const, note: "Check height diff <= 1 recursively" },
  { id: 49, topic: "Trees", problem: "Same Tree", practiceLink: "https://leetcode.com/problems/same-tree/", difficulty: "Easy" as const, note: "Compare nodes recursively" },
  { id: 50, topic: "Trees", problem: "Subtree of Another Tree", practiceLink: "https://leetcode.com/problems/subtree-of-another-tree/", difficulty: "Easy" as const, note: "Check sameTree at each node" },
  { id: 51, topic: "Trees", problem: "Lowest Common Ancestor of BST", practiceLink: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/", difficulty: "Medium" as const, note: "Use BST property" },
  { id: 52, topic: "Trees", problem: "Binary Tree Level Order Traversal", practiceLink: "https://leetcode.com/problems/binary-tree-level-order-traversal/", difficulty: "Medium" as const, note: "BFS with queue" },
  { id: 53, topic: "Trees", problem: "Binary Tree Right Side View", practiceLink: "https://leetcode.com/problems/binary-tree-right-side-view/", difficulty: "Medium" as const, note: "BFS, take last of each level" },
  { id: 54, topic: "Trees", problem: "Count Good Nodes in Binary Tree", practiceLink: "https://leetcode.com/problems/count-good-nodes-in-binary-tree/", difficulty: "Medium" as const, note: "DFS with max so far" },
  { id: 55, topic: "Trees", problem: "Validate Binary Search Tree", practiceLink: "https://leetcode.com/problems/validate-binary-search-tree/", difficulty: "Medium" as const, note: "Track min/max bounds" },
  { id: 56, topic: "Trees", problem: "Kth Smallest Element in BST", practiceLink: "https://leetcode.com/problems/kth-smallest-element-in-a-bst/", difficulty: "Medium" as const, note: "Inorder traversal" },
  { id: 57, topic: "Trees", problem: "Construct Binary Tree from Preorder and Inorder", practiceLink: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/", difficulty: "Medium" as const, note: "Preorder root, inorder splits" },
  { id: 58, topic: "Trees", problem: "Binary Tree Maximum Path Sum", practiceLink: "https://leetcode.com/problems/binary-tree-maximum-path-sum/", difficulty: "Hard" as const, note: "DFS, track max path through node" },
  { id: 59, topic: "Trees", problem: "Serialize and Deserialize Binary Tree", practiceLink: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", difficulty: "Hard" as const, note: "Preorder with null markers" },
  
  // Heap / Priority Queue
  { id: 60, topic: "Heap", problem: "Kth Largest Element in a Stream", practiceLink: "https://leetcode.com/problems/kth-largest-element-in-a-stream/", difficulty: "Easy" as const, note: "Min heap of size k" },
  { id: 61, topic: "Heap", problem: "Last Stone Weight", practiceLink: "https://leetcode.com/problems/last-stone-weight/", difficulty: "Easy" as const, note: "Max heap simulation" },
  { id: 62, topic: "Heap", problem: "K Closest Points to Origin", practiceLink: "https://leetcode.com/problems/k-closest-points-to-origin/", difficulty: "Medium" as const, note: "Max heap of size k" },
  { id: 63, topic: "Heap", problem: "Task Scheduler", practiceLink: "https://leetcode.com/problems/task-scheduler/", difficulty: "Medium" as const, note: "Max heap + cooldown queue" },
  { id: 64, topic: "Heap", problem: "Design Twitter", practiceLink: "https://leetcode.com/problems/design-twitter/", difficulty: "Medium" as const, note: "Heap for merging feeds" },
  { id: 65, topic: "Heap", problem: "Find Median from Data Stream", practiceLink: "https://leetcode.com/problems/find-median-from-data-stream/", difficulty: "Hard" as const, note: "Two heaps: max and min" },
  
  // Backtracking
  { id: 66, topic: "Backtracking", problem: "Subsets", practiceLink: "https://leetcode.com/problems/subsets/", difficulty: "Medium" as const, note: "Include/exclude each element" },
  { id: 67, topic: "Backtracking", problem: "Combination Sum", practiceLink: "https://leetcode.com/problems/combination-sum/", difficulty: "Medium" as const, note: "Backtrack with reuse allowed" },
  { id: 68, topic: "Backtracking", problem: "Permutations", practiceLink: "https://leetcode.com/problems/permutations/", difficulty: "Medium" as const, note: "Swap elements backtracking" },
  { id: 69, topic: "Backtracking", problem: "Subsets II", practiceLink: "https://leetcode.com/problems/subsets-ii/", difficulty: "Medium" as const, note: "Sort and skip duplicates" },
  { id: 70, topic: "Backtracking", problem: "Combination Sum II", practiceLink: "https://leetcode.com/problems/combination-sum-ii/", difficulty: "Medium" as const, note: "Sort, skip duplicates" },
  { id: 71, topic: "Backtracking", problem: "Word Search", practiceLink: "https://leetcode.com/problems/word-search/", difficulty: "Medium" as const, note: "DFS backtracking on grid" },
  { id: 72, topic: "Backtracking", problem: "Palindrome Partitioning", practiceLink: "https://leetcode.com/problems/palindrome-partitioning/", difficulty: "Medium" as const, note: "Backtrack valid palindrome splits" },
  { id: 73, topic: "Backtracking", problem: "Letter Combinations of Phone Number", practiceLink: "https://leetcode.com/problems/letter-combinations-of-a-phone-number/", difficulty: "Medium" as const, note: "Map digits to letters, backtrack" },
  { id: 74, topic: "Backtracking", problem: "N-Queens", practiceLink: "https://leetcode.com/problems/n-queens/", difficulty: "Hard" as const, note: "Track cols and diagonals" },
  
  // Graphs
  { id: 75, topic: "Graphs", problem: "Number of Islands", practiceLink: "https://leetcode.com/problems/number-of-islands/", difficulty: "Medium" as const, note: "DFS/BFS for each unvisited land" },
];

// Implement Data Structures problems
export const dataStructureProblems = [
  { id: 1, topic: "Data Structures", problem: "Design Dynamic Array (Resizable Array)", practiceLink: "https://neetcode.io/problems/dynamicArray", difficulty: "Easy" as const, note: "Implement push, pop, get, set, resize" },
  { id: 2, topic: "Data Structures", problem: "Design Singly Linked List", practiceLink: "https://neetcode.io/problems/singlyLinkedList", difficulty: "Easy" as const, note: "Implement insert, delete, get" },
  { id: 3, topic: "Data Structures", problem: "Design Double-ended Queue", practiceLink: "https://neetcode.io/problems/queue", difficulty: "Easy" as const, note: "Implement pushFront, pushBack, popFront, popBack" },
  { id: 4, topic: "Data Structures", problem: "Design Binary Search Tree", practiceLink: "https://neetcode.io/problems/binarySearchTree", difficulty: "Medium" as const, note: "Implement insert, search, delete" },
  { id: 5, topic: "Data Structures", problem: "Design Hash Table", practiceLink: "https://neetcode.io/problems/hashTable", difficulty: "Medium" as const, note: "Implement put, get, remove with collision handling" },
  { id: 6, topic: "Data Structures", problem: "Design Heap", practiceLink: "https://neetcode.io/problems/heap", difficulty: "Medium" as const, note: "Implement push, pop, heapify" },
  { id: 7, topic: "Data Structures", problem: "Design Graph", practiceLink: "https://neetcode.io/problems/graph", difficulty: "Medium" as const, note: "Implement addEdge, removeEdge, hasPath" },
  { id: 8, topic: "Data Structures", problem: "Design Disjoint Set (Union-Find)", practiceLink: "https://neetcode.io/problems/unionFind", difficulty: "Medium" as const, note: "Implement union, find with path compression" },
  { id: 9, topic: "Data Structures", problem: "Design Segment Tree", practiceLink: "https://neetcode.io/problems/segmentTree", difficulty: "Hard" as const, note: "Implement build, update, query" },
];

// Sorting problems
export const sortingProblems = [
  { id: 1, topic: "Sorting", problem: "Insertion Sort", practiceLink: "https://neetcode.io/problems/insertionSort", difficulty: "Easy" as const, note: "Insert each element in sorted portion" },
  { id: 2, topic: "Sorting", problem: "Merge Sort", practiceLink: "https://neetcode.io/problems/mergeSort", difficulty: "Medium" as const, note: "Divide, conquer, merge" },
  { id: 3, topic: "Sorting", problem: "Quick Sort", practiceLink: "https://neetcode.io/problems/quickSort", difficulty: "Medium" as const, note: "Partition around pivot" },
];

// Graph Algorithm problems
export const graphAlgorithmProblems = [
  { id: 1, topic: "Graph Algorithms", problem: "Matrix Depth-First Search", practiceLink: "https://neetcode.io/problems/matrixDFS", difficulty: "Medium" as const, note: "DFS traversal on 2D grid" },
  { id: 2, topic: "Graph Algorithms", problem: "Matrix Breadth-First Search", practiceLink: "https://neetcode.io/problems/matrixBFS", difficulty: "Medium" as const, note: "BFS traversal on 2D grid" },
  { id: 3, topic: "Graph Algorithms", problem: "Dijkstra's Algorithm", practiceLink: "https://neetcode.io/problems/dijkstra", difficulty: "Medium" as const, note: "Shortest path with non-negative weights" },
  { id: 4, topic: "Graph Algorithms", problem: "Prim's Algorithm", practiceLink: "https://neetcode.io/problems/prim", difficulty: "Hard" as const, note: "Minimum spanning tree" },
  { id: 5, topic: "Graph Algorithms", problem: "Kruskal's Algorithm", practiceLink: "https://neetcode.io/problems/kruskal", difficulty: "Hard" as const, note: "MST using union-find" },
  { id: 6, topic: "Graph Algorithms", problem: "Topological Sort", practiceLink: "https://neetcode.io/problems/topologicalSort", difficulty: "Hard" as const, note: "DAG ordering using DFS or Kahn's" },
];

// Dynamic Programming problems
export const dpProblems = [
  { id: 1, topic: "Dynamic Programming", problem: "0/1 Knapsack", practiceLink: "https://neetcode.io/problems/zeroOneKnapsack", difficulty: "Medium" as const, note: "Include or exclude each item" },
  { id: 2, topic: "Dynamic Programming", problem: "Unbounded Knapsack", practiceLink: "https://neetcode.io/problems/unboundedKnapsack", difficulty: "Medium" as const, note: "Items can be used multiple times" },
];

// Design Patterns problems
export const designPatternProblems = [
  { id: 1, topic: "Design Patterns", problem: "Factory Method Pattern", practiceLink: "https://neetcode.io/problems/factory", difficulty: "Easy" as const, note: "Create objects without specifying class" },
  { id: 2, topic: "Design Patterns", problem: "Singleton Pattern", practiceLink: "https://neetcode.io/problems/singleton", difficulty: "Easy" as const, note: "Ensure single instance" },
  { id: 3, topic: "Design Patterns", problem: "Builder Pattern", practiceLink: "https://neetcode.io/problems/builder", difficulty: "Easy" as const, note: "Step-by-step object construction" },
  { id: 4, topic: "Design Patterns", problem: "Prototype Pattern", practiceLink: "https://neetcode.io/problems/prototype", difficulty: "Easy" as const, note: "Clone existing objects" },
  { id: 5, topic: "Design Patterns", problem: "Adapter Pattern", practiceLink: "https://neetcode.io/problems/adapter", difficulty: "Easy" as const, note: "Convert interface to another" },
  { id: 6, topic: "Design Patterns", problem: "Decorator Pattern", practiceLink: "https://neetcode.io/problems/decorator", difficulty: "Easy" as const, note: "Add behavior dynamically" },
  { id: 7, topic: "Design Patterns", problem: "Facade Pattern", practiceLink: "https://neetcode.io/problems/facade", difficulty: "Easy" as const, note: "Simplified interface to complex system" },
  { id: 8, topic: "Design Patterns", problem: "Strategy Pattern", practiceLink: "https://neetcode.io/problems/strategy", difficulty: "Easy" as const, note: "Interchangeable algorithms" },
  { id: 9, topic: "Design Patterns", problem: "Observer Pattern", practiceLink: "https://neetcode.io/problems/observer", difficulty: "Easy" as const, note: "Publish-subscribe notification" },
  { id: 10, topic: "Design Patterns", problem: "State Pattern", practiceLink: "https://neetcode.io/problems/state", difficulty: "Easy" as const, note: "Behavior changes with state" },
];

// Machine Learning problems
export const mlProblems = [
  { id: 1, topic: "Machine Learning", problem: "Gradient Descent", practiceLink: "https://neetcode.io/problems/gradient-descent", difficulty: "Easy" as const, note: "Optimization algorithm" },
  { id: 2, topic: "Machine Learning", problem: "Linear Regression (Forward)", practiceLink: "https://neetcode.io/problems/linear-regression-forward", difficulty: "Easy" as const, note: "Forward pass prediction" },
  { id: 3, topic: "Machine Learning", problem: "Linear Regression (Training)", practiceLink: "https://neetcode.io/problems/linear-regression-training", difficulty: "Medium" as const, note: "Train with gradient descent" },
  { id: 4, topic: "Machine Learning", problem: "Neural Networks", practiceLink: "https://neetcode.io/problems/neural-networks", difficulty: "Easy" as const, note: "Multi-layer perceptron" },
  { id: 5, topic: "Machine Learning", problem: "PyTorch Basics", practiceLink: "https://neetcode.io/problems/basics-of-pytorch", difficulty: "Easy" as const, note: "Tensor operations" },
  { id: 6, topic: "Machine Learning", problem: "Digit Classifier", practiceLink: "https://neetcode.io/problems/handwritten-digit-classifier", difficulty: "Medium" as const, note: "MNIST classification" },
  { id: 7, topic: "Machine Learning", problem: "PyTorch Training", practiceLink: "https://neetcode.io/problems/pytorch-training", difficulty: "Easy" as const, note: "Training loop implementation" },
  { id: 8, topic: "Machine Learning", problem: "Intro to NLP", practiceLink: "https://neetcode.io/problems/nlp-intro", difficulty: "Medium" as const, note: "Text processing basics" },
  { id: 9, topic: "Machine Learning", problem: "Sentiment Analysis", practiceLink: "https://neetcode.io/problems/sentiment-analysis", difficulty: "Medium" as const, note: "Classify text sentiment" },
  { id: 10, topic: "Machine Learning", problem: "GPT Dataset", practiceLink: "https://neetcode.io/problems/gpt-dataset", difficulty: "Medium" as const, note: "Prepare training data" },
  { id: 11, topic: "Machine Learning", problem: "Self Attention", practiceLink: "https://neetcode.io/problems/self-attention", difficulty: "Hard" as const, note: "Attention mechanism" },
  { id: 12, topic: "Machine Learning", problem: "Multi-Headed Self Attention", practiceLink: "https://neetcode.io/problems/multi-headed-self-attention", difficulty: "Medium" as const, note: "Multiple attention heads" },
  { id: 13, topic: "Machine Learning", problem: "Transformer Block", practiceLink: "https://neetcode.io/problems/transformer-block", difficulty: "Medium" as const, note: "Attention + feedforward" },
  { id: 14, topic: "Machine Learning", problem: "Code GPT", practiceLink: "https://neetcode.io/problems/code-gpt", difficulty: "Medium" as const, note: "Build GPT architecture" },
  { id: 15, topic: "Machine Learning", problem: "Make GPT Talk Back", practiceLink: "https://neetcode.io/problems/make-gpt-talk-back", difficulty: "Hard" as const, note: "Text generation" },
];

// System Design Interview Questions
export const systemDesignProblems = [
  { id: 1, problem: "Design LeetCode", difficulty: "Medium" as const, topics: ["Web App", "Database", "Caching"] },
  { id: 2, problem: "Design URL Shortener", difficulty: "Easy" as const, topics: ["Hashing", "Database", "Scale"] },
  { id: 3, problem: "Design Webhook", difficulty: "Medium" as const, topics: ["APIs", "Async", "Reliability"] },
  { id: 4, problem: "Design Google Docs", difficulty: "Hard" as const, topics: ["Real-time", "CRDT", "Collaboration"] },
  { id: 5, problem: "Design Spotify Top K Songs", difficulty: "Medium" as const, topics: ["Streaming", "Aggregation"] },
  { id: 6, problem: "Design Yelp", difficulty: "Medium" as const, topics: ["Geo-spatial", "Search", "Reviews"] },
  { id: 7, problem: "Design Rate Limiter", difficulty: "Easy" as const, topics: ["Caching", "Algorithms"] },
  { id: 8, problem: "Design Pastebin", difficulty: "Easy" as const, topics: ["Storage", "CDN"] },
  { id: 9, problem: "Design Realtime Monitoring System", difficulty: "Medium" as const, topics: ["Time-series", "Alerting"] },
  { id: 10, problem: "Design Typeahead System", difficulty: "Medium" as const, topics: ["Trie", "Caching", "Ranking"] },
  { id: 11, problem: "Design a Comment System", difficulty: "Medium" as const, topics: ["Nested Data", "Pagination"] },
  { id: 12, problem: "Design Twitter", difficulty: "Hard" as const, topics: ["Feed", "Fanout", "Caching"] },
  { id: 13, problem: "Design WhatsApp", difficulty: "Hard" as const, topics: ["Messaging", "WebSocket", "E2E Encryption"] },
  { id: 14, problem: "Design Dropbox", difficulty: "Hard" as const, topics: ["File Storage", "Sync", "Chunking"] },
  { id: 15, problem: "Design YouTube", difficulty: "Hard" as const, topics: ["Video", "CDN", "Transcoding"] },
  { id: 16, problem: "Design Uber", difficulty: "Hard" as const, topics: ["Location", "Matching", "Real-time"] },
  { id: 17, problem: "Design Google Maps", difficulty: "Hard" as const, topics: ["Graph", "Routing", "Tiles"] },
  { id: 18, problem: "Design TicketMaster", difficulty: "Hard" as const, topics: ["Inventory", "Booking", "Concurrency"] },
  { id: 19, problem: "Design Netflix", difficulty: "Hard" as const, topics: ["Streaming", "CDN", "Recommendations"] },
];

// Roadmap courses data
export const roadmapCourses = {
  python: [
    { name: "Python for Beginners", total: 82, completed: 0, url: "https://neetcode.io/courses/python-for-beginners" },
    { name: "Python Coding Interviews", total: 40, completed: 0, url: "https://neetcode.io/courses/python-interviews" },
    { name: "Python OOP", total: 37, completed: 0, url: "https://neetcode.io/courses/python-oop" },
  ],
  dsa: [
    { name: "DSA for Beginners", total: 35, completed: 0, url: "https://neetcode.io/courses/dsa-for-beginners" },
    { name: "Advanced Algorithms", total: 22, completed: 0, url: "https://neetcode.io/courses/advanced-algorithms" },
  ],
  oop: [
    { name: "Object-Oriented Design Interview", total: 7, completed: 0, url: "https://neetcode.io/courses/oop-design" },
  ],
  databases: [
    { name: "SQL for Beginners", total: 75, completed: 0, url: "https://neetcode.io/courses/sql-beginners" },
  ],
  systemDesign: [
    { name: "System Design for Beginners", total: 21, completed: 0, url: "https://neetcode.io/courses/system-design-beginners" },
    { name: "System Design Interview", total: 10, completed: 0, url: "https://neetcode.io/courses/system-design-interview" },
  ],
  fullStack: [
    { name: "Full Stack Development", total: 22, completed: 0, url: "https://neetcode.io/courses/full-stack" },
  ],
};

// Blog articles
export const blogArticles = [
  {
    title: "How to Crack DSA Interviews in 3 Months: Complete Roadmap",
    excerpt: "If you're preparing for tech interviews at companies like Google, Amazon, Microsoft, or any product-based company, you know that Data Structures and Algorithms are the key to success.",
    url: "https://medium.com/@sanjaysaharan243/how-to-crack-dsa-interviews-in-3-months-complete-roadmap",
    date: "Jan 2026",
  },
  {
    title: "What Is Machine Learning? Explained for Absolute Beginners",
    excerpt: "If you've ever used Netflix recommendations, asked Siri a question, or unlocked your phone with your face, you've experienced Machine Learning in action.",
    url: "https://medium.com/@sanjaysaharan243/what-is-machine-learning-explained-for-absolute-beginners",
    date: "Jan 2026",
  },
  {
    title: "5 Python Tricks Every AI Engineer Should Know",
    excerpt: "If you're working with AI and Machine Learning, you know that Python is the go-to language. But are you using it efficiently?",
    url: "https://medium.com/@sanjaysaharan243/5-python-tricks-every-ai-engineer-should-know",
    date: "Dec 2025",
  },
  {
    title: "50+ Machine Learning Projects with Python (Beginner → Advanced)",
    excerpt: "If you want to learn Machine Learning, watching tutorials is not enough. You need to build projects.",
    url: "https://medium.com/@sanjaysaharan243/50-machine-learning-projects-with-python",
    date: "Dec 2025",
  },
  {
    title: "Top 10 GitHub Repos Every Developer Should Know",
    excerpt: "A curated list of repositories that will accelerate your learning and make you a better developer.",
    url: "https://medium.com/@sanjaysaharan243",
    date: "Dec 2025",
  },
  {
    title: "System Design Basics for Beginners",
    excerpt: "Everything you need to know about system design interviews - from fundamentals to real designs.",
    url: "https://medium.com/@sanjaysaharan243",
    date: "Nov 2025",
  },
];
