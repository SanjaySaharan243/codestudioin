// @ts-nocheck
// Extended long-form DSA notes appended from user-provided content.
export const dsaExtendedNotesModule = {
  id: "m-extended",
  title: "📚 Extended Placement Notes (Long-form)",
  emoji: "📚",
  topics: [
    {
      id: "t_ext_1",
      title: "Complete Long-Form Notes",
      difficulty: "Medium",
      readTime: 90,
      content: `Module 1 – Foundations & Linear DS
Time/Space Complexity
Arrays (two‑pointer, sliding window, prefix sums)
Strings
Linked Lists
Stack
Queue/Deque
Module 2 – Searching, Sorting, Hashing
Searching (Binary Search + Binary Search on answer)
Sorting (Merge, Quick, basic sorts)
Hash maps/sets + frequency counting
Two‑pointer & sliding window patterns (revisited with harder problems)
Module 3 – Recursion, Backtracking, D&C
Recursion basics
Backtracking (subsets, permutations, N‑Queens)
Divide & Conquer (Master theorem)
Greedy (activity selection, interval scheduling)
Module 4 – Trees & BSTs
Binary tree basics and traversals
BST operations
Heaps & priority queues
Tries fundamentals
Module 5 – Graphs
Representation; BFS/DFS
Shortest paths (Dijkstra, Bellman–Ford)
Topological sort
Minimum spanning trees (Prim/Kruskal)
Module 6 – Dynamic Programming
DP basics and 1D DP
2D DP
Knapsack & variants
Advanced patterns (intervals, trees, bitmask overview)
Module 7 – Interview Strategy & Mixed Practice
Problem‑solving framework
Pattern recognition
Must‑solve problem list mapped to all above topicsscribd
Time management in rounds
Module 1 – Foundations & Linear DS

1. Time Complexity – Intuition
Time complexity tells how the running time grows as input size grows, not the actual seconds on your laptop.freecodecamp
We usually measure the number of basic operations (comparisons, assignments, etc.) as a function of nnn, where nnn is input size (array length, string length, number of nodes, etc.).geeksforgeeks
Common Big‑O types you must know for interviews:codecademy
O(1)O(1)O(1): Constant time (does not grow with nnn)
O(log⁡n)O(\\log n)O(logn): Logarithmic (usually binary search or “divide in half”)
O(n)O(n)O(n): Linear (simple loops over input)
O(nlog⁡n)O(n \\log n)O(nlogn): Typical for efficient sorting (merge/quick sort)
O(n2)O(n^2)O(n2): Nested loops over input
O(2n)O(2^n)O(2n), O(n!)O(n!)O(n!): Very slow, typical for brute‑force/backtracking
Example: Simple loop
Pseudo‑code:
sum=0for i=0 to n−1sum=sum+a[i]\\text{sum} = 0 \\\\ \\text{for } i = 0 \\text{ to } n-1 \\\\ \\quad \\text{sum} = \\text{sum} + a[i]sum=0for i=0 to n−1sum=sum+a[i]
Loop runs nnn times.
Each iteration does constant work.
Total operations ≈ c⋅nc \\cdot nc⋅n → drop constant → O(n)O(n)O(n).
Check your understanding:
If there are two independent loops, each from 000 to n−1n-1n−1, what is the overall time complexity and why?

2. Space Complexity – Intuition
Space complexity measures extra memory used by the algorithm itself, as a function of nnn.freecodecamp
We usually ignore constant extra variables and focus on big arrays, recursion call stack, etc.geeksforgeeks
Typical examples:
Use only a few variables → O(1)O(1)O(1) space.
Use an array of size nnn → O(n)O(n)O(n) space.
Use a 2D array n×mn \\times mn×m → O(nm)O(nm)O(nm) space.
Example 1: Basic sum
sum=0for i=0 to n−1sum=sum+a[i]\\text{sum} = 0 \\\\ \\text{for } i = 0 \\text{ to } n-1 \\\\ \\quad \\text{sum} = \\text{sum} + a[i]sum=0for i=0 to n−1sum=sum+a[i]
Extra space:
sum and i → constant.
No new array created.
So time O(n)O(n)O(n), space O(1)O(1)O(1).youtube
Example 2: Copy array
b=new array of size nfor i=0 to n−1b[i]=a[i]\\text{b} = \\text{new array of size } n \\\\ \\text{for } i = 0 \\text{ to } n-1 \\\\ \\quad b[i] = a[i]b=new array of size nfor i=0 to n−1b[i]=a[i]
Extra array b of size nnn → space O(n)O(n)O(n).
Loop over nnn → time O(n)O(n)O(n).codecademy

3. Best, Average, Worst Case
For many algorithms, time depends on input arrangement. We define:geeksforgeeks
Best case: Minimum time (e.g., search element at first position).
Worst case: Maximum time (e.g., element not present).
Average case: Expected over random inputs.
In interviews, Big‑O usually means worst case.
Example: Linear search in array of size nnn:
for i=0 to n−1if a[i]==x return i\\text{for } i = 0 \\text{ to } n-1 \\\\ \\quad \\text{if } a[i] == x \\text{ return } ifor i=0 to n−1if a[i]==x return i
Best case: xxx at index 0 → 1 comparison → O(1)O(1)O(1).
Worst case: xxx not found or at last index → nnn comparisons → O(n)O(n)O(n).
We report O(n)O(n)O(n).

4. C++ and Python Examples
4.1. Linear Search – Time/Space Example
Problem idea: Given array a and element x, return index of x or -1 if not found.
Approach / Algorithm
Loop i from 0 to n-1.
If a[i] == x, return i.
After loop, return -1.
Time: Worst case touches all elements → O(n)O(n)O(n).
Space: Only i and maybe n stored → O(1)O(1)O(1).
Dry run
Array: [5,2,9,1][5, 2, 9, 1][5,2,9,1], search x=9x = 9x=9
i=0i = 0i=0: a=5≠9a = 5 \\neq 9a=5=9
i=1i = 1i=1: a[2]=2≠9a[2] = 2 \\neq 9a[2]=2=9
i=2i = 2i=2: a[5]=9=x⇒return 2a[5] = 9 = x \\Rightarrow \\text{return } 2a[5]=9=x⇒return 2
C++ code
cpp
int linearSearch(const vector<int>& a, int x) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        if (a[i] == x) {
            return i; // found at index i
        }
    }
    return -1; // not found
}
Python code
python
def linear_search(a, x):
    n = len(a)
    for i in range(n):
        if a[i] == x:
            return i  # found at index i
    return -1  # not found

5. One more example: Nested loops → O(n2)O(n^2)O(n2)
Code:
for i=0 to n−1for j=0 to n−1do constant work\\text{for } i = 0 \\text{ to } n-1 \\\\ \\quad \\text{for } j = 0 \\text{ to } n-1 \\\\ \\quad\\quad \\text{do constant work}for i=0 to n−1for j=0 to n−1do constant work
Total operations ≈ n⋅n=n2n \\cdot n = n^2n⋅n=n2 → O(n2)O(n^2)O(n2) time, O(1)O(1)O(1) space (no big extra memory).geeksforgeeks
Absolutely — here is a placement-focused Arrays module in the same style as linked lists, covering the most important patterns, algorithms, approaches, and C++/Python code.



Array Fundamentals
An array stores elements in contiguous memory and supports direct indexing, which makes traversal fast and simple.
In interviews, arrays are the base for many patterns: two-pointer, sliding window, prefix sums, hashing, and sorting-based tricks.
Important array facts
Index access is O(1).
Traversal is O(n).
Insertion/deletion in the middle usually costs O(n) because elements shift.
Many array problems are really pattern problems, not “array” problems.
1. Traversal and sum
Idea
This is the most basic array operation. Walk through every element and process it.
Algorithm
Initialize answer variables.
Loop through the array.
Update result for each element.
C++
cpp
int arraySum(const vector<int>& a) {
    int sum = 0;
    for (int x : a) sum += x;
    return sum;
}
Python
python
def array_sum(a):
    s = 0
    for x in a:
        s += x
    return s
2. Two-pointer pattern
Idea
Use two indices that move according to a rule instead of using nested loops.
When to use
Sorted arrays
Pair sum problems
Removing duplicates
Palindrome-like checks
Partitioning problems
3. Pair sum in a sorted array
Idea
If the array is sorted, start from both ends and move inward based on the current sum.
Algorithm
Set l = 0, r = n - 1.
While l < r:
If sum equals target, return pair.
If sum is too small, increase left pointer.
If sum is too large, decrease right pointer.
C++
cpp
pair<int,int> twoSumSorted(const vector<int>& nums, int target) {
    int l = 0, r = (int)nums.size() - 1;
    while (l < r) {
        int s = nums[l] + nums[r];
        if (s == target) return {l, r};
        if (s < target) l++;
        else r--;
    }
    return {-1, -1};
}
Python
python
def two_sum_sorted(nums, target):
    l, r = 0, len(nums) - 1
    while l < r:
        s = nums[l] + nums[r]
        if s == target:
            return l, r
        if s < target:
            l += 1
        else:
            r -= 1
    return -1, -1
4. Remove duplicates from sorted array
Idea
Keep one slow pointer for the position to write next unique element.
Algorithm
If array is empty, return 0.
Keep slow = 1.
Scan with fast.
If nums[fast] != nums[fast - 1], write it at slow and increment slow.
C++
cpp
int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int slow = 1;
    for (int fast = 1; fast < (int)nums.size(); fast++) {
        if (nums[fast] != nums[fast - 1]) {
            nums[slow++] = nums[fast];
        }
    }
    return slow;
}
Python
python
def remove_duplicates(nums):
    if not nums:
        return 0
    slow = 1
    for fast in range(1, len(nums)):
        if nums[fast] != nums[fast - 1]:
            nums[slow] = nums[fast]
            slow += 1
    return slow
5. Sliding window pattern
Idea
A window is a contiguous subarray. We expand and shrink it while maintaining a property.
When to use
Maximum/minimum sum subarray
Longest/shortest subarray with a condition
String-like array problems
Fixed-size or variable-size window problems
6. Maximum sum subarray of size k
Idea
Compute the first window, then slide by removing the leftmost and adding the new rightmost element.
Algorithm
Calculate sum of first k elements.
Save it as best sum.
Slide window from k to n-1.
Add incoming element, remove outgoing element.
Update answer.
C++
cpp
int maxSumSubarrayOfSizeK(const vector<int>& nums, int k) {
    int n = nums.size();
    if (k > n) return 0;
    int window = 0;
    for (int i = 0; i < k; i++) window += nums[i];
    int ans = window;
    for (int i = k; i < n; i++) {
        window += nums[i];
        window -= nums[i - k];
        ans = max(ans, window);
    }
    return ans;
}
Python
python
def max_sum_subarray_of_size_k(nums, k):
    if k > len(nums):
        return 0
    window = sum(nums[:k])
    ans = window
    for i in range(k, len(nums)):
        window += nums[i]
        window -= nums[i - k]
        ans = max(ans, window)
    return ans
7. Longest subarray with at most K distinct elements
Idea
Use a frequency map and expand/shrink the window to keep distinct count under control.
Algorithm
Expand right pointer and update frequency.
If distinct count exceeds k, shrink from left.
Track best window length.
Why important
This is a classic interview sliding-window pattern and very common in array-string hybrid problems.
8. Prefix sum pattern
Idea
Prefix sum stores cumulative sums so range queries become O(1).
Algorithm
Build pref[i] = pref[i-1] + nums[i].
Range sum [l, r] = pref[r] - pref[l-1] if l > 0, otherwise pref[r].
C++
cpp
vector<int> buildPrefix(const vector<int>& nums) {
    int n = nums.size();
    vector<int> pref(n);
    if (n == 0) return pref;
    pref[0] = nums[0];
    for (int i = 1; i < n; i++) {
        pref[i] = pref[i - 1] + nums[i];
    }
    return pref;
}

int rangeSum(const vector<int>& pref, int l, int r) {
    if (l == 0) return pref[r];
    return pref[r] - pref[l - 1];
}
Python
python
def build_prefix(nums):
    if not nums:
        return []
    pref = [0] * len(nums)
    pref[0] = nums[0]
    for i in range(1, len(nums)):
        pref[i] = pref[i - 1] + nums[i]
    return pref

def range_sum(pref, l, r):
    if l == 0:
        return pref[r]
    return pref[r] - pref[l - 1]
9. Subarray sum equals K
Idea
Use prefix sums with a hash map to count how many times each prefix sum has appeared.
Core formula
If current prefix sum is S, then any previous prefix sum S - k gives a subarray sum of k.
Algorithm
Keep running prefix sum.
Store frequency of seen prefix sums in a map.
For each position, add count of prefix - k.
Update map.
Why important
This is one of the most important array interview problems.
10. Difference between subarray and subsequence
Important distinction
Subarray: contiguous.
Subsequence: order preserved, not necessarily contiguous.
This matters because sliding window and prefix sums usually work for subarrays, not subsequences.
11. Common array interview patterns
Two pointers: pair sum, partition, deduplication.
Sliding window: longest/shortest contiguous segment.
Prefix sums: range sum, subarray count problems.
Hashing + prefix: subarray sum equals K.
Sorting + two pointers: 3Sum-like problems.
Top array problems to practice
Two Sum II
Remove Duplicates from Sorted Array
Container With Most Water
Max Sum Subarray of Size K
Minimum Size Subarray Sum
Longest Subarray with At Most K Distinct
Subarray Sum Equals K
Product of Array Except Self
Merge Intervals
Kadane’s Algorithm
Quick interview guide
If the array is sorted, think two pointers or binary search.
If the problem says contiguous subarray, think sliding window or prefix sum.
If it asks for range sum, think prefix sum.
If it asks for count of subarrays, think prefix sum + hashmap.
If it asks for pair/triplet, think two pointers after sorting.
Best order to study arrays
Traversal and basic operations
Two-pointer problems
Sliding window
Prefix sums
Prefix sum + hashmap
Mixed problems like 3Sum and subarray counting


String Fundamentals
A string is a sequence of characters, and in interview problems you usually treat it like an array of characters.
Most string problems are really about pattern recognition: two pointers, sliding window, frequency counting, hashing, and pattern matching.
Important string facts
Length-based scanning is usually O(n).
Building new strings may cost O(n) extra space.
Character frequency and substring problems are very common in placements.
Unicode / punctuation / case handling must be clarified in the problem.
1. Reverse a string
Idea
Reverse characters in place using two pointers.
Algorithm
Set l = 0, r = n - 1.
Swap s[l] and s[r].
Move inward until l >= r.
C++
cpp
void reverseString(string &s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        swap(s[l], s[r]);
        l++;
        r--;
    }
}
Python
python
def reverse_string(s):
    s = list(s)
    l, r = 0, len(s) - 1
    while l < r:
        s[l], s[r] = s[r], s[l]
        l += 1
        r -= 1
    return ''.join(s)
2. Palindrome check
Idea
Compare characters from both ends while skipping irrelevant characters if needed.
Algorithm
Set two pointers at start and end.
Compare characters.
If mismatch, return false.
If all match, return true.
C++
cpp
bool isPalindrome(const string &s) {
    int l = 0, r = (int)s.size() - 1;
    while (l < r) {
        if (s[l] != s[r]) return false;
        l++;
        r--;
    }
    return true;
}
Python
python
def is_palindrome(s):
    l, r = 0, len(s) - 1
    while l < r:
        if s[l] != s[r]:
            return False
        l += 1
        r -= 1
    return True
3. Valid palindrome with cleanup
Idea
Skip non-alphanumeric characters and compare case-insensitively.
Algorithm
Move left pointer until alphanumeric.
Move right pointer until alphanumeric.
Compare lowercase characters.
Continue until pointers cross.
Why important
This is a classic interview variation and a very common use of two pointers.
4. Anagram check
Idea
Two strings are anagrams if they have the same character counts.
Algorithm
If lengths differ, return false.
Count frequency of characters in first string.
Subtract frequency using second string.
If all counts are zero, strings are anagrams.
C++
cpp
bool isAnagram(const string &s, const string &t) {
    if (s.size() != t.size()) return false;
    vector<int> freq(256, 0);
    for (int i = 0; i < (int)s.size(); i++) {
        freq[(unsigned char)s[i]]++;
        freq[(unsigned char)t[i]]--;
    }
    for (int x : freq) {
        if (x != 0) return false;
    }
    return true;
}
Python
python
def is_anagram(s, t):
    if len(s) != len(t):
        return False
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    for ch in t:
        if ch not in freq:
            return False
        freq[ch] -= 1
        if freq[ch] == 0:
            del freq[ch]
    return not freq
5. Frequency counting pattern
Idea
Count characters using a map or array, then use that data for decisions.
Common uses
Anagram check
Group anagrams
First unique character
Character replacement problems
Interview rule
If the alphabet is fixed like lowercase English letters, use array of size 26.
If the character set is unknown, use hashmap.
6. Longest substring without repeating characters
Idea
Use sliding window with a frequency map or last-seen index.
Algorithm
Maintain window [l, r].
Expand r.
If duplicate appears, move l forward.
Track maximum window size.
C++
cpp
int lengthOfLongestSubstring(string s) {
    vector<int> last(256, -1);
    int l = 0, ans = 0;
    for (int r = 0; r < (int)s.size(); r++) {
        unsigned char c = s[r];
        if (last[c] >= l) l = last[c] + 1;
        last[c] = r;
        ans = max(ans, r - l + 1);
    }
    return ans;
}
Python
python
def length_of_longest_substring(s):
    last = {}
    l = 0
    ans = 0
    for r, ch in enumerate(s):
        if ch in last and last[ch] >= l:
            l = last[ch] + 1
        last[ch] = r
        ans = max(ans, r - l + 1)
    return ans
7. Minimum window substring
Idea
Find the smallest substring of s containing all characters of t.
Algorithm
Count required characters from t.
Expand right pointer until window is valid.
Shrink left pointer while still valid.
Update best answer.
Why important
This is one of the most important hard string/sliding-window problems in interviews.
8. Longest repeating character replacement
Idea
Use sliding window and keep track of the most frequent character in the window.
Core insight
A window is valid if:
window length−max frequency≤k\\text{window length} - \\text{max frequency} \\le kwindow length−max frequency≤k
Algorithm
Expand right pointer.
Update frequency and max frequency.
If window becomes invalid, shrink left.
Track best answer.
9. Pattern matching with KMP
Idea
KMP searches a pattern in text in linear time by using the LPS array.
Key concept
If mismatch happens after some matched prefix, do not restart from scratch.
Use the LPS table to shift the pattern intelligently.
Uses
strStr
substring search
repeated pattern detection
10. String building / split / trim / tokenization
Idea
Many practical string problems involve parsing.
Common tasks
Split sentence into words
Remove extra spaces
Parse integers from string
Reverse words in a sentence
Example: Reverse words in a sentence
Algorithm:
Split into words.
Reverse order of words.
Join back with spaces.
11. Subsequence vs substring
Important distinction
Substring: contiguous characters.
Subsequence: characters in order, not necessarily contiguous.
This distinction is critical in interviews because the approach changes completely.
12. Common string interview patterns
Two pointers: palindrome, reverse, cleanup.
Sliding window: longest/shortest substring with condition.
Frequency map: anagrams, counts, grouping.
Pattern matching: KMP, Rabin-Karp.
Parsing: reverse words, split, trim.
Top string problems to practice
Reverse String
Valid Palindrome
Anagram Check
Group Anagrams
Longest Substring Without Repeating Characters
Minimum Window Substring
Longest Repeating Character Replacement
Implement strStr
Reverse Words in a String
Count and Say
Quick interview guide
If problem asks about repeated characters, think frequency map.
If it asks for longest/shortest substring, think sliding window.
If it asks for matching a pattern, think KMP.
If it asks for cleaning or comparing ends, think two pointers.
Best order to study strings
Basics and traversal
Two pointers
Frequency counting
Sliding window
KMP
Parsing and string manipulation

Linked List Fundamentals
A linked list stores data in nodes, where each node holds a value and a link to the next node; unlike arrays, nodes are not stored contiguously in memory.codesignal
For interviews, the most important mental model is: you cannot index directly, so almost every solution is about carefully moving pointers and rewiring links.codesignal
Core node structure
Singly linked list: data + next
Doubly linked list: prev + data + next
Circular linked list: last node points back to headyoutubecodesignal
Time complexity mindset
Access by position: O(n)
Insert/delete at head: O(1)
Insert/delete in middle/end: often O(n) because traversal is needed firstcodesignal
1. Traversal and length
Idea
This is the foundation for every linked list problem. Start at head and move curr = curr->next until nullptr.
Algorithm
Set curr = head.
While curr != nullptr, process curr.
Move to curr = curr->next.
C++
cpp
struct Node {
    int data;
    Node* next;
    Node(int x) : data(x), next(nullptr) {}
};

int length(Node* head) {
    int cnt = 0;
    Node* curr = head;
    while (curr) {
        cnt++;
        curr = curr->next;
    }
    return cnt;
}
Python
python
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

def length(head):
    cnt = 0
    curr = head
    while curr:
        cnt += 1
        curr = curr.next
    return cnt
2. Insert at head
Idea
New node should become the new first node. Its next points to the old head.
Algorithm
Create new node.
Set newNode->next = head.
Return newNode.
C++
cpp
Node* insertAtHead(Node* head, int x) {
    Node* n = new Node(x);
    n->next = head;
    return n;
}
Python
python
def insert_at_head(head, x):
    n = Node(x)
    n.next = head
    return n
3. Insert at tail
Idea
Traverse to the last node and attach the new node there.
Algorithm
If list is empty, new node becomes head.
Otherwise traverse to last node.
Set last node’s next to new node.
C++
cpp
Node* insertAtTail(Node* head, int x) {
    Node* n = new Node(x);
    if (!head) return n;
    Node* curr = head;
    while (curr->next) curr = curr->next;
    curr->next = n;
    return head;
}
Python
python
def insert_at_tail(head, x):
    n = Node(x)
    if not head:
        return n
    curr = head
    while curr.next:
        curr = curr.next
    curr.next = n
    return head
4. Delete a node by value
Idea
Find the first node with the given value and bypass it.
Algorithm
If head matches the value, move head to head->next.
Otherwise traverse while keeping prev.
When found, do prev->next = curr->next.
C++
cpp
Node* deleteValue(Node* head, int x) {
    if (!head) return head;
    if (head->data == x) {
        Node* temp = head;
        head = head->next;
        delete temp;
        return head;
    }
    Node* prev = head;
    Node* curr = head->next;
    while (curr) {
        if (curr->data == x) {
            prev->next = curr->next;
            delete curr;
            return head;
        }
        prev = curr;
        curr = curr->next;
    }
    return head;
}
Python
python
def delete_value(head, x):
    if not head:
        return head
    if head.data == x:
        return head.next

    prev, curr = head, head.next
    while curr:
        if curr.data == x:
            prev.next = curr.next
            return head
        prev, curr = curr, curr.next
    return head
5. Reverse a linked list
Idea
This is one of the most important interview problems. Reverse pointers one by one using three pointers: prev, curr, next.
Algorithm
Set prev = nullptr, curr = head.
While curr != nullptr:
Store next = curr->next
Set curr->next = prev
Move prev = curr
Move curr = next
Return prev as new head.
C++
cpp
Node* reverseList(Node* head) {
    Node* prev = nullptr;
    Node* curr = head;
    while (curr) {
        Node* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }
    return prev;
}
Python
python
def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev
6. Find middle of list
Idea
Use slow and fast pointers. Slow moves 1 step, fast moves 2 steps. When fast ends, slow is in the middle.
Algorithm
Set slow = head, fast = head.
While fast and fast->next exist:
slow = slow->next
fast = fast->next->next
Return slow.
C++
cpp
Node* middleNode(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}
Python
python
def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow
7. Detect cycle
Idea
Use Floyd’s cycle detection. If fast and slow ever meet, there is a cycle.
Algorithm
Set slow and fast at head.
Move slow by 1, fast by 2.
If they meet, cycle exists.
If fast reaches null, no cycle.
C++
cpp
bool hasCycle(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}
Python
python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            return True
    return False
8. Find cycle start
Idea
After slow and fast meet, reset one pointer to head. Move both one step. Their meeting point is the start of the cycle.
Algorithm
Detect meeting point using Floyd’s method.
Set one pointer to head.
Move both pointers one step at a time.
The meeting node is cycle start.
C++
cpp
Node* detectCycleStart(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) break;
    }
    if (!fast || !fast->next) return nullptr;

    slow = head;
    while (slow != fast) {
        slow = slow->next;
        fast = fast->next;
    }
    return slow;
}
Python
python
def detect_cycle_start(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow == fast:
            break
    else:
        return None

    slow = head
    while slow != fast:
        slow = slow.next
        fast = fast.next
    return slow
9. Merge two sorted linked lists
Idea
This is a classic problem and a very common interview favorite. Use a dummy node and repeatedly pick the smaller head from the two lists.youtubecodesignal
Algorithm
Create dummy node.
Keep pointer tail = dummy.
Compare heads of both lists.
Append the smaller one and advance that list.
Attach remaining nodes.
C++
cpp
Node* mergeTwoSortedLists(Node* l1, Node* l2) {
    Node dummy(0);
    Node* tail = &dummy;

    while (l1 && l2) {
        if (l1->data <= l2->data) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}
Python
python
def merge_two_sorted_lists(l1, l2):
    dummy = Node(0)
    tail = dummy
    while l1 and l2:
        if l1.data <= l2.data:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next
    tail.next = l1 if l1 else l2
    return dummy.next
10. Add two numbers represented by linked lists
Idea
Each list stores digits, usually in reverse order. Add digit by digit with carry.
Algorithm
Traverse both lists.
Add values and carry.
Create new node for sum % 10.
Update carry = sum / 10.
Continue until both lists end and carry is 0.
C++
cpp
Node* addTwoNumbers(Node* l1, Node* l2) {
    Node dummy(0);
    Node* tail = &dummy;
    int carry = 0;

    while (l1 || l2 || carry) {
        int sum = carry;
        if (l1) sum += l1->data, l1 = l1->next;
        if (l2) sum += l2->data, l2 = l2->next;

        tail->next = new Node(sum % 10);
        tail = tail->next;
        carry = sum / 10;
    }
    return dummy.next;
}
Python
python
def add_two_numbers(l1, l2):
    dummy = Node(0)
    tail = dummy
    carry = 0

    while l1 or l2 or carry:
        s = carry
        if l1:
            s += l1.data
            l1 = l1.next
        if l2:
            s += l2.data
            l2 = l2.next
        tail.next = Node(s % 10)
        tail = tail.next
        carry = s // 10

    return dummy.next
Practice priorities
If you want the highest placement return from linked lists, focus in this order:
Reverse linked list.
Detect cycle.
Find middle.
Merge two sorted lists.
Add two numbers.
Remove Nth node from end.
Reverse in k-group.
Clone list with random pointer.
Merge sort on linked list.
Intersection of two linked lists.youtubecodesignal
Interview pattern summary
The key linked list patterns are:
Dummy node for cleaner insert/merge logic.
Slow/fast pointers for middle and cycle problems.
Prev/curr/next for reversal.
Two-list merge for ordered lists.
Carry handling for arithmetic problems.
You now have a solid linked list module starter pack with the most asked interview patterns and clean templates in both C++ and Python. If you want the next step, I can turn this into a full “Linked Lists interview sheet” with dry runs for each problem and a top problem list mapped to LeetCode-style questions.
Absolutely — here is a placement-focused Stack module in the same style as linked lists, covering the most important stack topics, patterns, algorithms, approaches, and C++/Python code.
Stack Fundamentals
A stack is a linear data structure that follows LIFO: Last In, First Out.
It is used whenever the most recent item must be processed first, such as undo operations, function call stacks, expression evaluation, and many array/string problems.
Core operations
push: insert element on top.
pop: remove top element.
top / peek: see the top element.
empty: check whether stack is empty.
Complexity
push, pop, top: O(1)
Space: O(n) for n stored elements
C++ stack basics
cpp
#include <stack>
using namespace std;

stack<int> st;
st.push(10);
st.push(20);
int x = st.top();  // 20
st.pop();
bool empty = st.empty();
Python stack basics
python
st = []
st.append(10)
st.append(20)
x = st[-1]
st.pop()
empty = len(st) == 0
1. Valid Parentheses
Idea
Use a stack to track opening brackets. When a closing bracket appears, it must match the stack top.
Algorithm
Scan string left to right.
If opening bracket, push it.
If closing bracket:
stack must not be empty.
top must be matching opening bracket.
otherwise invalid.
At end, stack should be empty.
C++
cpp
bool isValid(string s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '[' || c == '{') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char t = st.top();
            st.pop();
            if ((c == ')' && t != '(') ||
                (c == ']' && t != '[') ||
                (c == '}' && t != '{')) return false;
        }
    }
    return st.empty();
}
Python
python
def is_valid(s: str) -> bool:
    st = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in '([{':
            st.append(ch)
        else:
            if not st or st[-1] != pairs[ch]:
                return False
            st.pop()
    return not st
2. Min Stack
Idea
Design a stack that supports getMin() in O(1).
Use an extra stack to store minimum values so far.
Algorithm
On push:
push x to main stack
push min(x, currentMin) to min stack
On pop:
pop both
On getMin:
return top of min stack
C++
cpp
class MinStack {
    stack<int> st, mn;
public:
    void push(int x) {
        st.push(x);
        if (mn.empty()) mn.push(x);
        else mn.push(min(x, mn.top()));
    }
    void pop() {
        st.pop();
        mn.pop();
    }
    int top() {
        return st.top();
    }
    int getMin() {
        return mn.top();
    }
};
Python
python
class MinStack:
    def __init__(self):
        self.st = []
        self.mn = []

    def push(self, x: int) -> None:
        self.st.append(x)
        if not self.mn:
            self.mn.append(x)
        else:
            self.mn.append(min(x, self.mn[-1]))

    def pop(self) -> None:
        self.st.pop()
        self.mn.pop()

    def top(self) -> int:
        return self.st[-1]

    def getMin(self) -> int:
        return self.mn[-1]
3. Next Greater Element
Idea
For each element, find the next greater element to its right.
Use a monotonic decreasing stack.
Algorithm
Traverse from right to left.
Pop stack elements smaller than or equal to current.
The top of stack is next greater element, if any.
Push current element.
C++
cpp
vector<int> nextGreaterElement(vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, -1);
    stack<int> st;
    for (int i = n - 1; i >= 0; i--) {
        while (!st.empty() && st.top() <= nums[i]) st.pop();
        if (!st.empty()) ans[i] = st.top();
        st.push(nums[i]);
    }
    return ans;
}
Python
python
def next_greater_element(nums):
    n = len(nums)
    ans = [-1] * n
    st = []
    for i in range(n - 1, -1, -1):
        while st and st[-1] <= nums[i]:
            st.pop()
        if st:
            ans[i] = st[-1]
        st.append(nums[i])
    return ans
4. Previous Greater / Previous Smaller
Idea
Same monotonic stack idea, but traverse left to right to get previous smaller/greater elements.
Common use
Stock span
Histogram
Nearest greater/smaller problems
Pattern
Maintain stack in increasing or decreasing order.
Pop until stack top is useful.
Answer is often top of stack after popping.
5. Stock Span
Idea
For each day, count consecutive previous days with price less than or equal to current.
This is a classic monotonic stack problem.
Algorithm
Traverse prices left to right.
Keep stack of indices with decreasing prices.
Pop while current price is greater or equal.
Span = i - previousGreaterIndex.
C++
cpp
vector<int> stockSpan(vector<int>& prices) {
    int n = prices.size();
    vector<int> span(n);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && prices[st.top()] <= prices[i]) st.pop();
        span[i] = st.empty() ? i + 1 : i - st.top();
        st.push(i);
    }
    return span;
}
Python
python
def stock_span(prices):
    n = len(prices)
    span = [0] * n
    st = []
    for i in range(n):
        while st and prices[st[-1]] <= prices[i]:
            st.pop()
        span[i] = i + 1 if not st else i - st[-1]
        st.append(i)
    return span
6. Largest Rectangle in Histogram
Idea
This is one of the most important stack interview problems.
Use monotonic increasing stack to find left and right boundaries for each bar.
Algorithm
Maintain increasing stack of indices.
When current height is smaller than stack top, pop.
For popped bar, current index is right boundary, new stack top is left boundary.
Compute area = height * width.
Track maximum area.
C++
cpp
int largestRectangleArea(vector<int>& heights) {
    stack<int> st;
    int n = heights.size();
    int maxArea = 0;

    for (int i = 0; i <= n; i++) {
        int h = (i == n ? 0 : heights[i]);
        while (!st.empty() && h < heights[st.top()]) {
            int height = heights[st.top()];
            st.pop();
            int left = st.empty() ? -1 : st.top();
            int width = i - left - 1;
            maxArea = max(maxArea, height * width);
        }
        st.push(i);
    }
    return maxArea;
}
Python
python
def largest_rectangle_area(heights):
    st = []
    max_area = 0
    n = len(heights)

    for i in range(n + 1):
        h = 0 if i == n else heights[i]
        while st and h < heights[st[-1]]:
            height = heights[st.pop()]
            left = st[-1] if st else -1
            width = i - left - 1
            max_area = max(max_area, height * width)
        st.append(i)

    return max_area
7. Daily Temperatures
Idea
For each day, find how many days you need to wait for a warmer temperature.
Use monotonic decreasing stack of indices.
Algorithm
Traverse from left to right.
While current temperature is greater than stack top temperature:
pop top index
answer for that index = current index - popped index
Push current index.
C++
cpp
vector<int> dailyTemperatures(vector<int>& temperatures) {
    int n = temperatures.size();
    vector<int> ans(n, 0);
    stack<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && temperatures[i] > temperatures[st.top()]) {
            int idx = st.top();
            st.pop();
            ans[idx] = i - idx;
        }
        st.push(i);
    }
    return ans;
}
Python
python
def daily_temperatures(temperatures):
    n = len(temperatures)
    ans = [0] * n
    st = []
    for i in range(n):
        while st and temperatures[i] > temperatures[st[-1]]:
            idx = st.pop()
            ans[idx] = i - idx
        st.append(i)
    return ans
8. Expression Evaluation
Idea
Stacks are used to evaluate postfix/infix expressions and convert between forms.
Typical problems
Infix to postfix
Evaluate postfix
Basic calculator
Postfix evaluation algorithm
Scan tokens left to right.
If operand, push.
If operator, pop two operands.
Apply operation and push result.
Final stack top is answer.
Python example
python
def eval_postfix(tokens):
    st = []
    for t in tokens:
        if t not in '+-*/':
            st.append(int(t))
        else:
            b = st.pop()
            a = st.pop()
            if t == '+':
                st.append(a + b)
            elif t == '-':
                st.append(a - b)
            elif t == '*':
                st.append(a * b)
            else:
                st.append(int(a / b))
    return st[-1]
9. Remove K Digits / Monotonic Stack
Idea
Use stack to maintain smallest possible number greedily.
Algorithm
Traverse digits.
While k > 0 and stack top > current digit, pop.
Push current digit.
Remove extra digits if k remains.
Strip leading zeros.
Why important
This is a very common placement-style greedy + stack combination.
10. Stack with recursion, undo, and call stack idea
Idea
Recursion internally uses the call stack, so stack concepts matter in recursion/backtracking too.
Important connection
Recursive DFS
Function calls
Backtracking state
Undo operations
Most important stack interview patterns
Matching: parentheses, valid expression.
Monotonic stack: next greater/smaller, histogram, daily temperatures.
Greedy + stack: remove k digits.
Min/max stack: constant-time min queries.
Expression stack: postfix, infix, calculators.
Top problems to practice
Valid Parentheses
Min Stack
Next Greater Element
Daily Temperatures
Stock Span
Largest Rectangle in Histogram
Evaluate Reverse Polish Notation
Basic Calculator
Remove K Digits
Decode String
Interview shortcut rules
If question asks for nearest greater/smaller, think monotonic stack.
If it asks for matching symbols, think stack.
If it asks for minimum so far, think min stack.
If it asks for undo / reverse / nested processing, think stack.
Absolutely — here is a placement-focused Queue / Deque module in the same style as linked lists, covering the most important topics, patterns, algorithms, approaches, and C++/Python code.
Queue and Deque Fundamentals
A queue follows FIFO: First In, First Out.
A deque (double-ended queue) lets you insert and remove from both ends, which makes it very useful for sliding-window and scheduling-style problems.
Core queue operations
push / enqueue: add to back.
pop / dequeue: remove from front.
front: see front element.
empty: check if queue has elements.
Core deque operations
insert/remove from both front and back.
useful for monotonic queue problems.
Complexity
Queue operations: O(1)
Deque operations: O(1)
Space: O(n)
1. Basic queue implementation
Idea
Use a queue when elements must be processed in arrival order.
Common use cases
BFS in graphs and trees
task scheduling
level order traversal
producer-consumer style processing
C++
cpp
#include <queue>
using namespace std;

queue<int> q;
q.push(10);
q.push(20);
int x = q.front(); // 10
q.pop();
bool empty = q.empty();
Python
python
from collections import deque

q = deque()
q.append(10)
q.append(20)
x = q[0]
q.popleft()
empty = len(q) == 0
2. Queue using two stacks
Idea
This is a classic interview question.
One stack is used for input, the other for output.
Algorithm
push: push to input stack.
pop/front: if output stack is empty, move all items from input to output.
Then pop from output.
Why it works
Reversing the input stack gives FIFO behavior.
C++
cpp
class MyQueue {
    stack<int> inStack, outStack;

    void move() {
        if (outStack.empty()) {
            while (!inStack.empty()) {
                outStack.push(inStack.top());
                inStack.pop();
            }
        }
    }

public:
    void push(int x) {
        inStack.push(x);
    }

    int pop() {
        move();
        int x = outStack.top();
        outStack.pop();
        return x;
    }

    int front() {
        move();
        return outStack.top();
    }

    bool empty() {
        return inStack.empty() && outStack.empty();
    }
};
Python
python
class MyQueue:
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def _move(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())

    def push(self, x):
        self.in_stack.append(x)

    def pop(self):
        self._move()
        return self.out_stack.pop()

    def front(self):
        self._move()
        return self.out_stack[-1]

    def empty(self):
        return not self.in_stack and not self.out_stack
3. BFS with queue
Idea
Breadth-first search processes nodes level by level using a queue.
Algorithm
Push source node into queue.
Mark visited.
While queue not empty:
pop front node
process it
push all unvisited neighbors
Why important
This is one of the most important applications of queue in interviews.
4. Level order traversal of binary tree
Idea
Use queue to process nodes level by level.
Algorithm
Push root.
While queue not empty:
note current queue size
pop that many nodes
push children
Each batch gives one level.
C++
cpp
vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> ans;
    if (!root) return ans;

    queue<TreeNode*> q;
    q.push(root);

    while (!q.empty()) {
        int size = q.size();
        vector<int> level;
        for (int i = 0; i < size; i++) {
            TreeNode* node = q.front();
            q.pop();
            level.push_back(node->val);
            if (node->left) q.push(node->left);
            if (node->right) q.push(node->right);
        }
        ans.push_back(level);
    }
    return ans;
}
Python
python
from collections import deque

def level_order(root):
    if not root:
        return []
    ans = []
    q = deque([root])

    while q:
        size = len(q)
        level = []
        for _ in range(size):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        ans.append(level)
    return ans
5. Circular queue
Idea
A circular queue reuses array space by wrapping around from end to start.
Algorithm
Maintain front, rear, and size.
Use modulo arithmetic for next position.
Check full/empty conditions carefully.
Why important
Good for understanding queue implementation without dynamic containers.
6. Sliding window maximum
Idea
This is a deque problem, not a simple queue problem.
Keep indices in decreasing order so the front always gives the maximum of current window.
Algorithm
Maintain deque of indices.
Remove indices outside window.
Remove smaller elements from back.
Front of deque is max.
C++
cpp
vector<int> maxSlidingWindow(vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> ans;
    for (int i = 0; i < (int)nums.size(); i++) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) ans.push_back(nums[dq.front()]);
    }
    return ans;
}
Python
python
from collections import deque

def max_sliding_window(nums, k):
    dq = deque()
    ans = []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            ans.append(nums[dq[0]])
    return ans
7. Monotonic deque
Idea
A deque can be maintained in increasing or decreasing order.
Common use cases
sliding window maximum/minimum
shortest subarray problems
online max/min tracking
Pattern
Pop from back while current element breaks order.
Push current element.
Remove outdated indices from front.
8. First negative number in every window
Idea
Use queue/deque to store negative indices in current window.
Algorithm
Traverse array.
Store indices of negative numbers.
Remove indices outside window.
Front gives first negative in window.
9. Rotten oranges / multi-source BFS
Idea
Use queue for simultaneous BFS from multiple sources.
Why important
This is a very common graph/grid queue problem.
Pattern
Push all initial sources.
Process by levels.
Each level represents one time step.
10. Queue vs deque vs stack
Queue
FIFO
BFS, scheduling, level order
Deque
both ends allowed
sliding window maximum, monotonic queue
Stack
LIFO
DFS, parsing, monotonic stack
Most important queue/deque interview patterns
BFS traversal
Level order traversal
Queue using stacks
Sliding window maximum
Monotonic deque
Multi-source BFS
Top problems to practice
Implement Queue using Stacks
Binary Tree Level Order Traversal
Rotten Oranges
Sliding Window Maximum
First Negative Number in Every Window
Gas Station style queue problems
Moving average from data stream
Perfect Squares using BFS
Number of Islands using BFS
Circular Queue
Quick interview guide
If the problem says first in first out, think queue.
If it says level by level, think BFS queue.
If it says maximum/minimum in a sliding window, think deque.
If you need both ends, think deque.
If you need reverse order using queue behavior, think two stacks.
Best order to study queue/deque
Queue basics
Queue using two stacks
BFS / level order
Circular queue
Deque basics
Sliding window maximum
Monotonic deque
Multi-source BFS



Module 2 – Searching, Sorting, Hashing


Searching Fundamentals
Searching means finding whether a value exists in a collection, and if yes, where it is.
In placements, the main idea is to first identify whether the data is sorted or whether the answer itself can be treated as monotonic and searched with binary search.cmi.ac
Important searching facts
Linear search works on any data but is O(n).
Binary search works only when the search space is sorted or monotonic.
Binary search is not just for arrays; it is also used on answers when the condition changes from false to true only once.
1. Linear Search
Idea
Check each element one by one until you find the target.
Algorithm
Start from index 0.
Compare each element with target.
If found, return index.
If loop ends, return -1.
C++
cpp
int linearSearch(const vector<int>& a, int target) {
    for (int i = 0; i < (int)a.size(); i++) {
        if (a[i] == target) return i;
    }
    return -1;
}
Python
python
def linear_search(a, target):
    for i, x in enumerate(a):
        if x == target:
            return i
    return -1
2. Binary Search
Idea
Binary search works on a sorted array by repeatedly cutting the search space in half.cmi.ac
Why it is important
This is one of the most common interview patterns and many problems are just disguised binary search.
Algorithm
Set l = 0, r = n - 1.
While l <= r:
mid = l + (r - l) / 2
If a[mid] == target, return mid.
If a[mid] < target, search right half.
Else search left half.
If not found, return -1.
C++
cpp
int binarySearch(const vector<int>& a, int target) {
    int l = 0, r = (int)a.size() - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (a[mid] == target) return mid;
        else if (a[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}
Python
python
def binary_search(a, target):
    l, r = 0, len(a) - 1
    while l <= r:
        mid = l + (r - l) // 2
        if a[mid] == target:
            return mid
        elif a[mid] < target:
            l = mid + 1
        else:
            r = mid - 1
    return -1
3. Binary Search Dry Run
Example
Array: [2, 5, 8, 12, 16, 23, 38], target = 12
l = 0, r = 6
mid = 3, a[mid] = 12
target found at index 3
Another example, target = 16
l = 0, r = 6
mid = 3, a[mid] = 12 < 16 → search right
l = 4, r = 6
mid = 5, a[mid] = 23 > 16 → search left
l = 4, r = 4
mid = 4, a[mid] = 16 → found
4. Binary Search on Answer
Idea
Sometimes we are not searching for an element, but for the minimum or maximum value that satisfies a condition.
If the condition is monotonic, binary search can be applied on the answer space.
Example condition
For smaller values, condition is false.
After a point, condition becomes true and stays true.
This is exactly where binary search on answer is used.
5. General template for binary search on answer
Algorithm
Decide search space low to high.
Write a check(mid) function.
If check(mid) is true:
move left if you want minimum valid answer.
move right if you want maximum valid answer.
Continue until bounds converge.
C++
cpp
bool check(int mid) {
    return true_or_false;
}

int binarySearchOnAnswer(int low, int high) {
    int ans = -1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (check(mid)) {
            ans = mid;
            high = mid - 1; // for minimum valid answer
        } else {
            low = mid + 1;
        }
    }
    return ans;
}
Python
python
def binary_search_on_answer(low, high, check):
    ans = -1
    while low <= high:
        mid = low + (high - low) // 2
        if check(mid):
            ans = mid
            high = mid - 1
        else:
            low = mid + 1
    return ans
6. Example: Minimum feasible capacity
Idea
Suppose you need to ship packages in D days.
You want the minimum ship capacity that can ship all packages within D days.
If a capacity works, any larger capacity also works. That is a monotonic condition.
Approach
Low = max package weight
High = sum of all weights
check(capacity) tells if all packages can be shipped in D days
Binary search the minimum valid capacity
This is a classic binary search on answer problem.
7. Example: Allocate minimum pages
Idea
Given books and students, find the minimum maximum pages assigned to any student.
This is also binary search on answer because feasibility is monotonic.
Pattern
Too small answer → not feasible
Larger answer → eventually feasible
Find smallest feasible answer
8. Example: Aggressive cows
Idea
Place cows in stalls such that minimum distance between cows is maximized.
Here you binary search the answer, and check whether a given distance is possible.
Pattern
Try a distance mid
Check if cows can be placed greedily
If yes, try bigger distance
If no, try smaller distance
9. Common binary search variations
Lower bound
First index where value is not less than target.
Upper bound
First index where value is greater than target.
First/last occurrence
Use modified binary search to find boundaries in sorted arrays with duplicates.
10. First occurrence / last occurrence
Idea
When duplicates exist, binary search can be used to find the first or last position.
Algorithm for first occurrence
If a[mid] == target, store mid and move left.
Otherwise continue normal binary search.
Why important
This comes up frequently in interview and competitive programming problems.
11. Rotated sorted array search
Idea
A sorted array rotated at some pivot can still be searched in O(log n) using binary search.
Key rule
At least one half is always sorted.
Use that to decide which side to search.
12. Search pattern summary
Simple search: linear search
Sorted array search: binary search
Minimum feasible answer: binary search on answer
Rotated array / boundaries: modified binary search
Top searching problems to practice
Binary Search
First and Last Position of Element
Search in Rotated Sorted Array
Find Peak Element
Square Root of X
Koko Eating Bananas
Allocate Minimum Pages
Aggressive Cows
Shipping Capacity Within D Days
Minimum Days to Make Bouquets
Quick interview guide
If the array is sorted, think binary search.
If the answer is monotonic, think binary search on answer.
If duplicates exist, think boundary search.
If array is rotated, think modified binary search.
Best order to study searching
Linear search
Binary search basics
First/last occurrence
Rotated array search
Binary search on answer
Classic feasibility problems


Sorting Fundamentals
Sorting means arranging elements in a specific order, usually ascending or descending.
In interviews, you should know not only how the algorithms work, but also when to use them and their trade-offs.techinterview
Important sorting facts
Comparison sorting has a lower bound of O(nlog⁡n)O(n \\log n)O(nlogn) in the worst case for general sorting.techinterview
Bubble, selection, and insertion sort are mainly useful for learning and small inputs.
Merge sort gives guaranteed O(nlog⁡n)O(n \\log n)O(nlogn) time and is stable.techinterview
Quick sort is usually fast in practice and in-place, but worst-case is O(n2)O(n^2)O(n2).techinterview
1. Bubble Sort
Idea
Repeatedly compare adjacent elements and swap them if they are in the wrong order.
Algorithm
For each pass, compare neighbors.
Push the largest unsorted element to the end.
Repeat until sorted.
Why important
Good for understanding swap-based sorting, but rarely used in real interview solutions.
C++
cpp
void bubbleSort(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                swap(a[j], a[j + 1]);
                swapped = true;
            }
        }
        if (!swapped) break;
    }
}
Python
python
def bubble_sort(a):
    n = len(a)
    for i in range(n):
        swapped = False
        for j in range(n - i - 1):
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
        if not swapped:
            break
2. Selection Sort
Idea
Select the smallest element from the unsorted part and place it at the current position.
Algorithm
Find minimum in unsorted part.
Swap it with the first unsorted position.
Move boundary one step right.
C++
cpp
void selectionSort(vector<int>& a) {
    int n = a.size();
    for (int i = 0; i < n; i++) {
        int mn = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[mn]) mn = j;
        }
        swap(a[i], a[mn]);
    }
}
Python
python
def selection_sort(a):
    n = len(a)
    for i in range(n):
        mn = i
        for j in range(i + 1, n):
            if a[j] < a[mn]:
                mn = j
        a[i], a[mn] = a[mn], a[i]
3. Insertion Sort
Idea
Build a sorted prefix one element at a time by inserting current element into the correct position.
Algorithm
Start from second element.
Compare it with previous elements.
Shift larger elements right.
Insert current element in correct spot.
Why important
Very useful for nearly sorted data and for understanding how sorting can be done incrementally.youtubetechinterview
C++
cpp
void insertionSort(vector<int>& a) {
    int n = a.size();
    for (int i = 1; i < n; i++) {
        int key = a[i];
        int j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}
Python
python
def insertion_sort(a):
    n = len(a)
    for i in range(1, n):
        key = a[i]
        j = i - 1
        while j >= 0 and a[j] > key:
            a[j + 1] = a[j]
            j -= 1
        a[j + 1] = key
4. Merge Sort
Idea
Divide the array into halves, sort each half recursively, and merge the sorted halves.techinterview
Why important
This is one of the most important divide-and-conquer algorithms and guarantees O(nlog⁡n)O(n \\log n)O(nlogn) time in all cases.techinterview
Algorithm
Split array into two halves.
Recursively sort each half.
Merge the two sorted halves.
C++
cpp
void merge(vector<int>& a, int l, int mid, int r) {
    vector<int> temp;
    int i = l, j = mid + 1;
    while (i <= mid && j <= r) {
        if (a[i] <= a[j]) temp.push_back(a[i++]);
        else temp.push_back(a[j++]);
    }
    while (i <= mid) temp.push_back(a[i++]);
    while (j <= r) temp.push_back(a[j++]);
    for (int k = l; k <= r; k++) a[k] = temp[k - l];
}

void mergeSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int mid = l + (r - l) / 2;
    mergeSort(a, l, mid);
    mergeSort(a, mid + 1, r);
    merge(a, l, mid, r);
}
Python
python
def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a) // 2
    left = merge_sort(a[:mid])
    right = merge_sort(a[mid:])

    i = j = 0
    merged = []
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
5. Quick Sort
Idea
Choose a pivot, partition elements around it, then sort both sides recursively.techinterview
Why important
Very fast in practice and commonly discussed in interviews.
Its average time is O(nlog⁡n)O(n \\log n)O(nlogn), but worst case is O(n2)O(n^2)O(n2).techinterview
Lomuto partition approach
Choose pivot as last element.
Maintain storeIndex.
Move elements smaller than pivot to left.
Put pivot in final position.
C++
cpp
int partition(vector<int>& a, int l, int r) {
    int pivot = a[r];
    int i = l;
    for (int j = l; j < r; j++) {
        if (a[j] <= pivot) {
            swap(a[i], a[j]);
            i++;
        }
    }
    swap(a[i], a[r]);
    return i;
}

void quickSort(vector<int>& a, int l, int r) {
    if (l >= r) return;
    int p = partition(a, l, r);
    quickSort(a, l, p - 1);
    quickSort(a, p + 1, r);
}
Python
python
def partition(a, l, r):
    pivot = a[r]
    i = l
    for j in range(l, r):
        if a[j] <= pivot:
            a[i], a[j] = a[j], a[i]
            i += 1
    a[i], a[r] = a[r], a[i]
    return i

def quick_sort(a, l, r):
    if l >= r:
        return
    p = partition(a, l, r)
    quick_sort(a, l, p - 1)
    quick_sort(a, p + 1, r)
6. Merge Sort vs Quick Sort
Merge sort
Stable
Guaranteed O(nlog⁡n)O(n \\log n)O(nlogn)
Needs extra space
Quick sort
Usually faster in practice
In-place
Worst case O(n2)O(n^2)O(n2)
Interview rule
If stability matters or guaranteed performance matters, think merge sort.
If in-place speed matters, think quick sort.techinterview
7. Sorting with custom comparator
Idea
Many interview problems require sorting based on a custom rule, not numeric order.
Common examples
Largest number
Sort intervals
Sort by absolute value
Sort by second key
Why important
A lot of interview “sorting” problems are actually comparator problems.
8. Stability
Meaning
A stable sort preserves the relative order of equal elements.
Stable algorithms
Bubble sort
Insertion sort
Merge sort
Not stable in standard form
Selection sort
Quick sort
Heap sort
9. In-place vs extra space
In-place
Uses constant extra memory or only recursion stack.
Extra space
Merge sort typically uses O(n)O(n)O(n) temporary memory.techinterview
10. When to use which sort
Bubble sort: learning, tiny input, nearly sorted with optimization.
Selection sort: learning, minimal swaps.
Insertion sort: nearly sorted arrays, small arrays.
Merge sort: stable, guaranteed performance, linked lists.
Quick sort: general-purpose fast sorting, in-place.
11. Sorting as a preprocessing trick
Sorting often helps solve harder problems more easily.techinterview
Examples:
Two Sum in sorted array
3Sum
Merge intervals
Meeting rooms
Closest points
H-index
12. Common sorting interview pattern
Sort the data first.
Then use two pointers or one linear scan.
Many O(n^2) brute force problems drop to O(n log n) or O(n^2) with much cleaner logic.
Top sorting problems to practice
Bubble Sort
Selection Sort
Insertion Sort
Merge Sort
Quick Sort
Merge Intervals
Sort Colors
Largest Number
H-Index
3Sum
Quick interview guide
If asked for a guaranteed O(nlog⁡n)O(n \\log n)O(nlogn) stable sort, think merge sort.
If asked for in-place fast sort, think quick sort.
If asked for small or nearly sorted array, think insertion sort.
If asked about understanding sorting basics, know bubble and selection too.
Best order to study sorting
Bubble sort
Selection sort
Insertion sort
Merge sort
Quick sort
Custom comparator sorting
 

Hashing Fundamentals
Hash maps and hash sets are used for fast lookup, counting, duplicate detection, grouping, and complement finding.
In interviews, hashing often turns a brute-force O(n2)O(n^2)O(n2) solution into an O(n)O(n)O(n) solution.techinterview+1
Important hashing facts
Hash map: key → value.
Hash set: only unique keys, used when you only care about existence.
Average lookup, insert, delete are O(1).
Worst case can degrade, but in interviews we usually treat average case as O(1).techinterview
1. Hash map basics
Idea
Store information using a key-value structure so you can retrieve it quickly.
Common uses
Frequency counting.
Lookup by value.
Caching.
Grouping related items.
Python
python
mp = {}
mp["a"] = 1
mp["b"] = 2
print(mp.get("a", 0))
C++
cpp
unordered_map<string, int> mp;
mp["a"] = 1;
mp["b"] = 2;
int x = mp["a"];
2. Hash set basics
Idea
Use when you only need to know whether something has been seen before.
Common uses
Duplicate detection.
Fast membership checks.
Unique element tracking.
Python
python
st = set()
st.add(10)
st.add(20)
print(10 in st)
C++
cpp
unordered_set<int> st;
st.insert(10);
st.insert(20);
bool found = st.count(10);
3. Frequency counting
Idea
Count how many times each value appears.
Algorithm
Create empty map.
Traverse array/string.
Increase count for each element.
Use map for later checks.
Why important
This is one of the most common interview patterns in arrays and strings.devyoutube
C++
cpp
unordered_map<int, int> freq;
for (int x : nums) {
    freq[x]++;
}
Python
python
freq = {}
for x in nums:
    freq[x] = freq.get(x, 0) + 1
4. Count occurrences of each number
Idea
A direct application of frequency counting.
Algorithm
Scan the array once.
Update count in hash map.
Print or use counts.
Example
Array: [1, 2, 1, 3, 2, 1]
Frequencies:
1 → 3
2 → 2
3 → 1
5. Find duplicates
Idea
Use a set to track seen elements.
Algorithm
Traverse array.
If element already in set, duplicate found.
Otherwise insert it.
C++
cpp
bool hasDuplicate(vector<int>& nums) {
    unordered_set<int> st;
    for (int x : nums) {
        if (st.count(x)) return true;
        st.insert(x);
    }
    return false;
}
Python
python
def has_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False
6. First unique element
Idea
Count all frequencies first, then scan again to find the first element with count 1.
Algorithm
Build frequency map.
Traverse array in original order.
Return first element with frequency 1.
Why important
This is a very common interview question.
7. Two Sum using hash map
Idea
Instead of sorting, store what you have seen and look for the complement.
Algorithm
For each number x, compute target - x.
If complement exists in map/set, answer found.
Otherwise store x.
Why important
This is one of the most famous hash map interview problems.techinterview
Python
python
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:
            return [seen[need], i]
        seen[x] = i
    return [-1, -1]
C++
cpp
vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {-1, -1};
}
8. Anagram check
Idea
Two strings are anagrams if they have identical frequency counts.geeksforgeeks+1
Algorithm
If lengths differ, return false.
Count characters in first string.
Decrease counts using second string.
If all zero, they are anagrams.
Python
python
def is_anagram(s, t):
    if len(s) != len(t):
        return False
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    for ch in t:
        if ch not in freq:
            return False
        freq[ch] -= 1
        if freq[ch] == 0:
            del freq[ch]
    return not freq
C++
cpp
bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;
    unordered_map<char, int> freq;
    for (char c : s) freq[c]++;
    for (char c : t) {
        if (!freq.count(c)) return false;
        freq[c]--;
        if (freq[c] == 0) freq.erase(c);
    }
    return freq.empty();
}
9. Group anagrams
Idea
Use a normalized representation as the key.
Common key choices
Sort each string.
Or use frequency signature.
Algorithm
For each word, compute key.
Push word into group for that key.
Return all groups.
Python
python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        key = ''.join(sorted(w))
        groups[key].append(w)
    return list(groups.values())
10. Prefix sum + hash map
Idea
This is a very powerful pattern for subarray count problems.techinterview
Example
Count subarrays whose sum equals k.
Core formula
If current prefix sum is S, then any previous prefix sum S - k creates a valid subarray.
Algorithm
Maintain running prefix sum.
Store how many times each prefix sum has appeared.
Add count of prefix - k to answer.
Update frequency of current prefix.
Why important
This is one of the most important hashing + array patterns in interviews.techinterview
11. Sliding window vs hashing
Sliding window
Best for contiguous subarray/substring problems.
Hash map/set
Best for existence, counting, grouping, and remembering what you have seen.
Together
Many strong problems combine both:
Longest substring without repeating characters
Subarray sum equals K
Minimum window substring
Top K frequent elements
12. Custom frequency tricks
Common interview uses
Majority element
Top K frequent elements
First unique character
Most common word
Pattern
Build frequency map.
Use sort / heap / bucket / scanning depending on the output needed.
13. Common mistakes
Using list.count() repeatedly inside loops.
Forgetting that hash maps are average O(1), not worst-case guaranteed.
Not handling negative numbers in prefix-sum problems.
Using sorted keys when order is not needed.
Mixing up hash set and hash map.
Top hashing problems to practice
Two Sum
Valid Anagram
Group Anagrams
Contains Duplicate
First Unique Character
Top K Frequent Elements
Subarray Sum Equals K
Longest Consecutive Sequence
Majority Element
Isomorphic Strings
Quick interview guide
If asked “have I seen this before?” think hash set.
If asked “how many times?” think frequency map.
If asked “pair with target?” think hash map complement.
If asked “subarray sum/count?” think prefix sum + hash map.
If asked “group similar items?” think normalized key + hash map.
Best order to study hashing
Hash map basics
Hash set basics
Frequency counting
Duplicate and anagram problems
Two Sum and complement problems
Prefix sum + hash map
Grouping and top-k problems
Pattern Fundamentals
Two-pointer and sliding window are not just techniques; they are problem-solving templates.
Two-pointer is usually about managing two indices with a relationship, while sliding window is a specialized two-pointer pattern for contiguous subarrays or substrings.
When to think two-pointer
Array or string is sorted.
You need pairwise comparison from ends.
You need to remove duplicates or partition in-place.
You want to reduce nested loops into one pass.
When to think sliding window
Problem asks about a contiguous subarray or substring.
You need longest/shortest window meeting a condition.
You are counting frequencies inside a moving range.
You want to optimize brute force over all subarrays/substrings.
1. Two-pointer from both ends
Idea
Use one pointer from the left and one from the right and move them based on the condition.
Common use cases
Pair sum in sorted array
Container With Most Water
Palindrome checks
Removing duplicates
Pattern rule
If sum is too small, move left forward.
If sum is too large, move right backward.
If comparing symmetric characters, move both inward.
2. Pair sum in sorted array
Idea
Sorted array lets you decide direction intelligently.
Algorithm
Set l = 0, r = n - 1.
While l < r:
If sum equals target, found.
If sum smaller, increase l.
If sum larger, decrease r.
Why it matters
This converts an O(n²) brute-force pair search into O(n).
3. Container With Most Water
Idea
Use two pointers at ends, because width decreases as pointers move inward.
Move the smaller height pointer, since only that can improve area.
Algorithm
Start at both ends.
Compute area.
Move pointer at smaller height.
Repeat until pointers meet.
Key insight
The limiting factor is the smaller height, not the bigger one.
4. Remove duplicates from sorted array
Idea
Use slow and fast pointers.
Algorithm
slow tracks the next unique position.
fast scans the array.
If new value differs from previous, write it at slow.
Why important
This is a classic interview in-place array transformation.
5. Sliding window fundamentals
Idea
A window is a contiguous segment [l, r].
We expand and shrink it while maintaining a property.
Two main types
Fixed-size window: size is constant, like k elements.
Variable-size window: window grows/shrinks based on condition.
6. Fixed-size window: maximum sum subarray of size k
Idea
Initialize sum of first k elements, then slide one step at a time.
Algorithm
Compute sum of first k elements.
Slide: add incoming element, remove outgoing element.
Track maximum.
Why important
This is the simplest sliding-window pattern and a foundation for harder ones.
7. Longest subarray with at most K distinct elements
Idea
Keep a frequency map inside the window and shrink when distinct count exceeds K.
Algorithm
Expand right pointer.
Update frequency of current element.
If distinct elements > K, move left pointer and update counts.
Track maximum length.
Pattern recognition
If the question says “at most K distinct,” “exactly K distinct,” or “no more than K,” sliding window is very likely the right tool.
8. Longest substring without repeating characters
Idea
Use a window with last-seen positions or frequency map.
Algorithm
Expand right pointer.
If duplicate appears, move left pointer past the previous occurrence.
Track longest valid window.
Why this is harder than it looks
It is not about checking all substrings.
The trick is maintaining the window so each character is processed efficiently.
9. Minimum window substring
Idea
Find the smallest window containing all required characters.
Algorithm
Expand right until the window becomes valid.
Shrink left as much as possible while keeping it valid.
Save the best window seen.
Why important
This is one of the most important hard sliding-window problems.
Pattern clue
If the problem asks for the smallest substring satisfying a condition, think “expand then contract.”
10. Longest repeating character replacement
Idea
The window is valid if the number of characters not matching the most frequent one is at most k.
Core condition
window length−max frequency≤k\\text{window length} - \\text{max frequency} \\le kwindow length−max frequency≤k
Why it works
You can replace the non-majority characters to make the window uniform.
11. Subarray sum equals K
Idea
This is not a pure sliding window in the usual sense when negatives exist, but it is often grouped with window-like reasoning and prefix sums.
Better pattern
Use prefix sum + hash map, not two pointers, because negative numbers break monotonicity.
Important lesson
Not every subarray problem is sliding window.
If values can be negative, two-pointer expansion/shrinking may fail.
12. Product less than K
Idea
For positive numbers only, sliding window works well.
Algorithm
Expand right and multiply into product.
While product >= k, shrink left.
Count valid subarrays ending at right.
Why it matters
This is a classic “count subarrays with condition” sliding-window problem.
13. Two-pointer vs sliding window
Two-pointer
Usually uses two indices with a structural rule.
Often on sorted arrays or symmetric problems.
Can be from both ends or same direction.
Sliding window
Always about a contiguous range.
Usually tracks sum, frequency, distinct count, or validity.
Expands and contracts dynamically.
14. Common harder interview patterns
Opposite ends: pair sum, container water, palindrome.
Slow/fast: duplicates, cycle detection, list partition.
Variable window: longest/shortest substring.
Fixed window: k-size sum/count problems.
Monotonic window conditions: at most K, at least K, exactly K.
15. How to recognize the right pattern
Ask these questions:
Is the array/string contiguous? → sliding window.
Is it sorted? → two pointers.
Do I need the longest or shortest valid segment? → sliding window.
Do I need a pair from a sorted list? → two pointers.
Does the condition become valid/invalid as window moves? → sliding window.
Can I update the answer by only changing one element at a time? → window.
Top problems to practice
Two Sum II
Container With Most Water
Remove Duplicates from Sorted Array
Longest Substring Without Repeating Characters
Minimum Window Substring
Longest Repeating Character Replacement
Max Consecutive Ones III
Subarray Product Less Than K
Longest Subarray with At Most K Distinct
Find All Anagrams in a String
Common mistakes
Expanding and shrinking without maintaining the invariant.
Forgetting to update frequency counts when shrinking.
Using sliding window for negative-sum problems where it does not work.
Moving the wrong pointer in two-pointer problems.
Confusing “contiguous subarray” with “subsequence.”
Interview shortcut rules
Sorted pair problem → two pointers.
“Longest/shortest substring/subarray” → sliding window.
“At most K” or “exactly K” → sliding window with counts.
“Need all characters of pattern” → minimum window substring style.
“Negative numbers present in sum-count problem” → prefix sum, not simple window.
Best order to study these patterns
Two-pointer from ends.
Slow/fast pointer variation.
Fixed-size sliding window.
Variable-size sliding window.
Count-based window problems.
Harder minimum/maximum window variants.
Module 3 – Recursion, Backtracking, D&C

Recursion Basics
Recursion is a technique where a function calls itself to solve a smaller version of the same problem until a base case is reached.geeksforgeeks+1
It is one of the most important foundations for backtracking, divide and conquer, tree problems, and many dynamic programming transitions later on.geeksforgeeks+1
Core idea
Solve the base case directly.
Break the original problem into a smaller subproblem.
Let the recursive call solve that smaller part.
Combine the result as the call stack returns.geeksforgeeks
1. Recursion structure
Three parts of every recursive solution
Base case: stops recursion.
Recursive case: calls itself on a smaller input.
Return/combine step: uses the result from the recursive call.
Mental model
Think of recursion as:
“I cannot solve the whole problem.”
“I can solve a smaller version.”
“I will trust recursion to solve that smaller version.”
“Then I combine the answer.”
2. Factorial
Idea
n!=n×(n−1)!n! = n \\times (n-1)!n!=n×(n−1)!
Algorithm
If n == 0 or n == 1, return 1.
Otherwise return n * factorial(n-1).
C++
cpp
int factorial(int n) {
    if (n == 0 || n == 1) return 1;
    return n * factorial(n - 1);
}
Python
python
def factorial(n):
    if n == 0 or n == 1:
        return 1
    return n * factorial(n - 1)
Time complexity
O(n)
Space complexity
O(n) due to recursion stackgeeksforgeeks+1
3. Sum of first n numbers
Idea
1+2+...+n=n+sum(n−1)1 + 2 + ... + n = n + sum(n-1)1+2+...+n=n+sum(n−1)
Algorithm
Base case: if n == 0, return 0.
Recursive case: return n + sum(n-1).
C++
cpp
int sumN(int n) {
    if (n == 0) return 0;
    return n + sumN(n - 1);
}
Python
python
def sum_n(n):
    if n == 0:
        return 0
    return n + sum_n(n - 1)
Time complexity
O(n)
Space complexity
O(n)
4. Print numbers from 1 to n
Idea
Use recursion to print smaller values first.
Algorithm
If n == 0, stop.
Recursively print 1 to n-1.
Print n.
C++
cpp
void print1ToN(int n) {
    if (n == 0) return;
    print1ToN(n - 1);
    cout << n << " ";
}
Python
python
def print_1_to_n(n):
    if n == 0:
        return
    print_1_to_n(n - 1)
    print(n, end=" ")
Time complexity
O(n)
Space complexity
O(n)
5. Print numbers from n to 1
Idea
Print before the recursive call.
Algorithm
If n == 0, return.
Print n.
Recurse with n-1.
C++
cpp
void printNTo1(int n) {
    if (n == 0) return;
    cout << n << " ";
    printNTo1(n - 1);
}
Python
python
def print_n_to_1(n):
    if n == 0:
        return
    print(n, end=" ")
    print_n_to_1(n - 1)
6. Fibonacci using recursion
Idea
Each term is the sum of the previous two terms.
Formula
f(n)=f(n−1)+f(n−2)f(n) = f(n-1) + f(n-2)f(n)=f(n−1)+f(n−2)
Algorithm
If n <= 1, return n.
Return fib(n-1) + fib(n-2).
C++
cpp
int fib(int n) {
    if (n <= 1) return n;
    return fib(n - 1) + fib(n - 2);
}
Python
python
def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)
Time complexity
O(2^n) in naive recursion
Space complexity
O(n)
Important note
This is a classic example of recursion, but it is inefficient without memoization.geeksforgeeks+1
7. Reverse a string recursively
Idea
Swap outer characters and recurse inward.
Algorithm
If l >= r, stop.
Swap s[l] and s[r].
Recurse on l+1, r-1.
C++
cpp
void reverseString(string &s, int l, int r) {
    if (l >= r) return;
    swap(s[l], s[r]);
    reverseString(s, l + 1, r - 1);
}
Python
python
def reverse_string(s):
    s = list(s)
    def solve(l, r):
        if l >= r:
            return
        s[l], s[r] = s[r], s[l]
        solve(l + 1, r - 1)
    solve(0, len(s) - 1)
    return ''.join(s)
8. Palindrome check recursively
Idea
Compare first and last characters, then recurse inward.
Algorithm
If l >= r, return true.
If mismatch, return false.
Recurse on inner substring.
C++
cpp
bool isPalindrome(string &s, int l, int r) {
    if (l >= r) return true;
    if (s[l] != s[r]) return false;
    return isPalindrome(s, l + 1, r - 1);
}
Python
python
def is_palindrome(s):
    def solve(l, r):
        if l >= r:
            return True
        if s[l] != s[r]:
            return False
        return solve(l + 1, r - 1)
    return solve(0, len(s) - 1)
9. Sum of array recursively
Idea
Sum one element and recurse on the rest.
Algorithm
If index reaches end, return 0.
Return arr[i] + sum(i+1).
C++
cpp
int sumArray(vector<int>& a, int i) {
    if (i == (int)a.size()) return 0;
    return a[i] + sumArray(a, i + 1);
}
Python
python
def sum_array(a, i=0):
    if i == len(a):
        return 0
    return a[i] + sum_array(a, i + 1)
10. Recursion on linked structure idea
Idea
Recursion is very natural for linked lists, trees, and divide-and-conquer because each step works on a smaller structure.geeksforgeeks+1
Examples
Reverse linked list
Print linked list in reverse
Tree traversals
Merge sort
11. Tail recursion
Idea
A function is tail recursive if the recursive call is the last operation.
Why it matters
Some languages can optimize tail recursion, but in interviews you mainly need to understand the structure.geeksforgeeks
12. Common recursion patterns
Linear recursion: factorial, sum, print numbers.
Tree recursion: Fibonacci, subset generation.
Backtracking recursion: permutations, N-Queens, Sudoku.
Divide and conquer recursion: merge sort, quick sort.
13. Base case importance
Why it matters
Without a correct base case, recursion goes forever and causes stack overflow.geeksforgeeks+1
Rule
Every recursive function must make progress toward a stopping condition.
14. Common recursion mistakes
Missing base case.
Base case placed incorrectly.
Not reducing the problem size.
Returning too early or forgetting to combine answers.
Confusing recursion with iteration.
15. Time and space complexity rule
Time
Usually equals total work done across all recursive calls.
Space
Usually includes recursion stack depth.
Quick examples
Factorial: O(n) time, O(n) space
Sum of array: O(n) time, O(n) space
Fibonacci naive: O(2^n) time, O(n) spacegeeksforgeeks+1
Top recursion problems to practice
Factorial
Fibonacci
Print 1 to N
Print N to 1
Sum of N numbers
Sum of array
Reverse a string recursively
Palindrome check
Tower of Hanoi
Power function xnx^nxn
Quick interview guide
If a problem can be reduced to a smaller version of itself, think recursion.
If there are multiple choices to explore, think backtracking.
If the problem divides into halves, think divide and conquer.
If repeated subproblems appear, think recursion plus memoization later.
Best order to study recursion
Factorial and sum
Print numbers
Array/string recursion
Fibonacci
Tower of Hanoi
Backtracking basics
Divide and conquer basics



Absolutely — here is Backtracking in the same placement-focused style as linked lists, covering subsets, permutations, and N-Queens, with approach, algorithm, code, time complexity, space complexity, and problems.techinterview+1
Backtracking Fundamentals
Backtracking is a DFS-style approach where you make a choice, explore it, and undo it if it does not lead to a valid solution.pub.towardsai+1
It is used when you need to generate all valid combinations, permutations, or arrangements under constraints.geeksforgeeks+1
Core idea
Choose an option.
Explore recursively.
Unchoose or undo the choice.
Repeat for other possibilities.techinterview
When to think backtracking
“Generate all possible…”
“Find all valid…”
“Count arrangements…”
“Place items with constraints…”
1. Backtracking template
Universal pattern
If current state is complete, store answer.
Loop through all possible choices.
If a choice is valid, choose it.
Recurse.
Undo the choice.
Python template
python
def backtrack(path, choices):
    if is_complete(path):
        result.append(path[:])
        return

    for choice in choices:
        if is_valid(path, choice):
            path.append(choice)
            backtrack(path, next_choices(path, choice))
            path.pop()
Why important
Almost every backtracking problem is some variation of this template.techinterview
2. Subsets
Idea
For each element, decide whether to include it or not.
Algorithm
Start from index 0.
Add current path to result at every recursion level.
For each index from start to end:
include the element
recurse on next index
remove it after recursion
C++
cpp
void solveSubsets(vector<int>& nums, int start, vector<int>& path, vector<vector<int>>& ans) {
    ans.push_back(path);
    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);
        solveSubsets(nums, i + 1, path, ans);
        path.pop_back();
    }
}

vector<vector<int>> subsets(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    solveSubsets(nums, 0, path, ans);
    return ans;
}
Python
python
def subsets(nums):
    ans = []
    path = []

    def bt(start):
        ans.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            bt(i + 1)
            path.pop()

    bt(0)
    return ans
Time complexity
O(2^n)
Space complexity
O(n) recursion depth, excluding output
3. Subsets with duplicates
Idea
Sort the array first and skip equal numbers at the same recursion level.medium
Algorithm
Sort nums.
At each level, skip duplicates if i > start and nums[i] == nums[i-1].
Recurse normally.
Python
python
def subsets_with_dup(nums):
    nums.sort()
    ans = []
    path = []

    def bt(start):
        ans.append(path[:])
        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue
            path.append(nums[i])
            bt(i + 1)
            path.pop()

    bt(0)
    return ans
4. Permutations
Idea
Build a sequence by choosing one unused element at a time.
Algorithm
Keep a used array.
If path length equals n, store answer.
Loop over all elements.
Skip already used ones.
Choose, recurse, and unchoose.
C++
cpp
void solvePermute(vector<int>& nums, vector<int>& path, vector<bool>& used, vector<vector<int>>& ans) {
    if (path.size() == nums.size()) {
        ans.push_back(path);
        return;
    }

    for (int i = 0; i < (int)nums.size(); i++) {
        if (used[i]) continue;
        used[i] = true;
        path.push_back(nums[i]);
        solvePermute(nums, path, used, ans);
        path.pop_back();
        used[i] = false;
    }
}

vector<vector<int>> permute(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    vector<bool> used(nums.size(), false);
    solvePermute(nums, path, used, ans);
    return ans;
}
Python
python
def permute(nums):
    ans = []
    path = []
    used = [False] * len(nums)

    def bt():
        if len(path) == len(nums):
            ans.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            bt()
            path.pop()
            used[i] = False

    bt()
    return ans
Time complexity
O(n!)
Space complexity
O(n) recursion depth
5. Permutations with duplicates
Idea
Sort first and skip duplicate branches at the same depth.medium
Key rule
Skip if:
current number equals previous number, and
previous identical number was not used in this branch.
Python
python
def permute_unique(nums):
    nums.sort()
    ans = []
    path = []
    used = [False] * len(nums)

    def bt():
        if len(path) == len(nums):
            ans.append(path[:])
            return
        for i in range(len(nums)):
            if used[i]:
                continue
            if i > 0 and nums[i] == nums[i - 1] and not used[i - 1]:
                continue
            used[i] = True
            path.append(nums[i])
            bt()
            path.pop()
            used[i] = False

    bt()
    return ans
6. N-Queens
Idea
Place one queen per row such that no two queens attack each other.geeksforgeeks
Constraints
Queens cannot share:
same row,
same column,
same diagonal.geeksforgeeks
Algorithm
Solve row by row.
For each column in current row:
check if safe
place queen
recurse to next row
remove queen if it fails
Efficient safety check
Use sets for:
occupied columns
main diagonals (row - col)
anti-diagonals (row + col)techinterview+1
Python
python
def solve_n_queens(n):
    ans = []
    cols = set()
    diag1 = set()
    diag2 = set()
    board = [['.'] * n for _ in range(n)]

    def bt(row):
        if row == n:
            ans.append([''.join(r) for r in board])
            return

        for col in range(n):
            if col in cols or (row - col) in diag1 or (row + col) in diag2:
                continue
            cols.add(col)
            diag1.add(row - col)
            diag2.add(row + col)
            board[row][col] = 'Q'

            bt(row + 1)

            board[row][col] = '.'
            cols.remove(col)
            diag1.remove(row - col)
            diag2.remove(row + col)

    bt(0)
    return ans
Time complexity
Very high, exponential/super-exponential in practice due to search space.youtube
Space complexity
O(n) recursion depth, plus sets and board
7. Why pruning matters
Idea
Backtracking is much faster than brute force because it stops exploring invalid branches early.pub.towardsai+1
Example
In N-Queens, as soon as a queen conflicts with an existing one, that branch is abandoned immediately.
8. Backtracking vs recursion
Recursion
Focuses on solving smaller subproblems.
Backtracking
Recursion + choice + undo + constraint checking.
Simple rule
If you are generating all possibilities and eliminating invalid ones, it is backtracking.
9. Common backtracking patterns
Subsets: choose or skip.
Permutations: choose one unused element.
Combinations: choose elements in order with start index.
Constraint placement: N-Queens, Sudoku, graph coloring.
10. Common mistakes
Forgetting to undo the choice.
Not copying the path before storing it.
Missing duplicate-skipping logic.
Using recursion without pruning.
Confusing combination order with permutation order.
Top backtracking problems to practice
Subsets
Subsets II
Permutations
Permutations II
Combination Sum
Combination Sum II
N-Queens
Sudoku Solver
Palindrome Partitioning
Word Search
Quick interview guide
If the problem says “all possible,” think backtracking.
If you can choose/skip items, think subsets.
If order matters, think permutations.
If you are placing things with constraints, think N-Queens-style pruning.
If duplicates exist, sort and skip same-level duplicates.
Best order to study backtracking
Subsets
Permutations
Combination Sum
Duplicate handling
N-Queens
Sudoku and harder constraint problems
 

Divide & Conquer Fundamentals
Divide and conquer solves a problem by splitting it into smaller subproblems, solving them recursively, and then combining their results.geeksforgeeks+1
It is one of the most important paradigms for sorting, searching, and recursive optimization problems.
Core idea
Divide the problem into smaller parts.
Conquer each part recursively.
Combine the answers to get the final result.
When to think divide and conquer
Problem can be split into independent subproblems.
Each subproblem looks similar to the original.
Final answer is formed by combining sub-answers.
1. Basic divide and conquer template
Algorithm
If the problem is small enough, solve directly.
Split it into subproblems.
Recursively solve each subproblem.
Combine their outputs.
Why important
This template appears in merge sort, quick sort, binary search, and many recursive tree algorithms.
2. Binary search as divide and conquer
Idea
At each step, discard half the search space.
Why it matters
Binary search is the cleanest example of divide and conquer because it repeatedly halves the problem size.
3. Merge sort
Idea
Split the array into halves, sort each half, then merge the sorted halves.
Algorithm
Divide array into two halves.
Recursively sort left and right halves.
Merge them in linear time.
Time complexity
T(n)=2T(n/2)+O(n)T(n) = 2T(n/2) + O(n)T(n)=2T(n/2)+O(n)
Result
Using the Master Theorem, this becomes O(nlog⁡n)O(n \\log n)O(nlogn).
4. Quick sort
Idea
Pick a pivot, partition the array around it, then recursively sort left and right sides.
Algorithm
Choose pivot.
Partition array so smaller elements go left and larger go right.
Recurse on both parts.
Time complexity
Average: O(nlog⁡n)O(n \\log n)O(nlogn)
Worst: O(n2)O(n^2)O(n2)
Why important
This is one of the most famous divide and conquer algorithms in interviews.
5. Maximum subarray problem
Idea
The max subarray can lie:
completely in left half,
completely in right half,
or crossing the middle.
Algorithm
Solve left half.
Solve right half.
Compute max crossing sum.
Return the best of the three.
Time complexity
T(n)=2T(n/2)+O(n)T(n) = 2T(n/2) + O(n)T(n)=2T(n/2)+O(n)
So total is O(nlog⁡n)O(n \\log n)O(nlogn).
6. Recurrence relation idea
Many divide and conquer algorithms can be written as:
T(n)=aT(n/b)+f(n)T(n) = aT(n/b) + f(n)T(n)=aT(n/b)+f(n)
Where:
aaa = number of subproblems.
n/bn/bn/b = size of each subproblem.
f(n)f(n)f(n) = work done outside recursion.
7. Master Theorem
Purpose
The Master Theorem helps solve recurrence relations of the form:
T(n)=aT(n/b)+f(n)T(n) = aT(n/b) + f(n)T(n)=aT(n/b)+f(n)
Interpretation
Compare f(n)f(n)f(n) with nlog⁡ban^{\\log_b a}nlogb​a.
There are three main cases.
8. Master Theorem Case 1
Condition
If:
f(n)=O(nlog⁡ba−ϵ)f(n) = O\\left(n^{\\log_b a - \\epsilon}\\right)f(n)=O(nlogb​a−ϵ)
for some ϵ>0\\epsilon > 0ϵ>0, then:
T(n)=Θ(nlog⁡ba)T(n) = \\Theta\\left(n^{\\log_b a}\\right)T(n)=Θ(nlogb​a)
Meaning
Recursion dominates.
Example
T(n)=2T(n/2)+O(1)T(n) = 2T(n/2) + O(1)T(n)=2T(n/2)+O(1)
Here a=2,b=2a=2, b=2a=2,b=2, so nlog⁡22=nn^{\\log_2 2} = nnlog2​2=n.
Since f(n)=O(1)f(n)=O(1)f(n)=O(1), recursion dominates, so:
T(n)=Θ(n)T(n) = \\Theta(n)T(n)=Θ(n)
9. Master Theorem Case 2
Condition
If:
f(n)=Θ(nlog⁡balog⁡kn)f(n) = \\Theta\\left(n^{\\log_b a}\\log^k n\\right)f(n)=Θ(nlogb​alogkn)
then:
T(n)=Θ(nlog⁡balog⁡k+1n)T(n) = \\Theta\\left(n^{\\log_b a}\\log^{k+1} n\\right)T(n)=Θ(nlogb​alogk+1n)
Example
Merge sort:
T(n)=2T(n/2)+O(n)T(n) = 2T(n/2) + O(n)T(n)=2T(n/2)+O(n)
Here:
a=2a=2a=2, b=2b=2b=2
nlog⁡22=nn^{\\log_2 2} = nnlog2​2=n
f(n)=nf(n)=nf(n)=n
So:
T(n)=Θ(nlog⁡n)T(n) = \\Theta(n \\log n)T(n)=Θ(nlogn)
10. Master Theorem Case 3
Condition
If:
f(n)=Ω(nlog⁡ba+ϵ)f(n) = \\Omega\\left(n^{\\log_b a + \\epsilon}\\right)f(n)=Ω(nlogb​a+ϵ)
and the regularity condition holds, then:
T(n)=Θ(f(n))T(n) = \\Theta(f(n))T(n)=Θ(f(n))
Meaning
The combine step dominates.
Example
T(n)=2T(n/2)+O(n2)T(n) = 2T(n/2) + O(n^2)T(n)=2T(n/2)+O(n2)
Here f(n)f(n)f(n) dominates, so:
T(n)=Θ(n2)T(n) = \\Theta(n^2)T(n)=Θ(n2)
11. Common divide and conquer problems
Binary search.
Merge sort.
Quick sort.
Maximum subarray.
Closest pair of points.
Power calculation xnx^nxn.
Count inversions.
Find peak element.
12. Divide and conquer vs backtracking
Divide and conquer
Subproblems are independent.
All subproblems are usually solved.
Combine results.
Backtracking
Explore choices.
Stop early if invalid.
Undo decisions.
13. Common mistakes
Mixing up divide and conquer with dynamic programming.
Forgetting the combine step.
Using Master Theorem on recurrences that do not fit the form.
Not checking base case carefully.
14. How to recognize Master Theorem problems
Ask:
Does the recurrence look like aT(n/b)+f(n)aT(n/b) + f(n)aT(n/b)+f(n)?
Are subproblems equal size?
Is the combine work easy to express as a function of nnn?
If yes, Master Theorem may apply.
Top divide and conquer problems to practice
Binary Search
Merge Sort
Quick Sort
Maximum Subarray
Count Inversions
Power Function
Find Peak Element
Closest Pair of Points
Majority Element
K-th Smallest Element
Quick interview guide
If the problem says “split into halves,” think divide and conquer.
If the recurrence is aT(n/b)+f(n)aT(n/b)+f(n)aT(n/b)+f(n), think Master Theorem.
If the problem is about sorted halves merging, think merge sort.
If partitioning around a pivot is involved, think quick sort.
Best order to study divide and conquer
Binary search
Merge sort
Quick sort
Maximum subarray
Recurrence relations
Master Theorem cases
Advanced divide-and-conquer problems


Greedy Fundamentals
A greedy algorithm picks the locally best option at each step and hopes that leads to the global optimum.techinterview
It is usually much simpler and faster than dynamic programming when the greedy choice can be proven correct with an exchange argument.techinterview
When to think greedy
You need the maximum or minimum number of something.
The problem says choose non-overlapping or schedule optimally.
Sorting by a key reveals a clear choice.
A local choice seems safe and never needs to be reconsidered.techinterview
1. Greedy template
Idea
Sort first if needed, then repeatedly choose the best valid option.
Algorithm
Sort items by a useful rule.
Start with an empty solution.
Scan items in order.
Pick an item only if it does not violate constraints.
Continue until done.
Why it works
Greedy works when the locally optimal choice can be part of some optimal global solution.techinterview
2. Activity selection
Idea
Select the maximum number of non-overlapping activities.
Greedy choice
Pick the activity that finishes earliest among the remaining compatible activities.geeksforgeeks+1
Why earliest finish works
An activity that ends sooner leaves more room for future activities, so it is always the safest choice.tildesites.bowdoin+1
Algorithm
Sort activities by end time.
Pick the first activity.
For each next activity:
if its start time is at least the last selected end time, choose it.
Count selected activities.
C++
cpp
int activitySelection(vector<pair<int,int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](auto &a, auto &b) { return a.second < b.second; });

    int count = 0;
    int lastEnd = INT_MIN;

    for (auto &it : intervals) {
        int start = it.first, end = it.second;
        if (start >= lastEnd) {
            count++;
            lastEnd = end;
        }
    }
    return count;
}
Python
python
def activity_selection(intervals):
    intervals.sort(key=lambda x: x[1])
    count = 0
    last_end = float('-inf')
    for start, end in intervals:
        if start >= last_end:
            count += 1
            last_end = end
    return count
Time complexity
Sorting: O(n log n)
Scan: O(n)
Total: O(n log n)techinterview
Space complexity
O(1) extra if sorting in place, ignoring sort internals
3. Interval scheduling
Idea
This is the same core problem as activity selection: choose maximum non-overlapping intervals.geeksforgeeks+1
Pattern
Sort by end time.
Keep the last chosen interval.
Add next compatible interval.
Common variation
Instead of returning the count, return the actual set of chosen intervals.
4. Non-overlapping intervals
Idea
Given intervals, remove the minimum number to make the rest non-overlapping.
Greedy approach
This is the complement of activity selection:
maximum non-overlapping kept = answer.
minimum removals = total intervals - kept intervals.techinterview
Common trick
Again, sort by end time and count compatible intervals.
5. Minimum number of arrows to burst balloons
Idea
Treat each balloon as an interval. One arrow can burst all overlapping intervals.
Greedy rule
Sort by end coordinate and place an arrow at the earliest end possible.techinterview
Why it works
Choosing the smallest possible end maximizes the chance of hitting future balloons too.techinterview
6. Merge intervals vs greedy intervals
Merge intervals
Combine overlapping intervals into larger ones.
Greedy scheduling
Select maximum number of non-overlapping intervals.
Important difference
Both sort intervals, but one merges overlaps while the other chooses compatible ones.
7. Jump game intuition
Idea
At each position, greedily track the farthest reachable index.
Pattern
If you can reach or exceed the last position, answer is true.
Why greedy works
You only need the best reachable boundary, not the exact path.techinterview
8. Fractional knapsack style greedy
Idea
Sort by value-to-weight ratio and take best items first.
Key point
Greedy works because items can be broken into fractions.
Interview lesson
If splitting is allowed, greedy often becomes valid.
9. Earliest deadline first
Idea
For scheduling tasks, pick the earliest deadline first when the goal matches the structure.
Pattern
Sort by deadline.
Schedule feasible tasks greedily.
10. How to prove greedy correctness
Exchange argument
Show that if an optimal solution makes a different choice, you can swap that choice with the greedy one without making the solution worse.techinterview
What to remember
If you can prove the greedy choice never hurts, the algorithm is likely correct.
11. Greedy vs dynamic programming
Greedy
Fast and simple.
Works only when local choice is always safe.
Dynamic programming
Needed when choices affect future decisions in a way greedy cannot safely ignore.
Rule of thumb
Try greedy first if the problem asks for optimum and has an obvious ordering.
If you find a counterexample, switch to DP.techinterview
12. Common greedy patterns
Sort by end time: interval scheduling.
Sort by ratio: fractional knapsack.
Sort by deadline: task scheduling.
Sort by weight/key: matching or spanning-tree-like problems.
Track farthest reachable state: jump game.
Top greedy problems to practice
Activity Selection
Interval Scheduling
Non-overlapping Intervals
Minimum Number of Arrows to Burst Balloons
Jump Game
Jump Game II
Fractional Knapsack
Task Scheduler
Assign Cookies
Gas Station
Quick interview guide
If the problem asks for the maximum number of compatible intervals, think activity selection.
If it asks for the minimum removals, think non-overlapping intervals.
If it asks for minimum arrows or minimum resources, sort by end time.
If the problem can be solved by always taking the safest local choice, think greedy.
If the local choice might block a better future solution, greedy may fail and DP may be needed.
Best order to study greedy
Greedy idea and proof style.
Activity selection.
Interval scheduling.
Non-overlapping intervals.
Minimum arrows to burst balloons.
Jump game.
Greedy with deadlines and ratios.


Module 4 – Trees & BSTs









`,
      resources: [],
      quiz: [],
    },
  ],
};
