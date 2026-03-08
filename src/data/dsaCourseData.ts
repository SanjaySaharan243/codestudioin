import { Course, Module, Topic, QuizQuestion, Resource } from "./courseData";

const createTopic = (
  id: number,
  title: string,
  difficulty: "Easy" | "Medium" | "Hard",
  readTime: number,
  content: string,
  resources: Resource[],
  quiz: QuizQuestion[]
): Topic => ({ id, title, difficulty, readTime, content, resources, quiz });

export const dsaCourse: Course = {
  id: "dsa",
  title: "DSA (Data Structures & Algorithms)",
  category: "DSA",
  categoryColor: "amber",
  stats: ["18 Modules", "160+ Topics", "18 Quizzes", "400+ Problems"],
  syllabusLink: "https://docs.google.com/document/d/1bMJdIGb4oXgQm6VloMSfWvbr1Ww4a-3w/edit",
  modules: [
    {
      id: 1,
      title: "Arrays & Strings",
      emoji: "📊",
      topics: [
        createTopic(101, "Two Pointer Technique", "Easy", 12,
`## Two Pointer Technique

The **Two Pointer Technique** is a powerful algorithmic pattern that uses two pointers to iterate through data structures, typically arrays or linked lists, to solve problems efficiently.

### Why Use Two Pointers?

Instead of using nested loops (O(n²)), two pointers can often solve problems in **O(n)** time by moving pointers towards each other or in the same direction based on conditions.

### Common Patterns

**1. Opposite Direction (Converging)**
- Start one pointer at beginning, one at end
- Move towards each other based on conditions
- Perfect for: sorted arrays, palindrome checks

**2. Same Direction (Sliding Window variant)**
- Both pointers start at beginning
- Fast pointer explores, slow pointer marks position
- Perfect for: removing duplicates, partitioning

### Classic Example: Two Sum in Sorted Array

\`\`\`java
public int[] twoSumSorted(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left < right) {
        int sum = nums[left] + nums[right];
        
        if (sum == target) {
            return new int[]{left, right};
        } else if (sum < target) {
            left++;  // Need larger sum
        } else {
            right--; // Need smaller sum
        }
    }
    return new int[]{-1, -1};
}
\`\`\`

### Time & Space Complexity

| Problem Type | Time | Space |
|-------------|------|-------|
| Two Sum (sorted) | O(n) | O(1) |
| Remove Duplicates | O(n) | O(1) |
| Container With Water | O(n) | O(1) |
| 3Sum | O(n²) | O(1) |

### When to Use Two Pointers

- Array is **sorted** or can be sorted
- Need to find **pairs** with certain conditions
- In-place **array manipulation** required
- **Palindrome** or **symmetry** problems

### Common Mistakes to Avoid

- Forgetting to handle **equal elements**
- Not considering **negative numbers** in sum problems
- Off-by-one errors when moving pointers
- Not handling **edge cases** (empty array, single element)

---

**Pro Tip:** Before applying two pointers, ask yourself: "Can sorting help?" Many two-pointer problems require sorted input.`,
          [
            { label: "Two Pointer - NeetCode Video", url: "https://www.youtube.com/watch?v=cQ1Oz4ckceM", type: "video" },
            { label: "Two Pointer Patterns - Article", url: "https://www.geeksforgeeks.org/two-pointers-technique/", type: "article" },
            { label: "LeetCode: Two Sum II", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", type: "practice" },
          ],
          [
            {
              q: "What is the main advantage of the two pointer technique?",
              options: ["Uses less memory", "Reduces time complexity from O(n²) to O(n)", "Works only on sorted arrays", "Easier to implement than loops"],
              answer: 1,
              explanation: "The two pointer technique primarily helps reduce time complexity from O(n²) nested loops to O(n) single pass."
            },
            {
              q: "In the converging two pointer pattern, how do pointers move?",
              options: ["Both move left to right", "Both move right to left", "One from start, one from end, moving towards each other", "Randomly based on data"],
              answer: 2,
              explanation: "In converging pattern, one pointer starts at the beginning and one at the end, and they move towards each other until they meet."
            },
            {
              q: "Which problem is NOT typically solved using two pointers?",
              options: ["Two Sum in sorted array", "Valid Palindrome", "Binary Search", "Container With Most Water"],
              answer: 2,
              explanation: "Binary Search uses a different approach (divide and conquer) rather than the two pointer technique."
            }
          ]
        ),
        createTopic(102, "Sliding Window", "Medium", 15,
`## Sliding Window Technique

The **Sliding Window** technique is used to perform operations on a specific window of elements in an array or string. It's particularly useful for problems involving **contiguous subarrays** or **substrings**.

### Core Concept

Instead of recalculating from scratch for each window position, we **slide** the window by removing the leftmost element and adding the rightmost element.

### Types of Sliding Windows

**1. Fixed Size Window**
- Window size is predetermined
- Slide by adding one element and removing one
- Example: Maximum sum of k consecutive elements

**2. Variable Size Window**
- Window expands and contracts based on conditions
- Example: Smallest subarray with sum ≥ target

### Fixed Window Example: Max Sum of K Elements

\`\`\`java
public int maxSumOfKElements(int[] nums, int k) {
    int n = nums.length;
    if (n < k) return -1;
    
    // Calculate sum of first window
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += nums[i];
    }
    
    int maxSum = windowSum;
    
    // Slide the window
    for (int i = k; i < n; i++) {
        windowSum += nums[i] - nums[i - k]; // Add new, remove old
        maxSum = Math.max(maxSum, windowSum);
    }
    
    return maxSum;
}
\`\`\`

### Variable Window: Smallest Subarray with Sum ≥ Target

\`\`\`java
public int minSubArrayLen(int target, int[] nums) {
    int left = 0, sum = 0;
    int minLen = Integer.MAX_VALUE;
    
    for (int right = 0; right < nums.length; right++) {
        sum += nums[right];
        
        while (sum >= target) {
            minLen = Math.min(minLen, right - left + 1);
            sum -= nums[left];
            left++;
        }
    }
    
    return minLen == Integer.MAX_VALUE ? 0 : minLen;
}
\`\`\`

### Sliding Window with HashMap: Longest Substring Without Repeating Characters

\`\`\`java
public int lengthOfLongestSubstring(String s) {
    Map<Character, Integer> lastSeen = new HashMap<>();
    int maxLen = 0, left = 0;
    
    for (int right = 0; right < s.length(); right++) {
        char c = s.charAt(right);
        
        if (lastSeen.containsKey(c) && lastSeen.get(c) >= left) {
            left = lastSeen.get(c) + 1;
        }
        
        lastSeen.put(c, right);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}
\`\`\`

### Key Patterns

| Pattern | Use Case | Time |
|---------|----------|------|
| Fixed Window | K consecutive elements | O(n) |
| Variable Window | Min/max subarray with condition | O(n) |
| Window + HashMap | Distinct elements, frequency | O(n) |
| Window + Deque | Min/max in sliding window | O(n) |

### When to Use Sliding Window

- Problem involves **contiguous subarray/substring**
- Need to find **min/max/count** of something
- Keywords: "consecutive", "subarray", "substring", "window"

---

**Practice Problems:** Start with fixed window, then move to variable window with HashMap.`,
          [
            { label: "Sliding Window - NeetCode", url: "https://www.youtube.com/watch?v=GcW4mgmgSbw", type: "video" },
            { label: "Sliding Window Patterns", url: "https://www.geeksforgeeks.org/window-sliding-technique/", type: "article" },
            { label: "LeetCode: Longest Substring", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", type: "practice" },
          ],
          [
            {
              q: "What makes sliding window more efficient than brute force?",
              options: ["Uses recursion", "Reuses previous computation instead of recalculating", "Works only on small arrays", "Requires sorted input"],
              answer: 1,
              explanation: "Sliding window reuses the previous window's computation by only updating the changed elements (adding new, removing old)."
            },
            {
              q: "When would you use a variable-size sliding window?",
              options: ["Finding max sum of exactly k elements", "Finding smallest subarray with sum ≥ target", "Sorting an array", "Binary search"],
              answer: 1,
              explanation: "Variable-size windows expand and contract based on conditions, perfect for finding minimum/maximum subarrays meeting certain criteria."
            }
          ]
        ),
        createTopic(103, "Prefix Sum", "Easy", 10,
`## Prefix Sum

**Prefix Sum** (also called Cumulative Sum) is a technique to precompute cumulative sums, enabling O(1) range sum queries after O(n) preprocessing.

### Core Idea

Build an array where each element stores the sum of all previous elements:

\`\`\`
Original:  [1, 2, 3, 4, 5]
Prefix:    [0, 1, 3, 6, 10, 15]
           ^-- we add a 0 at start for convenience
\`\`\`

### Range Sum Query

To get sum of elements from index i to j:
\`\`\`
sum(i, j) = prefix[j + 1] - prefix[i]
\`\`\`

### Implementation

\`\`\`java
public class PrefixSum {
    private int[] prefix;
    
    public PrefixSum(int[] nums) {
        prefix = new int[nums.length + 1];
        for (int i = 0; i < nums.length; i++) {
            prefix[i + 1] = prefix[i] + nums[i];
        }
    }
    
    // Get sum from index i to j (inclusive)
    public int rangeSum(int i, int j) {
        return prefix[j + 1] - prefix[i];
    }
}
\`\`\`

### 2D Prefix Sum (Matrix)

For matrix range sum queries:

\`\`\`java
public int[][] build2DPrefix(int[][] matrix) {
    int m = matrix.length, n = matrix[0].length;
    int[][] prefix = new int[m + 1][n + 1];
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            prefix[i][j] = matrix[i-1][j-1] 
                         + prefix[i-1][j] 
                         + prefix[i][j-1] 
                         - prefix[i-1][j-1];
        }
    }
    return prefix;
}
\`\`\`

### Common Applications

- **Range Sum Queries**: Get sum of any subarray in O(1)
- **Subarray Sum Equals K**: Count subarrays with given sum
- **Equilibrium Index**: Find index where left sum = right sum
- **Product Array Except Self**: Similar concept with products

### Subarray Sum Equals K

\`\`\`java
public int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> prefixCount = new HashMap<>();
    prefixCount.put(0, 1);
    
    int sum = 0, count = 0;
    for (int num : nums) {
        sum += num;
        // If (sum - k) exists, we found valid subarray(s)
        count += prefixCount.getOrDefault(sum - k, 0);
        prefixCount.merge(sum, 1, Integer::sum);
    }
    return count;
}
\`\`\`

### Complexity

| Operation | Time | Space |
|-----------|------|-------|
| Build prefix array | O(n) | O(n) |
| Range sum query | O(1) | - |
| 2D prefix build | O(m×n) | O(m×n) |

---

**Key Insight:** Think of prefix sum whenever you see "subarray sum" or "range query" in a problem.`,
          [
            { label: "Prefix Sum Explained", url: "https://www.youtube.com/watch?v=7pJo_rM0z_s", type: "video" },
            { label: "Prefix Sum Article", url: "https://www.geeksforgeeks.org/prefix-sum-array-implementation-applications-competitive-programming/", type: "article" },
            { label: "LeetCode: Subarray Sum Equals K", url: "https://leetcode.com/problems/subarray-sum-equals-k/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of a range sum query using prefix sum?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
              answer: 2,
              explanation: "After O(n) preprocessing, each range sum query takes O(1) time using the formula: prefix[j+1] - prefix[i]."
            },
            {
              q: "Why do we add a 0 at the beginning of the prefix sum array?",
              options: ["To save memory", "To handle edge cases when query starts at index 0", "It's not necessary", "For sorting purposes"],
              answer: 1,
              explanation: "Adding 0 at the start allows the same formula to work for all ranges, including those starting at index 0."
            }
          ]
        ),
        createTopic(104, "Kadane's Algorithm", "Medium", 12,
`## Kadane's Algorithm

**Kadane's Algorithm** finds the **maximum sum contiguous subarray** in O(n) time. It's a classic dynamic programming problem.

### Problem Statement

Given an array of integers (can be negative), find the contiguous subarray with the maximum sum.

### Key Insight

At each position, we decide: should we **extend** the current subarray or **start fresh**?

\`\`\`
maxEndingHere = max(arr[i], maxEndingHere + arr[i])
\`\`\`

If adding the current element makes sum worse than just the element itself, start a new subarray.

### Implementation

\`\`\`java
public int maxSubArray(int[] nums) {
    int maxSoFar = nums[0];
    int maxEndingHere = nums[0];
    
    for (int i = 1; i < nums.length; i++) {
        // Extend or start fresh?
        maxEndingHere = Math.max(nums[i], maxEndingHere + nums[i]);
        
        // Update global maximum
        maxSoFar = Math.max(maxSoFar, maxEndingHere);
    }
    
    return maxSoFar;
}
\`\`\`

### Dry Run Example

\`\`\`
Array: [-2, 1, -3, 4, -1, 2, 1, -5, 4]

i=0: maxEndingHere = -2, maxSoFar = -2
i=1: maxEndingHere = max(1, -2+1) = 1, maxSoFar = 1
i=2: maxEndingHere = max(-3, 1-3) = -2, maxSoFar = 1
i=3: maxEndingHere = max(4, -2+4) = 4, maxSoFar = 4
i=4: maxEndingHere = max(-1, 4-1) = 3, maxSoFar = 4
i=5: maxEndingHere = max(2, 3+2) = 5, maxSoFar = 5
i=6: maxEndingHere = max(1, 5+1) = 6, maxSoFar = 6
i=7: maxEndingHere = max(-5, 6-5) = 1, maxSoFar = 6
i=8: maxEndingHere = max(4, 1+4) = 5, maxSoFar = 6

Answer: 6 (subarray [4, -1, 2, 1])
\`\`\`

### Finding the Subarray Indices

\`\`\`java
public int[] maxSubArrayWithIndices(int[] nums) {
    int maxSoFar = nums[0], maxEndingHere = nums[0];
    int start = 0, end = 0, tempStart = 0;
    
    for (int i = 1; i < nums.length; i++) {
        if (nums[i] > maxEndingHere + nums[i]) {
            maxEndingHere = nums[i];
            tempStart = i;  // Start new subarray
        } else {
            maxEndingHere += nums[i];
        }
        
        if (maxEndingHere > maxSoFar) {
            maxSoFar = maxEndingHere;
            start = tempStart;
            end = i;
        }
    }
    
    return new int[]{maxSoFar, start, end};
}
\`\`\`

### Variations

**1. Maximum Product Subarray**
- Track both max and min (negative × negative = positive)

**2. Maximum Circular Subarray**
- Answer is either regular Kadane's result OR total sum - minimum subarray sum

**3. Maximum Sum with No Adjacent Elements**
- Use DP: dp[i] = max(dp[i-1], dp[i-2] + arr[i])

### Complexity

- **Time:** O(n)
- **Space:** O(1)

---

**Interview Tip:** Always ask if array can be empty or have all negative numbers. Handle edge cases!`,
          [
            { label: "Kadane's Algorithm - Back To Back SWE", url: "https://www.youtube.com/watch?v=86CQq3pKSUw", type: "video" },
            { label: "Kadane's Algorithm Explained", url: "https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/", type: "article" },
            { label: "LeetCode: Maximum Subarray", url: "https://leetcode.com/problems/maximum-subarray/", type: "practice" },
          ],
          [
            {
              q: "What decision does Kadane's algorithm make at each step?",
              options: ["Whether to sort the array", "Whether to extend current subarray or start fresh", "Whether to use recursion", "Whether to skip the element"],
              answer: 1,
              explanation: "At each step, Kadane's algorithm decides if it's better to extend the current subarray or start a new one from the current element."
            },
            {
              q: "What is the time complexity of Kadane's Algorithm?",
              options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"],
              answer: 2,
              explanation: "Kadane's algorithm makes a single pass through the array, giving O(n) time complexity."
            }
          ]
        ),
        createTopic(105, "Dutch National Flag", "Medium", 10,
`## Dutch National Flag Algorithm

The **Dutch National Flag** algorithm sorts an array with three distinct values in a single pass using O(1) extra space. Named after the Dutch flag which has three colors.

### Problem: Sort Colors (0, 1, 2)

Given an array with only 0s, 1s, and 2s, sort it in-place.

### Three Pointer Approach

- **low**: boundary for 0s (everything before is 0)
- **mid**: current element being examined
- **high**: boundary for 2s (everything after is 2)

### Algorithm

\`\`\`java
public void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums, low, mid);
            low++;
            mid++;
        } else if (nums[mid] == 1) {
            mid++;
        } else { // nums[mid] == 2
            swap(nums, mid, high);
            high--;
            // Don't increment mid! New element needs checking
        }
    }
}

private void swap(int[] nums, int i, int j) {
    int temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
\`\`\`

### Visual Walkthrough

\`\`\`
Initial: [2, 0, 2, 1, 1, 0]
         L,M              H

Step 1: nums[mid]=2, swap with high
        [0, 0, 2, 1, 1, 2]
         L,M           H

Step 2: nums[mid]=0, swap with low (same position)
        [0, 0, 2, 1, 1, 2]
            L,M        H

Step 3: nums[mid]=0, swap with low
        [0, 0, 2, 1, 1, 2]
               L,M     H

Step 4: nums[mid]=2, swap with high
        [0, 0, 1, 1, 2, 2]
               L,M  H

Step 5: nums[mid]=1, just increment mid
        [0, 0, 1, 1, 2, 2]
               L   M,H

Step 6: nums[mid]=1, just increment mid
        [0, 0, 1, 1, 2, 2]
               L      H,M

mid > high, done!
\`\`\`

### Key Invariants

At any point during the algorithm:
- Elements before \`low\` are all 0s
- Elements from \`low\` to \`mid-1\` are all 1s  
- Elements from \`mid\` to \`high\` are unknown
- Elements after \`high\` are all 2s

### Why Not Increment Mid When Swapping with High?

When we swap with \`high\`, we bring an unknown element to \`mid\`. We need to check this new element before moving forward.

### Applications

- **Sort array with 3 distinct values**
- **Three-way partitioning** in QuickSort
- **Segregate negative and positive** numbers with zeros in middle

### Complexity

- **Time:** O(n) - single pass
- **Space:** O(1) - in-place

---

**Practice:** Try implementing this for segregating negative, zero, and positive numbers.`,
          [
            { label: "Dutch National Flag - Video", url: "https://www.youtube.com/watch?v=oaVa-9wmpns", type: "video" },
            { label: "Sort Colors - GeeksforGeeks", url: "https://www.geeksforgeeks.org/sort-an-array-of-0s-1s-and-2s/", type: "article" },
            { label: "LeetCode: Sort Colors", url: "https://leetcode.com/problems/sort-colors/", type: "practice" },
          ],
          [
            {
              q: "How many pointers does the Dutch National Flag algorithm use?",
              options: ["One", "Two", "Three", "Four"],
              answer: 2,
              explanation: "The algorithm uses three pointers: low (boundary for 0s), mid (current element), and high (boundary for 2s)."
            },
            {
              q: "Why don't we increment mid after swapping with high?",
              options: ["It's a bug in the algorithm", "The new element at mid position is unknown and needs checking", "To save time", "It doesn't matter"],
              answer: 1,
              explanation: "When swapping with high, an unknown element comes to mid position. We need to examine it before moving forward."
            }
          ]
        ),
        createTopic(106, "Array Rotation", "Easy", 8,
`## Array Rotation

Rotating an array means shifting elements left or right by k positions. Elements that fall off one end wrap around to the other end.

### Types of Rotation

**Left Rotation:** [1,2,3,4,5] rotated left by 2 → [3,4,5,1,2]
**Right Rotation:** [1,2,3,4,5] rotated right by 2 → [4,5,1,2,3]

### Method 1: Reversal Algorithm (Best)

Rotate right by k steps:
1. Reverse entire array
2. Reverse first k elements
3. Reverse remaining elements

\`\`\`java
public void rotate(int[] nums, int k) {
    int n = nums.length;
    k = k % n;  // Handle k > n
    
    reverse(nums, 0, n - 1);     // Reverse all
    reverse(nums, 0, k - 1);     // Reverse first k
    reverse(nums, k, n - 1);     // Reverse rest
}

private void reverse(int[] nums, int start, int end) {
    while (start < end) {
        int temp = nums[start];
        nums[start] = nums[end];
        nums[end] = temp;
        start++;
        end--;
    }
}
\`\`\`

### Visual Example

\`\`\`
Rotate [1,2,3,4,5] right by 2:

Step 1: Reverse all    → [5,4,3,2,1]
Step 2: Reverse [0:1]  → [4,5,3,2,1]
Step 3: Reverse [2:4]  → [4,5,1,2,3]

Result: [4,5,1,2,3] ✓
\`\`\`

### Method 2: Cyclic Replacements

Move each element to its final position using cycles.

\`\`\`java
public void rotateCyclic(int[] nums, int k) {
    int n = nums.length;
    k = k % n;
    int count = 0;
    
    for (int start = 0; count < n; start++) {
        int current = start;
        int prev = nums[start];
        
        do {
            int next = (current + k) % n;
            int temp = nums[next];
            nums[next] = prev;
            prev = temp;
            current = next;
            count++;
        } while (start != current);
    }
}
\`\`\`

### Comparison of Methods

| Method | Time | Space | Notes |
|--------|------|-------|-------|
| Extra Array | O(n) | O(n) | Simple but uses space |
| One by One | O(n×k) | O(1) | Too slow for large k |
| Reversal | O(n) | O(1) | Best overall |
| Cyclic | O(n) | O(1) | More complex to understand |

### Left Rotation

For left rotation by k, modify reversal approach:

\`\`\`java
public void rotateLeft(int[] nums, int k) {
    int n = nums.length;
    k = k % n;
    
    reverse(nums, 0, k - 1);     // Reverse first k
    reverse(nums, k, n - 1);     // Reverse rest
    reverse(nums, 0, n - 1);     // Reverse all
}
\`\`\`

---

**Interview Tip:** Always handle the case where k > n by taking k % n.`,
          [
            { label: "Array Rotation - Video", url: "https://www.youtube.com/watch?v=BHr381Guz3Y", type: "video" },
            { label: "Array Rotation Methods", url: "https://www.geeksforgeeks.org/array-rotation/", type: "article" },
            { label: "LeetCode: Rotate Array", url: "https://leetcode.com/problems/rotate-array/", type: "practice" },
          ],
          [
            {
              q: "What is the optimal time and space complexity for array rotation?",
              options: ["O(n) time, O(n) space", "O(n) time, O(1) space", "O(n²) time, O(1) space", "O(log n) time, O(1) space"],
              answer: 1,
              explanation: "The reversal algorithm achieves O(n) time with O(1) space, making it optimal."
            }
          ]
        ),
        createTopic(107, "Matrix Traversal", "Medium", 14,
`## Matrix Traversal Patterns

Matrix traversal involves visiting all elements of a 2D array in a specific order. Common patterns include spiral, diagonal, and snake traversals.

### Spiral Traversal

Visit elements in a clockwise spiral from outside to inside.

\`\`\`java
public List<Integer> spiralOrder(int[][] matrix) {
    List<Integer> result = new ArrayList<>();
    if (matrix.length == 0) return result;
    
    int top = 0, bottom = matrix.length - 1;
    int left = 0, right = matrix[0].length - 1;
    
    while (top <= bottom && left <= right) {
        // Traverse right
        for (int i = left; i <= right; i++)
            result.add(matrix[top][i]);
        top++;
        
        // Traverse down
        for (int i = top; i <= bottom; i++)
            result.add(matrix[i][right]);
        right--;
        
        // Traverse left (if rows remain)
        if (top <= bottom) {
            for (int i = right; i >= left; i--)
                result.add(matrix[bottom][i]);
            bottom--;
        }
        
        // Traverse up (if columns remain)
        if (left <= right) {
            for (int i = bottom; i >= top; i--)
                result.add(matrix[i][left]);
            left++;
        }
    }
    
    return result;
}
\`\`\`

### Diagonal Traversal

\`\`\`java
public int[] findDiagonalOrder(int[][] mat) {
    int m = mat.length, n = mat[0].length;
    int[] result = new int[m * n];
    int row = 0, col = 0, idx = 0;
    boolean goingUp = true;
    
    while (idx < m * n) {
        result[idx++] = mat[row][col];
        
        if (goingUp) {
            if (col == n - 1) { row++; goingUp = false; }
            else if (row == 0) { col++; goingUp = false; }
            else { row--; col++; }
        } else {
            if (row == m - 1) { col++; goingUp = true; }
            else if (col == 0) { row++; goingUp = true; }
            else { row++; col--; }
        }
    }
    
    return result;
}
\`\`\`

### Rotate Matrix 90° Clockwise

\`\`\`java
public void rotate(int[][] matrix) {
    int n = matrix.length;
    
    // Step 1: Transpose
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[j][i];
            matrix[j][i] = temp;
        }
    }
    
    // Step 2: Reverse each row
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n / 2; j++) {
            int temp = matrix[i][j];
            matrix[i][j] = matrix[i][n - 1 - j];
            matrix[i][n - 1 - j] = temp;
        }
    }
}
\`\`\`

### Common Patterns Summary

| Pattern | Use Case |
|---------|----------|
| Spiral | Print matrix in spiral order |
| Diagonal | Zigzag/wave traversal |
| Layer by Layer | Matrix rotation |
| BFS/DFS | Pathfinding, flood fill |

---

**Practice:** Implement anti-clockwise spiral and reverse diagonal traversals.`,
          [
            { label: "Matrix Spiral Traversal", url: "https://www.youtube.com/watch?v=BJnMZNwUk1M", type: "video" },
            { label: "Matrix Traversal Patterns", url: "https://www.geeksforgeeks.org/print-a-given-matrix-in-spiral-form/", type: "article" },
            { label: "LeetCode: Spiral Matrix", url: "https://leetcode.com/problems/spiral-matrix/", type: "practice" },
          ],
          [
            {
              q: "What technique is used to rotate a matrix 90° clockwise in-place?",
              options: ["Just swap rows", "Transpose then reverse rows", "Reverse then transpose", "Use extra space"],
              answer: 1,
              explanation: "To rotate 90° clockwise, first transpose the matrix (swap across diagonal), then reverse each row."
            }
          ]
        ),
        createTopic(108, "String Matching", "Hard", 15,
`## String Matching Algorithms

String matching involves finding occurrences of a pattern string within a text string.

### Naive Approach

\`\`\`java
public List<Integer> naiveSearch(String text, String pattern) {
    List<Integer> result = new ArrayList<>();
    int n = text.length(), m = pattern.length();
    
    for (int i = 0; i <= n - m; i++) {
        int j;
        for (j = 0; j < m; j++) {
            if (text.charAt(i + j) != pattern.charAt(j))
                break;
        }
        if (j == m) result.add(i);
    }
    return result;
}
// Time: O(n * m), Space: O(1)
\`\`\`

### KMP Algorithm

Uses failure function to avoid redundant comparisons.

\`\`\`java
public int[] computeLPS(String pattern) {
    int m = pattern.length();
    int[] lps = new int[m];
    int len = 0, i = 1;
    
    while (i < m) {
        if (pattern.charAt(i) == pattern.charAt(len)) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}

public int KMPSearch(String text, String pattern) {
    int[] lps = computeLPS(pattern);
    int i = 0, j = 0;
    
    while (i < text.length()) {
        if (text.charAt(i) == pattern.charAt(j)) {
            i++; j++;
            if (j == pattern.length()) return i - j;
        } else {
            if (j != 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}
\`\`\`

### Rabin-Karp (Hash-based)

Uses rolling hash for efficient comparison.

\`\`\`java
public int rabinKarp(String text, String pattern) {
    int n = text.length(), m = pattern.length();
    int d = 256, q = 101; // d = alphabet size, q = prime
    
    int h = 1;
    for (int i = 0; i < m - 1; i++)
        h = (h * d) % q;
    
    int p = 0, t = 0; // Hash values
    for (int i = 0; i < m; i++) {
        p = (d * p + pattern.charAt(i)) % q;
        t = (d * t + text.charAt(i)) % q;
    }
    
    for (int i = 0; i <= n - m; i++) {
        if (p == t) {
            // Verify character by character
            if (text.substring(i, i + m).equals(pattern))
                return i;
        }
        
        if (i < n - m) {
            t = (d * (t - text.charAt(i) * h) + text.charAt(i + m)) % q;
            if (t < 0) t += q;
        }
    }
    return -1;
}
\`\`\`

### Comparison

| Algorithm | Average Case | Worst Case | Best For |
|-----------|-------------|------------|----------|
| Naive | O(n×m) | O(n×m) | Short strings |
| KMP | O(n+m) | O(n+m) | Single pattern |
| Rabin-Karp | O(n+m) | O(n×m) | Multiple patterns |
| Z-Algorithm | O(n+m) | O(n+m) | Multiple uses |

---

**Key Takeaway:** KMP is preferred for single pattern matching, Rabin-Karp for multiple patterns.`,
          [
            { label: "KMP Algorithm - Abdul Bari", url: "https://www.youtube.com/watch?v=V5-7GzOfADQ", type: "video" },
            { label: "String Matching Algorithms", url: "https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/", type: "article" },
            { label: "LeetCode: Implement strStr", url: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of KMP algorithm?",
              options: ["O(n²)", "O(n × m)", "O(n + m)", "O(n log m)"],
              answer: 2,
              explanation: "KMP achieves O(n + m) by preprocessing the pattern to create the LPS array, avoiding redundant comparisons."
            }
          ]
        ),
        createTopic(109, "Anagram Check", "Easy", 8,
`## Anagram Check

Two strings are **anagrams** if they contain the same characters with the same frequencies, just in different order.

### Method 1: Sorting

\`\`\`java
public boolean isAnagramSort(String s, String t) {
    if (s.length() != t.length()) return false;
    
    char[] sArr = s.toCharArray();
    char[] tArr = t.toCharArray();
    Arrays.sort(sArr);
    Arrays.sort(tArr);
    
    return Arrays.equals(sArr, tArr);
}
// Time: O(n log n), Space: O(n)
\`\`\`

### Method 2: Frequency Count (Optimal)

\`\`\`java
public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    
    int[] count = new int[26];
    
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    
    for (int c : count) {
        if (c != 0) return false;
    }
    
    return true;
}
// Time: O(n), Space: O(1) - fixed 26 characters
\`\`\`

### Method 3: HashMap (For Unicode)

\`\`\`java
public boolean isAnagramUnicode(String s, String t) {
    if (s.length() != t.length()) return false;
    
    Map<Character, Integer> count = new HashMap<>();
    
    for (char c : s.toCharArray()) {
        count.merge(c, 1, Integer::sum);
    }
    
    for (char c : t.toCharArray()) {
        count.merge(c, -1, Integer::sum);
        if (count.get(c) < 0) return false;
    }
    
    return true;
}
\`\`\`

### Group Anagrams

\`\`\`java
public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> map = new HashMap<>();
    
    for (String s : strs) {
        char[] arr = s.toCharArray();
        Arrays.sort(arr);
        String key = new String(arr);
        
        map.computeIfAbsent(key, k -> new ArrayList<>()).add(s);
    }
    
    return new ArrayList<>(map.values());
}
\`\`\`

### Comparison

| Method | Time | Space | Use Case |
|--------|------|-------|----------|
| Sorting | O(n log n) | O(n) | Simple, short strings |
| Array Count | O(n) | O(1) | Lowercase letters only |
| HashMap | O(n) | O(k) | Unicode characters |

---

**Follow-up:** What if inputs contain spaces or are case-insensitive? Preprocess by removing spaces and converting to lowercase.`,
          [
            { label: "Valid Anagram - Video", url: "https://www.youtube.com/watch?v=9UtInBqnCgA", type: "video" },
            { label: "Anagram Algorithms", url: "https://www.geeksforgeeks.org/check-whether-two-strings-are-anagram-of-each-other/", type: "article" },
            { label: "LeetCode: Valid Anagram", url: "https://leetcode.com/problems/valid-anagram/", type: "practice" },
          ],
          [
            {
              q: "What is the optimal time complexity for checking if two strings are anagrams?",
              options: ["O(n²)", "O(n log n)", "O(n)", "O(1)"],
              answer: 2,
              explanation: "Using frequency counting with an array or hashmap, we can check anagrams in O(n) time with a single pass through each string."
            }
          ]
        ),
      ]
    },
    {
      id: 2,
      title: "Searching & Sorting",
      emoji: "🔍",
      topics: [
        createTopic(201, "Binary Search", "Easy", 12,
`## Binary Search

**Binary Search** is a divide-and-conquer algorithm that finds a target value in a **sorted** array in O(log n) time.

### Basic Implementation

\`\`\`java
public int binarySearch(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;  // Avoid overflow
        
        if (nums[mid] == target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;  // Not found
}
\`\`\`

### Lower Bound (First Occurrence)

Find the first index where target could be inserted.

\`\`\`java
public int lowerBound(int[] nums, int target) {
    int left = 0, right = nums.length;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}
\`\`\`

### Upper Bound (After Last Occurrence)

\`\`\`java
public int upperBound(int[] nums, int target) {
    int left = 0, right = nums.length;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] <= target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}
\`\`\`

### Binary Search on Answer

Used when searching for an optimal value (min/max) that satisfies a condition.

\`\`\`java
// Find minimum capacity to ship packages in D days
public int shipWithinDays(int[] weights, int days) {
    int left = Arrays.stream(weights).max().getAsInt();
    int right = Arrays.stream(weights).sum();
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (canShip(weights, days, mid)) {
            right = mid;
        } else {
            left = mid + 1;
        }
    }
    
    return left;
}

private boolean canShip(int[] weights, int days, int capacity) {
    int daysNeeded = 1, currentLoad = 0;
    for (int w : weights) {
        if (currentLoad + w > capacity) {
            daysNeeded++;
            currentLoad = 0;
        }
        currentLoad += w;
    }
    return daysNeeded <= days;
}
\`\`\`

### Common Variations

| Variant | Key Difference |
|---------|----------------|
| Standard | Find exact match |
| Lower Bound | First position >= target |
| Upper Bound | First position > target |
| Rotated Array | Handle rotation point |
| On Answer | Search in value space |

### Pitfalls to Avoid

- **Integer overflow:** Use \`mid = left + (right - left) / 2\`
- **Infinite loop:** Ensure search space shrinks each iteration
- **Off-by-one:** Be careful with left < right vs left <= right

---

**Template:** Master the lower bound template—most variations can be derived from it.`,
          [
            { label: "Binary Search - NeetCode", url: "https://www.youtube.com/watch?v=s4DPM8ct1pI", type: "video" },
            { label: "Binary Search Tutorial", url: "https://www.geeksforgeeks.org/binary-search/", type: "article" },
            { label: "LeetCode: Binary Search", url: "https://leetcode.com/problems/binary-search/", type: "practice" },
          ],
          [
            {
              q: "Why do we use 'mid = left + (right - left) / 2' instead of '(left + right) / 2'?",
              options: ["It's faster", "To avoid integer overflow", "It gives a different result", "There's no difference"],
              answer: 1,
              explanation: "When left and right are large, their sum can exceed Integer.MAX_VALUE causing overflow. The alternative formula avoids this."
            },
            {
              q: "What is the time complexity of binary search?",
              options: ["O(n)", "O(n²)", "O(log n)", "O(n log n)"],
              answer: 2,
              explanation: "Binary search halves the search space with each iteration, resulting in O(log n) time complexity."
            }
          ]
        ),
        createTopic(202, "Merge Sort", "Medium", 15,
`## Merge Sort

**Merge Sort** is a stable, divide-and-conquer sorting algorithm with guaranteed O(n log n) time complexity.

### Algorithm

1. **Divide:** Split array into two halves
2. **Conquer:** Recursively sort each half
3. **Merge:** Combine sorted halves into single sorted array

### Implementation

\`\`\`java
public void mergeSort(int[] arr, int left, int right) {
    if (left < right) {
        int mid = left + (right - left) / 2;
        
        // Sort first and second halves
        mergeSort(arr, left, mid);
        mergeSort(arr, mid + 1, right);
        
        // Merge sorted halves
        merge(arr, left, mid, right);
    }
}

private void merge(int[] arr, int left, int mid, int right) {
    // Create temp arrays
    int n1 = mid - left + 1;
    int n2 = right - mid;
    int[] L = new int[n1];
    int[] R = new int[n2];
    
    // Copy data
    for (int i = 0; i < n1; i++) L[i] = arr[left + i];
    for (int j = 0; j < n2; j++) R[j] = arr[mid + 1 + j];
    
    // Merge back
    int i = 0, j = 0, k = left;
    while (i < n1 && j < n2) {
        if (L[i] <= R[j]) {
            arr[k++] = L[i++];
        } else {
            arr[k++] = R[j++];
        }
    }
    
    // Copy remaining elements
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];
}
\`\`\`

### Complexity Analysis

- **Time:** O(n log n) - always, regardless of input
- **Space:** O(n) - for temporary arrays
- **Stable:** Yes - equal elements maintain relative order

### Applications

- **External Sorting:** Sorting large files that don't fit in memory
- **Linked Lists:** Natural fit, can be done in O(1) space
- **Count Inversions:** Modified merge sort counts pairs where i < j but arr[i] > arr[j]

### Count Inversions

\`\`\`java
public int countInversions(int[] arr, int left, int right) {
    int count = 0;
    if (left < right) {
        int mid = left + (right - left) / 2;
        count += countInversions(arr, left, mid);
        count += countInversions(arr, mid + 1, right);
        count += mergeAndCount(arr, left, mid, right);
    }
    return count;
}
\`\`\`

### Merge Sort vs Quick Sort

| Aspect | Merge Sort | Quick Sort |
|--------|------------|------------|
| Worst Case | O(n log n) | O(n²) |
| Space | O(n) | O(log n) |
| Stable | Yes | No |
| Cache | Less friendly | More friendly |

---

**When to Use:** When stability matters or worst-case guarantee is needed.`,
          [
            { label: "Merge Sort - Abdul Bari", url: "https://www.youtube.com/watch?v=mB5HXBb_HY8", type: "video" },
            { label: "Merge Sort Tutorial", url: "https://www.geeksforgeeks.org/merge-sort/", type: "article" },
            { label: "LeetCode: Sort an Array", url: "https://leetcode.com/problems/sort-an-array/", type: "practice" },
          ],
          [
            {
              q: "What is the space complexity of merge sort?",
              options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
              answer: 2,
              explanation: "Merge sort requires O(n) extra space for the temporary arrays used during merging."
            },
            {
              q: "Is merge sort a stable sorting algorithm?",
              options: ["Yes", "No", "Only for integers", "Depends on implementation"],
              answer: 0,
              explanation: "Merge sort is stable—equal elements maintain their relative order because we use <= in the merge step."
            }
          ]
        ),
        createTopic(203, "Quick Sort", "Medium", 15,
`## Quick Sort

**Quick Sort** is an efficient, in-place sorting algorithm using divide-and-conquer. Average case O(n log n).

### Algorithm

1. Pick a **pivot** element
2. **Partition:** Rearrange so elements < pivot come before, elements > pivot come after
3. Recursively sort subarrays

### Implementation

\`\`\`java
public void quickSort(int[] arr, int low, int high) {
    if (low < high) {
        int pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
}

private int partition(int[] arr, int low, int high) {
    int pivot = arr[high];  // Choose last element as pivot
    int i = low - 1;        // Index of smaller element
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr, i, j);
        }
    }
    
    swap(arr, i + 1, high);
    return i + 1;
}

private void swap(int[] arr, int i, int j) {
    int temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}
\`\`\`

### Pivot Selection Strategies

| Strategy | Description | Best For |
|----------|-------------|----------|
| Last Element | Simple, can be worst case | Random data |
| Random | Avoids worst case | General use |
| Median of Three | Pick median of first, middle, last | Nearly sorted |

### Random Pivot

\`\`\`java
private int partition(int[] arr, int low, int high) {
    // Random pivot selection
    int randomIdx = low + new Random().nextInt(high - low + 1);
    swap(arr, randomIdx, high);
    
    int pivot = arr[high];
    int i = low - 1;
    
    for (int j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            swap(arr, i, j);
        }
    }
    
    swap(arr, i + 1, high);
    return i + 1;
}
\`\`\`

### Three-Way Partition (Dutch National Flag)

Handles duplicates efficiently:

\`\`\`java
private int[] threeWayPartition(int[] arr, int low, int high) {
    int pivot = arr[low];
    int lt = low, gt = high, i = low;
    
    while (i <= gt) {
        if (arr[i] < pivot) swap(arr, lt++, i++);
        else if (arr[i] > pivot) swap(arr, i, gt--);
        else i++;
    }
    
    return new int[]{lt, gt};
}
\`\`\`

### Complexity

- **Best/Average:** O(n log n)
- **Worst:** O(n²) - when array is already sorted and we pick first/last as pivot
- **Space:** O(log n) for recursion stack

---

**Interview Tip:** Always mention random pivot selection to avoid worst case.`,
          [
            { label: "Quick Sort - Abdul Bari", url: "https://www.youtube.com/watch?v=7h1s2SojIRw", type: "video" },
            { label: "Quick Sort Tutorial", url: "https://www.geeksforgeeks.org/quick-sort/", type: "article" },
            { label: "LeetCode: Sort Colors", url: "https://leetcode.com/problems/sort-colors/", type: "practice" },
          ],
          [
            {
              q: "What causes worst-case O(n²) time in Quick Sort?",
              options: ["Random pivot", "Array with duplicates", "Already sorted array with first/last pivot", "Large array size"],
              answer: 2,
              explanation: "When the array is sorted and we consistently pick the first or last element as pivot, we get unbalanced partitions leading to O(n²) time."
            }
          ]
        ),
        createTopic(204, "Heap Sort", "Medium", 12,
`## Heap Sort

**Heap Sort** uses a binary heap data structure to sort elements. It's in-place with O(n log n) time.

### Binary Heap Properties

- **Max Heap:** Parent >= Children
- **Min Heap:** Parent <= Children
- Stored in array: children of i are at 2i+1 and 2i+2

### Algorithm

1. Build a max heap from the array
2. Repeatedly extract max (swap with last, reduce heap size, heapify)

### Implementation

\`\`\`java
public void heapSort(int[] arr) {
    int n = arr.length;
    
    // Build max heap
    for (int i = n / 2 - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements one by one
    for (int i = n - 1; i > 0; i--) {
        swap(arr, 0, i);       // Move max to end
        heapify(arr, i, 0);    // Restore heap property
    }
}

private void heapify(int[] arr, int n, int i) {
    int largest = i;
    int left = 2 * i + 1;
    int right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest])
        largest = left;
    
    if (right < n && arr[right] > arr[largest])
        largest = right;
    
    if (largest != i) {
        swap(arr, i, largest);
        heapify(arr, n, largest);
    }
}
\`\`\`

### Complexity

- **Time:** O(n log n) - always
- **Space:** O(1) - in-place
- **Stable:** No

### Heap Sort vs Others

| Algorithm | Best | Average | Worst | Space | Stable |
|-----------|------|---------|-------|-------|--------|
| Heap Sort | O(n log n) | O(n log n) | O(n log n) | O(1) | No |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |

---

**When to Use:** Need guaranteed O(n log n) with O(1) space, but stability not required.`,
          [
            { label: "Heap Sort Explained", url: "https://www.youtube.com/watch?v=2DmK_H7IdTo", type: "video" },
            { label: "Heap Sort Tutorial", url: "https://www.geeksforgeeks.org/heap-sort/", type: "article" },
            { label: "LeetCode: Kth Largest", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", type: "practice" },
          ],
          [
            {
              q: "What is the space complexity of heap sort?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
              answer: 2,
              explanation: "Heap sort is an in-place algorithm that only needs O(1) extra space (not counting the input array)."
            }
          ]
        ),
        createTopic(205, "Counting Sort", "Easy", 8,
`## Counting Sort

**Counting Sort** is a non-comparison sorting algorithm that works in O(n + k) time where k is the range of input values.

### Algorithm

1. Count occurrences of each element
2. Calculate cumulative count
3. Place elements in correct positions

### Implementation

\`\`\`java
public void countingSort(int[] arr) {
    if (arr.length == 0) return;
    
    int max = Arrays.stream(arr).max().getAsInt();
    int min = Arrays.stream(arr).min().getAsInt();
    int range = max - min + 1;
    
    int[] count = new int[range];
    int[] output = new int[arr.length];
    
    // Count occurrences
    for (int num : arr) {
        count[num - min]++;
    }
    
    // Cumulative count
    for (int i = 1; i < range; i++) {
        count[i] += count[i - 1];
    }
    
    // Build output (reverse for stability)
    for (int i = arr.length - 1; i >= 0; i--) {
        int idx = count[arr[i] - min] - 1;
        output[idx] = arr[i];
        count[arr[i] - min]--;
    }
    
    // Copy to original
    System.arraycopy(output, 0, arr, 0, arr.length);
}
\`\`\`

### Complexity

- **Time:** O(n + k) where k is range
- **Space:** O(n + k)
- **Stable:** Yes

### When to Use

- Range of values (k) is not significantly larger than n
- Input consists of integers or can be mapped to integers
- Stability is important

---

**Example:** Sorting grades (0-100), ages (0-150), ASCII characters.`,
          [
            { label: "Counting Sort Video", url: "https://www.youtube.com/watch?v=OKd534EWcdk", type: "video" },
            { label: "Counting Sort Tutorial", url: "https://www.geeksforgeeks.org/counting-sort/", type: "article" },
            { label: "Practice Problems", url: "https://leetcode.com/tag/counting-sort/", type: "practice" },
          ],
          [
            {
              q: "When is counting sort most efficient?",
              options: ["When range k << n", "When range k >> n", "For floating point numbers", "For large datasets"],
              answer: 0,
              explanation: "Counting sort works best when the range of input values (k) is small compared to the number of elements (n)."
            }
          ]
        ),
        createTopic(206, "Search in Rotated Array", "Medium", 12,
`## Search in Rotated Sorted Array

Find a target in a sorted array that has been rotated at some pivot.

### Example
Original: [0,1,2,4,5,6,7] → Rotated: [4,5,6,7,0,1,2]

### Key Insight

After rotation, at least one half is always sorted. We can determine which half and search accordingly.

### Implementation

\`\`\`java
public int search(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        
        // Check which half is sorted
        if (nums[left] <= nums[mid]) {
            // Left half is sorted
            if (target >= nums[left] && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            // Right half is sorted
            if (target > nums[mid] && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return -1;
}
\`\`\`

### Finding the Rotation Point

\`\`\`java
public int findMin(int[] nums) {
    int left = 0, right = nums.length - 1;
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] > nums[right]) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return nums[left];
}
\`\`\`

### With Duplicates

\`\`\`java
public boolean searchWithDuplicates(int[] nums, int target) {
    int left = 0, right = nums.length - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return true;
        
        // Handle duplicates
        if (nums[left] == nums[mid] && nums[mid] == nums[right]) {
            left++;
            right--;
        } else if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) {
                right = mid - 1;
            } else {
                left = mid + 1;
            }
        } else {
            if (target > nums[mid] && target <= nums[right]) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
    }
    
    return false;
}
\`\`\`

---

**Complexity:** O(log n) without duplicates, O(n) worst case with duplicates.`,
          [
            { label: "Search Rotated Array - NeetCode", url: "https://www.youtube.com/watch?v=U8XENwh8Oy8", type: "video" },
            { label: "Rotated Array Search", url: "https://www.geeksforgeeks.org/search-an-element-in-a-sorted-and-pivoted-array/", type: "article" },
            { label: "LeetCode: Search in Rotated", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", type: "practice" },
          ],
          [
            {
              q: "What's the key observation for searching in a rotated sorted array?",
              options: ["Both halves are always sorted", "At least one half is always sorted", "Neither half is sorted", "We need to find pivot first"],
              answer: 1,
              explanation: "In a rotated sorted array, at least one half around any midpoint is always sorted, which we can use to decide where to search."
            }
          ]
        ),
        createTopic(207, "Aggressive Cows", "Hard", 15,
`## Aggressive Cows (Binary Search on Answer)

**Problem:** Given N stalls at positions on a line and C cows, place the cows such that the minimum distance between any two cows is maximized.

### Approach

Binary search on the answer (minimum distance):
- **Low:** 1 (minimum possible distance)
- **High:** (max position - min position) / (cows - 1)
- **Check:** Can we place all cows with at least 'mid' distance?

### Implementation

\`\`\`java
public int aggressiveCows(int[] stalls, int cows) {
    Arrays.sort(stalls);
    int n = stalls.length;
    
    int low = 1;
    int high = stalls[n - 1] - stalls[0];
    int result = 0;
    
    while (low <= high) {
        int mid = low + (high - low) / 2;
        
        if (canPlace(stalls, cows, mid)) {
            result = mid;
            low = mid + 1;  // Try for larger distance
        } else {
            high = mid - 1; // Try smaller distance
        }
    }
    
    return result;
}

private boolean canPlace(int[] stalls, int cows, int minDist) {
    int count = 1;
    int lastPos = stalls[0];
    
    for (int i = 1; i < stalls.length; i++) {
        if (stalls[i] - lastPos >= minDist) {
            count++;
            lastPos = stalls[i];
            if (count == cows) return true;
        }
    }
    
    return false;
}
\`\`\`

### Example

\`\`\`
Stalls: [1, 2, 4, 8, 9], Cows: 3

Sorted: [1, 2, 4, 8, 9]
low = 1, high = (9-1)/(3-1) = 4

mid = 2: Can place? 1->4->8 ✓ (distances: 3, 4)
         result = 2, low = 3

mid = 3: Can place? 1->4->8 ✓ (distances: 3, 4)
         result = 3, low = 4

mid = 4: Can place? 1->8 (only 2 cows) ✗
         high = 3

low > high, return result = 3
\`\`\`

### Similar Problems

- **Book Allocation:** Minimize max pages assigned to any student
- **Painters Partition:** Minimize max time for any painter
- **Split Array Largest Sum:** Minimize the largest sum among subarrays

---

**Pattern:** "Maximize the minimum" or "Minimize the maximum" → Binary Search on Answer.`,
          [
            { label: "Aggressive Cows - Video", url: "https://www.youtube.com/watch?v=R_Mfw4ew-Vo", type: "video" },
            { label: "Binary Search on Answer", url: "https://www.geeksforgeeks.org/aggressive-cows/", type: "article" },
            { label: "SPOJ: Aggressive Cows", url: "https://www.spoj.com/problems/AGGRCOW/", type: "practice" },
          ],
          [
            {
              q: "What type of binary search technique is used for Aggressive Cows?",
              options: ["Standard binary search", "Binary search on answer", "Lower bound", "Upper bound"],
              answer: 1,
              explanation: "Aggressive Cows uses 'binary search on answer' where we search for the optimal distance value and check feasibility."
            }
          ]
        ),
        createTopic(208, "Book Allocation", "Hard", 15,
`## Book Allocation Problem

**Problem:** Given N books with pages[] and M students, allocate books such that:
- Each student gets at least one book
- Books are allocated contiguously
- Minimize the maximum pages allocated to any student

### Approach

Binary search on the answer (max pages per student):
- **Low:** max(pages) (at least the largest book)
- **High:** sum(pages) (one student gets all)
- **Check:** Can we allocate to all M students with max 'mid' pages?

### Implementation

\`\`\`java
public int allocateBooks(int[] pages, int students) {
    if (students > pages.length) return -1;
    
    int low = Arrays.stream(pages).max().getAsInt();
    int high = Arrays.stream(pages).sum();
    int result = high;
    
    while (low <= high) {
        int mid = low + (high - low) / 2;
        
        if (canAllocate(pages, students, mid)) {
            result = mid;
            high = mid - 1;  // Try for smaller max
        } else {
            low = mid + 1;   // Need larger max
        }
    }
    
    return result;
}

private boolean canAllocate(int[] pages, int students, int maxPages) {
    int count = 1;
    int currentSum = 0;
    
    for (int page : pages) {
        if (currentSum + page > maxPages) {
            count++;
            currentSum = page;
            if (count > students) return false;
        } else {
            currentSum += page;
        }
    }
    
    return true;
}
\`\`\`

### Example

\`\`\`
Pages: [12, 34, 67, 90], Students: 2

low = 90 (max book)
high = 203 (sum of all)

mid = 146: [12+34+67=113, 90] → 2 students ✓
           result = 146, high = 145

mid = 117: [12+34+67=113, 90] → 2 students ✓
           result = 117, high = 116

mid = 103: [12+34=46, 67, 90>103?] → Need 3 students ✗
           low = 104

mid = 110: [12+34=46, 67, 90>110?] → Need 3 students ✗
           low = 111

mid = 113: [12+34+67=113, 90] → 2 students ✓
           result = 113, high = 112

low > high, return 113
\`\`\`

### Key Insight

The answer is **monotonic**:
- If we can allocate with max X pages, we can definitely allocate with max X+1 pages
- This monotonicity makes binary search applicable

---

**Related:** Painter's Partition, Split Array Largest Sum - same pattern!`,
          [
            { label: "Book Allocation - Video", url: "https://www.youtube.com/watch?v=gYmWHvRHu-s", type: "video" },
            { label: "Book Allocation Problem", url: "https://www.geeksforgeeks.org/allocate-minimum-number-pages/", type: "article" },
            { label: "LeetCode: Split Array", url: "https://leetcode.com/problems/split-array-largest-sum/", type: "practice" },
          ],
          [
            {
              q: "What is the goal in book allocation problem?",
              options: ["Maximize pages per student", "Minimize the maximum pages per student", "Divide equally", "Minimize total pages"],
              answer: 1,
              explanation: "The goal is to minimize the maximum pages allocated to any single student while ensuring all students get at least one book."
            }
          ]
        ),
      ]
    },
    {
      id: 3,
      title: "Linked Lists",
      emoji: "🔗",
      topics: [
        createTopic(301, "Singly Linked List", "Easy", 10,
`## Singly Linked List

A **Singly Linked List** is a linear data structure where each node contains data and a pointer to the next node.

### Node Structure

\`\`\`java
class ListNode {
    int val;
    ListNode next;
    
    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}
\`\`\`

### Basic Operations

\`\`\`java
class LinkedList {
    ListNode head;
    
    // Insert at beginning - O(1)
    public void insertAtHead(int val) {
        ListNode newNode = new ListNode(val);
        newNode.next = head;
        head = newNode;
    }
    
    // Insert at end - O(n)
    public void insertAtTail(int val) {
        ListNode newNode = new ListNode(val);
        if (head == null) {
            head = newNode;
            return;
        }
        ListNode curr = head;
        while (curr.next != null) {
            curr = curr.next;
        }
        curr.next = newNode;
    }
    
    // Delete a value - O(n)
    public void delete(int val) {
        if (head == null) return;
        if (head.val == val) {
            head = head.next;
            return;
        }
        ListNode curr = head;
        while (curr.next != null && curr.next.val != val) {
            curr = curr.next;
        }
        if (curr.next != null) {
            curr.next = curr.next.next;
        }
    }
    
    // Search - O(n)
    public boolean search(int val) {
        ListNode curr = head;
        while (curr != null) {
            if (curr.val == val) return true;
            curr = curr.next;
        }
        return false;
    }
}
\`\`\`

### Time Complexity

| Operation | Time |
|-----------|------|
| Insert at head | O(1) |
| Insert at tail | O(n) |
| Delete | O(n) |
| Search | O(n) |
| Access by index | O(n) |

---

**Tip:** Always handle edge cases: empty list, single node, operation on head.`,
          [
            { label: "Linked List Basics", url: "https://www.youtube.com/watch?v=N6dOwBde7-M", type: "video" },
            { label: "Linked List Tutorial", url: "https://www.geeksforgeeks.org/linked-list-set-1-introduction/", type: "article" },
            { label: "LeetCode: Design Linked List", url: "https://leetcode.com/problems/design-linked-list/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of inserting at the head of a singly linked list?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
              answer: 2,
              explanation: "Inserting at head only requires updating the head pointer and the new node's next pointer, which is O(1)."
            }
          ]
        ),
        createTopic(302, "Doubly Linked List", "Easy", 10,
`## Doubly Linked List

Each node has pointers to both **next** and **previous** nodes, allowing bidirectional traversal.

### Node Structure

\`\`\`java
class DoublyNode {
    int val;
    DoublyNode prev;
    DoublyNode next;
    
    DoublyNode(int val) {
        this.val = val;
    }
}
\`\`\`

### Advantages over Singly Linked List

- Bidirectional traversal
- O(1) deletion if we have reference to the node
- Easier to implement certain algorithms (LRU Cache)

### Basic Operations

\`\`\`java
class DoublyLinkedList {
    DoublyNode head, tail;
    
    // Insert at end - O(1) with tail pointer
    public void insertAtTail(int val) {
        DoublyNode newNode = new DoublyNode(val);
        if (tail == null) {
            head = tail = newNode;
        } else {
            tail.next = newNode;
            newNode.prev = tail;
            tail = newNode;
        }
    }
    
    // Delete node - O(1) given node reference
    public void deleteNode(DoublyNode node) {
        if (node.prev != null) {
            node.prev.next = node.next;
        } else {
            head = node.next;
        }
        
        if (node.next != null) {
            node.next.prev = node.prev;
        } else {
            tail = node.prev;
        }
    }
}
\`\`\`

---

**Use Case:** LRU Cache implementation combines doubly linked list with hashmap.`,
          [
            { label: "Doubly Linked List", url: "https://www.youtube.com/watch?v=e9NG_a6Z0mg", type: "video" },
            { label: "DLL Tutorial", url: "https://www.geeksforgeeks.org/doubly-linked-list/", type: "article" },
            { label: "LeetCode: LRU Cache", url: "https://leetcode.com/problems/lru-cache/", type: "practice" },
          ],
          [
            {
              q: "What is the main advantage of a doubly linked list over a singly linked list?",
              options: ["Uses less memory", "Faster search", "Bidirectional traversal and O(1) deletion given node reference", "Simpler implementation"],
              answer: 2,
              explanation: "Doubly linked lists allow traversal in both directions and can delete a node in O(1) time if we have a reference to it."
            }
          ]
        ),
        createTopic(303, "Cycle Detection", "Medium", 12,
`## Cycle Detection (Floyd's Algorithm)

Detect if a linked list contains a cycle using **slow and fast pointers**.

### Floyd's Tortoise and Hare

\`\`\`java
public boolean hasCycle(ListNode head) {
    if (head == null || head.next == null) return false;
    
    ListNode slow = head;
    ListNode fast = head;
    
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        
        if (slow == fast) return true;
    }
    
    return false;
}
\`\`\`

### Find Cycle Start

\`\`\`java
public ListNode detectCycle(ListNode head) {
    if (head == null) return null;
    
    ListNode slow = head, fast = head;
    
    // Detect cycle
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        
        if (slow == fast) {
            // Find start of cycle
            slow = head;
            while (slow != fast) {
                slow = slow.next;
                fast = fast.next;
            }
            return slow;
        }
    }
    
    return null;
}
\`\`\`

### Why Does This Work?

Let:
- **L** = distance from head to cycle start
- **C** = cycle length
- **K** = distance from cycle start to meeting point

When they meet: slow traveled L + K, fast traveled L + K + nC (for some n).
Since fast travels 2x speed: 2(L + K) = L + K + nC → L + K = nC → L = nC - K

So moving from head and meeting point at same speed, they meet at cycle start.

---

**Complexity:** O(n) time, O(1) space.`,
          [
            { label: "Floyd's Cycle Detection", url: "https://www.youtube.com/watch?v=gBTe7lFR3vc", type: "video" },
            { label: "Cycle Detection Article", url: "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/", type: "article" },
            { label: "LeetCode: Linked List Cycle II", url: "https://leetcode.com/problems/linked-list-cycle-ii/", type: "practice" },
          ],
          [
            {
              q: "In Floyd's algorithm, why do we move fast pointer two steps and slow pointer one step?",
              options: ["Arbitrary choice", "They will definitely meet in a cycle due to relative speed difference", "Fast pointer needs to finish first", "It's more efficient"],
              answer: 1,
              explanation: "The speed difference of 1 ensures that if there's a cycle, the fast pointer will eventually catch up to the slow pointer."
            }
          ]
        ),
        createTopic(304, "Reverse a Linked List", "Easy", 10,
`## Reverse a Linked List

Reversing a linked list is a fundamental operation with multiple approaches.

### Iterative Approach

\`\`\`java
public ListNode reverseList(ListNode head) {
    ListNode prev = null;
    ListNode curr = head;
    
    while (curr != null) {
        ListNode next = curr.next;  // Store next
        curr.next = prev;           // Reverse link
        prev = curr;                // Move prev
        curr = next;                // Move curr
    }
    
    return prev;
}
\`\`\`

### Recursive Approach

\`\`\`java
public ListNode reverseListRecursive(ListNode head) {
    if (head == null || head.next == null) {
        return head;
    }
    
    ListNode newHead = reverseListRecursive(head.next);
    head.next.next = head;
    head.next = null;
    
    return newHead;
}
\`\`\`

### Reverse in Groups of K

\`\`\`java
public ListNode reverseKGroup(ListNode head, int k) {
    // Check if we have k nodes
    ListNode curr = head;
    for (int i = 0; i < k; i++) {
        if (curr == null) return head;
        curr = curr.next;
    }
    
    // Reverse k nodes
    ListNode prev = null;
    curr = head;
    for (int i = 0; i < k; i++) {
        ListNode next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    
    // Recursively reverse rest and connect
    head.next = reverseKGroup(curr, k);
    return prev;
}
\`\`\`

### Complexity

| Approach | Time | Space |
|----------|------|-------|
| Iterative | O(n) | O(1) |
| Recursive | O(n) | O(n) stack |

---

**Interview Tip:** Practice drawing the pointer movements - it helps visualize the algorithm.`,
          [
            { label: "Reverse Linked List - NeetCode", url: "https://www.youtube.com/watch?v=G0_I-ZF0S38", type: "video" },
            { label: "Reverse LL Tutorial", url: "https://www.geeksforgeeks.org/reverse-a-linked-list/", type: "article" },
            { label: "LeetCode: Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/", type: "practice" },
          ],
          [
            {
              q: "What is the space complexity of iterative linked list reversal?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
              answer: 2,
              explanation: "Iterative reversal only uses a constant number of pointers (prev, curr, next), so space complexity is O(1)."
            }
          ]
        ),
        createTopic(305, "Merge Two Sorted Lists", "Easy", 8,
`## Merge Two Sorted Lists

Merge two sorted linked lists into one sorted list.

### Iterative Solution

\`\`\`java
public ListNode mergeTwoLists(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;
    
    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }
    
    tail.next = (l1 != null) ? l1 : l2;
    
    return dummy.next;
}
\`\`\`

### Recursive Solution

\`\`\`java
public ListNode mergeTwoListsRecursive(ListNode l1, ListNode l2) {
    if (l1 == null) return l2;
    if (l2 == null) return l1;
    
    if (l1.val <= l2.val) {
        l1.next = mergeTwoListsRecursive(l1.next, l2);
        return l1;
    } else {
        l2.next = mergeTwoListsRecursive(l1, l2.next);
        return l2;
    }
}
\`\`\`

---

**Pattern:** The dummy node technique simplifies edge case handling in linked list problems.`,
          [
            { label: "Merge Two Lists - Video", url: "https://www.youtube.com/watch?v=XIdigk956u0", type: "video" },
            { label: "Merge Lists Tutorial", url: "https://www.geeksforgeeks.org/merge-two-sorted-linked-lists/", type: "article" },
            { label: "LeetCode: Merge Two Lists", url: "https://leetcode.com/problems/merge-two-sorted-lists/", type: "practice" },
          ],
          [
            {
              q: "Why do we use a dummy node when merging linked lists?",
              options: ["To save memory", "To simplify edge case handling for the head", "It's required for correctness", "For faster execution"],
              answer: 1,
              explanation: "A dummy node eliminates special handling for the head of the merged list - we always have a node to attach to."
            }
          ]
        ),
        createTopic(306, "LRU Cache", "Hard", 18,
`## LRU Cache

**Least Recently Used (LRU) Cache** evicts the least recently accessed item when capacity is full.

### Design

Combine **HashMap** (O(1) lookup) with **Doubly Linked List** (O(1) removal and addition):

\`\`\`java
class LRUCache {
    private Map<Integer, Node> map;
    private int capacity;
    private Node head, tail; // Dummy nodes
    
    class Node {
        int key, value;
        Node prev, next;
        Node(int k, int v) { key = k; value = v; }
    }
    
    public LRUCache(int capacity) {
        this.capacity = capacity;
        map = new HashMap<>();
        head = new Node(0, 0);
        tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }
    
    public int get(int key) {
        if (!map.containsKey(key)) return -1;
        
        Node node = map.get(key);
        remove(node);
        insertAtHead(node);
        return node.value;
    }
    
    public void put(int key, int value) {
        if (map.containsKey(key)) {
            remove(map.get(key));
        }
        
        if (map.size() == capacity) {
            map.remove(tail.prev.key);
            remove(tail.prev);
        }
        
        Node newNode = new Node(key, value);
        insertAtHead(newNode);
        map.put(key, newNode);
    }
    
    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    private void insertAtHead(Node node) {
        node.next = head.next;
        node.prev = head;
        head.next.prev = node;
        head.next = node;
    }
}
\`\`\`

### Key Operations

| Operation | Time | Description |
|-----------|------|-------------|
| get | O(1) | Move accessed item to front |
| put | O(1) | Add new/update, evict LRU if needed |

### Visual Structure

\`\`\`
HEAD <-> [Most Recent] <-> ... <-> [Least Recent] <-> TAIL

HashMap: key -> Node reference for O(1) lookup
\`\`\`

---

**Interview Insight:** LRU Cache is a very common interview question. Master the DLL + HashMap pattern.`,
          [
            { label: "LRU Cache - NeetCode", url: "https://www.youtube.com/watch?v=7ABFKPK2hD4", type: "video" },
            { label: "LRU Cache Design", url: "https://www.geeksforgeeks.org/lru-cache-implementation/", type: "article" },
            { label: "LeetCode: LRU Cache", url: "https://leetcode.com/problems/lru-cache/", type: "practice" },
          ],
          [
            {
              q: "What data structures are combined to implement O(1) LRU Cache?",
              options: ["Array and Stack", "HashMap and Doubly Linked List", "Tree and Queue", "Graph and Set"],
              answer: 1,
              explanation: "HashMap provides O(1) lookup by key, and Doubly Linked List provides O(1) removal and insertion at head/tail."
            }
          ]
        ),
        createTopic(307, "Flatten a Linked List", "Hard", 15,
`## Flatten a Multilevel Linked List

Given a linked list where each node may have a child list, flatten it into a single-level list.

### Problem Variants

**Variant 1: Multilevel Doubly Linked List**

\`\`\`java
class Node {
    int val;
    Node prev, next, child;
}

public Node flatten(Node head) {
    if (head == null) return null;
    
    Node curr = head;
    while (curr != null) {
        if (curr.child != null) {
            Node next = curr.next;
            Node child = flatten(curr.child);
            
            curr.next = child;
            child.prev = curr;
            curr.child = null;
            
            // Find tail of flattened child list
            while (curr.next != null) {
                curr = curr.next;
            }
            
            if (next != null) {
                curr.next = next;
                next.prev = curr;
            }
        }
        curr = curr.next;
    }
    
    return head;
}
\`\`\`

**Variant 2: Sorted Lists with Down Pointers**

Each node has right and down pointers. Flatten to single sorted list.

\`\`\`java
public Node flattenSorted(Node root) {
    if (root == null || root.right == null) return root;
    
    // Recursively flatten the rest
    root.right = flattenSorted(root.right);
    
    // Merge current column with flattened rest
    root = merge(root, root.right);
    
    return root;
}

private Node merge(Node a, Node b) {
    if (a == null) return b;
    if (b == null) return a;
    
    Node result;
    if (a.data < b.data) {
        result = a;
        result.down = merge(a.down, b);
    } else {
        result = b;
        result.down = merge(a, b.down);
    }
    
    result.right = null;
    return result;
}
\`\`\`

---

**Key Insight:** Use recursion to handle nested structures, merge for sorted variants.`,
          [
            { label: "Flatten Linked List - Video", url: "https://www.youtube.com/watch?v=RsGF1CoKzmY", type: "video" },
            { label: "Flatten List Tutorial", url: "https://www.geeksforgeeks.org/flattening-a-linked-list/", type: "article" },
            { label: "LeetCode: Flatten Multilevel", url: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/", type: "practice" },
          ],
          [
            {
              q: "What approach is typically used to flatten a multilevel linked list?",
              options: ["Iterative only", "Recursion with careful pointer manipulation", "Sorting first", "Converting to array"],
              answer: 1,
              explanation: "Recursion naturally handles the nested structure, and careful pointer updates ensure the list is properly flattened."
            }
          ]
        ),
      ]
    },
    {
      id: 4,
      title: "Stacks & Queues",
      emoji: "📚",
      topics: [
        createTopic(401, "Stack Using Array", "Easy", 8,
`## Stack Implementation Using Array

A **Stack** follows LIFO (Last In, First Out) principle.

### Implementation

\`\`\`java
class ArrayStack {
    private int[] arr;
    private int top;
    private int capacity;
    
    public ArrayStack(int size) {
        arr = new int[size];
        capacity = size;
        top = -1;
    }
    
    public void push(int x) {
        if (isFull()) throw new RuntimeException("Stack Overflow");
        arr[++top] = x;
    }
    
    public int pop() {
        if (isEmpty()) throw new RuntimeException("Stack Underflow");
        return arr[top--];
    }
    
    public int peek() {
        if (isEmpty()) throw new RuntimeException("Stack Empty");
        return arr[top];
    }
    
    public boolean isEmpty() { return top == -1; }
    public boolean isFull() { return top == capacity - 1; }
    public int size() { return top + 1; }
}
\`\`\`

### Operations Complexity

| Operation | Time | Space |
|-----------|------|-------|
| Push | O(1) | O(1) |
| Pop | O(1) | O(1) |
| Peek | O(1) | O(1) |
| IsEmpty | O(1) | O(1) |

---

**Applications:** Function calls, expression evaluation, undo operations, backtracking.`,
          [
            { label: "Stack Basics - Video", url: "https://www.youtube.com/watch?v=F1F2imiOJfk", type: "video" },
            { label: "Stack Implementation", url: "https://www.geeksforgeeks.org/stack-data-structure-introduction-program/", type: "article" },
            { label: "LeetCode: Min Stack", url: "https://leetcode.com/problems/min-stack/", type: "practice" },
          ],
          [
            {
              q: "What principle does a Stack follow?",
              options: ["FIFO", "LIFO", "Priority based", "Random access"],
              answer: 1,
              explanation: "Stack follows LIFO (Last In, First Out) - the last element added is the first one removed."
            }
          ]
        ),
        createTopic(402, "Queue Using Stack", "Medium", 12,
`## Implement Queue Using Stacks

### Two Stack Approach

**Push costly (O(n)):**

\`\`\`java
class MyQueue {
    Stack<Integer> s1 = new Stack<>();
    Stack<Integer> s2 = new Stack<>();
    
    public void push(int x) {
        // Move all from s1 to s2
        while (!s1.isEmpty()) {
            s2.push(s1.pop());
        }
        s1.push(x);
        // Move back
        while (!s2.isEmpty()) {
            s1.push(s2.pop());
        }
    }
    
    public int pop() { return s1.pop(); }
    public int peek() { return s1.peek(); }
    public boolean empty() { return s1.isEmpty(); }
}
\`\`\`

**Amortized O(1) approach:**

\`\`\`java
class MyQueue {
    Stack<Integer> input = new Stack<>();
    Stack<Integer> output = new Stack<>();
    
    public void push(int x) {
        input.push(x);
    }
    
    public int pop() {
        peek(); // Ensure output has elements
        return output.pop();
    }
    
    public int peek() {
        if (output.isEmpty()) {
            while (!input.isEmpty()) {
                output.push(input.pop());
            }
        }
        return output.peek();
    }
    
    public boolean empty() {
        return input.isEmpty() && output.isEmpty();
    }
}
\`\`\`

### Complexity Analysis

| Operation | Push Costly | Amortized |
|-----------|------------|-----------|
| Push | O(n) | O(1) |
| Pop | O(1) | O(1) amortized |
| Peek | O(1) | O(1) amortized |

---

**Insight:** The amortized approach is preferred - each element is moved at most twice.`,
          [
            { label: "Queue using Stacks", url: "https://www.youtube.com/watch?v=Wg8IiY1LbII", type: "video" },
            { label: "Queue using Stack Article", url: "https://www.geeksforgeeks.org/queue-using-stacks/", type: "article" },
            { label: "LeetCode: Queue using Stacks", url: "https://leetcode.com/problems/implement-queue-using-stacks/", type: "practice" },
          ],
          [
            {
              q: "What is the amortized time complexity of pop in the optimized queue-using-stacks?",
              options: ["O(n)", "O(log n)", "O(1)", "O(n²)"],
              answer: 2,
              explanation: "Each element is moved from input to output stack exactly once, so amortized over n operations, each pop is O(1)."
            }
          ]
        ),
        createTopic(403, "Next Greater Element", "Medium", 12,
`## Next Greater Element

For each element, find the next greater element to its right.

### Stack-based Solution

\`\`\`java
public int[] nextGreaterElement(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Stack<Integer> stack = new Stack<>();
    
    // Traverse from right to left
    for (int i = n - 1; i >= 0; i--) {
        // Pop smaller elements
        while (!stack.isEmpty() && stack.peek() <= nums[i]) {
            stack.pop();
        }
        
        result[i] = stack.isEmpty() ? -1 : stack.peek();
        stack.push(nums[i]);
    }
    
    return result;
}
\`\`\`

### Circular Array Variant

\`\`\`java
public int[] nextGreaterElementCircular(int[] nums) {
    int n = nums.length;
    int[] result = new int[n];
    Arrays.fill(result, -1);
    Stack<Integer> stack = new Stack<>();
    
    // Go through array twice
    for (int i = 2 * n - 1; i >= 0; i--) {
        while (!stack.isEmpty() && stack.peek() <= nums[i % n]) {
            stack.pop();
        }
        if (i < n) {
            result[i] = stack.isEmpty() ? -1 : stack.peek();
        }
        stack.push(nums[i % n]);
    }
    
    return result;
}
\`\`\`

### Applications

| Problem | Variation |
|---------|-----------|
| Next Greater Element | Basic |
| Next Greater Element II | Circular array |
| Daily Temperatures | Days until warmer |
| Stock Span | Days of smaller prices |

---

**Pattern:** Monotonic Stack - maintain elements in increasing/decreasing order.`,
          [
            { label: "NGE - Video", url: "https://www.youtube.com/watch?v=Du881K7Ax64", type: "video" },
            { label: "Next Greater Element", url: "https://www.geeksforgeeks.org/next-greater-element/", type: "article" },
            { label: "LeetCode: NGE", url: "https://leetcode.com/problems/next-greater-element-i/", type: "practice" },
          ],
          [
            {
              q: "What data structure is key to solving Next Greater Element efficiently?",
              options: ["Queue", "Priority Queue", "Monotonic Stack", "HashMap"],
              answer: 2,
              explanation: "A monotonic stack maintains elements in sorted order, allowing efficient identification of the next greater element."
            }
          ]
        ),
        createTopic(404, "Valid Parentheses", "Easy", 8,
`## Valid Parentheses

Check if a string of brackets is valid (properly opened and closed).

### Solution

\`\`\`java
public boolean isValid(String s) {
    Stack<Character> stack = new Stack<>();
    Map<Character, Character> pairs = Map.of(
        ')', '(',
        '}', '{',
        ']', '['
    );
    
    for (char c : s.toCharArray()) {
        if (pairs.containsKey(c)) {
            if (stack.isEmpty() || stack.pop() != pairs.get(c)) {
                return false;
            }
        } else {
            stack.push(c);
        }
    }
    
    return stack.isEmpty();
}
\`\`\`

### Variations

**Minimum Removals to Make Valid:**

\`\`\`java
public int minRemoveToMakeValid(String s) {
    Stack<Integer> stack = new Stack<>();
    Set<Integer> toRemove = new HashSet<>();
    
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (c == '(') {
            stack.push(i);
        } else if (c == ')') {
            if (stack.isEmpty()) {
                toRemove.add(i);
            } else {
                stack.pop();
            }
        }
    }
    
    while (!stack.isEmpty()) {
        toRemove.add(stack.pop());
    }
    
    return toRemove.size();
}
\`\`\`

---

**Key Insight:** Stack naturally handles nested structures like brackets.`,
          [
            { label: "Valid Parentheses - Video", url: "https://www.youtube.com/watch?v=WTzjTskDFMg", type: "video" },
            { label: "Balanced Brackets", url: "https://www.geeksforgeeks.org/check-for-balanced-parentheses-in-an-expression/", type: "article" },
            { label: "LeetCode: Valid Parentheses", url: "https://leetcode.com/problems/valid-parentheses/", type: "practice" },
          ],
          [
            {
              q: "Why is a stack ideal for checking balanced parentheses?",
              options: ["It's the fastest data structure", "The LIFO property matches the nested structure of brackets", "It uses less memory", "It's easier to implement"],
              answer: 1,
              explanation: "Stack's LIFO property ensures the most recently opened bracket is matched with its closing bracket first."
            }
          ]
        ),
        createTopic(405, "Min Stack", "Medium", 10,
`## Min Stack

Design a stack that supports push, pop, top, and retrieving minimum element in O(1).

### Solution with Extra Space

\`\`\`java
class MinStack {
    Stack<Integer> stack;
    Stack<Integer> minStack;
    
    public MinStack() {
        stack = new Stack<>();
        minStack = new Stack<>();
    }
    
    public void push(int val) {
        stack.push(val);
        if (minStack.isEmpty() || val <= minStack.peek()) {
            minStack.push(val);
        }
    }
    
    public void pop() {
        if (stack.pop().equals(minStack.peek())) {
            minStack.pop();
        }
    }
    
    public int top() {
        return stack.peek();
    }
    
    public int getMin() {
        return minStack.peek();
    }
}
\`\`\`

### O(1) Space Solution

Store (value, min at this point) encoded:

\`\`\`java
class MinStackOptimized {
    Stack<Long> stack;
    long min;
    
    public MinStackOptimized() {
        stack = new Stack<>();
    }
    
    public void push(int val) {
        if (stack.isEmpty()) {
            stack.push(0L);
            min = val;
        } else {
            stack.push((long)val - min);
            if (val < min) min = val;
        }
    }
    
    public void pop() {
        long top = stack.pop();
        if (top < 0) {
            min = min - top;
        }
    }
    
    public int top() {
        long top = stack.peek();
        return (int)(top < 0 ? min : top + min);
    }
    
    public int getMin() {
        return (int)min;
    }
}
\`\`\`

---

**Trade-off:** Extra stack is cleaner, encoded approach saves space but is trickier.`,
          [
            { label: "Min Stack - NeetCode", url: "https://www.youtube.com/watch?v=qkLl7nAwDPo", type: "video" },
            { label: "Min Stack Design", url: "https://www.geeksforgeeks.org/design-a-stack-that-supports-getmin-in-o1-time-and-o1-extra-space/", type: "article" },
            { label: "LeetCode: Min Stack", url: "https://leetcode.com/problems/min-stack/", type: "practice" },
          ],
          [
            {
              q: "How does Min Stack achieve O(1) getMin()?",
              options: ["Sorting on each push", "Maintaining a parallel stack tracking minimums", "Using a heap", "Linear search"],
              answer: 1,
              explanation: "A parallel min stack tracks the minimum at each level, allowing O(1) retrieval."
            }
          ]
        ),
        createTopic(406, "Sliding Window Maximum", "Hard", 15,
`## Sliding Window Maximum

Find maximum in each sliding window of size k.

### Deque Solution (O(n))

\`\`\`java
public int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] result = new int[n - k + 1];
    Deque<Integer> deque = new LinkedList<>(); // Store indices
    
    for (int i = 0; i < n; i++) {
        // Remove indices outside window
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
            deque.pollFirst();
        }
        
        // Remove smaller elements (they can't be max)
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast();
        }
        
        deque.offerLast(i);
        
        // Add to result once window is complete
        if (i >= k - 1) {
            result[i - k + 1] = nums[deque.peekFirst()];
        }
    }
    
    return result;
}
\`\`\`

### Why Deque?

- **Front:** Always contains index of maximum in current window
- **Back:** Used to remove elements smaller than current (they can never be maximum while current exists)
- Maintains **decreasing order** of values

### Dry Run

\`\`\`
nums = [1,3,-1,-3,5,3,6,7], k = 3

i=0: deque=[0], result=[]
i=1: deque=[1] (1<3 removed), result=[]
i=2: deque=[1,2], result=[3]
i=3: deque=[1,2,3]→[2,3], result=[3,3]
i=4: deque=[4], result=[3,3,5]
i=5: deque=[4,5], result=[3,3,5,5]
i=6: deque=[6], result=[3,3,5,5,6]
i=7: deque=[7], result=[3,3,5,5,6,7]
\`\`\`

---

**Complexity:** O(n) time, O(k) space.`,
          [
            { label: "Sliding Window Max - Video", url: "https://www.youtube.com/watch?v=DfljaUwZsOk", type: "video" },
            { label: "Sliding Window Maximum", url: "https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/", type: "article" },
            { label: "LeetCode: Sliding Window Max", url: "https://leetcode.com/problems/sliding-window-maximum/", type: "practice" },
          ],
          [
            {
              q: "What data structure enables O(n) solution for sliding window maximum?",
              options: ["Stack", "Queue", "Deque (Monotonic Queue)", "Heap"],
              answer: 2,
              explanation: "A deque (double-ended queue) maintaining decreasing order allows O(1) access to maximum and efficient updates."
            }
          ]
        ),
        createTopic(407, "Celebrity Problem", "Medium", 12,
`## Celebrity Problem

Find the celebrity in a party - person known by everyone but knows no one.

### Problem Setup

- n people numbered 0 to n-1
- knows(a, b): returns true if a knows b
- Celebrity: known by everyone, knows no one

### Two Pointer Elimination

\`\`\`java
public int findCelebrity(int n) {
    // Phase 1: Find candidate
    int candidate = 0;
    for (int i = 1; i < n; i++) {
        if (knows(candidate, i)) {
            candidate = i;
        }
    }
    
    // Phase 2: Verify candidate
    for (int i = 0; i < n; i++) {
        if (i != candidate) {
            if (knows(candidate, i) || !knows(i, candidate)) {
                return -1;
            }
        }
    }
    
    return candidate;
}
\`\`\`

### Why This Works

- If candidate knows i, candidate can't be celebrity → i becomes new candidate
- If candidate doesn't know i, i can't be celebrity → candidate stays
- After Phase 1, only possible celebrity is our candidate
- Phase 2 confirms

### Stack Approach

\`\`\`java
public int findCelebrityStack(int n) {
    Stack<Integer> stack = new Stack<>();
    
    // Push all people
    for (int i = 0; i < n; i++) {
        stack.push(i);
    }
    
    // Eliminate
    while (stack.size() > 1) {
        int a = stack.pop();
        int b = stack.pop();
        
        if (knows(a, b)) {
            stack.push(b);
        } else {
            stack.push(a);
        }
    }
    
    int candidate = stack.pop();
    
    // Verify
    for (int i = 0; i < n; i++) {
        if (i != candidate && (knows(candidate, i) || !knows(i, candidate))) {
            return -1;
        }
    }
    
    return candidate;
}
\`\`\`

---

**Complexity:** O(n) calls to knows(), O(1) or O(n) space.`,
          [
            { label: "Celebrity Problem - Video", url: "https://www.youtube.com/watch?v=Z6GRO9LGrrc", type: "video" },
            { label: "Celebrity Problem Article", url: "https://www.geeksforgeeks.org/the-celebrity-problem/", type: "article" },
            { label: "LeetCode: Find Celebrity", url: "https://leetcode.com/problems/find-the-celebrity/", type: "practice" },
          ],
          [
            {
              q: "Why can we eliminate one person per comparison in the Celebrity problem?",
              options: ["Random elimination works", "If A knows B, A can't be celebrity; if not, B can't be celebrity", "We're using binary search", "It's just an optimization"],
              answer: 1,
              explanation: "Each comparison of knows(a,b) eliminates exactly one candidate - either a (if they know b) or b (if a doesn't know them)."
            }
          ]
        ),
      ]
    },
    {
      id: 5,
      title: "Trees",
      emoji: "🌳",
      topics: [
        createTopic(501, "Binary Tree Traversals", "Easy", 12,
`## Binary Tree Traversals

### Tree Node Structure

\`\`\`java
class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}
\`\`\`

### Depth-First Traversals

**Inorder (Left → Root → Right)**
\`\`\`java
public void inorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    inorder(root.left, result);
    result.add(root.val);
    inorder(root.right, result);
}
\`\`\`

**Preorder (Root → Left → Right)**
\`\`\`java
public void preorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    result.add(root.val);
    preorder(root.left, result);
    preorder(root.right, result);
}
\`\`\`

**Postorder (Left → Right → Root)**
\`\`\`java
public void postorder(TreeNode root, List<Integer> result) {
    if (root == null) return;
    postorder(root.left, result);
    postorder(root.right, result);
    result.add(root.val);
}
\`\`\`

### Iterative Inorder (Using Stack)

\`\`\`java
public List<Integer> inorderIterative(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    Stack<TreeNode> stack = new Stack<>();
    TreeNode curr = root;
    
    while (curr != null || !stack.isEmpty()) {
        while (curr != null) {
            stack.push(curr);
            curr = curr.left;
        }
        curr = stack.pop();
        result.add(curr.val);
        curr = curr.right;
    }
    
    return result;
}
\`\`\`

### Level Order (BFS)

\`\`\`java
public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        int size = queue.size();
        List<Integer> level = new ArrayList<>();
        
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        result.add(level);
    }
    
    return result;
}
\`\`\`

---

**Tip:** Inorder of BST gives sorted order. Preorder/Postorder with Inorder can reconstruct tree.`,
          [
            { label: "Tree Traversals - Video", url: "https://www.youtube.com/watch?v=WLvU5EQVZqY", type: "video" },
            { label: "Traversal Tutorial", url: "https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/", type: "article" },
            { label: "LeetCode: Inorder Traversal", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", type: "practice" },
          ],
          [
            {
              q: "What is the order of visiting nodes in Inorder traversal?",
              options: ["Root → Left → Right", "Left → Root → Right", "Left → Right → Root", "Right → Root → Left"],
              answer: 1,
              explanation: "Inorder traversal visits Left subtree, then Root, then Right subtree."
            }
          ]
        ),
        createTopic(502, "BST Operations", "Medium", 15,
`## Binary Search Tree Operations

BST Property: Left subtree < Root < Right subtree

### Search

\`\`\`java
public TreeNode search(TreeNode root, int val) {
    if (root == null || root.val == val) return root;
    
    if (val < root.val) return search(root.left, val);
    return search(root.right, val);
}
\`\`\`

### Insert

\`\`\`java
public TreeNode insert(TreeNode root, int val) {
    if (root == null) return new TreeNode(val);
    
    if (val < root.val) {
        root.left = insert(root.left, val);
    } else {
        root.right = insert(root.right, val);
    }
    
    return root;
}
\`\`\`

### Delete

\`\`\`java
public TreeNode delete(TreeNode root, int key) {
    if (root == null) return null;
    
    if (key < root.val) {
        root.left = delete(root.left, key);
    } else if (key > root.val) {
        root.right = delete(root.right, key);
    } else {
        // Found node to delete
        if (root.left == null) return root.right;
        if (root.right == null) return root.left;
        
        // Two children: get inorder successor
        TreeNode minNode = findMin(root.right);
        root.val = minNode.val;
        root.right = delete(root.right, minNode.val);
    }
    
    return root;
}

private TreeNode findMin(TreeNode node) {
    while (node.left != null) node = node.left;
    return node;
}
\`\`\`

### Complexity

| Operation | Average | Worst (Skewed) |
|-----------|---------|----------------|
| Search | O(log n) | O(n) |
| Insert | O(log n) | O(n) |
| Delete | O(log n) | O(n) |

---

**Note:** Use self-balancing BSTs (AVL, Red-Black) to guarantee O(log n).`,
          [
            { label: "BST Operations - Video", url: "https://www.youtube.com/watch?v=Cpg8f79luEA", type: "video" },
            { label: "BST Tutorial", url: "https://www.geeksforgeeks.org/binary-search-tree-data-structure/", type: "article" },
            { label: "LeetCode: Delete in BST", url: "https://leetcode.com/problems/delete-node-in-a-bst/", type: "practice" },
          ],
          [
            {
              q: "When deleting a node with two children in BST, what do we replace it with?",
              options: ["Left child", "Right child", "Inorder successor or predecessor", "Random child"],
              answer: 2,
              explanation: "We replace the node with its inorder successor (smallest in right subtree) or predecessor (largest in left subtree) to maintain BST property."
            }
          ]
        ),
        createTopic(503, "Height of Tree", "Easy", 8,
`## Height/Depth of Binary Tree

### Height (Max Depth)

\`\`\`java
public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    
    int leftHeight = maxDepth(root.left);
    int rightHeight = maxDepth(root.right);
    
    return 1 + Math.max(leftHeight, rightHeight);
}
\`\`\`

### Minimum Depth

\`\`\`java
public int minDepth(TreeNode root) {
    if (root == null) return 0;
    
    if (root.left == null) return 1 + minDepth(root.right);
    if (root.right == null) return 1 + minDepth(root.left);
    
    return 1 + Math.min(minDepth(root.left), minDepth(root.right));
}
\`\`\`

### Check Balanced Tree

\`\`\`java
public boolean isBalanced(TreeNode root) {
    return checkHeight(root) != -1;
}

private int checkHeight(TreeNode node) {
    if (node == null) return 0;
    
    int leftHeight = checkHeight(node.left);
    if (leftHeight == -1) return -1;
    
    int rightHeight = checkHeight(node.right);
    if (rightHeight == -1) return -1;
    
    if (Math.abs(leftHeight - rightHeight) > 1) return -1;
    
    return 1 + Math.max(leftHeight, rightHeight);
}
\`\`\`

---

**Definition:** A balanced tree has left and right subtree heights differing by at most 1 for every node.`,
          [
            { label: "Tree Height - Video", url: "https://www.youtube.com/watch?v=YT1994beXn0", type: "video" },
            { label: "Height of Tree", url: "https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/", type: "article" },
            { label: "LeetCode: Max Depth", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of finding tree height?",
              options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
              answer: 2,
              explanation: "We visit each node exactly once, so time complexity is O(n)."
            }
          ]
        ),
        createTopic(504, "Lowest Common Ancestor", "Medium", 12,
`## Lowest Common Ancestor (LCA)

Find the lowest node that is an ancestor of both given nodes.

### For Binary Tree

\`\`\`java
public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    if (root == null || root == p || root == q) return root;
    
    TreeNode left = lowestCommonAncestor(root.left, p, q);
    TreeNode right = lowestCommonAncestor(root.right, p, q);
    
    if (left != null && right != null) return root;
    return left != null ? left : right;
}
\`\`\`

### For BST (Optimized)

\`\`\`java
public TreeNode lcaBST(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) {
            root = root.left;
        } else if (p.val > root.val && q.val > root.val) {
            root = root.right;
        } else {
            return root;
        }
    }
    return null;
}
\`\`\`

### Logic

- If both nodes are in left subtree, LCA is in left
- If both nodes are in right subtree, LCA is in right
- If one is left and one is right, current node is LCA

---

**Complexity:** O(n) for binary tree, O(h) for BST where h is height.`,
          [
            { label: "LCA - NeetCode", url: "https://www.youtube.com/watch?v=py3R23aAPCA", type: "video" },
            { label: "LCA Tutorial", url: "https://www.geeksforgeeks.org/lowest-common-ancestor-binary-tree-set-1/", type: "article" },
            { label: "LeetCode: LCA", url: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/", type: "practice" },
          ],
          [
            {
              q: "When is the current node the LCA of p and q?",
              options: ["When it equals p", "When it equals q", "When p and q are in different subtrees, or current node is p or q", "When it's a leaf"],
              answer: 2,
              explanation: "The LCA is found when p and q are in different subtrees (left and right), or when the current node itself is p or q."
            }
          ]
        ),
        createTopic(505, "Diameter of Tree", "Medium", 10,
`## Diameter of Binary Tree

The **diameter** is the length of the longest path between any two nodes.

### Solution

\`\`\`java
public int diameterOfBinaryTree(TreeNode root) {
    int[] diameter = new int[1];
    height(root, diameter);
    return diameter[0];
}

private int height(TreeNode node, int[] diameter) {
    if (node == null) return 0;
    
    int leftHeight = height(node.left, diameter);
    int rightHeight = height(node.right, diameter);
    
    // Update diameter (path through this node)
    diameter[0] = Math.max(diameter[0], leftHeight + rightHeight);
    
    // Return height
    return 1 + Math.max(leftHeight, rightHeight);
}
\`\`\`

### Key Insight

For each node, the longest path **through** that node is:
- leftHeight + rightHeight (edges, not nodes)

We track the maximum across all nodes.

---

**Note:** Diameter may or may not pass through root.`,
          [
            { label: "Diameter - NeetCode", url: "https://www.youtube.com/watch?v=bkxqA8Rfv04", type: "video" },
            { label: "Diameter Article", url: "https://www.geeksforgeeks.org/diameter-of-a-binary-tree/", type: "article" },
            { label: "LeetCode: Diameter", url: "https://leetcode.com/problems/diameter-of-binary-tree/", type: "practice" },
          ],
          [
            {
              q: "Does the diameter of a binary tree always pass through the root?",
              options: ["Yes, always", "No, it may pass through any node", "Only in balanced trees", "Only in BSTs"],
              answer: 1,
              explanation: "The diameter can be entirely within a subtree, not necessarily passing through the root."
            }
          ]
        ),
        createTopic(506, "Level Order Traversal", "Easy", 10,
`## Level Order Traversal (BFS)

Visit nodes level by level from top to bottom.

### Standard Level Order

\`\`\`java
public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        int size = queue.size();
        List<Integer> level = new ArrayList<>();
        
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            level.add(node.val);
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        result.add(level);
    }
    
    return result;
}
\`\`\`

### Zigzag Level Order

\`\`\`java
public List<List<Integer>> zigzagLevelOrder(TreeNode root) {
    List<List<Integer>> result = new ArrayList<>();
    if (root == null) return result;
    
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    boolean leftToRight = true;
    
    while (!queue.isEmpty()) {
        int size = queue.size();
        LinkedList<Integer> level = new LinkedList<>();
        
        for (int i = 0; i < size; i++) {
            TreeNode node = queue.poll();
            
            if (leftToRight) {
                level.addLast(node.val);
            } else {
                level.addFirst(node.val);
            }
            
            if (node.left != null) queue.offer(node.left);
            if (node.right != null) queue.offer(node.right);
        }
        
        result.add(level);
        leftToRight = !leftToRight;
    }
    
    return result;
}
\`\`\`

---

**Applications:** Shortest path in unweighted graph, finding nearest nodes.`,
          [
            { label: "Level Order - Video", url: "https://www.youtube.com/watch?v=6ZnyEApgFYg", type: "video" },
            { label: "BFS Traversal", url: "https://www.geeksforgeeks.org/level-order-tree-traversal/", type: "article" },
            { label: "LeetCode: Level Order", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", type: "practice" },
          ],
          [
            {
              q: "What data structure is used for level order traversal?",
              options: ["Stack", "Queue", "Heap", "Deque only"],
              answer: 1,
              explanation: "A queue is used to process nodes level by level, following FIFO order."
            }
          ]
        ),
        createTopic(507, "Serialize/Deserialize", "Hard", 15,
`## Serialize and Deserialize Binary Tree

Convert tree to string and back.

### Using Preorder with Null Markers

\`\`\`java
public class Codec {
    private static final String NULL = "#";
    private static final String SEP = ",";
    
    // Serialize
    public String serialize(TreeNode root) {
        StringBuilder sb = new StringBuilder();
        buildString(root, sb);
        return sb.toString();
    }
    
    private void buildString(TreeNode node, StringBuilder sb) {
        if (node == null) {
            sb.append(NULL).append(SEP);
            return;
        }
        sb.append(node.val).append(SEP);
        buildString(node.left, sb);
        buildString(node.right, sb);
    }
    
    // Deserialize
    public TreeNode deserialize(String data) {
        Queue<String> nodes = new LinkedList<>(Arrays.asList(data.split(SEP)));
        return buildTree(nodes);
    }
    
    private TreeNode buildTree(Queue<String> nodes) {
        String val = nodes.poll();
        if (val.equals(NULL)) return null;
        
        TreeNode node = new TreeNode(Integer.parseInt(val));
        node.left = buildTree(nodes);
        node.right = buildTree(nodes);
        return node;
    }
}
\`\`\`

### Using Level Order (BFS)

\`\`\`java
public String serializeBFS(TreeNode root) {
    if (root == null) return "";
    
    StringBuilder sb = new StringBuilder();
    Queue<TreeNode> queue = new LinkedList<>();
    queue.offer(root);
    
    while (!queue.isEmpty()) {
        TreeNode node = queue.poll();
        if (node == null) {
            sb.append("#,");
        } else {
            sb.append(node.val).append(",");
            queue.offer(node.left);
            queue.offer(node.right);
        }
    }
    
    return sb.toString();
}
\`\`\`

---

**Note:** Both approaches handle all tree structures including unbalanced trees.`,
          [
            { label: "Serialize Tree - NeetCode", url: "https://www.youtube.com/watch?v=u4JAi2JJhI8", type: "video" },
            { label: "Serialization Article", url: "https://www.geeksforgeeks.org/serialize-deserialize-binary-tree/", type: "article" },
            { label: "LeetCode: Serialize", url: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/", type: "practice" },
          ],
          [
            {
              q: "Why do we need null markers when serializing a binary tree?",
              options: ["For compression", "To distinguish between left and right children", "To preserve tree structure and handle missing children", "They're optional"],
              answer: 2,
              explanation: "Null markers indicate missing children, allowing us to accurately reconstruct the tree structure during deserialization."
            }
          ]
        ),
        createTopic(508, "Morris Traversal", "Hard", 18,
`## Morris Traversal

Traverse binary tree **without** recursion or stack using **O(1)** space.

### Key Idea

Use threaded binary tree concept - temporarily modify tree structure to navigate without extra space.

### Morris Inorder Traversal

\`\`\`java
public List<Integer> morrisInorder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    TreeNode curr = root;
    
    while (curr != null) {
        if (curr.left == null) {
            result.add(curr.val);
            curr = curr.right;
        } else {
            // Find inorder predecessor
            TreeNode pred = curr.left;
            while (pred.right != null && pred.right != curr) {
                pred = pred.right;
            }
            
            if (pred.right == null) {
                // Create thread
                pred.right = curr;
                curr = curr.left;
            } else {
                // Thread exists, remove it
                pred.right = null;
                result.add(curr.val);
                curr = curr.right;
            }
        }
    }
    
    return result;
}
\`\`\`

### Morris Preorder

\`\`\`java
public List<Integer> morrisPreorder(TreeNode root) {
    List<Integer> result = new ArrayList<>();
    TreeNode curr = root;
    
    while (curr != null) {
        if (curr.left == null) {
            result.add(curr.val);
            curr = curr.right;
        } else {
            TreeNode pred = curr.left;
            while (pred.right != null && pred.right != curr) {
                pred = pred.right;
            }
            
            if (pred.right == null) {
                result.add(curr.val);  // Visit before going left
                pred.right = curr;
                curr = curr.left;
            } else {
                pred.right = null;
                curr = curr.right;
            }
        }
    }
    
    return result;
}
\`\`\`

### Complexity

- **Time:** O(n) - each edge traversed at most twice
- **Space:** O(1) - no extra space for recursion/stack

---

**Trade-off:** O(1) space at cost of temporarily modifying tree structure.`,
          [
            { label: "Morris Traversal - Video", url: "https://www.youtube.com/watch?v=wGXB9OWhPTg", type: "video" },
            { label: "Morris Traversal Article", url: "https://www.geeksforgeeks.org/morris-traversal-for-preorder/", type: "article" },
            { label: "Practice Trees", url: "https://leetcode.com/tag/tree/", type: "practice" },
          ],
          [
            {
              q: "What is the space complexity of Morris Traversal?",
              options: ["O(n)", "O(log n)", "O(h)", "O(1)"],
              answer: 3,
              explanation: "Morris traversal achieves O(1) space by temporarily threading the tree instead of using recursion stack."
            }
          ]
        ),
      ]
    },
    // Continue with more modules...
    {
      id: 6,
      title: "Graphs",
      emoji: "🕸️",
      topics: [
        createTopic(601, "BFS & DFS", "Medium", 15,
`## Graph Traversal: BFS & DFS

### Graph Representation

\`\`\`java
// Adjacency List
List<List<Integer>> graph = new ArrayList<>();
for (int i = 0; i < n; i++) {
    graph.add(new ArrayList<>());
}
// Add edge: graph.get(u).add(v);
\`\`\`

### Breadth-First Search (BFS)

\`\`\`java
public void bfs(int start, List<List<Integer>> graph) {
    boolean[] visited = new boolean[graph.size()];
    Queue<Integer> queue = new LinkedList<>();
    
    queue.offer(start);
    visited[start] = true;
    
    while (!queue.isEmpty()) {
        int node = queue.poll();
        System.out.println(node);
        
        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                visited[neighbor] = true;
                queue.offer(neighbor);
            }
        }
    }
}
\`\`\`

### Depth-First Search (DFS)

\`\`\`java
public void dfs(int node, List<List<Integer>> graph, boolean[] visited) {
    visited[node] = true;
    System.out.println(node);
    
    for (int neighbor : graph.get(node)) {
        if (!visited[neighbor]) {
            dfs(neighbor, graph, visited);
        }
    }
}

// Iterative DFS
public void dfsIterative(int start, List<List<Integer>> graph) {
    boolean[] visited = new boolean[graph.size()];
    Stack<Integer> stack = new Stack<>();
    
    stack.push(start);
    
    while (!stack.isEmpty()) {
        int node = stack.pop();
        if (visited[node]) continue;
        
        visited[node] = true;
        System.out.println(node);
        
        for (int neighbor : graph.get(node)) {
            if (!visited[neighbor]) {
                stack.push(neighbor);
            }
        }
    }
}
\`\`\`

### BFS vs DFS

| Aspect | BFS | DFS |
|--------|-----|-----|
| Data Structure | Queue | Stack/Recursion |
| Best For | Shortest path (unweighted) | Connectivity, cycles |
| Space | O(width) | O(depth) |
| Order | Level by level | Deep then backtrack |

---

**Applications:** BFS for shortest path, level order. DFS for connectivity, topological sort, cycle detection.`,
          [
            { label: "BFS & DFS - Video", url: "https://www.youtube.com/watch?v=tWVWeAqZ0WU", type: "video" },
            { label: "Graph Traversals", url: "https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/", type: "article" },
            { label: "LeetCode: Number of Islands", url: "https://leetcode.com/problems/number-of-islands/", type: "practice" },
          ],
          [
            {
              q: "Which traversal is better for finding shortest path in an unweighted graph?",
              options: ["DFS", "BFS", "Both are equal", "Neither"],
              answer: 1,
              explanation: "BFS explores nodes level by level, guaranteeing the shortest path (in terms of edges) is found first."
            }
          ]
        ),
        createTopic(602, "Dijkstra's Algorithm", "Medium", 18,
`## Dijkstra's Algorithm

Find shortest path from source to all vertices in a weighted graph with non-negative edges.

### Implementation

\`\`\`java
public int[] dijkstra(int n, List<int[]>[] graph, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    
    // Min-heap: {distance, node}
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, src});
    
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], u = curr[1];
        
        if (d > dist[u]) continue; // Skip outdated
        
        for (int[] edge : graph[u]) {
            int v = edge[0], w = edge[1];
            
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    
    return dist;
}
\`\`\`

### With Path Reconstruction

\`\`\`java
public List<Integer> shortestPath(int n, List<int[]>[] graph, int src, int dest) {
    int[] dist = new int[n];
    int[] parent = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    Arrays.fill(parent, -1);
    dist[src] = 0;
    
    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[0] - b[0]);
    pq.offer(new int[]{0, src});
    
    while (!pq.isEmpty()) {
        int[] curr = pq.poll();
        int d = curr[0], u = curr[1];
        
        if (d > dist[u]) continue;
        
        for (int[] edge : graph[u]) {
            int v = edge[0], w = edge[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                parent[v] = u;
                pq.offer(new int[]{dist[v], v});
            }
        }
    }
    
    // Reconstruct path
    List<Integer> path = new ArrayList<>();
    for (int at = dest; at != -1; at = parent[at]) {
        path.add(at);
    }
    Collections.reverse(path);
    return path;
}
\`\`\`

### Complexity

- **Time:** O((V + E) log V) with min-heap
- **Space:** O(V)

---

**Limitation:** Doesn't work with negative edge weights (use Bellman-Ford instead).`,
          [
            { label: "Dijkstra - NeetCode", url: "https://www.youtube.com/watch?v=XB4MIexjvY0", type: "video" },
            { label: "Dijkstra Tutorial", url: "https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-algo-7/", type: "article" },
            { label: "LeetCode: Network Delay", url: "https://leetcode.com/problems/network-delay-time/", type: "practice" },
          ],
          [
            {
              q: "What is the limitation of Dijkstra's algorithm?",
              options: ["Can't handle cycles", "Can't handle negative edge weights", "Only works on trees", "Too slow for large graphs"],
              answer: 1,
              explanation: "Dijkstra's algorithm may give incorrect results with negative edge weights because it assumes once a node is processed, its shortest distance is final."
            }
          ]
        ),
        createTopic(603, "Topological Sort", "Medium", 12,
`## Topological Sort

Linear ordering of vertices in a DAG such that for every edge u→v, u comes before v.

### Kahn's Algorithm (BFS)

\`\`\`java
public List<Integer> topologicalSort(int n, List<List<Integer>> graph) {
    int[] inDegree = new int[n];
    
    // Calculate in-degrees
    for (int u = 0; u < n; u++) {
        for (int v : graph.get(u)) {
            inDegree[v]++;
        }
    }
    
    // Add vertices with 0 in-degree to queue
    Queue<Integer> queue = new LinkedList<>();
    for (int i = 0; i < n; i++) {
        if (inDegree[i] == 0) queue.offer(i);
    }
    
    List<Integer> result = new ArrayList<>();
    
    while (!queue.isEmpty()) {
        int u = queue.poll();
        result.add(u);
        
        for (int v : graph.get(u)) {
            inDegree[v]--;
            if (inDegree[v] == 0) {
                queue.offer(v);
            }
        }
    }
    
    // Check for cycle
    return result.size() == n ? result : new ArrayList<>();
}
\`\`\`

### DFS Approach

\`\`\`java
public List<Integer> topologicalSortDFS(int n, List<List<Integer>> graph) {
    boolean[] visited = new boolean[n];
    Stack<Integer> stack = new Stack<>();
    
    for (int i = 0; i < n; i++) {
        if (!visited[i]) {
            dfs(i, graph, visited, stack);
        }
    }
    
    List<Integer> result = new ArrayList<>();
    while (!stack.isEmpty()) {
        result.add(stack.pop());
    }
    return result;
}

private void dfs(int u, List<List<Integer>> graph, boolean[] visited, Stack<Integer> stack) {
    visited[u] = true;
    
    for (int v : graph.get(u)) {
        if (!visited[v]) {
            dfs(v, graph, visited, stack);
        }
    }
    
    stack.push(u); // Add after all descendants
}
\`\`\`

### Applications

- Course scheduling (prerequisites)
- Build systems (dependency order)
- Task scheduling

---

**Note:** Topological sort is only possible for DAGs (Directed Acyclic Graphs).`,
          [
            { label: "Topological Sort - Video", url: "https://www.youtube.com/watch?v=eL-KzMXSXXI", type: "video" },
            { label: "Topological Sort Article", url: "https://www.geeksforgeeks.org/topological-sorting/", type: "article" },
            { label: "LeetCode: Course Schedule", url: "https://leetcode.com/problems/course-schedule/", type: "practice" },
          ],
          [
            {
              q: "What type of graph is required for topological sorting?",
              options: ["Any graph", "Undirected graph", "DAG (Directed Acyclic Graph)", "Complete graph"],
              answer: 2,
              explanation: "Topological sorting is only defined for DAGs because cycles would create contradictory ordering requirements."
            }
          ]
        ),
        createTopic(604, "Union Find", "Medium", 15,
`## Union Find (Disjoint Set Union)

Efficiently manage disjoint sets with union and find operations.

### Implementation with Path Compression and Union by Rank

\`\`\`java
class UnionFind {
    private int[] parent;
    private int[] rank;
    
    public UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            rank[i] = 0;
        }
    }
    
    // Find with path compression
    public int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
    
    // Union by rank
    public boolean union(int x, int y) {
        int px = find(x), py = find(y);
        
        if (px == py) return false; // Already in same set
        
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
        
        return true;
    }
    
    public boolean connected(int x, int y) {
        return find(x) == find(y);
    }
}
\`\`\`

### Applications

\`\`\`java
// Detect cycle in undirected graph
public boolean hasCycle(int n, int[][] edges) {
    UnionFind uf = new UnionFind(n);
    
    for (int[] edge : edges) {
        if (!uf.union(edge[0], edge[1])) {
            return true; // Edge connects nodes already in same component
        }
    }
    
    return false;
}

// Count connected components
public int countComponents(int n, int[][] edges) {
    UnionFind uf = new UnionFind(n);
    int components = n;
    
    for (int[] edge : edges) {
        if (uf.union(edge[0], edge[1])) {
            components--;
        }
    }
    
    return components;
}
\`\`\`

### Complexity

- **Find:** O(α(n)) ≈ O(1) amortized (inverse Ackermann)
- **Union:** O(α(n)) ≈ O(1) amortized
- **Space:** O(n)

---

**Use Cases:** Kruskal's MST, connected components, cycle detection, dynamic connectivity.`,
          [
            { label: "Union Find - Video", url: "https://www.youtube.com/watch?v=ibjEGG7ylHk", type: "video" },
            { label: "DSU Tutorial", url: "https://www.geeksforgeeks.org/union-find/", type: "article" },
            { label: "LeetCode: Number of Provinces", url: "https://leetcode.com/problems/number-of-provinces/", type: "practice" },
          ],
          [
            {
              q: "What optimization makes Union Find nearly O(1) per operation?",
              options: ["Using arrays", "Path compression and union by rank", "Sorting elements", "Using hash tables"],
              answer: 1,
              explanation: "Path compression flattens the tree during find, and union by rank keeps trees balanced, resulting in nearly constant time operations."
            }
          ]
        ),
        createTopic(605, "Kruskal's MST", "Medium", 12,
`## Kruskal's Algorithm - Minimum Spanning Tree

Build MST by greedily adding edges in increasing weight order, avoiding cycles.

### Implementation

\`\`\`java
public int kruskalMST(int n, int[][] edges) {
    // Sort edges by weight
    Arrays.sort(edges, (a, b) -> a[2] - b[2]);
    
    UnionFind uf = new UnionFind(n);
    int mstWeight = 0;
    int edgesUsed = 0;
    
    for (int[] edge : edges) {
        int u = edge[0], v = edge[1], weight = edge[2];
        
        if (uf.union(u, v)) {
            mstWeight += weight;
            edgesUsed++;
            
            if (edgesUsed == n - 1) break; // MST complete
        }
    }
    
    return edgesUsed == n - 1 ? mstWeight : -1; // -1 if not connected
}
\`\`\`

### Get MST Edges

\`\`\`java
public List<int[]> getMSTEdges(int n, int[][] edges) {
    Arrays.sort(edges, (a, b) -> a[2] - b[2]);
    
    UnionFind uf = new UnionFind(n);
    List<int[]> mstEdges = new ArrayList<>();
    
    for (int[] edge : edges) {
        if (uf.union(edge[0], edge[1])) {
            mstEdges.add(edge);
            if (mstEdges.size() == n - 1) break;
        }
    }
    
    return mstEdges;
}
\`\`\`

### Complexity

- **Time:** O(E log E) for sorting + O(E × α(V)) for union-find ≈ O(E log E)
- **Space:** O(V) for union-find

---

**Comparison:** Kruskal's is better for sparse graphs, Prim's for dense graphs.`,
          [
            { label: "Kruskal's Algorithm - Video", url: "https://www.youtube.com/watch?v=4ZlRH0eK-qQ", type: "video" },
            { label: "MST Tutorial", url: "https://www.geeksforgeeks.org/kruskals-minimum-spanning-tree-algorithm-greedy-algo-2/", type: "article" },
            { label: "LeetCode: Min Cost Connections", url: "https://leetcode.com/problems/min-cost-to-connect-all-points/", type: "practice" },
          ],
          [
            {
              q: "What data structure does Kruskal's algorithm use to detect cycles?",
              options: ["Stack", "Queue", "Union Find", "Heap"],
              answer: 2,
              explanation: "Union Find efficiently detects whether adding an edge would create a cycle by checking if both vertices are already in the same component."
            }
          ]
        ),
        createTopic(606, "Bellman-Ford", "Medium", 12,
`## Bellman-Ford Algorithm

Find shortest paths from source to all vertices. Works with **negative edges** and detects negative cycles.

### Implementation

\`\`\`java
public int[] bellmanFord(int n, int[][] edges, int src) {
    int[] dist = new int[n];
    Arrays.fill(dist, Integer.MAX_VALUE);
    dist[src] = 0;
    
    // Relax all edges n-1 times
    for (int i = 0; i < n - 1; i++) {
        for (int[] edge : edges) {
            int u = edge[0], v = edge[1], w = edge[2];
            
            if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
            }
        }
    }
    
    // Check for negative cycle
    for (int[] edge : edges) {
        int u = edge[0], v = edge[1], w = edge[2];
        if (dist[u] != Integer.MAX_VALUE && dist[u] + w < dist[v]) {
            return null; // Negative cycle exists
        }
    }
    
    return dist;
}
\`\`\`

### Why n-1 iterations?

In worst case, shortest path has n-1 edges (visits all vertices). Each iteration guarantees at least one more vertex gets its final shortest distance.

### Bellman-Ford vs Dijkstra

| Aspect | Bellman-Ford | Dijkstra |
|--------|-------------|----------|
| Negative edges | Yes | No |
| Negative cycle detection | Yes | No |
| Time complexity | O(V × E) | O((V + E) log V) |
| Use case | When negative edges exist | Otherwise (faster) |

---

**Application:** Arbitrage detection in currency exchange, routing protocols (RIP).`,
          [
            { label: "Bellman-Ford - Video", url: "https://www.youtube.com/watch?v=lyw4FaxrwHg", type: "video" },
            { label: "Bellman-Ford Article", url: "https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/", type: "article" },
            { label: "LeetCode: Cheapest Flights", url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/", type: "practice" },
          ],
          [
            {
              q: "What advantage does Bellman-Ford have over Dijkstra?",
              options: ["Faster execution", "Handles negative edge weights", "Uses less memory", "Works on undirected graphs only"],
              answer: 1,
              explanation: "Bellman-Ford can handle negative edge weights and detect negative cycles, which Dijkstra cannot."
            }
          ]
        ),
        createTopic(607, "Floyd-Warshall", "Medium", 12,
`## Floyd-Warshall Algorithm

Find shortest paths between **all pairs** of vertices. Works with negative edges (but not negative cycles).

### Implementation

\`\`\`java
public int[][] floydWarshall(int n, int[][] graph) {
    int[][] dist = new int[n][n];
    int INF = Integer.MAX_VALUE / 2;
    
    // Initialize
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == j) dist[i][j] = 0;
            else if (graph[i][j] != 0) dist[i][j] = graph[i][j];
            else dist[i][j] = INF;
        }
    }
    
    // k = intermediate vertex
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
    
    return dist;
}
\`\`\`

### Detect Negative Cycle

\`\`\`java
// After Floyd-Warshall, check diagonal
for (int i = 0; i < n; i++) {
    if (dist[i][i] < 0) {
        // Negative cycle exists
    }
}
\`\`\`

### Complexity

- **Time:** O(V³)
- **Space:** O(V²)

---

**Use Case:** When you need all-pairs shortest paths and V is small (< 1000).`,
          [
            { label: "Floyd-Warshall - Video", url: "https://www.youtube.com/watch?v=4OQeCuLYj-4", type: "video" },
            { label: "Floyd-Warshall Article", url: "https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/", type: "article" },
            { label: "Practice Graphs", url: "https://leetcode.com/tag/graph/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of Floyd-Warshall?",
              options: ["O(V + E)", "O(V²)", "O(V³)", "O(V × E)"],
              answer: 2,
              explanation: "Floyd-Warshall has three nested loops over all vertices, giving O(V³) time complexity."
            }
          ]
        ),
        createTopic(608, "Cycle Detection in Graph", "Medium", 12,
`## Cycle Detection in Graphs

### Undirected Graph - Using DFS

\`\`\`java
public boolean hasCycleUndirected(List<List<Integer>> graph, int n) {
    boolean[] visited = new boolean[n];
    
    for (int i = 0; i < n; i++) {
        if (!visited[i]) {
            if (dfsCycleUndirected(graph, i, visited, -1)) {
                return true;
            }
        }
    }
    return false;
}

private boolean dfsCycleUndirected(List<List<Integer>> graph, int node, boolean[] visited, int parent) {
    visited[node] = true;
    
    for (int neighbor : graph.get(node)) {
        if (!visited[neighbor]) {
            if (dfsCycleUndirected(graph, neighbor, visited, node)) {
                return true;
            }
        } else if (neighbor != parent) {
            return true; // Back edge found
        }
    }
    
    return false;
}
\`\`\`

### Directed Graph - Using Colors

\`\`\`java
public boolean hasCycleDirected(List<List<Integer>> graph, int n) {
    int[] color = new int[n]; // 0=white, 1=gray, 2=black
    
    for (int i = 0; i < n; i++) {
        if (color[i] == 0) {
            if (dfsCycleDirected(graph, i, color)) {
                return true;
            }
        }
    }
    return false;
}

private boolean dfsCycleDirected(List<List<Integer>> graph, int node, int[] color) {
    color[node] = 1; // Processing
    
    for (int neighbor : graph.get(node)) {
        if (color[neighbor] == 1) {
            return true; // Back edge to ancestor
        }
        if (color[neighbor] == 0 && dfsCycleDirected(graph, neighbor, color)) {
            return true;
        }
    }
    
    color[node] = 2; // Done
    return false;
}
\`\`\`

### Comparison

| Graph Type | Detection Method | Key |
|-----------|------------------|-----|
| Undirected | DFS with parent tracking | Visited neighbor ≠ parent |
| Directed | DFS with 3 colors | Gray node found during traversal |
| Undirected | Union Find | Union returns false (same set) |

---

**Note:** For directed graphs, parent tracking doesn't work because u→v and v→u are different edges.`,
          [
            { label: "Cycle Detection - Video", url: "https://www.youtube.com/watch?v=rKQaZuoUR4M", type: "video" },
            { label: "Cycle Detection Article", url: "https://www.geeksforgeeks.org/detect-cycle-in-a-graph/", type: "article" },
            { label: "LeetCode: Course Schedule", url: "https://leetcode.com/problems/course-schedule/", type: "practice" },
          ],
          [
            {
              q: "Why does the parent tracking method not work for directed graphs?",
              options: ["It's too slow", "Directed graphs don't have cycles", "u→v doesn't imply v→u, so parent concept doesn't apply", "It uses too much memory"],
              answer: 2,
              explanation: "In directed graphs, edges are one-way, so the parent concept from undirected graphs doesn't apply. We need color marking instead."
            }
          ]
        ),
      ]
    },
    {
      id: 7,
      title: "Dynamic Programming",
      emoji: "🧠",
      topics: [
        createTopic(701, "Fibonacci Variants", "Easy", 10,
`## Fibonacci and DP Introduction

### Recursive (Exponential)

\`\`\`java
public int fibRecursive(int n) {
    if (n <= 1) return n;
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}
// Time: O(2^n), Space: O(n)
\`\`\`

### Memoization (Top-Down)

\`\`\`java
public int fibMemo(int n, int[] memo) {
    if (n <= 1) return n;
    if (memo[n] != 0) return memo[n];
    
    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
    return memo[n];
}
// Time: O(n), Space: O(n)
\`\`\`

### Tabulation (Bottom-Up)

\`\`\`java
public int fibDP(int n) {
    if (n <= 1) return n;
    
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    
    return dp[n];
}
// Time: O(n), Space: O(n)
\`\`\`

### Space Optimized

\`\`\`java
public int fibOptimized(int n) {
    if (n <= 1) return n;
    
    int prev2 = 0, prev1 = 1;
    
    for (int i = 2; i <= n; i++) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    
    return prev1;
}
// Time: O(n), Space: O(1)
\`\`\`

### Variants

| Problem | Recurrence |
|---------|------------|
| Climbing Stairs | dp[i] = dp[i-1] + dp[i-2] |
| Tribonacci | dp[i] = dp[i-1] + dp[i-2] + dp[i-3] |
| Min Cost Climbing | dp[i] = cost[i] + min(dp[i-1], dp[i-2]) |

---

**DP Pattern:** Identify overlapping subproblems, define recurrence, memoize or tabulate.`,
          [
            { label: "DP Introduction - Video", url: "https://www.youtube.com/watch?v=vYquumk4nWw", type: "video" },
            { label: "DP Tutorial", url: "https://www.geeksforgeeks.org/dynamic-programming/", type: "article" },
            { label: "LeetCode: Climbing Stairs", url: "https://leetcode.com/problems/climbing-stairs/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of naive recursive Fibonacci?",
              options: ["O(n)", "O(n²)", "O(2^n)", "O(log n)"],
              answer: 2,
              explanation: "Naive recursion makes two recursive calls per level, leading to exponential O(2^n) time complexity."
            }
          ]
        ),
        createTopic(702, "0/1 Knapsack", "Medium", 15,
`## 0/1 Knapsack Problem

Given items with weights and values, maximize value within weight capacity. Each item can be taken at most once.

### Recursive

\`\`\`java
public int knapsackRecursive(int[] weights, int[] values, int W, int n) {
    if (n == 0 || W == 0) return 0;
    
    if (weights[n - 1] > W) {
        return knapsackRecursive(weights, values, W, n - 1);
    }
    
    return Math.max(
        values[n - 1] + knapsackRecursive(weights, values, W - weights[n - 1], n - 1),
        knapsackRecursive(weights, values, W, n - 1)
    );
}
\`\`\`

### 2D DP

\`\`\`java
public int knapsack(int[] weights, int[] values, int W) {
    int n = weights.length;
    int[][] dp = new int[n + 1][W + 1];
    
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= W; w++) {
            if (weights[i - 1] <= w) {
                dp[i][w] = Math.max(
                    values[i - 1] + dp[i - 1][w - weights[i - 1]],
                    dp[i - 1][w]
                );
            } else {
                dp[i][w] = dp[i - 1][w];
            }
        }
    }
    
    return dp[n][W];
}
\`\`\`

### 1D Space Optimized

\`\`\`java
public int knapsackOptimized(int[] weights, int[] values, int W) {
    int n = weights.length;
    int[] dp = new int[W + 1];
    
    for (int i = 0; i < n; i++) {
        for (int w = W; w >= weights[i]; w--) {  // Traverse backwards!
            dp[w] = Math.max(dp[w], values[i] + dp[w - weights[i]]);
        }
    }
    
    return dp[W];
}
\`\`\`

### Why Traverse Backwards?

In 1D DP, going forwards would use updated values (making it unbounded knapsack). Going backwards ensures we use values from previous item.

---

**Variations:** Unbounded knapsack (traverse forwards), subset sum, partition equal subset.`,
          [
            { label: "0/1 Knapsack - Video", url: "https://www.youtube.com/watch?v=8LusJS5-AGo", type: "video" },
            { label: "Knapsack Tutorial", url: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/", type: "article" },
            { label: "LeetCode: Partition Equal Subset", url: "https://leetcode.com/problems/partition-equal-subset-sum/", type: "practice" },
          ],
          [
            {
              q: "Why do we traverse weight backwards in space-optimized 0/1 knapsack?",
              options: ["For efficiency", "To avoid using an item multiple times", "Random choice", "For correct indexing"],
              answer: 1,
              explanation: "Traversing backwards ensures each item is used at most once, as we're using values before they're updated in the current iteration."
            }
          ]
        ),
        createTopic(703, "Longest Common Subsequence", "Medium", 12,
`## Longest Common Subsequence (LCS)

Find the longest subsequence common to two strings.

### Recursive

\`\`\`java
public int lcsRecursive(String s1, String s2, int i, int j) {
    if (i == 0 || j == 0) return 0;
    
    if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
        return 1 + lcsRecursive(s1, s2, i - 1, j - 1);
    }
    
    return Math.max(
        lcsRecursive(s1, s2, i - 1, j),
        lcsRecursive(s1, s2, i, j - 1)
    );
}
\`\`\`

### 2D DP

\`\`\`java
public int lcs(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    return dp[m][n];
}
\`\`\`

### Print LCS

\`\`\`java
public String printLCS(String s1, String s2) {
    int m = s1.length(), n = s2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    // Fill DP table
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    // Backtrack to find LCS
    StringBuilder lcs = new StringBuilder();
    int i = m, j = n;
    while (i > 0 && j > 0) {
        if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
            lcs.append(s1.charAt(i - 1));
            i--; j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }
    
    return lcs.reverse().toString();
}
\`\`\`

### Related Problems

| Problem | Approach |
|---------|----------|
| Shortest Common Supersequence | m + n - LCS |
| Longest Palindromic Subsequence | LCS(s, reverse(s)) |
| Edit Distance | Similar DP structure |

---

**Complexity:** O(m × n) time and space, can be optimized to O(min(m, n)) space.`,
          [
            { label: "LCS - NeetCode", url: "https://www.youtube.com/watch?v=Ua0GhsJSlWM", type: "video" },
            { label: "LCS Tutorial", url: "https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/", type: "article" },
            { label: "LeetCode: LCS", url: "https://leetcode.com/problems/longest-common-subsequence/", type: "practice" },
          ],
          [
            {
              q: "What is the recurrence relation for LCS when characters match?",
              options: ["dp[i][j] = max(dp[i-1][j], dp[i][j-1])", "dp[i][j] = 1 + dp[i-1][j-1]", "dp[i][j] = dp[i-1][j] + dp[i][j-1]", "dp[i][j] = 1"],
              answer: 1,
              explanation: "When characters match, we extend the LCS by 1 from the diagonal cell (excluding both matched characters)."
            }
          ]
        ),
        createTopic(704, "Longest Increasing Subsequence", "Medium", 12,
`## Longest Increasing Subsequence (LIS)

Find the longest strictly increasing subsequence.

### O(n²) DP

\`\`\`java
public int lengthOfLIS(int[] nums) {
    int n = nums.length;
    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    int maxLen = 1;
    
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (nums[i] > nums[j]) {
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        maxLen = Math.max(maxLen, dp[i]);
    }
    
    return maxLen;
}
\`\`\`

### O(n log n) with Binary Search

\`\`\`java
public int lengthOfLISOptimized(int[] nums) {
    List<Integer> sub = new ArrayList<>();
    
    for (int num : nums) {
        int pos = binarySearch(sub, num);
        
        if (pos == sub.size()) {
            sub.add(num);
        } else {
            sub.set(pos, num);
        }
    }
    
    return sub.size();
}

private int binarySearch(List<Integer> sub, int target) {
    int left = 0, right = sub.size();
    
    while (left < right) {
        int mid = left + (right - left) / 2;
        if (sub.get(mid) < target) {
            left = mid + 1;
        } else {
            right = mid;
        }
    }
    
    return left;
}
\`\`\`

### Key Insight of O(n log n) Solution

Maintain array \`sub\` where:
- sub[i] = smallest ending element of all increasing subsequences of length i+1
- For each number, find its position in sub using binary search
- This doesn't give actual LIS, but gives correct length

### Variants

| Problem | Modification |
|---------|--------------|
| Non-decreasing | Use >= instead of > |
| Number of LIS | Track count at each length |
| Print LIS | Track predecessors |

---

**Applications:** Box stacking, Russian doll envelopes, patience sorting.`,
          [
            { label: "LIS - NeetCode", url: "https://www.youtube.com/watch?v=cjWnW0hdF1Y", type: "video" },
            { label: "LIS Tutorial", url: "https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/", type: "article" },
            { label: "LeetCode: LIS", url: "https://leetcode.com/problems/longest-increasing-subsequence/", type: "practice" },
          ],
          [
            {
              q: "What is the time complexity of the optimized LIS solution?",
              options: ["O(n)", "O(n²)", "O(n log n)", "O(2^n)"],
              answer: 2,
              explanation: "The optimized solution processes each element once with a binary search (log n), giving O(n log n) total."
            }
          ]
        ),
        createTopic(705, "Matrix Chain Multiplication", "Hard", 15,
`## Matrix Chain Multiplication

Find the most efficient way to multiply a chain of matrices.

### Problem

Given matrices A1, A2, ..., An with dimensions p0×p1, p1×p2, ..., p(n-1)×pn, find minimum scalar multiplications needed.

### Recursive

\`\`\`java
public int mcmRecursive(int[] p, int i, int j) {
    if (i == j) return 0;
    
    int minCost = Integer.MAX_VALUE;
    
    for (int k = i; k < j; k++) {
        int cost = mcmRecursive(p, i, k) + mcmRecursive(p, k + 1, j)
                 + p[i - 1] * p[k] * p[j];
        minCost = Math.min(minCost, cost);
    }
    
    return minCost;
}
\`\`\`

### DP Solution

\`\`\`java
public int matrixChainOrder(int[] p) {
    int n = p.length - 1;
    int[][] dp = new int[n + 1][n + 1];
    
    // dp[i][j] = min cost to multiply matrices i to j
    
    // Length = 1: single matrix, cost = 0
    
    for (int len = 2; len <= n; len++) {
        for (int i = 1; i <= n - len + 1; i++) {
            int j = i + len - 1;
            dp[i][j] = Integer.MAX_VALUE;
            
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i - 1] * p[k] * p[j];
                dp[i][j] = Math.min(dp[i][j], cost);
            }
        }
    }
    
    return dp[1][n];
}
\`\`\`

### Example

\`\`\`
Matrices: A1(10×30), A2(30×5), A3(5×60)
p = [10, 30, 5, 60]

Ways to parenthesize:
(A1 × A2) × A3 = 10×30×5 + 10×5×60 = 1500 + 3000 = 4500
A1 × (A2 × A3) = 30×5×60 + 10×30×60 = 9000 + 18000 = 27000

Answer: 4500
\`\`\`

---

**Pattern:** Partition DP - try all ways to split and take minimum.`,
          [
            { label: "MCM - Abdul Bari", url: "https://www.youtube.com/watch?v=prx1psByp7U", type: "video" },
            { label: "MCM Tutorial", url: "https://www.geeksforgeeks.org/matrix-chain-multiplication-dp-8/", type: "article" },
            { label: "LeetCode: Burst Balloons", url: "https://leetcode.com/problems/burst-balloons/", type: "practice" },
          ],
          [
            {
              q: "What type of DP pattern is Matrix Chain Multiplication?",
              options: ["Linear DP", "Partition DP", "Knapsack DP", "String DP"],
              answer: 1,
              explanation: "MCM is a partition DP problem where we try all possible ways to partition the problem and find the optimal one."
            }
          ]
        ),
        createTopic(706, "Coin Change", "Medium", 12,
`## Coin Change

### Problem 1: Minimum Coins

Find minimum coins needed to make amount.

\`\`\`java
public int coinChange(int[] coins, int amount) {
    int[] dp = new int[amount + 1];
    Arrays.fill(dp, amount + 1); // Use amount+1 as infinity
    dp[0] = 0;
    
    for (int i = 1; i <= amount; i++) {
        for (int coin : coins) {
            if (coin <= i) {
                dp[i] = Math.min(dp[i], dp[i - coin] + 1);
            }
        }
    }
    
    return dp[amount] > amount ? -1 : dp[amount];
}
\`\`\`

### Problem 2: Number of Ways

Count number of ways to make amount.

\`\`\`java
public int change(int amount, int[] coins) {
    int[] dp = new int[amount + 1];
    dp[0] = 1;
    
    for (int coin : coins) {
        for (int i = coin; i <= amount; i++) {
            dp[i] += dp[i - coin];
        }
    }
    
    return dp[amount];
}
\`\`\`

### Loop Order Matters!

**Combinations (each coin type once):**
\`\`\`java
for (int coin : coins) {
    for (int i = coin; i <= amount; i++) {
        // Process each coin, then amounts
    }
}
\`\`\`

**Permutations (order matters):**
\`\`\`java
for (int i = 1; i <= amount; i++) {
    for (int coin : coins) {
        // Process each amount, then coins
    }
}
\`\`\`

---

**Key Insight:** Outer loop determines whether we count ordered or unordered combinations.`,
          [
            { label: "Coin Change - NeetCode", url: "https://www.youtube.com/watch?v=H9bfqozjoqs", type: "video" },
            { label: "Coin Change Tutorial", url: "https://www.geeksforgeeks.org/coin-change-dp-7/", type: "article" },
            { label: "LeetCode: Coin Change", url: "https://leetcode.com/problems/coin-change/", type: "practice" },
          ],
          [
            {
              q: "What determines whether we count combinations or permutations in coin change?",
              options: ["The coin values", "The amount", "The order of loops (coins vs amount)", "The number of coins"],
              answer: 2,
              explanation: "Looping over coins first then amounts gives combinations; looping over amounts first then coins gives permutations."
            }
          ]
        ),
        createTopic(707, "Edit Distance", "Hard", 15,
`## Edit Distance (Levenshtein Distance)

Minimum operations (insert, delete, replace) to convert one string to another.

### Recursive

\`\`\`java
public int editDistanceRecursive(String s1, String s2, int i, int j) {
    if (i == 0) return j; // Insert all of s2
    if (j == 0) return i; // Delete all of s1
    
    if (s1.charAt(i - 1) == s2.charAt(j - 1)) {
        return editDistanceRecursive(s1, s2, i - 1, j - 1);
    }
    
    return 1 + Math.min(
        editDistanceRecursive(s1, s2, i, j - 1),     // Insert
        Math.min(
            editDistanceRecursive(s1, s2, i - 1, j),     // Delete
            editDistanceRecursive(s1, s2, i - 1, j - 1)  // Replace
        )
    );
}
\`\`\`

### DP Solution

\`\`\`java
public int minDistance(String word1, String word2) {
    int m = word1.length(), n = word2.length();
    int[][] dp = new int[m + 1][n + 1];
    
    // Base cases
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (word1.charAt(i - 1) == word2.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i][j - 1],      // Insert
                    Math.min(
                        dp[i - 1][j],      // Delete
                        dp[i - 1][j - 1]   // Replace
                    )
                );
            }
        }
    }
    
    return dp[m][n];
}
\`\`\`

### Operations Explained

| Operation | Transition |
|-----------|------------|
| Insert | dp[i][j-1] + 1 |
| Delete | dp[i-1][j] + 1 |
| Replace | dp[i-1][j-1] + 1 |
| Match | dp[i-1][j-1] |

---

**Applications:** Spell checking, DNA sequence alignment, diff algorithms.`,
          [
            { label: "Edit Distance - NeetCode", url: "https://www.youtube.com/watch?v=XYi2-LPrwm4", type: "video" },
            { label: "Edit Distance Tutorial", url: "https://www.geeksforgeeks.org/edit-distance-dp-5/", type: "article" },
            { label: "LeetCode: Edit Distance", url: "https://leetcode.com/problems/edit-distance/", type: "practice" },
          ],
          [
            {
              q: "Which transition represents 'insert' operation in edit distance?",
              options: ["dp[i-1][j-1]", "dp[i-1][j]", "dp[i][j-1]", "dp[i][j]"],
              answer: 2,
              explanation: "Insert adds a character to s1 to match s2, so we look at dp[i][j-1] (s2 index decreases, s1 stays same)."
            }
          ]
        ),
        createTopic(708, "Partition Equal Subset", "Medium", 12,
`## Partition Equal Subset Sum

Determine if array can be partitioned into two subsets with equal sum.

### Key Insight

This is equivalent to: can we find a subset with sum = totalSum / 2?

### Solution

\`\`\`java
public boolean canPartition(int[] nums) {
    int sum = 0;
    for (int num : nums) sum += num;
    
    if (sum % 2 != 0) return false;
    
    int target = sum / 2;
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    
    for (int num : nums) {
        for (int j = target; j >= num; j--) {
            dp[j] = dp[j] || dp[j - num];
        }
    }
    
    return dp[target];
}
\`\`\`

### 2D Version (More Intuitive)

\`\`\`java
public boolean canPartition2D(int[] nums) {
    int sum = 0;
    for (int num : nums) sum += num;
    
    if (sum % 2 != 0) return false;
    
    int target = sum / 2;
    int n = nums.length;
    boolean[][] dp = new boolean[n + 1][target + 1];
    
    // Empty subset has sum 0
    for (int i = 0; i <= n; i++) dp[i][0] = true;
    
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= target; j++) {
            if (nums[i - 1] <= j) {
                dp[i][j] = dp[i - 1][j] || dp[i - 1][j - nums[i - 1]];
            } else {
                dp[i][j] = dp[i - 1][j];
            }
        }
    }
    
    return dp[n][target];
}
\`\`\`

### Related Problems

| Problem | Approach |
|---------|----------|
| Subset Sum | Same as above |
| Count Subsets with Sum K | Count instead of boolean |
| Minimum Subset Difference | Find closest sum to half |

---

**Note:** This is essentially 0/1 Knapsack with capacity = sum/2.`,
          [
            { label: "Partition Subset - NeetCode", url: "https://www.youtube.com/watch?v=IsvocB5BJhw", type: "video" },
            { label: "Partition Tutorial", url: "https://www.geeksforgeeks.org/partition-problem-dp-18/", type: "article" },
            { label: "LeetCode: Partition Equal", url: "https://leetcode.com/problems/partition-equal-subset-sum/", type: "practice" },
          ],
          [
            {
              q: "What is the prerequisite for a valid partition into equal subsets?",
              options: ["Array must be sorted", "All elements must be positive", "Total sum must be even", "Array must have even length"],
              answer: 2,
              explanation: "For two equal subsets, total sum must be divisible by 2. Odd total sum makes equal partition impossible."
            }
          ]
        ),
      ]
    },
    {
      id: 8,
      title: "Recursion & Backtracking",
      emoji: "🔄",
      topics: [
        createTopic(801, "Subset Generation", "Medium", 12,
`## Subset Generation

Generate all subsets (power set) of a given set.

### Iterative Approach

\`\`\`java
public List<List<Integer>> subsets(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    result.add(new ArrayList<>());
    
    for (int num : nums) {
        int size = result.size();
        for (int i = 0; i < size; i++) {
            List<Integer> subset = new ArrayList<>(result.get(i));
            subset.add(num);
            result.add(subset);
        }
    }
    
    return result;
}
\`\`\`

### Backtracking Approach

\`\`\`java
public List<List<Integer>> subsetsBacktrack(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));
    
    for (int i = start; i < nums.length; i++) {
        current.add(nums[i]);
        backtrack(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}
\`\`\`

### Bitmask Approach

\`\`\`java
public List<List<Integer>> subsetsBitmask(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    int n = nums.length;
    int total = 1 << n;
    
    for (int mask = 0; mask < total; mask++) {
        List<Integer> subset = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if ((mask & (1 << i)) != 0) {
                subset.add(nums[i]);
            }
        }
        result.add(subset);
    }
    
    return result;
}
\`\`\`

### Subsets with Duplicates

\`\`\`java
public List<List<Integer>> subsetsWithDup(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    backtrackWithDup(nums, 0, new ArrayList<>(), result);
    return result;
}

private void backtrackWithDup(int[] nums, int start, List<Integer> current, List<List<Integer>> result) {
    result.add(new ArrayList<>(current));
    
    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) continue; // Skip duplicates
        current.add(nums[i]);
        backtrackWithDup(nums, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}
\`\`\`

---

**Complexity:** O(2^n) subsets, each of O(n) length. Total: O(n × 2^n).`,
          [
            { label: "Subsets - NeetCode", url: "https://www.youtube.com/watch?v=REOH22Xwdkk", type: "video" },
            { label: "Subset Generation", url: "https://www.geeksforgeeks.org/backtracking-to-find-all-subsets/", type: "article" },
            { label: "LeetCode: Subsets", url: "https://leetcode.com/problems/subsets/", type: "practice" },
          ],
          [
            {
              q: "How many subsets does a set of n elements have?",
              options: ["n", "n²", "2^n", "n!"],
              answer: 2,
              explanation: "Each element can either be included or excluded, giving 2 choices per element, hence 2^n total subsets."
            }
          ]
        ),
        createTopic(802, "Permutations", "Medium", 12,
`## Permutations

Generate all permutations of a given array.

### Without Duplicates

\`\`\`java
public List<List<Integer>> permute(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(nums, new boolean[nums.length], new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }
    
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        
        used[i] = true;
        current.add(nums[i]);
        backtrack(nums, used, current, result);
        current.remove(current.size() - 1);
        used[i] = false;
    }
}
\`\`\`

### Swap-based Approach

\`\`\`java
public List<List<Integer>> permuteSwap(int[] nums) {
    List<List<Integer>> result = new ArrayList<>();
    permuteHelper(nums, 0, result);
    return result;
}

private void permuteHelper(int[] nums, int start, List<List<Integer>> result) {
    if (start == nums.length) {
        List<Integer> perm = new ArrayList<>();
        for (int num : nums) perm.add(num);
        result.add(perm);
        return;
    }
    
    for (int i = start; i < nums.length; i++) {
        swap(nums, start, i);
        permuteHelper(nums, start + 1, result);
        swap(nums, start, i);
    }
}
\`\`\`

### With Duplicates

\`\`\`java
public List<List<Integer>> permuteUnique(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> result = new ArrayList<>();
    backtrackUnique(nums, new boolean[nums.length], new ArrayList<>(), result);
    return result;
}

private void backtrackUnique(int[] nums, boolean[] used, List<Integer> current, List<List<Integer>> result) {
    if (current.size() == nums.length) {
        result.add(new ArrayList<>(current));
        return;
    }
    
    for (int i = 0; i < nums.length; i++) {
        if (used[i]) continue;
        // Skip duplicates: if same as prev and prev not used, skip
        if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;
        
        used[i] = true;
        current.add(nums[i]);
        backtrackUnique(nums, used, current, result);
        current.remove(current.size() - 1);
        used[i] = false;
    }
}
\`\`\`

---

**Complexity:** O(n × n!) - n! permutations, each of length n.`,
          [
            { label: "Permutations - NeetCode", url: "https://www.youtube.com/watch?v=s7AvT7cGdSo", type: "video" },
            { label: "Permutation Tutorial", url: "https://www.geeksforgeeks.org/write-a-c-program-to-print-all-permutations-of-a-given-string/", type: "article" },
            { label: "LeetCode: Permutations", url: "https://leetcode.com/problems/permutations/", type: "practice" },
          ],
          [
            {
              q: "What is the key difference between subset generation and permutation generation?",
              options: ["Subsets are always sorted", "Permutations include all elements in different orders", "Subsets use bitmask only", "No difference"],
              answer: 1,
              explanation: "Permutations arrange ALL elements in different orders, while subsets include different combinations of elements (including partial selections)."
            }
          ]
        ),
        createTopic(803, "N-Queens", "Hard", 18,
`## N-Queens Problem

Place N queens on an N×N chessboard such that no two queens attack each other.

### Solution

\`\`\`java
public List<List<String>> solveNQueens(int n) {
    List<List<String>> result = new ArrayList<>();
    char[][] board = new char[n][n];
    
    for (int i = 0; i < n; i++) {
        Arrays.fill(board[i], '.');
    }
    
    backtrack(board, 0, result);
    return result;
}

private void backtrack(char[][] board, int row, List<List<String>> result) {
    if (row == board.length) {
        result.add(construct(board));
        return;
    }
    
    for (int col = 0; col < board.length; col++) {
        if (isValid(board, row, col)) {
            board[row][col] = 'Q';
            backtrack(board, row + 1, result);
            board[row][col] = '.';
        }
    }
}

private boolean isValid(char[][] board, int row, int col) {
    int n = board.length;
    
    // Check column
    for (int i = 0; i < row; i++) {
        if (board[i][col] == 'Q') return false;
    }
    
    // Check upper-left diagonal
    for (int i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
        if (board[i][j] == 'Q') return false;
    }
    
    // Check upper-right diagonal
    for (int i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
        if (board[i][j] == 'Q') return false;
    }
    
    return true;
}

private List<String> construct(char[][] board) {
    List<String> result = new ArrayList<>();
    for (char[] row : board) {
        result.add(new String(row));
    }
    return result;
}
\`\`\`

### Optimized with Sets

\`\`\`java
public List<List<String>> solveNQueensOptimized(int n) {
    List<List<String>> result = new ArrayList<>();
    Set<Integer> cols = new HashSet<>();
    Set<Integer> diag1 = new HashSet<>();  // row - col
    Set<Integer> diag2 = new HashSet<>();  // row + col
    
    backtrackOpt(n, 0, new int[n], cols, diag1, diag2, result);
    return result;
}

private void backtrackOpt(int n, int row, int[] queens, Set<Integer> cols, 
                          Set<Integer> diag1, Set<Integer> diag2, List<List<String>> result) {
    if (row == n) {
        result.add(constructBoard(queens, n));
        return;
    }
    
    for (int col = 0; col < n; col++) {
        if (cols.contains(col) || diag1.contains(row - col) || diag2.contains(row + col)) {
            continue;
        }
        
        queens[row] = col;
        cols.add(col);
        diag1.add(row - col);
        diag2.add(row + col);
        
        backtrackOpt(n, row + 1, queens, cols, diag1, diag2, result);
        
        cols.remove(col);
        diag1.remove(row - col);
        diag2.remove(row + col);
    }
}
\`\`\`

### Key Insight

Queens on same diagonal have:
- Same row - col (for \\ diagonal)
- Same row + col (for / diagonal)

---

**Number of solutions:** 1 (n=1), 0 (n=2,3), 2 (n=4), 10 (n=5), 92 (n=8)`,
          [
            { label: "N-Queens - Video", url: "https://www.youtube.com/watch?v=Ph95IHmRp5M", type: "video" },
            { label: "N-Queens Tutorial", url: "https://www.geeksforgeeks.org/n-queen-problem-backtracking-3/", type: "article" },
            { label: "LeetCode: N-Queens", url: "https://leetcode.com/problems/n-queens/", type: "practice" },
          ],
          [
            {
              q: "How do we efficiently check if a cell is under diagonal attack?",
              options: ["Check all cells", "Use row-col for one diagonal and row+col for other", "Only check adjacent cells", "It's not possible efficiently"],
              answer: 1,
              explanation: "Cells on same diagonal have constant (row-col) or (row+col) values, allowing O(1) checking using sets."
            }
          ]
        ),
        createTopic(804, "Sudoku Solver", "Hard", 18,
`## Sudoku Solver

Fill a 9×9 grid following Sudoku rules using backtracking.

### Solution

\`\`\`java
public void solveSudoku(char[][] board) {
    solve(board);
}

private boolean solve(char[][] board) {
    for (int row = 0; row < 9; row++) {
        for (int col = 0; col < 9; col++) {
            if (board[row][col] == '.') {
                for (char c = '1'; c <= '9'; c++) {
                    if (isValid(board, row, col, c)) {
                        board[row][col] = c;
                        
                        if (solve(board)) {
                            return true;
                        }
                        
                        board[row][col] = '.'; // Backtrack
                    }
                }
                return false; // No valid number found
            }
        }
    }
    return true; // All cells filled
}

private boolean isValid(char[][] board, int row, int col, char c) {
    for (int i = 0; i < 9; i++) {
        // Check row
        if (board[row][i] == c) return false;
        
        // Check column
        if (board[i][col] == c) return false;
        
        // Check 3x3 box
        int boxRow = 3 * (row / 3) + i / 3;
        int boxCol = 3 * (col / 3) + i % 3;
        if (board[boxRow][boxCol] == c) return false;
    }
    return true;
}
\`\`\`

### Optimized with Sets

\`\`\`java
private Set<Character>[] rows = new HashSet[9];
private Set<Character>[] cols = new HashSet[9];
private Set<Character>[][] boxes = new HashSet[3][3];

public void solveSudokuOptimized(char[][] board) {
    // Initialize sets
    for (int i = 0; i < 9; i++) {
        rows[i] = new HashSet<>();
        cols[i] = new HashSet<>();
    }
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            boxes[i][j] = new HashSet<>();
        }
    }
    
    // Pre-populate with existing numbers
    for (int i = 0; i < 9; i++) {
        for (int j = 0; j < 9; j++) {
            if (board[i][j] != '.') {
                char c = board[i][j];
                rows[i].add(c);
                cols[j].add(c);
                boxes[i/3][j/3].add(c);
            }
        }
    }
    
    solveOpt(board, 0, 0);
}

private boolean solveOpt(char[][] board, int row, int col) {
    if (row == 9) return true;
    
    int nextRow = (col == 8) ? row + 1 : row;
    int nextCol = (col == 8) ? 0 : col + 1;
    
    if (board[row][col] != '.') {
        return solveOpt(board, nextRow, nextCol);
    }
    
    for (char c = '1'; c <= '9'; c++) {
        if (!rows[row].contains(c) && !cols[col].contains(c) && !boxes[row/3][col/3].contains(c)) {
            board[row][col] = c;
            rows[row].add(c);
            cols[col].add(c);
            boxes[row/3][col/3].add(c);
            
            if (solveOpt(board, nextRow, nextCol)) return true;
            
            board[row][col] = '.';
            rows[row].remove(c);
            cols[col].remove(c);
            boxes[row/3][col/3].remove(c);
        }
    }
    
    return false;
}
\`\`\`

---

**Optimization:** Use constraint propagation to reduce search space.`,
          [
            { label: "Sudoku Solver - Video", url: "https://www.youtube.com/watch?v=mcXc8Mva2bA", type: "video" },
            { label: "Sudoku Backtracking", url: "https://www.geeksforgeeks.org/sudoku-backtracking-7/", type: "article" },
            { label: "LeetCode: Sudoku Solver", url: "https://leetcode.com/problems/sudoku-solver/", type: "practice" },
          ],
          [
            {
              q: "What happens when no valid number can be placed in a cell?",
              options: ["The puzzle is unsolvable", "We return false and backtrack to previous cell", "We skip that cell", "We restart from beginning"],
              answer: 1,
              explanation: "When no number 1-9 is valid for a cell, we return false, triggering backtracking to try a different number in a previous cell."
            }
          ]
        ),
        createTopic(805, "Rat in a Maze", "Medium", 12,
`## Rat in a Maze

Find all paths from top-left to bottom-right in a maze.

### Solution

\`\`\`java
public List<String> findPaths(int[][] maze) {
    List<String> result = new ArrayList<>();
    int n = maze.length;
    
    if (maze[0][0] == 0 || maze[n-1][n-1] == 0) {
        return result;
    }
    
    boolean[][] visited = new boolean[n][n];
    solve(maze, 0, 0, n, "", visited, result);
    return result;
}

private void solve(int[][] maze, int row, int col, int n, 
                   String path, boolean[][] visited, List<String> result) {
    if (row == n - 1 && col == n - 1) {
        result.add(path);
        return;
    }
    
    // Directions: Down, Left, Right, Up
    int[] dr = {1, 0, 0, -1};
    int[] dc = {0, -1, 1, 0};
    char[] dir = {'D', 'L', 'R', 'U'};
    
    visited[row][col] = true;
    
    for (int i = 0; i < 4; i++) {
        int newRow = row + dr[i];
        int newCol = col + dc[i];
        
        if (isValid(maze, newRow, newCol, n, visited)) {
            solve(maze, newRow, newCol, n, path + dir[i], visited, result);
        }
    }
    
    visited[row][col] = false; // Backtrack
}

private boolean isValid(int[][] maze, int row, int col, int n, boolean[][] visited) {
    return row >= 0 && row < n && col >= 0 && col < n 
           && maze[row][col] == 1 && !visited[row][col];
}
\`\`\`

### Lexicographically Sorted Paths

The directions are processed in order D, L, R, U which gives lexicographically sorted output.

### Key Points

- Mark cell as visited before exploring
- Unmark after backtracking (allows other paths to use this cell)
- Handle edge cases: start or end blocked

---

**Variations:** Find shortest path (use BFS), count all paths (DP possible).`,
          [
            { label: "Rat in Maze - Video", url: "https://www.youtube.com/watch?v=wjqSZy4pMT4", type: "video" },
            { label: "Rat in Maze Tutorial", url: "https://www.geeksforgeeks.org/rat-in-a-maze-problem-when-movement-in-all-possible-directions-is-allowed/", type: "article" },
            { label: "Practice Backtracking", url: "https://leetcode.com/tag/backtracking/", type: "practice" },
          ],
          [
            {
              q: "Why do we need to mark cells as visited in Rat in a Maze?",
              options: ["For efficiency", "To prevent infinite loops by revisiting same cell in current path", "It's optional", "For sorted output"],
              answer: 1,
              explanation: "Without tracking visited cells in the current path, we could loop indefinitely between adjacent cells."
            }
          ]
        ),
        createTopic(806, "Word Search", "Medium", 12,
`## Word Search

Find if a word exists in a 2D grid of characters.

### Solution

\`\`\`java
public boolean exist(char[][] board, String word) {
    int m = board.length, n = board[0].length;
    
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) {
            if (dfs(board, word, i, j, 0)) {
                return true;
            }
        }
    }
    
    return false;
}

private boolean dfs(char[][] board, String word, int row, int col, int index) {
    if (index == word.length()) {
        return true;
    }
    
    if (row < 0 || row >= board.length || 
        col < 0 || col >= board[0].length ||
        board[row][col] != word.charAt(index)) {
        return false;
    }
    
    char temp = board[row][col];
    board[row][col] = '#'; // Mark visited
    
    boolean found = dfs(board, word, row + 1, col, index + 1) ||
                    dfs(board, word, row - 1, col, index + 1) ||
                    dfs(board, word, row, col + 1, index + 1) ||
                    dfs(board, word, row, col - 1, index + 1);
    
    board[row][col] = temp; // Restore
    
    return found;
}
\`\`\`

### Optimizations

1. **Character Frequency Check:** If word has more of a character than grid, return false immediately
2. **Reverse Search:** If word end is rarer than start, search reversed word
3. **Pruning:** Count remaining cells vs remaining word length

### Word Search II (Multiple Words)

Use Trie to search multiple words efficiently:

\`\`\`java
public List<String> findWords(char[][] board, String[] words) {
    TrieNode root = buildTrie(words);
    List<String> result = new ArrayList<>();
    
    for (int i = 0; i < board.length; i++) {
        for (int j = 0; j < board[0].length; j++) {
            dfs(board, i, j, root, result);
        }
    }
    
    return result;
}
\`\`\`

---

**Complexity:** O(m × n × 4^L) where L is word length. Worst case explores all 4 directions for each character.`,
          [
            { label: "Word Search - NeetCode", url: "https://www.youtube.com/watch?v=pfiQ_PS1g8E", type: "video" },
            { label: "Word Search Tutorial", url: "https://www.geeksforgeeks.org/search-a-word-in-a-2d-grid-of-characters/", type: "article" },
            { label: "LeetCode: Word Search", url: "https://leetcode.com/problems/word-search/", type: "practice" },
          ],
          [
            {
              q: "How do we prevent using the same cell twice in Word Search?",
              options: ["Use a separate visited array", "Temporarily modify the cell value", "Both work", "It's not necessary"],
              answer: 2,
              explanation: "Both approaches work. Modifying the cell in-place is slightly more memory efficient but requires restoring after backtrack."
            }
          ]
        ),
        createTopic(807, "Combination Sum", "Medium", 12,
`## Combination Sum

Find all combinations that sum to a target.

### Combination Sum I (Unlimited Use)

\`\`\`java
public List<List<Integer>> combinationSum(int[] candidates, int target) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack(candidates, target, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack(int[] candidates, int remaining, int start,
                       List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }
    if (remaining < 0) return;
    
    for (int i = start; i < candidates.length; i++) {
        current.add(candidates[i]);
        backtrack(candidates, remaining - candidates[i], i, current, result);
        current.remove(current.size() - 1);
    }
}
\`\`\`

### Combination Sum II (Each Number Once)

\`\`\`java
public List<List<Integer>> combinationSum2(int[] candidates, int target) {
    Arrays.sort(candidates);
    List<List<Integer>> result = new ArrayList<>();
    backtrack2(candidates, target, 0, new ArrayList<>(), result);
    return result;
}

private void backtrack2(int[] candidates, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (remaining == 0) {
        result.add(new ArrayList<>(current));
        return;
    }
    
    for (int i = start; i < candidates.length; i++) {
        if (i > start && candidates[i] == candidates[i - 1]) continue; // Skip duplicates
        if (candidates[i] > remaining) break; // Prune
        
        current.add(candidates[i]);
        backtrack2(candidates, remaining - candidates[i], i + 1, current, result);
        current.remove(current.size() - 1);
    }
}
\`\`\`

### Combination Sum III (K Numbers from 1-9)

\`\`\`java
public List<List<Integer>> combinationSum3(int k, int n) {
    List<List<Integer>> result = new ArrayList<>();
    backtrack3(k, n, 1, new ArrayList<>(), result);
    return result;
}

private void backtrack3(int k, int remaining, int start,
                        List<Integer> current, List<List<Integer>> result) {
    if (current.size() == k) {
        if (remaining == 0) {
            result.add(new ArrayList<>(current));
        }
        return;
    }
    
    for (int i = start; i <= 9; i++) {
        if (i > remaining) break;
        current.add(i);
        backtrack3(k, remaining - i, i + 1, current, result);
        current.remove(current.size() - 1);
    }
}
\`\`\`

### Key Differences

| Variant | Numbers | Usage | Duplicates |
|---------|---------|-------|------------|
| Sum I | Given array | Unlimited | Allowed |
| Sum II | Given array | Once each | Skip |
| Sum III | 1-9 | Once each | None |

---

**Pattern:** Use \`start = i\` for reuse, \`start = i+1\` for once each.`,
          [
            { label: "Combination Sum - NeetCode", url: "https://www.youtube.com/watch?v=GBKI9VSKdGg", type: "video" },
            { label: "Combination Sum Tutorial", url: "https://www.geeksforgeeks.org/combinational-sum/", type: "article" },
            { label: "LeetCode: Combination Sum", url: "https://leetcode.com/problems/combination-sum/", type: "practice" },
          ],
          [
            {
              q: "What parameter change allows reusing elements in Combination Sum?",
              options: ["Using i instead of i+1 as next start index", "Sorting the array", "Using a set", "Adding element twice"],
              answer: 0,
              explanation: "Passing 'i' instead of 'i+1' as the start index allows the same element to be chosen again in subsequent recursive calls."
            }
          ]
        ),
      ]
    },
  ]
};
