import { ESTIMATE_BY_DIFFICULTY, type Problem } from "./types";

const LC = (slug: string) => `https://leetcode.com/problems/${slug}/`;

/** Compact helper for listing-only records (editorial added later). */
function listing(
  number: number,
  title: string,
  slug: string,
  pattern: string,
  difficulty: Problem["difficulty"],
  url: string,
  companyTags: string[],
  platform: Problem["platform"] = "LeetCode",
  alsoAppearsIn?: string[],
): Problem {
  return {
    id: `array-${slug}`,
    sheet: "array",
    number,
    slug,
    title,
    officialUrl: url,
    platform,
    pattern,
    alsoAppearsIn,
    difficulty,
    companyTags,
    estimatedMinutes: ESTIMATE_BY_DIFFICULTY[difficulty],
  };
}

/* ------------------------------------------------------------------ *
 * Fully written editorials — first 10 problems of the Array Sheet
 * ------------------------------------------------------------------ */

const subarraySumEqualsK: Problem = {
  ...listing(2, "Subarray Sum Equals K", "subarray-sum-equals-k", "hashing", "medium", LC("subarray-sum-equals-k"), ["Amazon", "Microsoft", "Flipkart", "Paytm"], "LeetCode", ["prefix-sum"]),
  statementSummary:
    "You are given an integer array and an integer k. Count how many contiguous subarrays have a sum exactly equal to k. The array may contain negative numbers.",
  plainEnglish:
    "Pick every possible continuous block of the array. Count how many of those blocks add up to k. Because negatives are allowed, a longer block can have a smaller sum, so you cannot simply grow and shrink a window.",
  constraints: ["1 <= nums.length <= 2 * 10^4", "-1000 <= nums[i] <= 1000", "-10^7 <= k <= 10^7"],
  examples: [
    { input: "nums = [1, 1, 1], k = 2", output: "2", reasoning: "The blocks [1,1] starting at index 0 and at index 1 both sum to 2." },
    { input: "nums = [1, 2, 3], k = 3", output: "2", reasoning: "[1,2] and [3]." },
    { input: "nums = [1, -1, 0], k = 0", output: "3", reasoning: "[1,-1], [-1,0] wait — actually [1,-1], [0] and [1,-1,0]." },
  ],
  recognitionClues: [
    "The question says \"count subarrays\" with an exact sum.",
    "Negative numbers are allowed, which rules out the two-pointer sliding window.",
    "Brute force is a nested loop over all (start, end) pairs — a hash map of prefix sums removes the inner loop.",
  ],
  interviewerHint:
    "If sum(0..j) - sum(0..i) = k, then sum(i+1..j) = k. So for every prefix sum you only need to know how many earlier prefixes equal prefix - k.",
  beforeYouCode: [
    "Inputs: an int array up to 2*10^4 elements, k can be negative.",
    "Edge cases: single element equal to k, all zeros, subarray starting at index 0.",
    "Brute force O(n^2) is about 4*10^8 operations in the worst case — too slow in most judges.",
    "Data structure: hash map from prefix sum to its frequency.",
    "Invariant: before processing index i, the map holds the frequency of every prefix sum ending before i, including the empty prefix 0.",
  ],
  bruteForce: {
    intuition:
      "Fix a starting index, then extend the end index one step at a time while maintaining a running sum. Whenever the running sum equals k, increase the answer.",
    algorithmSteps: [
      "Loop start from 0 to n-1.",
      "Set sum = 0.",
      "Loop end from start to n-1 and add nums[end] to sum.",
      "If sum == k, increment the count.",
      "Return the count.",
    ],
    pseudocode: `count = 0
for start in 0..n-1:
    sum = 0
    for end in start..n-1:
        sum += nums[end]
        if sum == k: count += 1
return count`,
    cppCode: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        int n = nums.size(), count = 0;
        for (int start = 0; start < n; ++start) {
            long long sum = 0;                 // long long keeps us safe from overflow
            for (int end = start; end < n; ++end) {
                sum += nums[end];              // extend the block by one element
                if (sum == k) ++count;         // found a valid subarray
            }
        }
        return count;
    }
};`,
    javaCode: `class Solution {
    public int subarraySum(int[] nums, int k) {
        int n = nums.length, count = 0;
        for (int start = 0; start < n; start++) {
            long sum = 0;                      // long avoids overflow on long runs
            for (int end = start; end < n; end++) {
                sum += nums[end];
                if (sum == k) count++;
            }
        }
        return count;
    }
}`,
    timeComplexity: "O(n^2) — every (start, end) pair is visited once.",
    spaceComplexity: "O(1)",
    whyItFails:
      "With n = 2*10^4 the inner loop runs about 2*10^8 times. That is borderline in C++ and normally too slow in Java, so interviewers expect the prefix-sum optimisation.",
  },
  optimal: {
    intuition:
      "Let prefix[j] be the sum of nums[0..j]. A subarray (i+1..j) sums to k exactly when prefix[j] - prefix[i] = k, i.e. prefix[i] = prefix[j] - k. So while scanning left to right, ask the map how many earlier prefixes had the value prefix - k.",
    algorithmSteps: [
      "Create a hash map seen with the single entry {0: 1} — the empty prefix.",
      "Set prefix = 0 and count = 0.",
      "For each value v: prefix += v.",
      "Add seen[prefix - k] (0 if missing) to count.",
      "Increment seen[prefix].",
      "Return count.",
    ],
    pseudocode: `seen = {0: 1}
prefix = 0, count = 0
for v in nums:
    prefix += v
    count += seen.get(prefix - k, 0)
    seen[prefix] += 1
return count`,
    cppCode: `class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        unordered_map<long long, int> seen;    // prefix sum -> how many times seen
        seen[0] = 1;                           // empty prefix: needed for subarrays from index 0
        long long prefix = 0;
        int count = 0;
        for (int v : nums) {
            prefix += v;                       // prefix sum up to the current index
            auto it = seen.find(prefix - k);   // earlier prefixes that complete a sum of k
            if (it != seen.end()) count += it->second;
            ++seen[prefix];                    // register the current prefix for later indices
        }
        return count;
    }
};`,
    javaCode: `class Solution {
    public int subarraySum(int[] nums, int k) {
        Map<Long, Integer> seen = new HashMap<>();
        seen.put(0L, 1);                       // empty prefix
        long prefix = 0;
        int count = 0;
        for (int v : nums) {
            prefix += v;
            count += seen.getOrDefault(prefix - k, 0);
            seen.merge(prefix, 1, Integer::sum);
        }
        return count;
    }
}`,
    explanation: [
      "seen[0] = 1 records the empty prefix so that a subarray starting at index 0 is counted.",
      "count is increased before inserting the current prefix, which prevents an empty subarray from being counted.",
      "HashMap / unordered_map lookups are O(1) on average, giving an overall linear scan.",
    ],
    timeComplexity: "O(n) average — one hash lookup and one insert per element.",
    spaceComplexity: "O(n) for the prefix-frequency map.",
    edgeCases: ["k = 0 with zeros in the array", "single element array", "all negative numbers"],
    correctnessIdea:
      "Every subarray has a unique (i, j) pair of prefix indices. The map counts exactly those i < j with prefix[i] = prefix[j] - k, so each valid subarray is counted once.",
  },
  dryRun: {
    input: "nums = [1, 2, 3], k = 3",
    rows: [
      { step: 0, pointers: "start", value: "-", state: "seen = {0:1}", answer: "0", explanation: "Empty prefix registered." },
      { step: 1, pointers: "i = 0", value: "1", state: "prefix = 1, look for -2 -> none, seen = {0:1, 1:1}", answer: "0", explanation: "No earlier prefix completes 3." },
      { step: 2, pointers: "i = 1", value: "2", state: "prefix = 3, look for 0 -> 1 hit, seen = {0:1, 1:1, 3:1}", answer: "1", explanation: "Subarray [1,2] found." },
      { step: 3, pointers: "i = 2", value: "3", state: "prefix = 6, look for 3 -> 1 hit, seen = {0:1, 1:1, 3:1, 6:1}", answer: "2", explanation: "Subarray [3] found." },
    ],
  },
  commonMistakes: [
    "Forgetting the seed entry {0: 1}, which loses every subarray that starts at index 0.",
    "Inserting the current prefix into the map before querying, which counts an empty subarray.",
    "Trying a sliding window — it breaks the moment negative numbers appear.",
    "Using int for the prefix sum in languages where long sums are safer.",
  ],
  interviewFollowUps: [
    "How does the solution change if all numbers are guaranteed positive? (A sliding window becomes valid and uses O(1) space.)",
    "Can you return the longest such subarray instead of the count? (Store the first index of each prefix instead of its frequency.)",
    "How would you handle a stream of numbers where the array is not known in advance?",
    "What if you must return the actual subarrays rather than the count?",
  ],
  relatedProblemIds: ["array-contiguous-array", "array-subarray-sums-divisible-by-k", "array-continuous-subarray-sum"],
};

const contiguousArray: Problem = {
  ...listing(3, "Contiguous Array", "contiguous-array", "hashing", "medium", LC("contiguous-array"), ["Amazon", "Adobe", "Zoho"], "LeetCode", ["prefix-sum"]),
  statementSummary:
    "Given a binary array of 0s and 1s, return the length of the longest contiguous subarray that contains an equal number of 0s and 1s.",
  plainEnglish:
    "Treat every 0 as -1. A block with equal 0s and 1s now becomes a block whose sum is zero, so you are looking for the longest zero-sum subarray.",
  constraints: ["1 <= nums.length <= 10^5", "nums[i] is either 0 or 1"],
  examples: [
    { input: "nums = [0, 1]", output: "2", reasoning: "The whole array has one 0 and one 1." },
    { input: "nums = [0, 1, 0]", output: "2", reasoning: "[0,1] or [1,0]." },
  ],
  recognitionClues: [
    "Two symmetric values that must be balanced.",
    "\"Longest subarray\" with an equality condition.",
    "The +1/-1 remap converts balance into a plain zero sum.",
  ],
  interviewerHint: "Remap 0 to -1. Then equal counts means prefix sums repeat — store the first index of each prefix value.",
  beforeYouCode: [
    "Input: binary array up to 10^5 elements.",
    "Edge cases: all ones (answer 0), empty balance never repeats.",
    "Brute force O(n^2) is 10^10 operations — impossible.",
    "Data structure: hash map from prefix value to its earliest index.",
    "Invariant: the map always stores the first index at which each prefix value appeared.",
  ],
  bruteForce: {
    intuition: "Try every start, extend the end and keep a running balance; whenever the balance is zero, update the best length.",
    algorithmSteps: ["For each start index", "reset balance to 0", "extend the end, adding +1 for a 1 and -1 for a 0", "if balance == 0, update best = max(best, end - start + 1)"],
    pseudocode: `best = 0
for start in 0..n-1:
    bal = 0
    for end in start..n-1:
        bal += (nums[end] == 1 ? 1 : -1)
        if bal == 0: best = max(best, end - start + 1)
return best`,
    cppCode: `class Solution {
public:
    int findMaxLength(vector<int>& nums) {
        int n = nums.size(), best = 0;
        for (int start = 0; start < n; ++start) {
            int bal = 0;
            for (int end = start; end < n; ++end) {
                bal += nums[end] == 1 ? 1 : -1;   // 0 counts as -1
                if (bal == 0) best = max(best, end - start + 1);
            }
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int findMaxLength(int[] nums) {
        int n = nums.length, best = 0;
        for (int start = 0; start < n; start++) {
            int bal = 0;
            for (int end = start; end < n; end++) {
                bal += nums[end] == 1 ? 1 : -1;
                if (bal == 0) best = Math.max(best, end - start + 1);
            }
        }
        return best;
    }
}`,
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)",
    whyItFails: "n can be 10^5, so the quadratic scan performs about 5*10^9 steps and times out.",
  },
  optimal: {
    intuition:
      "With 0 remapped to -1, a subarray is balanced exactly when its two boundary prefix sums are equal. The longest such subarray for a value is (current index - first index where that value appeared).",
    algorithmSteps: [
      "Store firstIndex = {0: -1} so a balanced prefix from index 0 works.",
      "Walk the array keeping balance.",
      "If balance was seen before, best = max(best, i - firstIndex[balance]).",
      "Otherwise record firstIndex[balance] = i.",
      "Return best.",
    ],
    pseudocode: `first = {0: -1}
bal = 0, best = 0
for i, v in nums:
    bal += (v == 1 ? 1 : -1)
    if bal in first: best = max(best, i - first[bal])
    else: first[bal] = i
return best`,
    cppCode: `class Solution {
public:
    int findMaxLength(vector<int>& nums) {
        unordered_map<int, int> first;   // balance -> earliest index with that balance
        first[0] = -1;                   // balance 0 "before" the array starts
        int bal = 0, best = 0;
        for (int i = 0; i < (int)nums.size(); ++i) {
            bal += nums[i] == 1 ? 1 : -1;
            auto it = first.find(bal);
            if (it != first.end()) best = max(best, i - it->second);
            else first[bal] = i;         // only the first occurrence gives the longest span
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int findMaxLength(int[] nums) {
        Map<Integer, Integer> first = new HashMap<>();
        first.put(0, -1);
        int bal = 0, best = 0;
        for (int i = 0; i < nums.length; i++) {
            bal += nums[i] == 1 ? 1 : -1;
            Integer seenAt = first.get(bal);
            if (seenAt != null) best = Math.max(best, i - seenAt);
            else first.put(bal, i);
        }
        return best;
    }
}`,
    explanation: [
      "first.put(0, -1) makes a balanced prefix ending at index i produce the length i + 1.",
      "Only the earliest index is stored because later occurrences can only give shorter spans.",
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    edgeCases: ["all 1s or all 0s -> 0", "array of length 1", "balanced prefix from index 0"],
    correctnessIdea: "Equal prefix balances at i and j imply the block (i+1..j) has as many 0s as 1s; taking the earliest i maximises the span.",
  },
  dryRun: {
    input: "nums = [0, 1, 0]",
    rows: [
      { step: 0, pointers: "-", value: "-", state: "first = {0:-1}", answer: "0", explanation: "Seed the virtual prefix." },
      { step: 1, pointers: "i = 0", value: "0", state: "bal = -1, new -> first[-1] = 0", answer: "0", explanation: "First time this balance appears." },
      { step: 2, pointers: "i = 1", value: "1", state: "bal = 0, seen at -1", answer: "2", explanation: "Length 1 - (-1) = 2." },
      { step: 3, pointers: "i = 2", value: "0", state: "bal = -1, seen at 0", answer: "2", explanation: "Length 2 - 0 = 2, best unchanged." },
    ],
  },
  commonMistakes: [
    "Storing the latest index instead of the earliest one.",
    "Forgetting the {0: -1} seed, which loses subarrays starting at index 0.",
    "Counting 0s and 1s separately instead of using a single balance value.",
  ],
  interviewFollowUps: [
    "What if the array had three symbols and you needed all three counts equal?",
    "Can you return the actual subarray boundaries?",
    "How would the solution change for a stream where you can only read once?",
  ],
  relatedProblemIds: ["array-subarray-sum-equals-k", "array-subarray-sums-divisible-by-k"],
};

const longestConsecutiveSequence: Problem = {
  ...listing(4, "Longest Consecutive Sequence", "longest-consecutive-sequence", "hashing", "medium", LC("longest-consecutive-sequence"), ["Google", "Amazon", "Flipkart"], "LeetCode"),
  statementSummary:
    "Given an unsorted integer array, return the length of the longest run of consecutive integers present in the array. The run does not have to be contiguous in the array itself.",
  plainEnglish:
    "Look at the set of numbers, ignore their positions, and find the longest chain like 4, 5, 6, 7 where every value exists in the array.",
  constraints: ["0 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9", "Expected O(n) time"],
  examples: [
    { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4", reasoning: "The chain 1, 2, 3, 4." },
    { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9" },
  ],
  recognitionClues: [
    "Order does not matter, only membership does — that points at a hash set.",
    "Sorting gives O(n log n), but the interviewer asks for O(n).",
    "Each chain should be walked exactly once, from its smallest element.",
  ],
  interviewerHint: "Only start counting at a value v when v - 1 is not present. That guarantees each chain is traversed once.",
  beforeYouCode: [
    "Input: up to 10^5 integers, duplicates allowed, values can be negative.",
    "Edge cases: empty array, all duplicates, a single long chain.",
    "Brute force: sort, then scan — acceptable but not the target.",
    "Data structure: hash set of all values.",
    "Invariant: every chain start is processed once, so the total work is linear.",
  ],
  bruteForce: {
    intuition: "Sort the array, then scan once, extending the run when the next value is exactly one bigger and skipping duplicates.",
    algorithmSteps: ["Handle the empty array.", "Sort the numbers.", "Walk the sorted array.", "Skip equal neighbours, extend on +1, otherwise reset the run to 1.", "Track the maximum run."],
    pseudocode: `if nums is empty: return 0
sort(nums)
best = 1, run = 1
for i in 1..n-1:
    if nums[i] == nums[i-1]: continue
    if nums[i] == nums[i-1] + 1: run += 1
    else: run = 1
    best = max(best, run)
return best`,
    cppCode: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        if (nums.empty()) return 0;
        sort(nums.begin(), nums.end());
        int best = 1, run = 1;
        for (size_t i = 1; i < nums.size(); ++i) {
            if (nums[i] == nums[i - 1]) continue;            // duplicates do not extend a run
            if (nums[i] == nums[i - 1] + 1) ++run;           // chain continues
            else run = 1;                                    // chain broken, restart
            best = max(best, run);
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int longestConsecutive(int[] nums) {
        if (nums.length == 0) return 0;
        Arrays.sort(nums);
        int best = 1, run = 1;
        for (int i = 1; i < nums.length; i++) {
            if (nums[i] == nums[i - 1]) continue;
            if (nums[i] == nums[i - 1] + 1) run++;
            else run = 1;
            best = Math.max(best, run);
        }
        return best;
    }
}`,
    timeComplexity: "O(n log n) because of the sort.",
    spaceComplexity: "O(1) extra (ignoring sort internals).",
    whyItFails: "It passes the judge but misses the explicit O(n) requirement that most interviewers state for this question.",
  },
  optimal: {
    intuition:
      "Put every value in a hash set. A value v begins a chain only when v - 1 is absent. From such a start, walk upwards while v + 1 exists. Every element is visited at most twice overall.",
    algorithmSteps: [
      "Insert all values into a hash set (duplicates collapse automatically).",
      "For each value v in the set: if v - 1 exists, skip it.",
      "Otherwise walk cur = v, len = 1 while cur + 1 is in the set.",
      "Track the maximum length.",
    ],
    pseudocode: `s = set(nums)
best = 0
for v in s:
    if v - 1 in s: continue
    cur = v, len = 1
    while cur + 1 in s:
        cur += 1; len += 1
    best = max(best, len)
return best`,
    cppCode: `class Solution {
public:
    int longestConsecutive(vector<int>& nums) {
        unordered_set<int> s(nums.begin(), nums.end());   // duplicates disappear
        int best = 0;
        for (int v : s) {
            if (s.count(v - 1)) continue;                 // v is not a chain start
            int cur = v, len = 1;
            while (s.count(cur + 1)) { ++cur; ++len; }    // walk the chain upwards
            best = max(best, len);
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> s = new HashSet<>();
        for (int v : nums) s.add(v);
        int best = 0;
        for (int v : s) {
            if (s.contains(v - 1)) continue;              // only start from chain heads
            int cur = v, len = 1;
            while (s.contains(cur + 1)) { cur++; len++; }
            best = Math.max(best, len);
        }
        return best;
    }
}`,
    explanation: [
      "Iterating the set (not the array) avoids repeating work on duplicates.",
      "The inner while loop runs only for chain heads, so across the whole run each value is touched a constant number of times.",
    ],
    timeComplexity: "O(n) average — hash set operations are O(1) on average.",
    spaceComplexity: "O(n)",
    edgeCases: ["empty array", "all identical values", "negative values"],
    correctnessIdea: "Every consecutive chain has exactly one element without a predecessor, and the scan measures the chain from that element.",
  },
  dryRun: {
    input: "nums = [100, 4, 200, 1, 3, 2]",
    rows: [
      { step: 1, pointers: "v = 100", value: "100", state: "99 absent -> start; 101 absent", answer: "1", explanation: "Chain of length 1." },
      { step: 2, pointers: "v = 4", value: "4", state: "3 present -> skip", answer: "1", explanation: "Not a chain head." },
      { step: 3, pointers: "v = 200", value: "200", state: "199 absent -> start; 201 absent", answer: "1", explanation: "Chain of length 1." },
      { step: 4, pointers: "v = 1", value: "1", state: "0 absent -> start; 2,3,4 present", answer: "4", explanation: "Chain 1-2-3-4 gives the answer." },
    ],
  },
  commonMistakes: [
    "Walking a chain from every element instead of only from chain heads, which degrades to O(n^2).",
    "Forgetting to handle the empty array.",
    "Iterating the raw array with duplicates and re-walking the same chain repeatedly.",
  ],
  interviewFollowUps: [
    "Can you also return the actual sequence, not just its length?",
    "How would you support insertions over time and answer the query repeatedly? (Union-Find keyed by value.)",
    "What changes if the values do not fit in memory?",
  ],
  relatedProblemIds: ["array-find-all-duplicates-in-an-array", "array-top-k-frequent-elements"],
};

const majorityElementII: Problem = {
  ...listing(5, "Majority Element II", "majority-element-ii", "hashing", "medium", LC("majority-element-ii"), ["Amazon", "Adobe", "TCS Digital"], "LeetCode"),
  statementSummary: "Given an integer array of size n, return every element that appears more than floor(n / 3) times. At most two such elements can exist.",
  plainEnglish: "Find the values that occupy more than a third of the array. Because three disjoint groups of size n/3 already fill the array, at most two answers are possible.",
  constraints: ["1 <= nums.length <= 5 * 10^4", "-10^9 <= nums[i] <= 10^9", "Follow-up: O(1) extra space"],
  examples: [
    { input: "nums = [3, 2, 3]", output: "[3]" },
    { input: "nums = [1, 1, 1, 3, 3, 2, 2, 2]", output: "[1, 2]" },
  ],
  recognitionClues: [
    "A threshold of n/3 hints that the answer set is tiny.",
    "The O(1) space follow-up points to the Boyer-Moore voting extension.",
    "Counting is the natural first solution.",
  ],
  interviewerHint: "Boyer-Moore generalises: to find elements above n/k you keep k-1 candidates and cancel a group of k distinct values at a time.",
  beforeYouCode: [
    "Input: up to 5*10^4 values; result order does not matter.",
    "Edge cases: single element, no element above n/3, exactly two answers.",
    "Brute force with a hash map is O(n) time but O(n) space.",
    "Data structure: two candidate slots and two counters.",
    "Invariant: after cancellation, any true majority element still survives as a candidate.",
  ],
  bruteForce: {
    intuition: "Count every value in a hash map and keep the keys whose count exceeds n/3.",
    algorithmSteps: ["Count frequencies in a hash map.", "Iterate the map.", "Collect keys with count > n/3."],
    pseudocode: `freq = {}
for v in nums: freq[v] += 1
return [v for v, c in freq if c > n / 3]`,
    cppCode: `class Solution {
public:
    vector<int> majorityElement(vector<int>& nums) {
        unordered_map<int, int> freq;
        for (int v : nums) ++freq[v];
        vector<int> res;
        for (auto& [val, cnt] : freq)
            if (cnt > (int)nums.size() / 3) res.push_back(val);
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<Integer> majorityElement(int[] nums) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int v : nums) freq.merge(v, 1, Integer::sum);
        List<Integer> res = new ArrayList<>();
        for (Map.Entry<Integer, Integer> e : freq.entrySet())
            if (e.getValue() > nums.length / 3) res.add(e.getKey());
        return res;
    }
}`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n) — this is what the follow-up asks you to remove.",
    whyItFails: "It is fast enough, but fails the explicit O(1) space follow-up that interviewers use to separate candidates.",
  },
  optimal: {
    intuition:
      "Extended Boyer-Moore voting: maintain two candidates with counters. A new value either matches a candidate (increment), fills an empty slot, or cancels one unit from both counters. Finally verify both candidates with a second pass.",
    algorithmSteps: [
      "Initialise cand1, cand2 with distinct sentinel values and count1 = count2 = 0.",
      "For each v: if v equals cand1 or cand2, increment that counter.",
      "Else if a counter is zero, take that slot for v with count 1.",
      "Else decrement both counters.",
      "Second pass: count actual occurrences of cand1 and cand2 and keep those above n/3.",
    ],
    pseudocode: `c1 = c2 = None; n1 = n2 = 0
for v in nums:
    if v == c1: n1 += 1
    elif v == c2: n2 += 1
    elif n1 == 0: c1, n1 = v, 1
    elif n2 == 0: c2, n2 = v, 1
    else: n1 -= 1; n2 -= 1
verify c1 and c2 with a counting pass`,
    cppCode: `class Solution {
public:
    vector<int> majorityElement(vector<int>& nums) {
        long long c1 = LLONG_MIN, c2 = LLONG_MAX;   // sentinels that cannot appear
        int n1 = 0, n2 = 0;
        for (int v : nums) {
            if (v == c1) ++n1;
            else if (v == c2) ++n2;
            else if (n1 == 0) { c1 = v; n1 = 1; }
            else if (n2 == 0) { c2 = v; n2 = 1; }
            else { --n1; --n2; }                    // cancel three distinct values
        }
        n1 = n2 = 0;
        for (int v : nums) {                        // verification pass
            if (v == c1) ++n1;
            else if (v == c2) ++n2;
        }
        vector<int> res;
        int limit = nums.size() / 3;
        if (n1 > limit) res.push_back((int)c1);
        if (n2 > limit) res.push_back((int)c2);
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<Integer> majorityElement(int[] nums) {
        long c1 = Long.MIN_VALUE, c2 = Long.MAX_VALUE;
        int n1 = 0, n2 = 0;
        for (int v : nums) {
            if (v == c1) n1++;
            else if (v == c2) n2++;
            else if (n1 == 0) { c1 = v; n1 = 1; }
            else if (n2 == 0) { c2 = v; n2 = 1; }
            else { n1--; n2--; }
        }
        n1 = 0; n2 = 0;
        for (int v : nums) {
            if (v == c1) n1++;
            else if (v == c2) n2++;
        }
        List<Integer> res = new ArrayList<>();
        int limit = nums.length / 3;
        if (n1 > limit) res.add((int) c1);
        if (n2 > limit) res.add((int) c2);
        return res;
    }
}`,
    explanation: [
      "The sentinels are long values outside the int range so a real input can never accidentally match an empty slot.",
      "Checking equality with the candidates before checking for empty slots prevents storing the same value twice.",
      "The verification pass is mandatory: voting only guarantees that true majorities survive, not that survivors are majorities.",
    ],
    timeComplexity: "O(n) — two linear passes.",
    spaceComplexity: "O(1)",
    edgeCases: ["array of length 1 or 2", "no value above n/3", "two valid answers"],
    correctnessIdea: "Each cancellation removes three distinct values. An element with more than n/3 occurrences cannot be fully cancelled, so it must remain a candidate.",
  },
  dryRun: {
    input: "nums = [1, 1, 1, 3, 3, 2, 2, 2]",
    rows: [
      { step: 1, pointers: "v = 1,1,1", value: "1", state: "c1 = 1, n1 = 3", answer: "-", explanation: "First candidate builds up." },
      { step: 2, pointers: "v = 3,3", value: "3", state: "c2 = 3, n2 = 2", answer: "-", explanation: "Second slot filled." },
      { step: 3, pointers: "v = 2", value: "2", state: "cancel -> n1 = 2, n2 = 1", answer: "-", explanation: "Three distinct values cancel." },
      { step: 4, pointers: "v = 2,2", value: "2", state: "n2 = 0 -> c2 = 2, n2 = 1 then n2 = 2", answer: "-", explanation: "2 takes the freed slot." },
      { step: 5, pointers: "verify", value: "-", state: "count(1) = 3, count(2) = 3, limit = 2", answer: "[1, 2]", explanation: "Both exceed n/3." },
    ],
  },
  commonMistakes: [
    "Skipping the verification pass and returning unverified candidates.",
    "Checking the empty-slot condition before the equality condition, which can store one value in both slots.",
    "Using 0 as the sentinel when 0 may appear in the input.",
    "Comparing with >= n/3 instead of > n/3.",
  ],
  interviewFollowUps: [
    "Generalise to all elements appearing more than n/k times. (Keep k-1 candidates.)",
    "What if the array is a stream and you get only one pass? (Voting gives candidates but verification needs a second pass or approximation.)",
    "Can you return the counts along with the elements?",
  ],
  relatedProblemIds: ["array-top-k-frequent-elements", "array-find-all-duplicates-in-an-array"],
};

const topKFrequentElements: Problem = {
  ...listing(6, "Top K Frequent Elements", "top-k-frequent-elements", "hashing", "medium", LC("top-k-frequent-elements"), ["Amazon", "Microsoft", "Flipkart", "Swiggy"], "LeetCode", ["heap"]),
  statementSummary: "Given an integer array and an integer k, return the k most frequent elements in any order.",
  plainEnglish: "Count how often each value occurs, then report the k values with the highest counts.",
  constraints: ["1 <= nums.length <= 10^5", "k is between 1 and the number of distinct values", "The answer is guaranteed unique"],
  examples: [
    { input: "nums = [1, 1, 1, 2, 2, 3], k = 2", output: "[1, 2]" },
    { input: "nums = [1], k = 1", output: "[1]" },
  ],
  recognitionClues: ["\"top k\" with counts", "Sorting all counts is more work than needed", "A size-k heap or bucket sort finishes faster"],
  interviewerHint: "Counts are bounded by n, so you can bucket distinct values by frequency and read the buckets from the back — O(n) with no heap at all.",
  beforeYouCode: [
    "Input: up to 10^5 values, k <= number of distinct values.",
    "Edge cases: k equals the number of distinct values, all values identical.",
    "Brute force: count then sort all distinct values, O(d log d).",
    "Data structure: hash map for counts, plus buckets or a min-heap of size k.",
    "Invariant (heap version): the heap always holds the k most frequent values seen so far.",
  ],
  bruteForce: {
    intuition: "Count frequencies, dump the pairs into a list, sort by count descending and take the first k.",
    algorithmSteps: ["Build the frequency map.", "Copy entries into a list.", "Sort by count descending.", "Return the first k keys."],
    pseudocode: `freq = count(nums)
pairs = sorted(freq.items(), by count desc)
return first k keys of pairs`,
    cppCode: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        unordered_map<int, int> freq;
        for (int v : nums) ++freq[v];
        vector<pair<int,int>> pairs(freq.begin(), freq.end());
        sort(pairs.begin(), pairs.end(),
             [](auto& a, auto& b) { return a.second > b.second; });
        vector<int> res;
        for (int i = 0; i < k; ++i) res.push_back(pairs[i].first);
        return res;
    }
};`,
    javaCode: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> freq = new HashMap<>();
        for (int v : nums) freq.merge(v, 1, Integer::sum);
        List<Integer> keys = new ArrayList<>(freq.keySet());
        keys.sort((a, b) -> freq.get(b) - freq.get(a));
        int[] res = new int[k];
        for (int i = 0; i < k; i++) res[i] = keys.get(i);
        return res;
    }
}`,
    timeComplexity: "O(n + d log d) where d is the number of distinct values.",
    spaceComplexity: "O(d)",
    whyItFails: "Sorting every distinct value is wasted work when k is small; interviewers usually ask for better than O(d log d).",
  },
  optimal: {
    intuition:
      "A value can appear at most n times, so create n + 1 buckets indexed by frequency and drop each value into its bucket. Reading buckets from the highest index gives the answer in linear time.",
    algorithmSteps: [
      "Count frequencies in a hash map.",
      "Create buckets[0..n]; push value v into buckets[freq[v]].",
      "Walk buckets from index n down to 1.",
      "Collect values until k of them are gathered.",
    ],
    pseudocode: `freq = count(nums)
buckets = array of n+1 empty lists
for v, c in freq: buckets[c].append(v)
res = []
for c from n down to 1:
    for v in buckets[c]:
        res.append(v)
        if len(res) == k: return res`,
    cppCode: `class Solution {
public:
    vector<int> topKFrequent(vector<int>& nums, int k) {
        int n = nums.size();
        unordered_map<int, int> freq;
        for (int v : nums) ++freq[v];
        vector<vector<int>> buckets(n + 1);            // index = frequency
        for (auto& [val, cnt] : freq) buckets[cnt].push_back(val);
        vector<int> res;
        for (int c = n; c >= 1 && (int)res.size() < k; --c)
            for (int val : buckets[c]) {
                res.push_back(val);
                if ((int)res.size() == k) break;       // stop as soon as k are collected
            }
        return res;
    }
};`,
    javaCode: `class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        int n = nums.length;
        Map<Integer, Integer> freq = new HashMap<>();
        for (int v : nums) freq.merge(v, 1, Integer::sum);
        List<Integer>[] buckets = new List[n + 1];
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            int c = e.getValue();
            if (buckets[c] == null) buckets[c] = new ArrayList<>();
            buckets[c].add(e.getKey());
        }
        int[] res = new int[k];
        int idx = 0;
        for (int c = n; c >= 1 && idx < k; c--) {
            if (buckets[c] == null) continue;
            for (int val : buckets[c]) {
                res[idx++] = val;
                if (idx == k) break;
            }
        }
        return res;
    }
}`,
    explanation: [
      "buckets has n + 1 slots because a frequency can be anything from 1 to n.",
      "Iterating downwards visits the highest frequencies first, so the first k values collected are correct.",
      "A size-k min-heap is the alternative answer: O(d log k) time, O(k) space — mention it as a trade-off.",
    ],
    timeComplexity: "O(n) — counting plus a single bucket sweep.",
    spaceComplexity: "O(n)",
    edgeCases: ["k equals the number of distinct values", "all values the same", "single element"],
    correctnessIdea: "Bucket index equals frequency, so scanning from the largest index enumerates values in non-increasing frequency order.",
  },
  dryRun: {
    input: "nums = [1, 1, 1, 2, 2, 3], k = 2",
    rows: [
      { step: 1, pointers: "count", value: "-", state: "freq = {1:3, 2:2, 3:1}", answer: "[]", explanation: "Frequencies collected." },
      { step: 2, pointers: "bucket", value: "-", state: "buckets[3] = [1], buckets[2] = [2], buckets[1] = [3]", answer: "[]", explanation: "Values indexed by frequency." },
      { step: 3, pointers: "c = 3", value: "1", state: "res = [1]", answer: "[1]", explanation: "Highest frequency first." },
      { step: 4, pointers: "c = 2", value: "2", state: "res = [1, 2]", answer: "[1, 2]", explanation: "k reached, stop." },
    ],
  },
  commonMistakes: [
    "Sizing the bucket array as n instead of n + 1 and indexing out of bounds.",
    "Using a max-heap of all elements when a size-k min-heap or buckets suffice.",
    "Forgetting to stop once k values are collected.",
  ],
  interviewFollowUps: [
    "Can you do it with O(k) extra space? (Size-k min-heap.)",
    "What if the data arrives as a stream and k queries come continuously?",
    "How would you break ties deterministically, for example by smaller value first?",
  ],
  relatedProblemIds: ["array-kth-largest-element-in-an-array", "array-majority-element-ii"],
};

const findAllDuplicates: Problem = {
  ...listing(7, "Find All Duplicates in an Array", "find-all-duplicates-in-an-array", "hashing", "medium", LC("find-all-duplicates-in-an-array"), ["Amazon", "Zoho", "Cognizant"], "LeetCode", ["cyclic-sort"]),
  statementSummary: "You are given an array of n integers where every value lies in the range 1..n and each value appears once or twice. Return all values that appear twice, in O(n) time and O(1) extra space.",
  plainEnglish: "Every number is a valid index (after subtracting one). Use the array itself as your hash table by flipping signs to remember which values you have already seen.",
  constraints: ["n == nums.length", "1 <= n <= 10^5", "1 <= nums[i] <= n", "Each element appears once or twice"],
  examples: [
    { input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]", output: "[2, 3]" },
    { input: "nums = [1, 1, 2]", output: "[1]" },
  ],
  recognitionClues: ["Values are bounded by n — index-as-hash is available.", "O(1) extra space is demanded.", "Every element maps to a unique slot."],
  interviewerHint: "Mark the slot abs(v) - 1 as negative. If it is already negative, abs(v) is a duplicate.",
  beforeYouCode: [
    "Input: n up to 10^5, values guaranteed in 1..n.",
    "Edge cases: no duplicates at all, every value duplicated.",
    "Brute force with a hash set is O(n) time but O(n) space.",
    "Data structure: the input array itself, using sign as a visited flag.",
    "Invariant: nums[i] < 0 means the value i + 1 has been seen at least once.",
  ],
  bruteForce: {
    intuition: "Track seen values in a hash set; if a value is inserted twice, it is a duplicate.",
    algorithmSteps: ["Create an empty hash set.", "For each value, try to insert it.", "If it was already present, add it to the result."],
    pseudocode: `seen = set(); res = []
for v in nums:
    if v in seen: res.append(v)
    else: seen.add(v)
return res`,
    cppCode: `class Solution {
public:
    vector<int> findDuplicates(vector<int>& nums) {
        unordered_set<int> seen;
        vector<int> res;
        for (int v : nums) {
            if (!seen.insert(v).second) res.push_back(v);  // insert fails -> duplicate
        }
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<Integer> findDuplicates(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        List<Integer> res = new ArrayList<>();
        for (int v : nums) {
            if (!seen.add(v)) res.add(v);
        }
        return res;
    }
}`,
    timeComplexity: "O(n)",
    spaceComplexity: "O(n) — exactly what the follow-up forbids.",
    whyItFails: "The time is fine, but the extra hash set breaks the O(1) space requirement.",
  },
  optimal: {
    intuition:
      "Because values are in 1..n, the value v can point to index v - 1. Walk the array and negate nums[abs(v) - 1]. Finding an already negative slot proves abs(v) appeared before.",
    algorithmSteps: [
      "For each element, compute idx = abs(nums[i]) - 1.",
      "If nums[idx] is negative, record abs(nums[i]) as a duplicate.",
      "Otherwise negate nums[idx] to mark it visited.",
      "Optionally restore signs before returning.",
    ],
    pseudocode: `res = []
for i in 0..n-1:
    idx = abs(nums[i]) - 1
    if nums[idx] < 0: res.append(idx + 1)
    else: nums[idx] = -nums[idx]
return res`,
    cppCode: `class Solution {
public:
    vector<int> findDuplicates(vector<int>& nums) {
        vector<int> res;
        for (int i = 0; i < (int)nums.size(); ++i) {
            int idx = abs(nums[i]) - 1;      // value -> slot it owns
            if (nums[idx] < 0) res.push_back(idx + 1);  // slot already marked
            else nums[idx] = -nums[idx];     // mark the slot as visited
        }
        for (int& v : nums) v = abs(v);      // restore the input (good practice)
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<Integer> findDuplicates(int[] nums) {
        List<Integer> res = new ArrayList<>();
        for (int i = 0; i < nums.length; i++) {
            int idx = Math.abs(nums[i]) - 1;
            if (nums[idx] < 0) res.add(idx + 1);
            else nums[idx] = -nums[idx];
        }
        for (int i = 0; i < nums.length; i++) nums[i] = Math.abs(nums[i]);
        return res;
    }
}`,
    explanation: [
      "abs() is essential when reading nums[i] because an earlier step may already have flipped its sign.",
      "The result uses idx + 1, which is the original value, not the stored (possibly negative) content.",
      "Restoring signs keeps the function side-effect free, which interviewers appreciate.",
    ],
    timeComplexity: "O(n) — a single pass plus an optional restore pass.",
    spaceComplexity: "O(1) ignoring the output list.",
    edgeCases: ["no duplicates", "n = 1", "the duplicate is the last element"],
    correctnessIdea: "Each value owns a distinct slot; the second visit to a slot happens exactly on the second occurrence of the value.",
  },
  dryRun: {
    input: "nums = [4, 3, 2, 7, 8, 2, 3, 1]",
    rows: [
      { step: 1, pointers: "i = 0", value: "4", state: "idx = 3 -> nums[3] = -7", answer: "[]", explanation: "Mark slot for value 4." },
      { step: 2, pointers: "i = 1", value: "3", state: "idx = 2 -> nums[2] = -2", answer: "[]", explanation: "Mark slot for value 3." },
      { step: 3, pointers: "i = 5", value: "2", state: "idx = 1, nums[1] already -3", answer: "[2]", explanation: "Slot already marked -> duplicate." },
      { step: 4, pointers: "i = 6", value: "|-3| = 3", state: "idx = 2, nums[2] already negative", answer: "[2, 3]", explanation: "Second duplicate found." },
    ],
  },
  commonMistakes: [
    "Reading nums[i] without abs() after signs have been flipped.",
    "Pushing nums[i] instead of idx + 1 into the result.",
    "Marking nums[i] instead of nums[idx].",
    "Assuming values start from 0 and forgetting the -1 offset.",
  ],
  interviewFollowUps: [
    "What if a value could appear more than twice?",
    "Can you find the missing numbers with the same trick?",
    "How would you solve it if the array were read-only? (Cycle detection or binary search on value range.)",
  ],
  relatedProblemIds: ["array-find-the-duplicate-number", "array-longest-consecutive-sequence"],
};

const threeSum: Problem = {
  ...listing(10, "3Sum", "3sum", "two-pointers", "medium", LC("3sum"), ["Amazon", "Microsoft", "Adobe", "Flipkart"], "LeetCode"),
  statementSummary: "Given an integer array, return all unique triplets [a, b, c] whose sum is zero. The solution set must not contain duplicate triplets.",
  plainEnglish: "Find every group of three different positions whose values add to zero, and report each distinct value-combination only once.",
  constraints: ["3 <= nums.length <= 3000", "-10^5 <= nums[i] <= 10^5"],
  examples: [
    { input: "nums = [-1, 0, 1, 2, -1, -4]", output: "[[-1, -1, 2], [-1, 0, 1]]" },
    { input: "nums = [0, 1, 1]", output: "[]" },
  ],
  recognitionClues: ["Fixed target sum over a combination.", "Order of elements does not matter, so sorting is free.", "After sorting, a fixed first element reduces the problem to Two Sum on a sorted array."],
  interviewerHint: "Sort first. Fix i, then use two pointers from both ends of the remaining range and skip duplicates aggressively.",
  beforeYouCode: [
    "Input: up to 3000 numbers, so O(n^2) is comfortable and O(n^3) is not.",
    "Edge cases: fewer than three elements, many duplicates, all zeros.",
    "Brute force: three nested loops plus a set for dedupe.",
    "Data structure: sorted array plus two pointers.",
    "Invariant: for a fixed i, left and right always bracket the remaining candidate range.",
  ],
  bruteForce: {
    intuition: "Try every triple of indices and store sorted triplets in a set to eliminate duplicates.",
    algorithmSteps: ["Sort the array to make triplet keys canonical.", "Three nested loops i < j < k.", "If the sum is zero, insert the triplet into a set.", "Return the set contents."],
    pseudocode: `sort(nums); res = set()
for i < j < k:
    if nums[i] + nums[j] + nums[k] == 0:
        res.add((nums[i], nums[j], nums[k]))
return list(res)`,
    cppCode: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        set<vector<int>> uniq;
        int n = nums.size();
        for (int i = 0; i < n - 2; ++i)
            for (int j = i + 1; j < n - 1; ++j)
                for (int k = j + 1; k < n; ++k)
                    if (nums[i] + nums[j] + nums[k] == 0)
                        uniq.insert({nums[i], nums[j], nums[k]});
        return vector<vector<int>>(uniq.begin(), uniq.end());
    }
};`,
    javaCode: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        Set<List<Integer>> uniq = new HashSet<>();
        int n = nums.length;
        for (int i = 0; i < n - 2; i++)
            for (int j = i + 1; j < n - 1; j++)
                for (int k = j + 1; k < n; k++)
                    if (nums[i] + nums[j] + nums[k] == 0)
                        uniq.add(List.of(nums[i], nums[j], nums[k]));
        return new ArrayList<>(uniq);
    }
}`,
    timeComplexity: "O(n^3) plus set insertions.",
    spaceComplexity: "O(number of triplets)",
    whyItFails: "With n = 3000 the triple loop is roughly 4.5 * 10^9 iterations — far beyond any time limit.",
  },
  optimal: {
    intuition:
      "Sort the array. Fix the smallest element at index i, then look for two numbers in the suffix that sum to -nums[i]. On sorted data, two pointers converge in linear time, and duplicates can be skipped by simple comparisons.",
    algorithmSteps: [
      "Sort the array.",
      "For i from 0 to n-3: skip if nums[i] equals nums[i-1]; break if nums[i] > 0.",
      "Set left = i + 1, right = n - 1.",
      "While left < right compute the sum; if it is zero record the triplet and move both pointers past duplicates.",
      "If the sum is smaller than zero move left forward, otherwise move right backward.",
    ],
    pseudocode: `sort(nums)
for i in 0..n-3:
    if i > 0 and nums[i] == nums[i-1]: continue
    l, r = i+1, n-1
    while l < r:
        s = nums[i] + nums[l] + nums[r]
        if s == 0:
            record triplet
            l += 1; r -= 1
            while l < r and nums[l] == nums[l-1]: l += 1
            while l < r and nums[r] == nums[r+1]: r -= 1
        elif s < 0: l += 1
        else: r -= 1`,
    cppCode: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i + 2 < n; ++i) {
            if (nums[i] > 0) break;                       // smallest is positive -> no zero sum
            if (i > 0 && nums[i] == nums[i - 1]) continue; // skip duplicate first element
            int l = i + 1, r = n - 1;
            while (l < r) {
                long long s = (long long)nums[i] + nums[l] + nums[r];
                if (s == 0) {
                    res.push_back({nums[i], nums[l], nums[r]});
                    ++l; --r;
                    while (l < r && nums[l] == nums[l - 1]) ++l;   // skip duplicate second
                    while (l < r && nums[r] == nums[r + 1]) --r;   // skip duplicate third
                } else if (s < 0) ++l;                     // need a bigger sum
                else --r;                                  // need a smaller sum
            }
        }
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        int n = nums.length;
        for (int i = 0; i + 2 < n; i++) {
            if (nums[i] > 0) break;
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                long s = (long) nums[i] + nums[l] + nums[r];
                if (s == 0) {
                    res.add(List.of(nums[i], nums[l], nums[r]));
                    l++; r--;
                    while (l < r && nums[l] == nums[l - 1]) l++;
                    while (l < r && nums[r] == nums[r + 1]) r--;
                } else if (s < 0) l++;
                else r--;
            }
        }
        return res;
    }
}`,
    explanation: [
      "Sorting makes the two-pointer movement meaningful: moving left increases the sum, moving right decreases it.",
      "Duplicate skipping is done in three places — for i, for l after a hit, and for r after a hit.",
      "The long cast prevents overflow even though the given constraints are small; it is a good habit for 4Sum.",
    ],
    timeComplexity: "O(n^2) — an O(n) two-pointer sweep for each i, after an O(n log n) sort.",
    spaceComplexity: "O(1) extra, ignoring the output and the sort.",
    edgeCases: ["all zeros -> single triplet", "no valid triplet", "many repeated values"],
    correctnessIdea: "For a fixed i the two-pointer scan examines every possible pair sum in sorted order without skipping a valid pair, because each move only discards pairs that cannot reach the target.",
  },
  dryRun: {
    input: "nums = [-4, -1, -1, 0, 1, 2] (after sorting)",
    rows: [
      { step: 1, pointers: "i = 0 (-4), l = 1, r = 5", value: "-4 + -1 + 2 = -3", state: "sum < 0", answer: "[]", explanation: "Move left forward." },
      { step: 2, pointers: "i = 0, l = 3, r = 5", value: "-4 + 0 + 2 = -2", state: "sum < 0", answer: "[]", explanation: "Still too small; pointers converge, no triplet." },
      { step: 3, pointers: "i = 1 (-1), l = 2, r = 5", value: "-1 + -1 + 2 = 0", state: "hit", answer: "[[-1,-1,2]]", explanation: "Record and move both pointers." },
      { step: 4, pointers: "i = 1, l = 3, r = 4", value: "-1 + 0 + 1 = 0", state: "hit", answer: "[[-1,-1,2],[-1,0,1]]", explanation: "Second triplet found." },
      { step: 5, pointers: "i = 2 (-1)", value: "-", state: "duplicate of previous i", answer: "unchanged", explanation: "Skipped to avoid duplicate triplets." },
    ],
  },
  commonMistakes: [
    "Skipping duplicates only for i and producing repeated triplets.",
    "Moving only one pointer after a hit, which re-reports the same triplet.",
    "Forgetting to sort before applying two pointers.",
    "Using a set of triplets as the primary dedupe strategy, which adds an unnecessary log factor.",
  ],
  interviewFollowUps: [
    "How would you extend this to 4Sum? (One more outer loop, same two-pointer core.)",
    "What if you needed the count of triplets rather than the list?",
    "How would you handle a target other than zero?",
    "Can you solve it without sorting? (Hash-based, but dedupe becomes painful.)",
  ],
  relatedProblemIds: ["array-3sum-closest", "array-4sum", "array-container-with-most-water"],
};

const threeSumClosest: Problem = {
  ...listing(11, "3Sum Closest", "3sum-closest", "two-pointers", "medium", LC("3sum-closest"), ["Amazon", "Adobe", "Paytm"], "LeetCode"),
  statementSummary: "Given an integer array and a target, return the sum of the three integers whose total is closest to the target. Exactly one such answer exists.",
  plainEnglish: "Same shape as 3Sum, but instead of hitting zero exactly you must get as near the target as possible.",
  constraints: ["3 <= nums.length <= 500", "-1000 <= nums[i] <= 1000", "-10^4 <= target <= 10^4"],
  examples: [
    { input: "nums = [-1, 2, 1, -4], target = 1", output: "2", reasoning: "(-1) + 2 + 1 = 2 is closest to 1." },
    { input: "nums = [0, 0, 0], target = 1", output: "0" },
  ],
  recognitionClues: ["\"Closest to target\" instead of an exact match.", "Sorting plus two pointers again applies.", "Track the best difference seen so far."],
  interviewerHint: "Keep the same two-pointer sweep but, instead of only checking for equality, update the best answer on every sum.",
  beforeYouCode: [
    "Input: at most 500 numbers, so even O(n^2) is very comfortable.",
    "Edge cases: exact hit (return immediately), all equal values, negative target.",
    "Brute force O(n^3) is 1.25*10^8 — risky but sometimes accepted.",
    "Data structure: sorted array, two pointers, one best-so-far variable.",
    "Invariant: best always holds the closest sum discovered so far.",
  ],
  bruteForce: {
    intuition: "Evaluate all triples and keep the sum with the smallest absolute difference from the target.",
    algorithmSteps: ["Initialise best with the first triple's sum.", "Loop over all i < j < k.", "Update best when |sum - target| improves."],
    pseudocode: `best = nums[0] + nums[1] + nums[2]
for i < j < k:
    s = nums[i] + nums[j] + nums[k]
    if abs(s - target) < abs(best - target): best = s
return best`,
    cppCode: `class Solution {
public:
    int threeSumClosest(vector<int>& nums, int target) {
        int n = nums.size();
        int best = nums[0] + nums[1] + nums[2];
        for (int i = 0; i < n - 2; ++i)
            for (int j = i + 1; j < n - 1; ++j)
                for (int k = j + 1; k < n; ++k) {
                    int s = nums[i] + nums[j] + nums[k];
                    if (abs(s - target) < abs(best - target)) best = s;
                }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int threeSumClosest(int[] nums, int target) {
        int n = nums.length;
        int best = nums[0] + nums[1] + nums[2];
        for (int i = 0; i < n - 2; i++)
            for (int j = i + 1; j < n - 1; j++)
                for (int k = j + 1; k < n; k++) {
                    int s = nums[i] + nums[j] + nums[k];
                    if (Math.abs(s - target) < Math.abs(best - target)) best = s;
                }
        return best;
    }
}`,
    timeComplexity: "O(n^3)",
    spaceComplexity: "O(1)",
    whyItFails: "It scales badly; the same reasoning with sorting removes an entire loop for free.",
  },
  optimal: {
    intuition:
      "Sort, fix the first index, and sweep two pointers. The sorted order tells you exactly which pointer to move: if the current sum is below the target you need a bigger value, so move left forward.",
    algorithmSteps: [
      "Sort the array and initialise best with the first three values.",
      "For each i, set l = i + 1, r = n - 1.",
      "Compute the sum; update best when it is closer to the target.",
      "Return immediately when the sum equals the target.",
      "Move l forward when the sum is too small, otherwise move r backward.",
    ],
    pseudocode: `sort(nums)
best = nums[0] + nums[1] + nums[2]
for i in 0..n-3:
    l, r = i+1, n-1
    while l < r:
        s = nums[i] + nums[l] + nums[r]
        if abs(s - target) < abs(best - target): best = s
        if s == target: return s
        if s < target: l += 1
        else: r -= 1
return best`,
    cppCode: `class Solution {
public:
    int threeSumClosest(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        int n = nums.size();
        int best = nums[0] + nums[1] + nums[2];
        for (int i = 0; i + 2 < n; ++i) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;   // same first value gives same sums
            int l = i + 1, r = n - 1;
            while (l < r) {
                int s = nums[i] + nums[l] + nums[r];
                if (abs(s - target) < abs(best - target)) best = s;
                if (s == target) return s;                   // cannot get closer than exact
                if (s < target) ++l;                         // need a larger sum
                else --r;                                    // need a smaller sum
            }
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int threeSumClosest(int[] nums, int target) {
        Arrays.sort(nums);
        int n = nums.length;
        int best = nums[0] + nums[1] + nums[2];
        for (int i = 0; i + 2 < n; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            int l = i + 1, r = n - 1;
            while (l < r) {
                int s = nums[i] + nums[l] + nums[r];
                if (Math.abs(s - target) < Math.abs(best - target)) best = s;
                if (s == target) return s;
                if (s < target) l++;
                else r--;
            }
        }
        return best;
    }
}`,
    explanation: [
      "best is seeded with a real triple sum, never with 0 or INT_MAX, so the comparison is always meaningful.",
      "Returning early on an exact hit is a small but valid optimisation.",
      "Skipping duplicate i values is safe here because identical first values generate identical sweeps.",
    ],
    timeComplexity: "O(n^2) after an O(n log n) sort.",
    spaceComplexity: "O(1) extra.",
    edgeCases: ["exactly three elements", "all equal values", "target far outside the achievable range"],
    correctnessIdea: "For each fixed i, the two-pointer sweep visits a monotone path through the pair sums that includes the closest pair sum for that i.",
  },
  dryRun: {
    input: "nums = [-4, -1, 1, 2] (sorted), target = 1",
    rows: [
      { step: 1, pointers: "i = 0 (-4), l = 1, r = 3", value: "-4 + -1 + 2 = -3", state: "|−3−1| = 4", answer: "best = -3", explanation: "First candidate." },
      { step: 2, pointers: "i = 0, l = 2, r = 3", value: "-4 + 1 + 2 = -1", state: "|−1−1| = 2", answer: "best = -1", explanation: "Closer, update." },
      { step: 3, pointers: "i = 1 (-1), l = 2, r = 3", value: "-1 + 1 + 2 = 2", state: "|2−1| = 1", answer: "best = 2", explanation: "Closest so far." },
      { step: 4, pointers: "done", value: "-", state: "no better sum", answer: "2", explanation: "Return the best." },
    ],
  },
  commonMistakes: [
    "Initialising best to 0 or INT_MAX and returning an unreachable sum.",
    "Comparing raw sums instead of absolute differences.",
    "Forgetting to sort before the two-pointer sweep.",
    "Integer overflow when the constraints are larger — use long there.",
  ],
  interviewFollowUps: [
    "What if there could be ties and you must return the smaller sum?",
    "How would you adapt this to 4Sum Closest?",
    "Can you report the actual triplet rather than the sum?",
  ],
  relatedProblemIds: ["array-3sum", "array-4sum"],
};

const fourSum: Problem = {
  ...listing(12, "4Sum", "4sum", "two-pointers", "medium", LC("4sum"), ["Amazon", "Adobe", "Microsoft"], "LeetCode"),
  statementSummary: "Given an integer array and a target, return all unique quadruplets whose sum equals the target.",
  plainEnglish: "The same recipe as 3Sum with one extra outer loop: fix two values, then use two pointers on the remaining sorted range.",
  constraints: ["1 <= nums.length <= 200", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
  examples: [
    { input: "nums = [1, 0, -1, 0, -2, 2], target = 0", output: "[[-2,-1,1,2], [-2,0,0,2], [-1,0,0,1]]" },
    { input: "nums = [2, 2, 2, 2, 2], target = 8", output: "[[2,2,2,2]]" },
  ],
  recognitionClues: ["k-Sum family with a fixed k.", "Values up to 10^9 mean the four-way sum can overflow 32-bit integers.", "Unique combinations are required, so duplicate skipping matters."],
  interviewerHint: "Generalise: kSum reduces to (k-1)Sum by fixing one element, until you reach 2Sum solved with two pointers.",
  beforeYouCode: [
    "Input: at most 200 numbers, so O(n^3) is fine.",
    "Edge cases: fewer than four elements, repeated values, huge magnitudes.",
    "Brute force is four nested loops, O(n^4).",
    "Data structure: sorted array plus two pointers.",
    "Invariant: i < j < l < r at all times, and duplicates are skipped at each level.",
  ],
  bruteForce: {
    intuition: "Try every quadruple of indices and store sorted quadruplets in a set.",
    algorithmSteps: ["Sort the array.", "Four nested loops.", "Insert matching quadruplets into a set.", "Return the set contents."],
    pseudocode: `sort(nums); res = set()
for i < j < k < l:
    if sum == target: res.add((nums[i], nums[j], nums[k], nums[l]))
return list(res)`,
    cppCode: `class Solution {
public:
    vector<vector<int>> fourSum(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        set<vector<int>> uniq;
        int n = nums.size();
        for (int i = 0; i < n; ++i)
          for (int j = i + 1; j < n; ++j)
            for (int k = j + 1; k < n; ++k)
              for (int l = k + 1; l < n; ++l) {
                long long s = (long long)nums[i] + nums[j] + nums[k] + nums[l];
                if (s == target) uniq.insert({nums[i], nums[j], nums[k], nums[l]});
              }
        return vector<vector<int>>(uniq.begin(), uniq.end());
    }
};`,
    javaCode: `class Solution {
    public List<List<Integer>> fourSum(int[] nums, int target) {
        Arrays.sort(nums);
        Set<List<Integer>> uniq = new LinkedHashSet<>();
        int n = nums.length;
        for (int i = 0; i < n; i++)
          for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
              for (int l = k + 1; l < n; l++) {
                long s = (long) nums[i] + nums[j] + nums[k] + nums[l];
                if (s == target) uniq.add(List.of(nums[i], nums[j], nums[k], nums[l]));
              }
        return new ArrayList<>(uniq);
    }
}`,
    timeComplexity: "O(n^4)",
    spaceComplexity: "O(number of quadruplets)",
    whyItFails: "Even at n = 200 this is 1.6 * 10^9 iterations, which will not finish in time.",
  },
  optimal: {
    intuition:
      "Sort the array, fix the first two values with nested loops, and let two pointers find the remaining pair. Skip duplicate values at every level so each distinct quadruplet is produced once.",
    algorithmSteps: [
      "Sort the array.",
      "Loop i, skipping duplicates.",
      "Loop j from i + 1, skipping duplicates.",
      "Two pointers l = j + 1 and r = n - 1.",
      "Compare the 64-bit sum with the target and move pointers accordingly, skipping duplicates after a hit.",
    ],
    pseudocode: `sort(nums)
for i in 0..n-4:
    skip duplicate nums[i]
    for j in i+1..n-3:
        skip duplicate nums[j]
        l, r = j+1, n-1
        while l < r:
            s = nums[i] + nums[j] + nums[l] + nums[r]   // 64-bit
            if s == target: record; move l, r past duplicates
            elif s < target: l += 1
            else: r -= 1`,
    cppCode: `class Solution {
public:
    vector<vector<int>> fourSum(vector<int>& nums, int target) {
        sort(nums.begin(), nums.end());
        vector<vector<int>> res;
        int n = nums.size();
        for (int i = 0; i + 3 < n; ++i) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            for (int j = i + 1; j + 2 < n; ++j) {
                if (j > i + 1 && nums[j] == nums[j - 1]) continue;
                int l = j + 1, r = n - 1;
                while (l < r) {
                    long long s = (long long)nums[i] + nums[j] + nums[l] + nums[r];
                    if (s == target) {
                        res.push_back({nums[i], nums[j], nums[l], nums[r]});
                        ++l; --r;
                        while (l < r && nums[l] == nums[l - 1]) ++l;
                        while (l < r && nums[r] == nums[r + 1]) --r;
                    } else if (s < target) ++l;
                    else --r;
                }
            }
        }
        return res;
    }
};`,
    javaCode: `class Solution {
    public List<List<Integer>> fourSum(int[] nums, int target) {
        Arrays.sort(nums);
        List<List<Integer>> res = new ArrayList<>();
        int n = nums.length;
        for (int i = 0; i + 3 < n; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            for (int j = i + 1; j + 2 < n; j++) {
                if (j > i + 1 && nums[j] == nums[j - 1]) continue;
                int l = j + 1, r = n - 1;
                while (l < r) {
                    long s = (long) nums[i] + nums[j] + nums[l] + nums[r];
                    if (s == target) {
                        res.add(List.of(nums[i], nums[j], nums[l], nums[r]));
                        l++; r--;
                        while (l < r && nums[l] == nums[l - 1]) l++;
                        while (l < r && nums[r] == nums[r + 1]) r--;
                    } else if (s < target) l++;
                    else r--;
                }
            }
        }
        return res;
    }
}`,
    explanation: [
      "long long in C++ and long in Java are mandatory here: four values of 10^9 overflow a 32-bit int.",
      "The j duplicate check uses j > i + 1 so the first j of every i is always processed.",
      "The structure generalises to kSum by recursing until two pointers apply.",
    ],
    timeComplexity: "O(n^3)",
    spaceComplexity: "O(1) extra, ignoring output and sorting.",
    edgeCases: ["array shorter than four elements", "all identical values", "target unreachable"],
    correctnessIdea: "Fixing i and j turns the problem into 2Sum on a sorted suffix, which two pointers solve exhaustively; duplicate skipping removes repeated value combinations only.",
  },
  dryRun: {
    input: "nums = [-2, -1, 0, 0, 1, 2] (sorted), target = 0",
    rows: [
      { step: 1, pointers: "i = 0 (-2), j = 1 (-1), l = 2, r = 5", value: "-2 -1 + 0 + 2 = -1", state: "sum < 0", answer: "[]", explanation: "Move left forward." },
      { step: 2, pointers: "i = 0, j = 1, l = 4, r = 5", value: "-2 -1 + 1 + 2 = 0", state: "hit", answer: "[[-2,-1,1,2]]", explanation: "Record quadruplet." },
      { step: 3, pointers: "i = 0, j = 2 (0), l = 3, r = 5", value: "-2 + 0 + 0 + 2 = 0", state: "hit", answer: "+[-2,0,0,2]", explanation: "Second quadruplet." },
      { step: 4, pointers: "i = 1 (-1), j = 2, l = 3, r = 5", value: "-1 + 0 + 0 + 1 = 0", state: "hit", answer: "+[-1,0,0,1]", explanation: "Third quadruplet." },
    ],
  },
  commonMistakes: [
    "Summing in 32-bit and overflowing with large values.",
    "Using j > i instead of j > i + 1 in the duplicate check, which skips valid quadruplets.",
    "Forgetting to advance both pointers past duplicates after a hit.",
    "Not sorting before the sweep.",
  ],
  interviewFollowUps: [
    "Write a generic kSum function using recursion.",
    "How would you count quadruplets without listing them?",
    "What if the input contained duplicates that must be treated as distinct positions?",
  ],
  relatedProblemIds: ["array-3sum", "array-3sum-closest"],
};

const containerWithMostWater: Problem = {
  ...listing(13, "Container With Most Water", "container-with-most-water", "two-pointers", "medium", LC("container-with-most-water"), ["Amazon", "Google", "Zoho"], "LeetCode"),
  statementSummary: "Given heights of vertical lines on the x-axis, choose two lines that, with the x-axis, hold the maximum amount of water. Return that maximum area.",
  plainEnglish: "Area between two lines i and j is (j - i) multiplied by the shorter of the two heights. Find the largest such area.",
  constraints: ["2 <= height.length <= 10^5", "0 <= height[i] <= 10^4"],
  examples: [
    { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49", reasoning: "Lines at index 1 and 8: width 7, height min(8,7) = 7." },
    { input: "height = [1, 1]", output: "1" },
  ],
  recognitionClues: ["Maximise a value over a pair of indices.", "Width shrinks as pointers move inwards, so height must grow to compensate.", "No sorting allowed — positions matter."],
  interviewerHint: "Start at the widest pair. Moving the taller line inwards can never help, so always move the shorter one.",
  beforeYouCode: [
    "Input: up to 10^5 heights, zeros allowed.",
    "Edge cases: exactly two lines, all equal heights, zeros at the ends.",
    "Brute force O(n^2) is 10^10 operations — too slow.",
    "Data structure: two pointers only.",
    "Invariant: best holds the largest area among all pairs already discarded or examined.",
  ],
  bruteForce: {
    intuition: "Evaluate the area for every pair of lines and keep the maximum.",
    algorithmSteps: ["Loop i from 0 to n-1.", "Loop j from i+1 to n-1.", "area = (j - i) * min(height[i], height[j]).", "Track the maximum."],
    pseudocode: `best = 0
for i in 0..n-1:
    for j in i+1..n-1:
        best = max(best, (j - i) * min(h[i], h[j]))
return best`,
    cppCode: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int n = height.size(), best = 0;
        for (int i = 0; i < n; ++i)
            for (int j = i + 1; j < n; ++j)
                best = max(best, (j - i) * min(height[i], height[j]));
        return best;
    }
};`,
    javaCode: `class Solution {
    public int maxArea(int[] height) {
        int n = height.length, best = 0;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                best = Math.max(best, (j - i) * Math.min(height[i], height[j]));
        return best;
    }
}`,
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)",
    whyItFails: "At n = 10^5 the pair loop performs about 5 * 10^9 iterations and times out everywhere.",
  },
  optimal: {
    intuition:
      "Begin with the widest container (first and last line). The area is limited by the shorter line, so moving the taller line inwards only reduces width without any chance of increasing the limiting height. Therefore always move the shorter line.",
    algorithmSteps: [
      "Set l = 0, r = n - 1, best = 0.",
      "While l < r compute area = (r - l) * min(height[l], height[r]) and update best.",
      "Move the pointer at the shorter line inwards.",
      "Return best.",
    ],
    pseudocode: `l, r, best = 0, n-1, 0
while l < r:
    best = max(best, (r - l) * min(h[l], h[r]))
    if h[l] < h[r]: l += 1
    else: r -= 1
return best`,
    cppCode: `class Solution {
public:
    int maxArea(vector<int>& height) {
        int l = 0, r = height.size() - 1, best = 0;
        while (l < r) {
            int h = min(height[l], height[r]);      // the shorter line caps the water
            best = max(best, (r - l) * h);
            if (height[l] < height[r]) ++l;         // discard the shorter line
            else --r;
        }
        return best;
    }
};`,
    javaCode: `class Solution {
    public int maxArea(int[] height) {
        int l = 0, r = height.length - 1, best = 0;
        while (l < r) {
            int h = Math.min(height[l], height[r]);
            best = Math.max(best, (r - l) * h);
            if (height[l] < height[r]) l++;
            else r--;
        }
        return best;
    }
}`,
    explanation: [
      "Each iteration discards exactly one line, so the loop runs n - 1 times.",
      "When both heights are equal, moving either pointer is safe — the code moves r by default.",
    ],
    timeComplexity: "O(n) — a single pass.",
    spaceComplexity: "O(1)",
    edgeCases: ["two lines only", "all heights equal", "zero heights"],
    correctnessIdea:
      "Exchange argument: for the shorter line, every remaining pair using it has smaller width and the same height cap, so its best area is already recorded. Discarding it loses no optimum.",
  },
  dryRun: {
    input: "height = [1, 8, 6, 2, 5, 4, 8, 3, 7]",
    rows: [
      { step: 1, pointers: "l = 0, r = 8", value: "min(1,7) = 1, width 8", state: "area = 8", answer: "8", explanation: "Left line is shorter, move l." },
      { step: 2, pointers: "l = 1, r = 8", value: "min(8,7) = 7, width 7", state: "area = 49", answer: "49", explanation: "New best; right line is shorter, move r." },
      { step: 3, pointers: "l = 1, r = 7", value: "min(8,3) = 3, width 6", state: "area = 18", answer: "49", explanation: "No improvement, move r." },
      { step: 4, pointers: "l = 1, r = 6", value: "min(8,8) = 8, width 5", state: "area = 40", answer: "49", explanation: "Still below the best; loop continues to convergence." },
    ],
  },
  commonMistakes: [
    "Moving the taller pointer, which can skip the optimal pair.",
    "Using max instead of min for the water height.",
    "Off-by-one in the width, using r - l + 1 instead of r - l.",
    "Trying to sort the heights, which destroys the positions that define the width.",
  ],
  interviewFollowUps: [
    "How is this different from Trapping Rain Water? (Here only two lines matter; there every bar traps water.)",
    "Can you also return the indices of the best pair?",
    "What changes if the lines have widths of their own?",
  ],
  relatedProblemIds: ["array-3sum", "array-sort-colors"],
};

/* ------------------------------------------------------------------ *
 * Listing-only records for the rest of the Array Sheet
 * ------------------------------------------------------------------ */

const rest: Problem[] = [
  // Two Pointers
  listing(14, "Sort Colors", "sort-colors", "two-pointers", "medium", LC("sort-colors"), ["Microsoft", "Amazon", "TCS Digital"]),
  listing(15, "Remove Duplicates from Sorted Array II", "remove-duplicates-from-sorted-array-ii", "two-pointers", "medium", LC("remove-duplicates-from-sorted-array-ii"), ["Adobe", "Infosys"]),
  // Sliding Window
  listing(18, "Maximum Sum Subarray of Size K", "maximum-sum-subarray-of-size-k", "sliding-window", "medium", "https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1", ["TCS", "Wipro", "Cognizant"], "GeeksforGeeks"),
  listing(19, "Maximum Points You Can Obtain from Cards", "maximum-points-you-can-obtain-from-cards", "sliding-window", "medium", LC("maximum-points-you-can-obtain-from-cards"), ["Amazon", "Google"]),
  listing(20, "Minimum Size Subarray Sum", "minimum-size-subarray-sum", "sliding-window", "medium", LC("minimum-size-subarray-sum"), ["Amazon", "Flipkart"]),
  listing(21, "Subarray Product Less Than K", "subarray-product-less-than-k", "sliding-window", "medium", LC("subarray-product-less-than-k"), ["Amazon", "Adobe"]),
  listing(22, "Fruit Into Baskets", "fruit-into-baskets", "sliding-window", "medium", LC("fruit-into-baskets"), ["Google", "Swiggy"]),
  listing(23, "Binary Subarrays With Sum", "binary-subarrays-with-sum", "sliding-window", "medium", LC("binary-subarrays-with-sum"), ["Amazon"], "LeetCode", ["prefix-sum"]),
  listing(24, "Count Number of Nice Subarrays", "count-number-of-nice-subarrays", "sliding-window", "medium", LC("count-number-of-nice-subarrays"), ["Amazon", "Paytm"]),
  // Prefix Sum
  listing(28, "Continuous Subarray Sum", "continuous-subarray-sum", "prefix-sum", "medium", LC("continuous-subarray-sum"), ["Facebook", "Amazon"]),
  listing(29, "Subarray Sums Divisible by K", "subarray-sums-divisible-by-k", "prefix-sum", "medium", LC("subarray-sums-divisible-by-k"), ["Amazon", "Adobe"]),
  listing(32, "Maximum Size Subarray Sum Equals K", "maximum-size-subarray-sum-equals-k", "prefix-sum", "medium", LC("maximum-size-subarray-sum-equals-k"), ["Amazon", "Flipkart"]),
  listing(33, "Range Sum Query 2D - Immutable", "range-sum-query-2d-immutable", "prefix-sum", "medium", LC("range-sum-query-2d-immutable"), ["Microsoft", "Amazon"]),
  // Kadane
  listing(35, "Maximum Subarray", "maximum-subarray", "kadane", "medium", LC("maximum-subarray"), ["Amazon", "Microsoft", "TCS", "Infosys"]),
  listing(36, "Maximum Product Subarray", "maximum-product-subarray", "kadane", "medium", LC("maximum-product-subarray"), ["Amazon", "Flipkart"]),
  listing(37, "Maximum Sum Circular Subarray", "maximum-sum-circular-subarray", "kadane", "medium", LC("maximum-sum-circular-subarray"), ["Amazon", "Google"]),
  listing(38, "K Concatenation Maximum Sum", "k-concatenation-maximum-sum", "kadane", "medium", LC("k-concatenation-maximum-sum"), ["Amazon"]),
  // Binary Search
  listing(39, "Search in Rotated Sorted Array", "search-in-rotated-sorted-array", "binary-search", "medium", LC("search-in-rotated-sorted-array"), ["Amazon", "Microsoft", "Adobe"]),
  listing(40, "Find Minimum in Rotated Sorted Array", "find-minimum-in-rotated-sorted-array", "binary-search", "medium", LC("find-minimum-in-rotated-sorted-array"), ["Amazon", "Google"]),
  listing(41, "Find Peak Element", "find-peak-element", "binary-search", "medium", LC("find-peak-element"), ["Google", "Microsoft"]),
  listing(42, "Search a 2D Matrix II", "search-a-2d-matrix-ii", "binary-search", "medium", LC("search-a-2d-matrix-ii"), ["Amazon", "Adobe"]),
  listing(43, "Koko Eating Bananas", "koko-eating-bananas", "binary-search", "medium", LC("koko-eating-bananas"), ["Amazon", "Google", "Flipkart"]),
  listing(44, "Capacity To Ship Packages Within D Days", "capacity-to-ship-packages-within-d-days", "binary-search", "medium", LC("capacity-to-ship-packages-within-d-days"), ["Amazon", "Swiggy"]),
  listing(45, "Find the Smallest Divisor Given a Threshold", "find-the-smallest-divisor-given-a-threshold", "binary-search", "medium", LC("find-the-smallest-divisor-given-a-threshold"), ["Amazon"]),
  listing(46, "Minimum Number of Days to Make m Bouquets", "minimum-number-of-days-to-make-m-bouquets", "binary-search", "medium", LC("minimum-number-of-days-to-make-m-bouquets"), ["Google", "Amazon"]),
  // Monotonic Stack
  listing(49, "Next Greater Element II", "next-greater-element-ii", "monotonic-stack", "medium", LC("next-greater-element-ii"), ["Amazon", "Flipkart"]),
  listing(50, "Daily Temperatures", "daily-temperatures", "monotonic-stack", "medium", LC("daily-temperatures"), ["Amazon", "Google"]),
  listing(51, "Online Stock Span", "online-stock-span", "monotonic-stack", "medium", LC("online-stock-span"), ["Amazon", "Paytm"]),
  listing(54, "Sum of Subarray Minimums", "sum-of-subarray-minimums", "monotonic-stack", "medium", LC("sum-of-subarray-minimums"), ["Amazon", "Google"]),
  // Heap
  listing(55, "Kth Largest Element in an Array", "kth-largest-element-in-an-array", "heap", "medium", LC("kth-largest-element-in-an-array"), ["Amazon", "Microsoft", "Flipkart"]),
  listing(57, "K Closest Points to Origin", "k-closest-points-to-origin", "heap", "medium", LC("k-closest-points-to-origin"), ["Amazon", "Google"]),
  listing(58, "Sort an Array", "sort-an-array", "heap", "medium", LC("sort-an-array"), ["Microsoft", "Zoho"]),
  // Intervals
  listing(61, "Merge Intervals", "merge-intervals", "intervals", "medium", LC("merge-intervals"), ["Amazon", "Microsoft", "Google"]),
  listing(62, "Insert Interval", "insert-interval", "intervals", "medium", LC("insert-interval"), ["Amazon", "Adobe"]),
  listing(63, "Non-overlapping Intervals", "non-overlapping-intervals", "intervals", "medium", LC("non-overlapping-intervals"), ["Amazon", "Flipkart"]),
  listing(64, "Meeting Rooms II", "meeting-rooms-ii", "intervals", "medium", LC("meeting-rooms-ii"), ["Amazon", "Swiggy"]),
  listing(65, "Minimum Number of Arrows to Burst Balloons", "minimum-number-of-arrows-to-burst-balloons", "intervals", "medium", LC("minimum-number-of-arrows-to-burst-balloons"), ["Amazon"]),
  // Matrix
  listing(66, "Set Matrix Zeroes", "set-matrix-zeroes", "matrix", "medium", LC("set-matrix-zeroes"), ["Amazon", "Microsoft", "TCS Digital"]),
  listing(67, "Rotate Image", "rotate-image", "matrix", "medium", LC("rotate-image"), ["Amazon", "Adobe", "Zoho"]),
  listing(68, "Spiral Matrix", "spiral-matrix", "matrix", "medium", LC("spiral-matrix"), ["Amazon", "Microsoft", "Infosys"]),
  listing(69, "Spiral Matrix II", "spiral-matrix-ii", "matrix", "medium", LC("spiral-matrix-ii"), ["Adobe", "Wipro"]),
  listing(70, "Search a 2D Matrix", "search-a-2d-matrix", "matrix", "medium", LC("search-a-2d-matrix"), ["Amazon", "Accenture"], "LeetCode", ["binary-search"]),
  listing(71, "Word Search", "word-search", "matrix", "medium", LC("word-search"), ["Amazon", "Microsoft"]),
  listing(72, "Number of Islands", "number-of-islands", "matrix", "medium", LC("number-of-islands"), ["Amazon", "Google", "Flipkart"]),
  listing(73, "Game of Life", "game-of-life", "matrix", "medium", LC("game-of-life"), ["Google", "Adobe"]),
  // Cyclic Sort
  listing(76, "Find the Duplicate Number", "find-the-duplicate-number", "cyclic-sort", "medium", LC("find-the-duplicate-number"), ["Amazon", "Microsoft", "Zoho"]),
  // Greedy
  listing(79, "Jump Game", "jump-game", "greedy", "medium", LC("jump-game"), ["Amazon", "Microsoft"]),
  listing(80, "Jump Game II", "jump-game-ii", "greedy", "medium", LC("jump-game-ii"), ["Amazon", "Adobe"]),
  listing(81, "Gas Station", "gas-station", "greedy", "medium", LC("gas-station"), ["Amazon", "Flipkart"]),
  listing(84, "Hand of Straights", "hand-of-straights", "greedy", "medium", LC("hand-of-straights"), ["Google", "Amazon"]),
];

export const ARRAY_PROBLEMS: Problem[] = [
  subarraySumEqualsK,
  contiguousArray,
  longestConsecutiveSequence,
  majorityElementII,
  topKFrequentElements,
  findAllDuplicates,
  threeSum,
  threeSumClosest,
  fourSum,
  containerWithMostWater,
  ...rest,
].sort((a, b) => a.number - b.number);
