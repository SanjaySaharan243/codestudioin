import { ESTIMATE_BY_DIFFICULTY, type Problem } from "./types";

const LC = (slug: string) => `https://leetcode.com/problems/${slug}/`;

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
    id: `string-${slug}`,
    sheet: "string",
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

export const STRING_PROBLEMS: Problem[] = [
  // Hashing / Frequency
  listing(1, "Group Anagrams", "group-anagrams", "str-hashing", "medium", LC("group-anagrams"), ["Amazon", "Microsoft", "Zoho"]),
  listing(2, "Find All Anagrams in a String", "find-all-anagrams-in-a-string", "str-hashing", "medium", LC("find-all-anagrams-in-a-string"), ["Amazon", "Flipkart"], "LeetCode", ["str-sliding-window"]),
  listing(3, "Sort Characters By Frequency", "sort-characters-by-frequency", "str-hashing", "medium", LC("sort-characters-by-frequency"), ["Amazon", "Adobe"]),
  listing(4, "Custom Sort String", "custom-sort-string", "str-hashing", "medium", LC("custom-sort-string"), ["Facebook", "Amazon"]),
  listing(5, "Reorganize String", "reorganize-string", "str-hashing", "medium", LC("reorganize-string"), ["Amazon", "Google"]),
  listing(6, "Remove Duplicate Letters", "remove-duplicate-letters", "str-hashing", "medium", LC("remove-duplicate-letters"), ["Amazon", "Google"], "LeetCode", ["stack-parsing"]),
  listing(7, "First Unique Character in a String", "first-unique-character-in-a-string", "str-hashing", "easy", LC("first-unique-character-in-a-string"), ["TCS", "Infosys", "Wipro"]),
  listing(8, "Isomorphic Strings", "isomorphic-strings", "str-hashing", "easy", LC("isomorphic-strings"), ["Cognizant", "Accenture"]),
  // Sliding Window
  listing(9, "Longest Substring Without Repeating Characters", "longest-substring-without-repeating-characters", "str-sliding-window", "medium", LC("longest-substring-without-repeating-characters"), ["Amazon", "Microsoft", "Flipkart"]),
  listing(10, "Longest Repeating Character Replacement", "longest-repeating-character-replacement", "str-sliding-window", "medium", LC("longest-repeating-character-replacement"), ["Amazon", "Google"]),
  listing(11, "Permutation in String", "permutation-in-string", "str-sliding-window", "medium", LC("permutation-in-string"), ["Amazon", "Adobe"]),
  listing(12, "Minimum Window Substring", "minimum-window-substring", "str-sliding-window", "hard", LC("minimum-window-substring"), ["Amazon", "Google", "Microsoft"], "LeetCode", ["advanced-strings"]),
  listing(13, "Substring with Concatenation of All Words", "substring-with-concatenation-of-all-words", "str-sliding-window", "hard", LC("substring-with-concatenation-of-all-words"), ["Amazon", "Adobe"], "LeetCode", ["advanced-strings"]),
  listing(14, "Longest Substring with At Most K Distinct Characters", "longest-substring-with-at-most-k-distinct-characters", "str-sliding-window", "medium", LC("longest-substring-with-at-most-k-distinct-characters"), ["Amazon", "Swiggy"]),
  listing(15, "Count Vowels Permutation", "count-vowels-permutation", "str-sliding-window", "hard", LC("count-vowels-permutation"), ["Amazon"]),
  // Palindrome
  listing(16, "Longest Palindromic Substring", "longest-palindromic-substring", "palindrome", "medium", LC("longest-palindromic-substring"), ["Amazon", "Microsoft", "Zoho"]),
  listing(17, "Palindromic Substrings", "palindromic-substrings", "palindrome", "medium", LC("palindromic-substrings"), ["Amazon", "Adobe"]),
  listing(18, "Valid Palindrome II", "valid-palindrome-ii", "palindrome", "easy", LC("valid-palindrome-ii"), ["TCS", "Infosys"]),
  listing(19, "Palindrome Partitioning", "palindrome-partitioning", "palindrome", "medium", LC("palindrome-partitioning"), ["Amazon", "Google"]),
  listing(20, "Palindrome Partitioning II", "palindrome-partitioning-ii", "palindrome", "hard", LC("palindrome-partitioning-ii"), ["Amazon"], "LeetCode", ["string-dp"]),
  listing(21, "Longest Palindromic Subsequence", "longest-palindromic-subsequence", "palindrome", "medium", LC("longest-palindromic-subsequence"), ["Amazon", "Adobe"], "LeetCode", ["string-dp"]),
  listing(22, "Shortest Palindrome", "shortest-palindrome", "palindrome", "hard", LC("shortest-palindrome"), ["Google"]),
  // Stack / Parsing
  listing(23, "Decode String", "decode-string", "stack-parsing", "medium", LC("decode-string"), ["Amazon", "Google", "Paytm"]),
  listing(24, "Remove All Adjacent Duplicates in String II", "remove-all-adjacent-duplicates-in-string-ii", "stack-parsing", "medium", LC("remove-all-adjacent-duplicates-in-string-ii"), ["Amazon", "Flipkart"]),
  listing(25, "Simplify Path", "simplify-path", "stack-parsing", "medium", LC("simplify-path"), ["Microsoft", "Amazon"]),
  listing(26, "Minimum Remove to Make Valid Parentheses", "minimum-remove-to-make-valid-parentheses", "stack-parsing", "medium", LC("minimum-remove-to-make-valid-parentheses"), ["Facebook", "Amazon"]),
  listing(27, "Remove K Digits", "remove-k-digits", "stack-parsing", "medium", LC("remove-k-digits"), ["Amazon", "Adobe"]),
  listing(28, "Evaluate Reverse Polish Notation", "evaluate-reverse-polish-notation", "stack-parsing", "medium", LC("evaluate-reverse-polish-notation"), ["Amazon", "Zoho"]),
  listing(29, "Basic Calculator II", "basic-calculator-ii", "stack-parsing", "medium", LC("basic-calculator-ii"), ["Amazon", "Microsoft"]),
  listing(30, "Basic Calculator", "basic-calculator", "stack-parsing", "hard", LC("basic-calculator"), ["Amazon", "Google"]),
  // Number / Conversion
  listing(31, "String to Integer (atoi)", "string-to-integer-atoi", "number-conversion", "medium", LC("string-to-integer-atoi"), ["Amazon", "Microsoft", "TCS Digital"]),
  listing(32, "Integer to Roman", "integer-to-roman", "number-conversion", "medium", LC("integer-to-roman"), ["Amazon", "Adobe"]),
  listing(33, "Compare Version Numbers", "compare-version-numbers", "number-conversion", "medium", LC("compare-version-numbers"), ["Microsoft", "Amazon"]),
  listing(34, "Multiply Strings", "multiply-strings", "number-conversion", "medium", LC("multiply-strings"), ["Amazon", "Flipkart"]),
  listing(35, "Add Strings", "add-strings", "number-conversion", "easy", LC("add-strings"), ["Infosys", "Wipro"]),
  listing(36, "Add Binary", "add-binary", "number-conversion", "easy", LC("add-binary"), ["TCS", "Cognizant"]),
  listing(37, "Fraction to Recurring Decimal", "fraction-to-recurring-decimal", "number-conversion", "medium", LC("fraction-to-recurring-decimal"), ["Google"]),
  // String DP
  listing(38, "Word Break", "word-break", "string-dp", "medium", LC("word-break"), ["Amazon", "Google", "Flipkart"]),
  listing(39, "Longest Common Subsequence", "longest-common-subsequence", "string-dp", "medium", LC("longest-common-subsequence"), ["Amazon", "Microsoft"]),
  listing(40, "Minimum ASCII Delete Sum for Two Strings", "minimum-ascii-delete-sum-for-two-strings", "string-dp", "medium", LC("minimum-ascii-delete-sum-for-two-strings"), ["Amazon"]),
  listing(41, "Delete Operation for Two Strings", "delete-operation-for-two-strings", "string-dp", "medium", LC("delete-operation-for-two-strings"), ["Amazon", "Adobe"]),
  listing(42, "Longest Common Substring", "longest-common-substring", "string-dp", "medium", "https://www.geeksforgeeks.org/problems/longest-common-substring1452/1", ["TCS", "Wipro"], "GeeksforGeeks"),
  listing(43, "Distinct Subsequences", "distinct-subsequences", "string-dp", "hard", LC("distinct-subsequences"), ["Amazon", "Google"], "LeetCode", ["advanced-strings"]),
  // Advanced Strings
  listing(44, "Regular Expression Matching", "regular-expression-matching", "advanced-strings", "hard", LC("regular-expression-matching"), ["Google", "Amazon"]),
  listing(45, "Wildcard Matching", "wildcard-matching", "advanced-strings", "hard", LC("wildcard-matching"), ["Amazon", "Microsoft"]),
  listing(46, "Edit Distance", "edit-distance", "advanced-strings", "hard", LC("edit-distance"), ["Amazon", "Google", "Flipkart"]),
  listing(47, "Interleaving String", "interleaving-string", "advanced-strings", "medium", LC("interleaving-string"), ["Amazon", "Adobe"]),
  listing(48, "Word Break II", "word-break-ii", "advanced-strings", "hard", LC("word-break-ii"), ["Amazon", "Google"]),
  listing(49, "Text Justification", "text-justification", "advanced-strings", "hard", LC("text-justification"), ["Microsoft", "Amazon"]),
  listing(50, "Shortest Common Supersequence", "shortest-common-supersequence", "advanced-strings", "hard", LC("shortest-common-supersequence"), ["Amazon"]),
  listing(51, "Strange Printer", "strange-printer", "advanced-strings", "hard", LC("strange-printer"), ["Google"]),
  listing(52, "Scramble String", "scramble-string", "advanced-strings", "hard", LC("scramble-string"), ["Amazon"]),
  listing(53, "Longest Duplicate Substring", "longest-duplicate-substring", "advanced-strings", "hard", LC("longest-duplicate-substring"), ["Google", "Amazon"]),
  listing(54, "Concatenated Words", "concatenated-words", "advanced-strings", "hard", LC("concatenated-words"), ["Amazon", "Google"]),
  listing(55, "Word Search II", "word-search-ii", "advanced-strings", "hard", LC("word-search-ii"), ["Amazon", "Microsoft"]),
  listing(56, "Alien Dictionary", "alien-dictionary", "advanced-strings", "hard", "https://www.geeksforgeeks.org/problems/alien-dictionary/1", ["Amazon", "Google"], "GeeksforGeeks"),
];
