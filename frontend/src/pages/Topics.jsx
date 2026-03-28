import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const topics = [
    { id: 'arrays', title: 'Arrays & Hashing', desc: 'The foundation of data structures. Learn to manipulate arrays and use hash maps for O(1) lookups.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'two-pointers', title: 'Two Pointers', desc: 'Iterate with two pointers to solve problems in linear time, avoiding nested loops.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'sliding-window', title: 'Sliding Window', desc: 'Maintain a window that satisfies a condition to solve subarray problems optimally.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'stack', title: 'Stack', desc: 'LIFO data structure. Essential for parsing, history, and monotonic logic problems.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'binary-search', title: 'Binary Search', desc: 'Find elements in O(log n) time. Not just for sorted arrays, but searching answer spaces.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'linked-list', title: 'Linked List', desc: 'A linear collection of data elements where order is not given by their physical placement.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'trees', title: 'Trees', desc: 'Hierarchical structures. Master DFS, BFS, and recursive tree traversal patterns.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'tries', title: 'Tries', desc: 'A type of search tree, an ordered tree data structure used to store a dynamic set or associative array.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'heap', title: 'Heap / Priority Queue', desc: 'A specialized tree-based data structure which is essentially an almost complete tree that satisfies the heap property.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'backtracking', title: 'Backtracking', desc: 'A general algorithm for finding all (or some) solutions to some computational problems, notably constraint satisfaction problems.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'graphs', title: 'Graphs', desc: 'A non-linear data structure consisting of nodes and edges. Learn traversal, shortest path, and topological sort.', levels: { easy: 4, medium: 3, hard: 3 } },
    { id: 'dynamic-programming', title: '1-D Dynamic Programming', desc: 'An algorithmic technique for solving an optimization problem by breaking it down into simpler subproblems.', levels: { easy: 4, medium: 3, hard: 3 } },
];

const TopicCodeBg = ({ id }) => {
    const codeMap = {
        'arrays': <><span className="text-[#c678dd]">const</span> map = <span className="text-[#c678dd]">new</span> <span className="text-[#e5c07b]">Map</span>();<br/><span className="text-[#c678dd]">let</span> arr = [<span className="text-[#d19a66]">4</span>, <span className="text-[#d19a66]">2</span>, <span className="text-[#d19a66]">7</span>, <span className="text-[#d19a66]">1</span>];<br/>arr.<span className="text-[#61afef]">forEach</span>((val, i) =&gt; map.<span className="text-[#61afef]">set</span>(val, i));</>,
        'two-pointers': <><span className="text-[#c678dd]">let</span> l = <span className="text-[#d19a66]">0</span>, r = arr.<span className="text-[#e06c75]">length</span> - <span className="text-[#d19a66]">1</span>;<br/><span className="text-[#c678dd]">while</span> (l {'<'} r) {'{'}<br/>&nbsp;&nbsp;<span className="text-[#c678dd]">if</span> (match) <span className="text-[#c678dd]">return</span>;<br/>&nbsp;&nbsp;l++;<br/>{'}'}</>,
        'sliding-window': <><span className="text-[#c678dd]">let</span> sum = <span className="text-[#d19a66]">0</span>;<br/><span className="text-[#c678dd]">for</span>(<span className="text-[#c678dd]">let</span> r = <span className="text-[#d19a66]">0</span>; r {'<'} n; r++) {'{'}<br/>&nbsp;&nbsp;sum += arr[r];<br/>&nbsp;&nbsp;<span className="text-[#5c6370]">// update sliding window</span><br/>{'}'}</>,
        'stack': <><span className="text-[#c678dd]">const</span> stack = [];<br/>stack.<span className="text-[#61afef]">push</span>(<span className="text-[#98c379]">'A'</span>);<br/>stack.<span className="text-[#61afef]">push</span>(<span className="text-[#98c379]">'B'</span>);<br/><span className="text-[#c678dd]">const</span> top = stack.<span className="text-[#61afef]">pop</span>();</>,
        'binary-search': <><span className="text-[#c678dd]">let</span> l = <span className="text-[#d19a66]">0</span>, r = a.<span className="text-[#e06c75]">length</span> - <span className="text-[#d19a66]">1</span>;<br/><span className="text-[#c678dd]">while</span> (l {'<='} r) {'{'}<br/>&nbsp;&nbsp;<span className="text-[#c678dd]">let</span> m = <span className="text-[#e5c07b]">Math</span>.<span className="text-[#61afef]">floor</span>((l + r)/<span className="text-[#d19a66]">2</span>);<br/>{'}'}</>,
        'linked-list': <><span className="text-[#c678dd]">class</span> <span className="text-[#e5c07b]">Node</span> {'{'}<br/>&nbsp;&nbsp;<span className="text-[#61afef]">constructor</span>(v) {'{'}<br/>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#e5c07b]">this</span>.v = v; <span className="text-[#e5c07b]">this</span>.next = <span className="text-[#d19a66]">null</span>;<br/>&nbsp;&nbsp;{'}'}<br/>{'}'}</>,
        'trees': <><span className="text-[#c678dd]">function</span> <span className="text-[#61afef]">dfs</span>(node) {'{'}<br/>&nbsp;&nbsp;<span className="text-[#c678dd]">if</span> (!node) <span className="text-[#c678dd]">return</span>;<br/>&nbsp;&nbsp;<span className="text-[#61afef]">dfs</span>(node.left);<br/>&nbsp;&nbsp;<span className="text-[#61afef]">dfs</span>(node.right);<br/>{'}'}</>,
        'tries': <><span className="text-[#c678dd]">class</span> <span className="text-[#e5c07b]">TrieNode</span> {'{'}<br/>&nbsp;&nbsp;<span className="text-[#61afef]">constructor</span>() {'{'}<br/>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#e5c07b]">this</span>.children = {'{}'};<br/>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-[#e5c07b]">this</span>.isWord = <span className="text-[#d19a66]">false</span>;<br/>&nbsp;&nbsp;{'}'}</>,
        'heap': <><span className="text-[#c678dd]">const</span> heap = <span className="text-[#c678dd]">new</span> <span className="text-[#e5c07b]">MinHeap</span>();<br/>heap.<span className="text-[#61afef]">insert</span>(<span className="text-[#98c379]">'task'</span>, <span className="text-[#d19a66]">1</span>);<br/><span className="text-[#c678dd]">const</span> root = heap.<span className="text-[#61afef]">extractMin</span>();</>,
        'backtracking': <><span className="text-[#c678dd]">function</span> <span className="text-[#61afef]">solve</span>(path) {'{'}<br/>&nbsp;&nbsp;<span className="text-[#c678dd]">if</span> (<span className="text-[#61afef]">isGoal</span>()) <span className="text-[#c678dd]">return</span>;<br/>&nbsp;&nbsp;<span className="text-[#c678dd]">for</span>(<span className="text-[#c678dd]">let</span> c <span className="text-[#c678dd]">of</span> choices) <span className="text-[#61afef]">solve</span>([...path, c]);<br/>{'}'}</>,
        'graphs': <><span className="text-[#c678dd]">const</span> adj = {'{'} <span className="text-[#d19a66]">A</span>: [<span className="text-[#98c379]">'B'</span>], <span className="text-[#d19a66]">B</span>: [] {'}'};<br/><span className="text-[#c678dd]">const</span> vis = <span className="text-[#c678dd]">new</span> <span className="text-[#e5c07b]">Set</span>();<br/>queue.<span className="text-[#61afef]">push</span>(<span className="text-[#98c379]">'A'</span>);</>,
        'dynamic-programming': <><span className="text-[#c678dd]">const</span> dp = <span className="text-[#c678dd]">new</span> <span className="text-[#e5c07b]">Array</span>(n).<span className="text-[#61afef]">fill</span>(<span className="text-[#d19a66]">0</span>);<br/>dp[<span className="text-[#d19a66]">0</span>] = dp[<span className="text-[#d19a66]">1</span>] = <span className="text-[#d19a66]">1</span>;<br/><span className="text-[#c678dd]">for</span>(<span className="text-[#c678dd]">let</span> i=<span className="text-[#d19a66]">2</span>; i{'<='}n; i++)<br/>&nbsp;&nbsp;dp[i] = dp[i-<span className="text-[#d19a66]">1</span>] + dp[i-<span className="text-[#d19a66]">2</span>];</>
    };

    return (
        <div className="absolute inset-0 bg-[#0d131f] flex flex-col p-4 opacity-70 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-1.5 mb-2 opacity-50">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
            </div>
            <div className="font-mono text-[11px] leading-5 text-gray-300 text-left">
                {codeMap[id] || codeMap['arrays']}
            </div>
        </div>
    );
};

const Topics = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[calc(100vh-64px)] bg-[#131A26] p-8 font-sans text-gray-200">
            <div className="max-w-6xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-white mb-3">DSA Topic Roadmap</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Master the core patterns of computer science. Each topic will test your ability to <span className="text-[#88cc14]">reason first, code second</span>.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topics.map((topic, index) => {
                        return (
                            <motion.div
                                key={topic.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                onClick={() => navigate(`/topics/${topic.id}`)}
                                className="bg-[#182236] border border-[#2D3A54] hover:border-[#88cc14] rounded-xl overflow-hidden cursor-pointer group hover:shadow-[0_0_20px_rgba(136,204,20,0.1)] transition-all flex flex-col h-full relative"
                            >
                                {/* Card Header Pattern - Coding Editor Background */}
                                <div className="h-32 relative overflow-hidden bg-black flex items-center justify-center">
                                    <TopicCodeBg id={topic.id} />
                                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#182236] to-transparent pointer-events-none"></div>
                                </div>

                                {/* Card Content */}
                                <div className="p-6 flex flex-col flex-1">
                                    <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-[#88cc14] transition-colors">{topic.title}</h2>
                                    <p className="text-gray-400 text-sm mb-4 flex-1">{topic.desc}</p>

                                    {/* level indicators */}
                                    <div className="flex gap-2 mt-auto">
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-emerald-400 border border-emerald-900">
                                            Easy: {topic.levels.easy}
                                        </div>
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-yellow-400 border border-yellow-900">
                                            Med: {topic.levels.medium}
                                        </div>
                                        <div className="text-xs font-semibold px-2 py-1 rounded bg-[#131A26] text-red-400 border border-red-900">
                                            Hard: {topic.levels.hard}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default Topics;
