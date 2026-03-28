export const problemsData = {
    'arrays': {
        easy: [
            { id: 'arrays-easy-1', title: 'Contains Duplicate', status: 'completed' },
            { id: 'arrays-easy-2', title: 'Valid Anagram', status: 'unlocked' },
            { id: 'arrays-easy-3', title: 'Two Sum', status: 'locked' },
            { id: 'arrays-easy-4', title: 'Replace Elements with Greatest on Right Side', status: 'locked' }
        ],
        medium: [
            { id: 'arrays-medium-1', title: 'Group Anagrams', status: 'unlocked' },
            { id: 'arrays-medium-2', title: 'Top K Frequent Elements', status: 'locked' },
            { id: 'arrays-medium-3', title: 'Product of Array Except Self', status: 'locked' }
        ],
        hard: [
            { id: 'arrays-hard-1', title: 'First Missing Positive', status: 'unlocked' },
            { id: 'arrays-hard-2', title: 'Sudoku Solver', status: 'locked' },
            { id: 'arrays-hard-3', title: 'Trapping Rain Water', status: 'locked' }
        ]
    },
    'two-pointers': {
        easy: [
            { id: 'two-pointers-easy-1', title: 'Valid Palindrome', status: 'unlocked' },
            { id: 'two-pointers-easy-2', title: 'Two Sum II Input Array Is Sorted', status: 'locked' },
            { id: 'two-pointers-easy-3', title: 'Reverse String', status: 'locked' },
            { id: 'two-pointers-easy-4', title: 'Merge Strings Alternately', status: 'locked' }
        ],
        medium: [
            { id: 'two-pointers-medium-1', title: '3Sum', status: 'unlocked' },
            { id: 'two-pointers-medium-2', title: 'Container With Most Water', status: 'locked' },
            { id: 'two-pointers-medium-3', title: 'Boats to Save People', status: 'locked' }
        ],
        hard: [
            { id: 'two-pointers-hard-1', title: 'Trapping Rain Water', status: 'unlocked' }, // duplicate conceptually but valid
            { id: 'two-pointers-hard-2', title: 'Minimum Window Sort', status: 'locked' },
            { id: 'two-pointers-hard-3', title: 'Largest Parameter', status: 'locked' }
        ]
    },
    'sliding-window': {
        easy: [
            { id: 'sliding-window-easy-1', title: 'Best Time to Buy and Sell Stock', status: 'unlocked' },
            { id: 'sliding-window-easy-2', title: 'Contains Duplicate II', status: 'locked' },
            { id: 'sliding-window-easy-3', title: 'Minimum Difference Between Highest and Lowest', status: 'locked' },
            { id: 'sliding-window-easy-4', title: 'Defuse the Bomb', status: 'locked' }
        ],
        medium: [
            { id: 'sliding-window-medium-1', title: 'Longest Substring Without Repeating Characters', status: 'unlocked' },
            { id: 'sliding-window-medium-2', title: 'Longest Repeating Character Replacement', status: 'locked' },
            { id: 'sliding-window-medium-3', title: 'Permutation in String', status: 'locked' }
        ],
        hard: [
            { id: 'sliding-window-hard-1', title: 'Minimum Window Substring', status: 'unlocked' },
            { id: 'sliding-window-hard-2', title: 'Sliding Window Maximum', status: 'locked' },
            { id: 'sliding-window-hard-3', title: 'Subarrays with K Different Integers', status: 'locked' }
        ]
    },
    // We populate generic ones for the remaining 9 topics
};

const remainingTopics = [
    'stack', 'binary-search', 'linked-list', 'trees', 'tries',
    'heap', 'backtracking', 'graphs', 'dynamic-programming'
];

remainingTopics.forEach(topic => {
    problemsData[topic] = {
        easy: Array.from({ length: 4 }).map((_, i) => ({
            id: `${topic}-easy-${i + 1}`,
            title: `${topic.charAt(0).toUpperCase() + topic.slice(1)} Introduction ${i + 1}`,
            status: i === 0 ? 'unlocked' : 'locked'
        })),
        medium: Array.from({ length: 3 }).map((_, i) => ({
            id: `${topic}-medium-${i + 1}`,
            title: `Intermediate ${topic} Pattern ${i + 1}`,
            status: i === 0 ? 'unlocked' : 'locked'
        })),
        hard: Array.from({ length: 3 }).map((_, i) => ({
            id: `${topic}-hard-${i + 1}`,
            title: `Advanced ${topic} Challenge ${i + 1}`,
            status: i === 0 ? 'unlocked' : 'locked'
        }))
    };
});

// Provide actual problem data or a smart fallback for Solve.jsx
export const getProblemByInfo = (id) => {
    // Parse ID like "arrays-easy-1" or "two-pointers-hard-2"
    const parts = id.split('-');
    const levelToken = parts.length >= 2 ? parts[parts.length - 2] : 'easy';
    const numToken = parts.length >= 1 ? parts[parts.length - 1] : '1';
    const topicToken = parts.slice(0, parts.length - 2).join('-');

    // Find the real title from data
    const topicData = problemsData[topicToken];
    const realProblem = topicData?.[levelToken]?.find(p => p.id === id);
    const realTitle = realProblem ? realProblem.title : id.replace(/-/g, ' ').toUpperCase();

    // Make the difficulty visually say "HARD 1", "EASY 2", etc.
    const difficultyLabel = `${levelToken.toUpperCase()} ${numToken}`;

    return {
        id,
        title: realTitle,
        difficulty: difficultyLabel,
        description: "Given a specific input format matching the selected algorithm pattern, implement a solution with optimal time and space complexity.\n\nBe sure to use meaningful variable names and clearly explain your logic.",
        examples: [{ input: "nums = [1,2,3], k = 2", output: "2" }],
        constraints: ["1 <= input.length <= 10^5"],
        hints: ["What pattern fits here?", "Can we drop the time complexity by trading space?"]
    };
};
