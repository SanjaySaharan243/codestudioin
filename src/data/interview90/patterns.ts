import type { Sheet } from "./types";

export interface PatternMeta {
  id: string;
  sheet: Sheet;
  order: number;
  name: string;
  whenToUse: string;
  clues: string[];
  notes: string[];
  /** Tailwind classes for the pattern chip (accessible contrast in both themes). */
  chip: string;
}

export const ARRAY_PATTERNS: PatternMeta[] = [
  {
    id: "hashing", sheet: "array", order: 1, name: "Hashing / Frequency",
    whenToUse: "Use when you need counts, lookups or \"have I seen this before?\" in O(1) average time.",
    clues: ["\"count of\" / \"frequency\"", "asks for duplicates or distinct values", "brute force is a nested loop over pairs"],
    notes: [
      "unordered_map / HashMap give average O(1) insert and lookup, worst case O(n) on adversarial hashing.",
      "Prefer a fixed-size array when keys are bounded (e.g. 26 letters, 0..n-1).",
      "Remember to erase keys whose count drops to zero when you must count distinct keys.",
    ],
    chip: "bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-300",
  },
  {
    id: "two-pointers", sheet: "array", order: 2, name: "Two Pointers",
    whenToUse: "Use on sorted (or sortable) data when you must pair, partition or shrink a range.",
    clues: ["array can be sorted without losing the answer", "looking for a pair/triplet with a target", "in-place partition or dedupe"],
    notes: ["Sorting costs O(n log n) but usually removes an entire nested loop.", "Always skip duplicates when the answer set must be unique."],
    chip: "bg-violet-500/10 border-violet-500/30 text-violet-700 dark:text-violet-300",
  },
  {
    id: "sliding-window", sheet: "array", order: 3, name: "Sliding Window",
    whenToUse: "Use for contiguous subarrays with a monotone condition (sum, distinct count, product).",
    clues: ["\"subarray\" + \"at most / exactly / longest / shortest\"", "all values positive", "fixed window size k"],
    notes: ["Exactly K = atMost(K) − atMost(K−1).", "The window is valid only when growth and shrink both move forward — never backwards."],
    chip: "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "prefix-sum", sheet: "array", order: 4, name: "Prefix Sum",
    whenToUse: "Use when negatives break sliding window, or for repeated range-sum queries.",
    clues: ["subarray sum with negative numbers", "divisible by k", "many range queries"],
    notes: ["prefix[j] − prefix[i] = sum(i+1..j) — store prefixes in a hash map to find pairs.", "For remainders, normalise with ((r % k) + k) % k."],
    chip: "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300",
  },
  {
    id: "kadane", sheet: "array", order: 5, name: "Kadane's Algorithm",
    whenToUse: "Use for best contiguous sum/product where each step either extends or restarts.",
    clues: ["\"maximum subarray\"", "circular variant", "products with negatives"],
    notes: ["Track running best and reset when it hurts.", "For products keep both max and min because a negative flips them."],
    chip: "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300",
  },
  {
    id: "binary-search", sheet: "array", order: 6, name: "Binary Search",
    whenToUse: "Use on sorted arrays, rotated arrays, or when the answer itself is monotone.",
    clues: ["\"minimum capacity / speed / divisor\"", "sorted or rotated input", "huge numeric answer range"],
    notes: ["Binary search on answers: write a feasible(x) predicate that is monotone.", "Use mid = lo + (hi − lo) / 2 to avoid overflow."],
    chip: "bg-cyan-500/10 border-cyan-500/30 text-cyan-700 dark:text-cyan-300",
  },
  {
    id: "monotonic-stack", sheet: "array", order: 7, name: "Monotonic Stack",
    whenToUse: "Use for next/previous greater or smaller element and span-style questions.",
    clues: ["\"next greater\"", "\"days until warmer\"", "contribution of each element as min/max"],
    notes: ["Store indices, not values, when distances matter.", "Each index is pushed and popped at most once — O(n) total."],
    chip: "bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300",
  },
  {
    id: "heap", sheet: "array", order: 8, name: "Heap / Priority Queue",
    whenToUse: "Use for top-K, K-closest and streaming order statistics.",
    clues: ["\"kth largest\"", "\"k closest\"", "stream of numbers"],
    notes: ["Size-k min-heap gives O(n log k) for top-k.", "Quickselect gives average O(n) when interviewers push further."],
    chip: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-700 dark:text-fuchsia-300",
  },
  {
    id: "intervals", sheet: "array", order: 9, name: "Intervals",
    whenToUse: "Use for merging, inserting or scheduling ranges.",
    clues: ["pairs of [start, end]", "meeting rooms / overlaps", "minimum removals"],
    notes: ["Sort by start to merge, by end to schedule greedily.", "Touching intervals ([1,2],[2,3]) may or may not overlap — clarify."],
    chip: "bg-teal-500/10 border-teal-500/30 text-teal-700 dark:text-teal-300",
  },
  {
    id: "matrix", sheet: "array", order: 10, name: "Matrix / 2D Array",
    whenToUse: "Use for grid traversal, rotation, flood fill and layered iteration.",
    clues: ["m x n grid", "rotate / spiral / islands", "in-place marking"],
    notes: ["Rotate = transpose + reverse each row.", "Use the first row/column as flags for O(1) extra space tricks."],
    chip: "bg-lime-500/10 border-lime-500/30 text-lime-700 dark:text-lime-300",
  },
  {
    id: "cyclic-sort", sheet: "array", order: 11, name: "Cyclic Sort",
    whenToUse: "Use when values are in the range 1..n and you must find missing/duplicate numbers.",
    clues: ["values bounded by n", "O(1) extra space demanded", "find duplicate / missing"],
    notes: ["Index-as-hash: place value v at index v−1.", "Floyd's cycle detection solves the read-only variant."],
    chip: "bg-orange-500/10 border-orange-500/30 text-orange-700 dark:text-orange-300",
  },
  {
    id: "greedy", sheet: "array", order: 12, name: "Greedy",
    whenToUse: "Use when a locally best choice provably keeps the global optimum reachable.",
    clues: ["jumping / reachability", "fuel or resource balance", "grouping in order"],
    notes: ["State the exchange argument that justifies the greedy step.", "Greedy fails silently — test with a small counterexample first."],
    chip: "bg-yellow-500/10 border-yellow-500/30 text-yellow-700 dark:text-yellow-300",
  },
];

export const STRING_PATTERNS: PatternMeta[] = [
  {
    id: "str-hashing", sheet: "string", order: 1, name: "Hashing / Frequency",
    whenToUse: "Use for anagrams, character counts and canonical-key grouping.",
    clues: ["\"anagram\"", "\"rearrange\" / \"reorganize\"", "group strings together"],
    notes: ["A 26-length int array is faster and simpler than a HashMap for lowercase input.", "Sorted string or count-signature makes a good grouping key."],
    chip: "bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-300",
  },
  {
    id: "str-sliding-window", sheet: "string", order: 2, name: "Sliding Window",
    whenToUse: "Use for longest/shortest substring questions with a character constraint.",
    clues: ["\"substring\" + \"without repeating / at most k\"", "permutation of a pattern", "minimum window covering"],
    notes: ["Track how many characters are still missing instead of comparing whole maps.", "Window pointers only move forward — O(n) amortised."],
    chip: "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300",
  },
  {
    id: "palindrome", sheet: "string", order: 3, name: "Palindrome",
    whenToUse: "Use for symmetric-substring questions: expansion or interval DP.",
    clues: ["\"palindromic\"", "count / longest / partition", "two-sided comparison"],
    notes: ["Expand around 2n−1 centers for O(n^2) with O(1) space.", "Partition questions combine palindrome checks with DP."],
    chip: "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300",
  },
  {
    id: "stack-parsing", sheet: "string", order: 4, name: "Stack / Parsing",
    whenToUse: "Use for nested structures, expression evaluation and lexicographic removal.",
    clues: ["brackets / nested encoding", "evaluate expression", "remove k characters"],
    notes: ["Push context (multiplier, partial string) when entering a nesting level.", "Monotonic stack yields the smallest lexicographic result."],
    chip: "bg-indigo-500/10 border-indigo-500/30 text-indigo-700 dark:text-indigo-300",
  },
  {
    id: "number-conversion", sheet: "string", order: 5, name: "Number / Conversion",
    whenToUse: "Use for parsing, big-number arithmetic and format conversion.",
    clues: ["atoi / roman / version compare", "add or multiply as strings", "overflow warnings"],
    notes: ["Use long long in C++ and long in Java while clamping to int range.", "Simulate school arithmetic digit by digit from the back."],
    chip: "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300",
  },
  {
    id: "string-dp", sheet: "string", order: 6, name: "String DP",
    whenToUse: "Use when the answer depends on two prefixes or on segmentation choices.",
    clues: ["two strings compared", "\"minimum operations\"", "break into dictionary words"],
    notes: ["dp[i][j] over prefixes is the default shape.", "Roll the DP to two rows to reduce space."],
    chip: "bg-violet-500/10 border-violet-500/30 text-violet-700 dark:text-violet-300",
  },
  {
    id: "advanced-strings", sheet: "string", order: 7, name: "Advanced Strings",
    whenToUse: "Use for matching engines, tries, rolling hashes and hard interval DP.",
    clues: ["wildcards / regex", "dictionary of words on a grid", "duplicate substring search"],
    notes: ["Trie + DFS is the standard tool for word-grid problems.", "Rabin-Karp with binary search solves longest duplicate substring."],
    chip: "bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-700 dark:text-fuchsia-300",
  },
];

export const ALL_PATTERNS = [...ARRAY_PATTERNS, ...STRING_PATTERNS];

export function patternsFor(sheet: Sheet) {
  return sheet === "array" ? ARRAY_PATTERNS : STRING_PATTERNS;
}

export function patternById(id: string) {
  return ALL_PATTERNS.find((p) => p.id === id);
}

export function patternName(id: string) {
  return patternById(id)?.name ?? id;
}

export function patternChip(id: string) {
  return patternById(id)?.chip ?? "bg-secondary border-border text-foreground";
}
