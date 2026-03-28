import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const problems = [
    {
        title: 'Two Sum',
        description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.',
        difficulty: 'Easy',
        pattern_tag: 'Array',
        expected_approach: 'Use a hash map to store the elements and their indices. Iterate through the array. For each element, check if target - element exists in the hash map. If it does, return the indices.',
        hints: ['A really brute force way would be to search for all possible pairs of numbers but that would be too slow. Again, it\'s best to try and work out a solution on paper first.', 'Can you use a Hash map?'],
        examples: [{ input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' }],
        constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9', 'Only one valid answer exists.'],
        sample_inputs: "2 7 11 15\n9", // Example format for judge0 stdin
        sample_outputs: "0 1\n",
        hidden_test_cases: "3 2 4\n6"
    },
    {
        title: 'Best Time to Buy and Sell Stock',
        description: 'You are given an array prices where prices[i] is the price of a given stock on the i-th day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.',
        difficulty: 'Easy',
        pattern_tag: 'Array',
        expected_approach: 'Initialize two variables: min_price to infinity and max_profit to 0. Iterate through the prices. Update min_price if the current price is lower. Calculate current profit by subtracting min_price from current price. Update max_profit if current profit is higher.',
        hints: ['You cannot sell a stock before you buy one.', 'Try keeping track of the lowest price seen so far.'],
        examples: [{ input: 'prices = [7,1,5,3,6,4]', output: '5' }],
        constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
        sample_inputs: "7 1 5 3 6 4",
        sample_outputs: "5\n",
        hidden_test_cases: "7 6 4 3 1"
    },
    {
        title: 'Longest Substring Without Repeating Characters',
        description: 'Given a string s, find the length of the longest substring without repeating characters.',
        difficulty: 'Medium',
        pattern_tag: 'SlidingWindow',
        expected_approach: 'Use a sliding window. Use a set to keep track of characters in the current window. Use two pointers, left and right. Expand the window by moving right and adding characters to the set. If a duplicate is found, shrink the window from the left until the duplicate is removed. Update max length at each step.',
        hints: ['A sliding window pattern could be useful here.', 'Think about how you can store characters seen in the current window for fast lookup.'],
        examples: [{ input: 's = "abcabcbb"', output: '3' }],
        constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
        sample_inputs: "abcabcbb",
        sample_outputs: "3\n",
        hidden_test_cases: "bbbbb"
    },
    {
        title: 'Container With Most Water',
        description: 'You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water. Return the maximum amount of water a container can store.',
        difficulty: 'Medium',
        pattern_tag: 'TwoPointer',
        expected_approach: 'Use two pointers, one at the beginning and one at the end of the array. The area is determined by the shorter line and the distance between them. Move the pointer pointing to the shorter line inward, as moving the longer line cannot increase the height and decreases the width.',
        hints: ['The area depends on both the distance between the lines and the shorter line\'s height.', 'If you have a container formed by lines at left and right, which line should you move to potentially get a larger area?'],
        examples: [{ input: 'height = [1,8,6,2,5,4,8,3,7]', output: '49' }],
        constraints: ['n == height.length', '2 <= n <= 10^5', '0 <= height[i] <= 10^4'],
        sample_inputs: "1 8 6 2 5 4 8 3 7",
        sample_outputs: "49\n",
        hidden_test_cases: "1 1"
    },
    {
        title: 'Climbing Stairs',
        description: 'You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?',
        difficulty: 'Easy',
        pattern_tag: 'DP',
        expected_approach: 'This is a classic Dynamic Programming problem similar to Fibonacci sequence. The number of ways to reach step i is the sum of ways to reach step i-1 and step i-2. So dp[i] = dp[i-1] + dp[i-2], with base cases dp[1] = 1, dp[2] = 2.',
        hints: ['To reach the nth step, what are the last steps you could have taken?', 'If you know the ways to reach n-1 and n-2, can you find the ways to reach n?'],
        examples: [{ input: 'n = 2', output: '2' }, { input: 'n = 3', output: '3' }],
        constraints: ['1 <= n <= 45'],
        sample_inputs: "2",
        sample_outputs: "2\n",
        hidden_test_cases: "3"
    },
    {
        title: 'Coin Change',
        description: 'You are given an integer array coins representing coins of different denominations and an integer amount representing a total amount of money. Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1. You may assume that you have an infinite number of each kind of coin.',
        difficulty: 'Medium',
        pattern_tag: 'DP',
        expected_approach: 'Use DP. Create a dp array of size amount + 1, initialized to amount + 1 (representing infinity). Base case: dp[0] = 0. Iterate from 1 to amount. For each i, check each coin. If coin <= i, then dp[i] = min(dp[i], dp[i - coin] + 1). Return dp[amount] if it\'s not infinity, otherwise -1.',
        hints: ['Try to build the solution bottom up, starting with amount 1, up to the target amount.', 'For amount x, try using each coin c and see if dp[x-c]+1 is smaller than current best.'],
        examples: [{ input: 'coins = [1,2,5], amount = 11', output: '3' }],
        constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
        sample_inputs: "1 2 5\n11",
        sample_outputs: "3\n",
        hidden_test_cases: "2\n3"
    },
    {
        title: 'Maximum Depth of Binary Tree',
        description: 'Given the root of a binary tree, return its maximum depth. A binary tree\'s maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.',
        difficulty: 'Easy',
        pattern_tag: 'Tree',
        expected_approach: 'Use recursive Depth First Search. If root is null, depth is 0. Otherwise, recursively find the max depth of left and right subtrees. The depth of the current node is 1 + max(left_depth, right_depth).',
        hints: ['Think recursively. What is the relation between the depth of a tree and depths of its subtrees?'],
        examples: [{ input: 'root = [3,9,20,null,null,15,7]', output: '3' }],
        constraints: ['The number of nodes in the tree is in the range [0, 10^4].', '-100 <= Node.val <= 100'],
        sample_inputs: "3 9 20 null null 15 7", // simple text representation
        sample_outputs: "3\n",
        hidden_test_cases: "1 null 2"
    },
    {
        title: 'Number of Islands',
        description: 'Given an m x n 2D binary grid map which represents a map of 1 s (land) and 0 s (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.',
        difficulty: 'Medium',
        pattern_tag: 'Graph',
        expected_approach: 'Iterate through the grid. When a \'1\' is found, increment island count and initiate a Depth First Search (or BFS) to mark all connected lands as visited (e.g., change to \'0\'). Keep iterating until the end of the grid.',
        hints: ['Treat the grid like an undirected graph. What graph traversal algorithm helps find connected components?'],
        examples: [{ input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: '1' }],
        constraints: ['m == grid.length', 'n == grid[i].length', '1 <= m, n <= 300', 'grid[i][j] is a string "0" or "1"'],
        sample_inputs: "11110 11010 11000 00000",
        sample_outputs: "1\n",
        hidden_test_cases: "11000 11000 00100 00011"
    },
    {
        title: 'Merge Intervals',
        description: 'Given an array of intervals where intervals[i] = [starti, endi], merge all overlapping intervals, and return an array of the non-overlapping intervals that cover all the intervals in the input.',
        difficulty: 'Medium',
        pattern_tag: 'Array', // or Sorting
        expected_approach: 'Sort the intervals based on their start timings. Initialize an empty result list and push the first interval to it. Iterate through the rest. If the start of current interval <= end of the last interval in result, merge them by updating the end of the last interval. Otherwise, push current interval to result.',
        hints: ['Does sorting the intervals help?', 'How can you identify if two sorted intervals overlap?'],
        examples: [{ input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' }],
        constraints: ['1 <= intervals.length <= 10^4', 'intervals[i].length == 2', '0 <= starti <= endi <= 10^4'],
        sample_inputs: "1 3  2 6  8 10  15 18",
        sample_outputs: "[[1,6],[8,10],[15,18]]\n",
        hidden_test_cases: "1 4  4 5"
    },
    {
        title: 'Longest Palindromic Substring',
        description: 'Given a string s, return the longest palindromic substring in s.',
        difficulty: 'Medium',
        pattern_tag: 'TwoPointer', // or DP / Expand from center
        expected_approach: 'Expand Around Center approach. Iterate through string, treating each character (and pair of characters) as the potential center of a palindrome. Expand outward from the center while characters match. Keep track of maximum length and update response substring.',
        hints: ['A palindrome mirrors around its center. Can you expand from a center to find palindromes?', 'How many possible centers exist in a string of length N? (Hint: consider even length palindromes).'],
        examples: [{ input: 's = "babad"', output: '"bab"' }], // Or "aba"
        constraints: ['1 <= s.length <= 1000', 's consist of only digits and English letters.'],
        sample_inputs: "babad",
        sample_outputs: "bab\n",
        hidden_test_cases: "cbbd"
    }
];

async function main() {
    console.log('Seeding Database...');

    // Optional: clear existing
    await prisma.submission.deleteMany();
    await prisma.problem.deleteMany();
    console.log('Cleared existing problems.');

    for (const p of problems) {
        const created = await prisma.problem.create({
            data: {
                title: p.title,
                description: p.description,
                difficulty: p.difficulty,
                pattern_tag: p.pattern_tag,
                expected_approach: p.expected_approach,
                hints: JSON.stringify(p.hints),
                examples: JSON.stringify(p.examples),
                constraints: JSON.stringify(p.constraints),
                sample_inputs: JSON.stringify(p.sample_inputs),
                sample_outputs: JSON.stringify(p.sample_outputs),
                hidden_test_cases: JSON.stringify(p.hidden_test_cases)
            }
        });
        console.log(`Created Problem: ${created.title}`);
    }

    console.log('Seeding finished.');
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
