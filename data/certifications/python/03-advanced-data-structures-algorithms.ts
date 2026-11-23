import type { Module } from "@/types/learning";

export const pythonModule03: Module = {
    id: 'mod-py-03',
    slug: 'advanced-data-structures-algorithms',
    certificationId: 'cert-python',
    title: 'Advanced Data Structures & Algorithms in Python',
    description:
        'Understand the real performance characteristics of built-in structures, then build and reason about custom structures, algorithms, and generators.',
    order: 3,
    labsCount: 4,
    projectsCount: 1,
    lessons: [
        {
            id: 'les-py-03-01',
            slug: 'builtin-data-structures-deep-dive',
            title: 'Built-in Data Structures Deep Dive',
            durationMinutes: 45,
            difficulty: 'Intermediate',
            objectives: [
                'State the time complexity of core list, dict, and set operations',
                'Explain how CPython dicts maintain insertion order and achieve O(1) average lookup',
                'Choose the right structure (list, tuple, set, dict) based on access patterns',
                'Profile structure choices with timeit to validate complexity assumptions',
            ],
        },
        {
            id: 'les-py-03-02',
            slug: 'custom-structures-collections-abc',
            title: 'Custom Data Structures with collections & Abstract Base Classes',
            durationMinutes: 50,
            difficulty: 'Intermediate',
            objectives: [
                'Use deque, defaultdict, Counter, and OrderedDict effectively',
                'Build a custom container by subclassing collections.abc (Mapping, Sequence)',
                'Implement a bounded LRU cache from first principles',
                'Explain when a custom structure is worth the added complexity over a built-in',
            ],
        },
        {
            id: 'les-py-03-03',
            slug: 'sorting-searching-complexity',
            title: 'Sorting, Searching & Algorithmic Complexity in Python',
            durationMinutes: 50,
            difficulty: 'Intermediate',
            objectives: [
                'Analyze algorithms using Big-O notation for time and space',
                'Use sorted(), key functions, and functools.cmp_to_key correctly',
                'Implement binary search with the bisect module',
                'Compare Timsort\u2019s real-world behavior to classic sorting algorithms',
            ],
        },
        {
            id: 'les-py-03-04',
            slug: 'recursion-memoization-dynamic-programming',
            title: 'Recursion, Memoization & Dynamic Programming',
            durationMinutes: 55,
            difficulty: 'Advanced',
            objectives: [
                'Convert a recursive solution into an iterative one to avoid stack limits',
                'Apply functools.lru_cache and manual memoization to eliminate redundant work',
                'Solve classic dynamic programming problems (knapsack, longest common subsequence)',
                'Recognize overlapping subproblems and optimal substructure in a new problem',
            ],
        },
        {
            id: 'les-py-03-05',
            slug: 'graphs-and-trees',
            title: 'Graphs & Trees in Python',
            durationMinutes: 55,
            difficulty: 'Advanced',
            objectives: [
                'Represent graphs with adjacency lists and adjacency matrices in Python',
                'Implement BFS and DFS traversals iteratively and recursively',
                'Build and traverse binary search trees, including balancing intuition',
                'Apply graph algorithms (topological sort, shortest path) to a practical problem',
            ],
        },
        {
            id: 'les-py-03-06',
            slug: 'iterators-generators-itertools',
            title: 'Working with Iterators, Generators & itertools',
            durationMinutes: 50,
            difficulty: 'Advanced',
            objectives: [
                'Write generator functions with yield and understand lazy evaluation',
                'Use yield from to delegate to sub-generators',
                'Compose itertools primitives (chain, groupby, islice) for memory-efficient pipelines',
                'Explain how generators enable processing datasets larger than memory',
            ],
        },
    ],
};
