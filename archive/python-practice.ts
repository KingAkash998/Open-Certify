export interface MCQOption {
    id: string;
    text: string;
    isCorrect: boolean;
}

export interface PracticeQuestion {
    id: string;
    lessonId: string;
    type: 'mcq';
    prompt: string;
    options: MCQOption[];
    explanation: string;
}

export interface CodeChallenge {
    id: string;
    lessonId: string;
    title: string;
    prompt: string;
    starterCode: string;
    solutionCode: string;
    testCases: { input: string; expectedOutput: string }[];
    hints: string[];
}

export const practiceQuestions: PracticeQuestion[] = [
    // --- Module 1 ---
    {
        id: 'pq-py-01-01-a',
        lessonId: 'les-py-01-01',
        type: 'mcq',
        prompt: "What does 'a is b' check in Python?",
        options: [
            {id: 'a', text: 'Whether a and b have equal values', isCorrect: false},
            {id: 'b', text: 'Whether a and b are the same object in memory', isCorrect: true},
            {id: 'c', text: 'Whether a and b have the same type', isCorrect: false},
            {id: 'd', text: 'Whether a and b hash to the same value', isCorrect: false},
        ],
        explanation:
            "'is' compares object identity (memory address), while '==' compares value equality via __eq__.",
    },
    {
        id: 'pq-py-01-01-b',
        lessonId: 'les-py-01-01',
        type: 'mcq',
        prompt: 'Which of these built-in types is mutable?',
        options: [
            {id: 'a', text: 'tuple', isCorrect: false},
            {id: 'b', text: 'str', isCorrect: false},
            {id: 'c', text: 'list', isCorrect: true},
            {id: 'd', text: 'frozenset', isCorrect: false},
        ],
        explanation:
            'Lists support in-place modification (append, item assignment); tuples, strings, and frozensets are immutable.',
    },
    {
        id: 'pq-py-01-02-a',
        lessonId: 'les-py-01-02',
        type: 'mcq',
        prompt: 'Why can two objects that reference each other still be garbage collected?',
        options: [
            {id: 'a', text: 'Reference counting detects cycles automatically', isCorrect: false},
            {
                id: 'b',
                text: "The generational cyclic garbage collector finds and collects unreachable cycles",
                isCorrect: true
            },
            {id: 'c', text: 'Python restarts the interpreter periodically', isCorrect: false},
            {id: 'd', text: 'Cyclic objects are never collected', isCorrect: false},
        ],
        explanation:
            "Reference counting alone can't free a cycle (each object still has a nonzero count), so CPython runs a separate generational collector to find unreachable cycles.",
    },
    {
        id: 'pq-py-01-02-b',
        lessonId: 'les-py-01-02',
        type: 'mcq',
        prompt: 'What is a common source of unintended reference retention (a "memory leak") in Python?',
        options: [
            {id: 'a', text: 'Using local variables inside a function', isCorrect: false},
            {id: 'b', text: 'A module-level cache dict that is never pruned', isCorrect: true},
            {id: 'c', text: 'Calling a function with immutable arguments', isCorrect: false},
            {id: 'd', text: 'Using a for loop', isCorrect: false},
        ],
        explanation:
            'A growing cache or global collection that keeps references to objects forever prevents those objects from ever being freed.',
    },
    {
        id: 'pq-py-01-03-a',
        lessonId: 'les-py-01-03',
        type: 'mcq',
        prompt: 'Which dunder methods must an object implement to support the for-loop iterator protocol directly?',
        options: [
            {id: 'a', text: '__len__ and __getitem__', isCorrect: false},
            {id: 'b', text: '__iter__ and __next__', isCorrect: true},
            {id: 'c', text: '__next__ only', isCorrect: false},
            {id: 'd', text: '__contains__ and __iter__', isCorrect: false},
        ],
        explanation:
            'An iterator implements __next__ (to produce values, raising StopIteration when exhausted) and __iter__ (returning itself).',
    },
    {
        id: 'pq-py-01-03-b',
        lessonId: 'les-py-01-03',
        type: 'mcq',
        prompt: "What does 'enumerate(items, start=1)' change compared to plain enumerate(items)?",
        options: [
            {id: 'a', text: 'It reverses the iteration order', isCorrect: false},
            {id: 'b', text: 'It filters out the first item', isCorrect: false},
            {id: 'c', text: 'The index counter begins at 1 instead of 0', isCorrect: true},
            {id: 'd', text: 'It converts items into a list first', isCorrect: false},
        ],
        explanation:
            'The start parameter only changes the initial value of the yielded index; iteration over items is unaffected.',
    },
    {
        id: 'pq-py-01-04-a',
        lessonId: 'les-py-01-04',
        type: 'mcq',
        prompt: 'What is wrong with `def add_item(item, bucket=[]): bucket.append(item); return bucket`?',
        options: [
            {id: 'a', text: 'Nothing, this is idiomatic Python', isCorrect: false},
            {id: 'b', text: 'The default list is created once and shared across all calls', isCorrect: true},
            {id: 'c', text: 'Lists cannot be used as arguments', isCorrect: false},
            {id: 'd', text: 'append() does not work on function arguments', isCorrect: false},
        ],
        explanation:
            'Default argument values are evaluated once at function definition time, so a mutable default is shared and accumulates state across calls.',
    },
    {
        id: 'pq-py-01-04-b',
        lessonId: 'les-py-01-04',
        type: 'mcq',
        prompt: 'Under the LEGB rule, what does the "E" stand for?',
        options: [
            {id: 'a', text: 'External', isCorrect: false},
            {id: 'b', text: 'Enclosing', isCorrect: true},
            {id: 'c', text: 'Exception', isCorrect: false},
            {id: 'd', text: 'Evaluated', isCorrect: false},
        ],
        explanation:
            'LEGB is Local, Enclosing, Global, Built-in — the order Python searches scopes when resolving a name.',
    },
    {
        id: 'pq-py-01-05-a',
        lessonId: 'les-py-01-05',
        type: 'mcq',
        prompt: "What does 'raise NewError(...) from original_error' preserve?",
        options: [
            {id: 'a', text: 'It silences the original error entirely', isCorrect: false},
            {id: 'b', text: 'It links original_error as the __cause__, shown in the traceback', isCorrect: true},
            {id: 'c', text: 'It retries the operation that failed', isCorrect: false},
            {id: 'd', text: 'It converts the exception into a warning', isCorrect: false},
        ],
        explanation:
            'Explicit chaining sets __cause__ so the traceback shows both exceptions, making root-cause debugging much easier.',
    },
    {
        id: 'pq-py-01-05-b',
        lessonId: 'les-py-01-05',
        type: 'mcq',
        prompt: "When does the 'finally' block of a try statement run?",
        options: [
            {id: 'a', text: 'Only if an exception is raised', isCorrect: false},
            {id: 'b', text: 'Only if no exception is raised', isCorrect: false},
            {id: 'c', text: 'Always, whether or not an exception occurred', isCorrect: true},
            {id: 'd', text: 'Only if the except block matches', isCorrect: false},
        ],
        explanation:
            'finally runs unconditionally, making it the right place for cleanup like closing files or releasing locks.',
    },
    {
        id: 'pq-py-01-06-a',
        lessonId: 'les-py-01-06',
        type: 'mcq',
        prompt: "What does Python check first when you 'import mymodule'?",
        options: [
            {id: 'a', text: 'sys.modules, to see if it is already imported', isCorrect: true},
            {id: 'b', text: 'The internet, for a matching PyPI package', isCorrect: false},
            {id: 'c', text: 'The current function\u2019s local scope', isCorrect: false},
            {id: 'd', text: 'Only the current working directory', isCorrect: false},
        ],
        explanation:
            'Python caches imported modules in sys.modules; a repeated import reuses the cached module rather than re-executing it.',
    },
    {
        id: 'pq-py-01-06-b',
        lessonId: 'les-py-01-06',
        type: 'mcq',
        prompt: "What does defining __all__ = ['foo', 'bar'] in a module control?",
        options: [
            {id: 'a', text: 'Which names are importable at all', isCorrect: false},
            {id: 'b', text: "Which names 'from module import *' exposes", isCorrect: true},
            {id: 'c', text: 'The execution order of module-level code', isCorrect: false},
            {id: 'd', text: 'Which functions are private', isCorrect: false},
        ],
        explanation:
            "__all__ only affects wildcard imports; explicit imports like 'from module import _private' still work regardless.",
    },

    // --- Module 2 ---
    {
        id: 'pq-py-02-01-a',
        lessonId: 'les-py-02-01',
        type: 'mcq',
        prompt: 'Implementing __eq__ without __hash__ typically has what effect?',
        options: [
            {id: 'a', text: 'No effect, hashing is unrelated to equality', isCorrect: false},
            {id: 'b', text: 'The class becomes unhashable (__hash__ is set to None)', isCorrect: true},
            {id: 'c', text: 'Python automatically generates a matching __hash__', isCorrect: false},
            {id: 'd', text: 'It raises a SyntaxError', isCorrect: false},
        ],
        explanation:
            'Defining __eq__ without __hash__ makes instances unhashable by default, since Python cannot guarantee hash/equality consistency.',
    },
    {
        id: 'pq-py-02-01-b',
        lessonId: 'les-py-02-01',
        type: 'mcq',
        prompt: 'What is the difference between a class attribute and an instance attribute?',
        options: [
            {id: 'a', text: 'Class attributes cannot be accessed from instances', isCorrect: false},
            {id: 'b', text: 'Instance attributes are shared by all instances', isCorrect: false},
            {
                id: 'c',
                text: 'A class attribute is shared unless shadowed by an instance attribute of the same name',
                isCorrect: true
            },
            {id: 'd', text: 'There is no functional difference', isCorrect: false},
        ],
        explanation:
            'Class attributes live on the class object and are shared until an instance sets its own attribute of the same name, shadowing it.',
    },
    {
        id: 'pq-py-02-02-a',
        lessonId: 'les-py-02-02',
        type: 'mcq',
        prompt: 'What does Python\u2019s C3 linearization algorithm compute?',
        options: [
            {id: 'a', text: 'The memory layout of an object', isCorrect: false},
            {id: 'b', text: 'The Method Resolution Order for multiple inheritance', isCorrect: true},
            {id: 'c', text: 'The garbage collection generation of an object', isCorrect: false},
            {id: 'd', text: 'The hash value of a class', isCorrect: false},
        ],
        explanation:
            'C3 linearization produces a consistent, monotonic MRO so super() calls resolve predictably across a diamond inheritance graph.',
    },
    {
        id: 'pq-py-02-02-b',
        lessonId: 'les-py-02-02',
        type: 'mcq',
        prompt: "The design principle 'favor composition over inheritance' is most useful when:",
        options: [
            {id: 'a', text: 'A subclass IS-A specialization of its parent in every case', isCorrect: false},
            {id: 'b', text: 'Behavior needs to be reused without implying a strict IS-A relationship', isCorrect: true},
            {id: 'c', text: 'You want the deepest possible class hierarchy', isCorrect: false},
            {id: 'd', text: 'Performance is the only concern', isCorrect: false},
        ],
        explanation:
            'Composition (HAS-A) avoids fragile, deep hierarchies when the relationship between objects is about reuse rather than true specialization.',
    },
    {
        id: 'pq-py-02-03-a',
        lessonId: 'les-py-02-03',
        type: 'mcq',
        prompt: 'What does @dataclass(frozen=True) provide?',
        options: [
            {id: 'a', text: 'Faster attribute access than a regular class', isCorrect: false},
            {id: 'b', text: 'Immutability: attempting to set an attribute raises an error', isCorrect: true},
            {id: 'c', text: 'Automatic thread-safety', isCorrect: false},
            {id: 'd', text: 'Automatic serialization to JSON', isCorrect: false},
        ],
        explanation:
            'frozen=True makes __setattr__ raise a FrozenInstanceError after __init__, giving value-object-style immutability.',
    },
    {
        id: 'pq-py-02-03-b',
        lessonId: 'les-py-02-03',
        type: 'mcq',
        prompt: 'Why use field(default_factory=list) instead of field(default=[])?',
        options: [
            {id: 'a', text: 'default_factory is faster at runtime', isCorrect: false},
            {id: 'b', text: 'default=[] would share one mutable list across all instances', isCorrect: true},
            {id: 'c', text: 'default_factory is required for all dataclass fields', isCorrect: false},
            {id: 'd', text: 'There is no difference', isCorrect: false},
        ],
        explanation:
            'default_factory calls list() fresh for each new instance, avoiding the shared-mutable-default problem that plain default= would cause.',
    },
    {
        id: 'pq-py-02-04-a',
        lessonId: 'les-py-02-04',
        type: 'mcq',
        prompt: 'Which dunder method distinguishes a data descriptor from a non-data descriptor?',
        options: [
            {id: 'a', text: '__get__', isCorrect: false},
            {id: 'b', text: '__set__ or __delete__', isCorrect: true},
            {id: 'c', text: '__init__', isCorrect: false},
            {id: 'd', text: '__call__', isCorrect: false},
        ],
        explanation:
            'A descriptor implementing __set__ or __delete__ (a data descriptor) takes precedence over instance __dict__ entries; one with only __get__ does not.',
    },
    {
        id: 'pq-py-02-04-b',
        lessonId: 'les-py-02-04',
        type: 'mcq',
        prompt: 'What is @property implemented with under the hood?',
        options: [
            {id: 'a', text: 'A metaclass', isCorrect: false},
            {id: 'b', text: 'A data descriptor', isCorrect: true},
            {id: 'c', text: 'A decorator with no special machinery', isCorrect: false},
            {id: 'd', text: 'A context manager', isCorrect: false},
        ],
        explanation:
            'property is a built-in data descriptor class; the @property decorator wraps a method as its getter.',
    },
    {
        id: 'pq-py-02-05-a',
        lessonId: 'les-py-02-05',
        type: 'mcq',
        prompt: 'What is a metaclass in Python?',
        options: [
            {id: 'a', text: 'A class that has no instances', isCorrect: false},
            {id: 'b', text: 'The class of a class — typically type or a subclass of it', isCorrect: true},
            {id: 'c', text: 'A synonym for abstract base class', isCorrect: false},
            {id: 'd', text: 'A decorator applied to methods only', isCorrect: false},
        ],
        explanation:
            'Every class is an instance of a metaclass (type by default); a custom metaclass can control how classes themselves are constructed.',
    },
    {
        id: 'pq-py-02-05-b',
        lessonId: 'les-py-02-05',
        type: 'mcq',
        prompt: 'When is __init_subclass__ typically preferred over a custom metaclass?',
        options: [
            {id: 'a', text: 'When you need to control the bases tuple itself', isCorrect: false},
            {id: 'b', text: 'When you just need a hook that runs whenever a subclass is defined', isCorrect: true},
            {id: 'c', text: 'Never — metaclasses are always preferred', isCorrect: false},
            {id: 'd', text: 'When performance is not a concern', isCorrect: false},
        ],
        explanation:
            '__init_subclass__ gives a lighter-weight hook for validating or registering subclasses without the complexity of a full metaclass.',
    },
    {
        id: 'pq-py-02-06-a',
        lessonId: 'les-py-02-06',
        type: 'mcq',
        prompt: 'Why should a decorator use functools.wraps on its wrapper function?',
        options: [
            {id: 'a', text: 'It is required for the decorator syntax to work', isCorrect: false},
            {
                id: 'b',
                text: 'It preserves the original function\u2019s __name__, __doc__, and metadata',
                isCorrect: true
            },
            {id: 'c', text: 'It makes the function run faster', isCorrect: false},
            {id: 'd', text: 'It automatically caches the function\u2019s results', isCorrect: false},
        ],
        explanation:
            'Without functools.wraps, the decorated function loses its original identity (name, docstring), which breaks introspection and debugging.',
    },
    {
        id: 'pq-py-02-06-b',
        lessonId: 'les-py-02-06',
        type: 'mcq',
        prompt: 'A decorator factory like @retry(times=3) needs how many levels of nested functions?',
        options: [
            {id: 'a', text: 'One', isCorrect: false},
            {id: 'b', text: 'Two', isCorrect: false},
            {id: 'c', text: 'Three (factory \u2192 decorator \u2192 wrapper)', isCorrect: true},
            {id: 'd', text: 'Decorator factories are not possible in Python', isCorrect: false},
        ],
        explanation:
            'The outer function accepts arguments and returns the actual decorator, which itself returns the wrapper — three nested layers in total.',
    },

    // --- Module 3 ---
    {
        id: 'pq-py-03-01-a',
        lessonId: 'les-py-03-01',
        type: 'mcq',
        prompt: 'What is the average-case time complexity of a membership test (x in s) for a Python set?',
        options: [
            {id: 'a', text: 'O(n)', isCorrect: false},
            {id: 'b', text: 'O(log n)', isCorrect: false},
            {id: 'c', text: 'O(1)', isCorrect: true},
            {id: 'd', text: 'O(n log n)', isCorrect: false},
        ],
        explanation:
            'Sets are hash-table based, giving O(1) average-case membership tests versus O(n) for a list.',
    },
    {
        id: 'pq-py-03-01-b',
        lessonId: 'les-py-03-01',
        type: 'mcq',
        prompt: 'Why do Python dicts preserve insertion order (as of 3.7+)?',
        options: [
            {id: 'a', text: 'They are implemented as sorted trees', isCorrect: false},
            {
                id: 'b',
                text: 'The compact dict implementation tracks insertion order as an implementation detail made a language guarantee',
                isCorrect: true
            },
            {id: 'c', text: 'They are actually linked lists', isCorrect: false},
            {id: 'd', text: 'Insertion order is not preserved', isCorrect: false},
        ],
        explanation:
            "CPython's dict implementation keeps entries in insertion order using a compact internal layout, and this became a language guarantee in 3.7.",
    },
    {
        id: 'pq-py-03-02-a',
        lessonId: 'les-py-03-02',
        type: 'mcq',
        prompt: 'What does collections.defaultdict(list) do when you access a missing key?',
        options: [
            {id: 'a', text: 'Raises a KeyError', isCorrect: false},
            {id: 'b', text: 'Returns None', isCorrect: false},
            {id: 'c', text: 'Automatically creates the key with an empty list as its value', isCorrect: true},
            {id: 'd', text: 'Raises a TypeError', isCorrect: false},
        ],
        explanation:
            'defaultdict calls its factory function (here, list) to create a default value the first time a missing key is accessed.',
    },
    {
        id: 'pq-py-03-02-b',
        lessonId: 'les-py-03-02',
        type: 'mcq',
        prompt: 'To build a custom class that behaves like a read-only dict, which ABC would you subclass?',
        options: [
            {id: 'a', text: 'collections.abc.Sequence', isCorrect: false},
            {id: 'b', text: 'collections.abc.Mapping', isCorrect: true},
            {id: 'c', text: 'collections.abc.Iterator', isCorrect: false},
            {id: 'd', text: 'collections.abc.Callable', isCorrect: false},
        ],
        explanation:
            'Mapping provides the read-only dict interface (__getitem__, __iter__, __len__ required) with mixins like keys(), values(), get() included for free.',
    },
    {
        id: 'pq-py-03-03-a',
        lessonId: 'les-py-03-03',
        type: 'mcq',
        prompt: 'What is the average-case time complexity of Python\u2019s built-in sort (Timsort)?',
        options: [
            {id: 'a', text: 'O(n)', isCorrect: false},
            {id: 'b', text: 'O(n log n)', isCorrect: true},
            {id: 'c', text: 'O(n^2)', isCorrect: false},
            {id: 'd', text: 'O(log n)', isCorrect: false},
        ],
        explanation:
            'Timsort is a hybrid merge/insertion sort with O(n log n) average and worst-case complexity, and O(n) on already-sorted data.',
    },
    {
        id: 'pq-py-03-03-b',
        lessonId: 'les-py-03-03',
        type: 'mcq',
        prompt: 'What precondition does bisect.bisect require on the input list?',
        options: [
            {id: 'a', text: 'It must contain only integers', isCorrect: false},
            {id: 'b', text: 'It must already be sorted', isCorrect: true},
            {id: 'c', text: 'It must contain no duplicates', isCorrect: false},
            {id: 'd', text: 'It must be a tuple, not a list', isCorrect: false},
        ],
        explanation:
            'bisect performs binary search, which assumes the sequence is already sorted; results are undefined on unsorted input.',
    },
    {
        id: 'pq-py-03-04-a',
        lessonId: 'les-py-03-04',
        type: 'mcq',
        prompt: 'What problem does memoization primarily solve?',
        options: [
            {id: 'a', text: 'Reducing memory usage of recursive calls', isCorrect: false},
            {id: 'b', text: 'Avoiding recomputation of results for previously seen inputs', isCorrect: true},
            {id: 'c', text: 'Converting recursion into iteration automatically', isCorrect: false},
            {id: 'd', text: 'Preventing stack overflow errors', isCorrect: false},
        ],
        explanation:
            'Memoization caches results keyed by input, turning exponential-time naive recursion (like plain Fibonacci) into linear time.',
    },
    {
        id: 'pq-py-03-04-b',
        lessonId: 'les-py-03-04',
        type: 'mcq',
        prompt: 'A problem is a good candidate for dynamic programming when it exhibits:',
        options: [
            {id: 'a', text: 'Random, unrelated subproblems', isCorrect: false},
            {id: 'b', text: 'Overlapping subproblems and optimal substructure', isCorrect: true},
            {id: 'c', text: 'A single unique solution path', isCorrect: false},
            {id: 'd', text: 'No recursive structure at all', isCorrect: false},
        ],
        explanation:
            'DP applies when a problem breaks into overlapping subproblems whose optimal solutions combine into the overall optimal solution.',
    },
    {
        id: 'pq-py-03-05-a',
        lessonId: 'les-py-03-05',
        type: 'mcq',
        prompt: 'Which traversal uses a queue rather than a stack?',
        options: [
            {id: 'a', text: 'Depth-first search', isCorrect: false},
            {id: 'b', text: 'Breadth-first search', isCorrect: true},
            {id: 'c', text: 'In-order traversal', isCorrect: false},
            {id: 'd', text: 'Post-order traversal', isCorrect: false},
        ],
        explanation:
            'BFS explores level by level using a FIFO queue, while DFS explores depth-first using a stack (or recursion, which uses the call stack).',
    },
    {
        id: 'pq-py-03-05-b',
        lessonId: 'les-py-03-05',
        type: 'mcq',
        prompt: 'What does a topological sort require of the graph?',
        options: [
            {id: 'a', text: 'It must be a directed acyclic graph (DAG)', isCorrect: true},
            {id: 'b', text: 'It must be undirected', isCorrect: false},
            {id: 'c', text: 'It must contain a cycle', isCorrect: false},
            {id: 'd', text: 'It must be weighted', isCorrect: false},
        ],
        explanation:
            'Topological sort orders vertices so every directed edge goes from earlier to later; this is only well-defined for DAGs (no cycles).',
    },
    {
        id: 'pq-py-03-06-a',
        lessonId: 'les-py-03-06',
        type: 'mcq',
        prompt: 'What makes a generator function memory-efficient compared to returning a list?',
        options: [
            {id: 'a', text: 'It computes all values eagerly but compresses them', isCorrect: false},
            {id: 'b', text: 'It produces values lazily, one at a time, on demand', isCorrect: true},
            {id: 'c', text: 'It stores values in a more compact binary format', isCorrect: false},
            {id: 'd', text: 'Generators are not actually more memory-efficient', isCorrect: false},
        ],
        explanation:
            'A generator suspends and resumes execution at each yield, so only one value needs to exist in memory at a time.',
    },
    {
        id: 'pq-py-03-06-b',
        lessonId: 'les-py-03-06',
        type: 'mcq',
        prompt: 'What does itertools.groupby require its input to already be, for correct grouping?',
        options: [
            {id: 'a', text: 'Sorted by the grouping key', isCorrect: true},
            {id: 'b', text: 'A list of tuples', isCorrect: false},
            {id: 'c', text: 'Reversed', isCorrect: false},
            {id: 'd', text: 'Deduplicated', isCorrect: false},
        ],
        explanation:
            'groupby only groups consecutive items sharing a key, so the input must be pre-sorted by that key to get all matching items in one group.',
    },

    // --- Module 4 ---
    {
        id: 'pq-py-04-01-a',
        lessonId: 'les-py-04-01',
        type: 'mcq',
        prompt: 'Why can Python threads still speed up I/O-bound programs despite the GIL?',
        options: [
            {id: 'a', text: 'The GIL is disabled automatically for I/O', isCorrect: false},
            {id: 'b', text: 'The GIL is released during blocking I/O operations', isCorrect: true},
            {id: 'c', text: 'Threads bypass the interpreter entirely', isCorrect: false},
            {id: 'd', text: 'I/O-bound code does not use threads', isCorrect: false},
        ],
        explanation:
            'CPython releases the GIL around blocking I/O calls, letting other threads run Python code while one thread waits on I/O.',
    },
    {
        id: 'pq-py-04-01-b',
        lessonId: 'les-py-04-01',
        type: 'mcq',
        prompt: 'For a CPU-bound workload wanting true parallelism on multiple cores, which is the standard choice?',
        options: [
            {id: 'a', text: 'threading.Thread', isCorrect: false},
            {id: 'b', text: 'multiprocessing (separate processes)', isCorrect: true},
            {id: 'c', text: 'asyncio coroutines', isCorrect: false},
            {id: 'd', text: 'Generators', isCorrect: false},
        ],
        explanation:
            'Since the GIL limits one thread to run Python bytecode at a time per process, multiprocessing sidesteps it by using separate interpreter processes.',
    },
    {
        id: 'pq-py-04-02-a',
        lessonId: 'les-py-04-02',
        type: 'mcq',
        prompt: 'What happens if you call an async function without await-ing it?',
        options: [
            {id: 'a', text: 'It runs synchronously and returns its result', isCorrect: false},
            {id: 'b', text: 'It returns a coroutine object that has not started running its body yet', isCorrect: true},
            {id: 'c', text: 'It raises a SyntaxError', isCorrect: false},
            {id: 'd', text: 'It runs in a background thread automatically', isCorrect: false},
        ],
        explanation:
            "Calling an 'async def' function just creates a coroutine object; nothing inside it executes until it is awaited or scheduled as a task.",
    },
    {
        id: 'pq-py-04-02-b',
        lessonId: 'les-py-04-02',
        type: 'mcq',
        prompt: 'What is the effect of a blocking, synchronous call (e.g. time.sleep) inside a coroutine?',
        options: [
            {id: 'a', text: 'It pauses only that coroutine, letting others run', isCorrect: false},
            {id: 'b', text: 'It blocks the entire event loop, stalling all other coroutines', isCorrect: true},
            {id: 'c', text: 'Python automatically converts it to an async call', isCorrect: false},
            {id: 'd', text: 'It has no effect on other coroutines', isCorrect: false},
        ],
        explanation:
            'The event loop is single-threaded; a blocking call does not yield control back to the loop, so every other scheduled coroutine stalls too.',
    },
    {
        id: 'pq-py-04-03-a',
        lessonId: 'les-py-04-03',
        type: 'mcq',
        prompt: 'What does asyncio.gather(*coros) do?',
        options: [
            {id: 'a', text: 'Runs the coroutines one after another, sequentially', isCorrect: false},
            {id: 'b', text: 'Schedules the coroutines to run concurrently and collects their results', isCorrect: true},
            {id: 'c', text: 'Cancels all but the first coroutine', isCorrect: false},
            {id: 'd', text: 'Only works with exactly two coroutines', isCorrect: false},
        ],
        explanation:
            'gather schedules all given awaitables concurrently on the event loop and returns their results in the same order once all complete.',
    },
    {
        id: 'pq-py-04-03-b',
        lessonId: 'les-py-04-03',
        type: 'mcq',
        prompt: 'Which dunder methods does an async context manager implement?',
        options: [
            {id: 'a', text: '__enter__ and __exit__', isCorrect: false},
            {id: 'b', text: '__aenter__ and __aexit__', isCorrect: true},
            {id: 'c', text: '__aiter__ and __anext__', isCorrect: false},
            {id: 'd', text: '__call__ and __await__', isCorrect: false},
        ],
        explanation:
            "async with' uses __aenter__ and __aexit__, the async counterparts of the synchronous context manager protocol.",
    },
    {
        id: 'pq-py-04-04-a',
        lessonId: 'les-py-04-04',
        type: 'mcq',
        prompt: 'Why must data passed to a new process in multiprocessing be picklable?',
        options: [
            {id: 'a', text: "It doesn't need to be — processes share memory directly", isCorrect: false},
            {id: 'b', text: 'Data is serialized to be sent across the process boundary', isCorrect: true},
            {id: 'c', text: 'Pickling makes the code run faster', isCorrect: false},
            {id: 'd', text: 'Only strings can be passed to processes', isCorrect: false},
        ],
        explanation:
            'Separate processes do not share memory by default, so arguments and results are serialized (pickled) to transfer between them.',
    },
    {
        id: 'pq-py-04-04-b',
        lessonId: 'les-py-04-04',
        type: 'mcq',
        prompt: 'When would ThreadPoolExecutor be preferred over ProcessPoolExecutor?',
        options: [
            {id: 'a', text: 'For CPU-bound number crunching', isCorrect: false},
            {id: 'b', text: 'For I/O-bound tasks like network requests or file access', isCorrect: true},
            {id: 'c', text: 'Never, ProcessPoolExecutor is always better', isCorrect: false},
            {id: 'd', text: 'Only when using more than 8 cores', isCorrect: false},
        ],
        explanation:
            'Threads avoid the overhead of process creation and data serialization, and are effective for I/O-bound work where the GIL is released during waits.',
    },
    {
        id: 'pq-py-04-05-a',
        lessonId: 'les-py-04-05',
        type: 'mcq',
        prompt: 'What does ASGI provide that WSGI does not?',
        options: [
            {id: 'a', text: 'Support for asynchronous request handling and protocols like WebSockets', isCorrect: true},
            {id: 'b', text: 'Faster synchronous request handling only', isCorrect: false},
            {id: 'c', text: 'Built-in database access', isCorrect: false},
            {id: 'd', text: 'It replaces HTTP entirely', isCorrect: false},
        ],
        explanation:
            'ASGI is the async successor to WSGI, supporting async handlers and long-lived connections such as WebSockets, which WSGI cannot.',
    },
    {
        id: 'pq-py-04-05-b',
        lessonId: 'les-py-04-05',
        type: 'mcq',
        prompt: 'Why reuse a single async HTTP client session/connection pool across many requests?',
        options: [
            {id: 'a', text: "It's required by Python syntax", isCorrect: false},
            {
                id: 'b',
                text: 'It avoids the overhead of establishing a new TCP/TLS connection per request',
                isCorrect: true
            },
            {id: 'c', text: 'It makes requests run synchronously', isCorrect: false},
            {id: 'd', text: 'It has no measurable benefit', isCorrect: false},
        ],
        explanation:
            'Connection pooling reuses established TCP/TLS connections, substantially reducing latency and resource use for many outbound requests.',
    },
    {
        id: 'pq-py-04-06-a',
        lessonId: 'les-py-04-06',
        type: 'mcq',
        prompt: 'What is a common symptom that indicates a blocking call is stalling the event loop?',
        options: [
            {id: 'a', text: 'Coroutines run faster than expected', isCorrect: false},
            {id: 'b', text: 'Other supposedly-concurrent tasks pause or delay unexpectedly', isCorrect: true},
            {id: 'c', text: 'Memory usage drops to zero', isCorrect: false},
            {id: 'd', text: 'The program exits immediately', isCorrect: false},
        ],
        explanation:
            "If tasks that should run concurrently instead execute one after another with unexpected delay, a blocking call is likely holding up the loop.",
    },
    {
        id: 'pq-py-04-06-b',
        lessonId: 'les-py-04-06',
        type: 'mcq',
        prompt: 'What does structured concurrency aim to guarantee?',
        options: [
            {
                id: 'a',
                text: 'Every spawned task\u2019s lifetime is bound to a clear enclosing scope, so nothing is orphaned',
                isCorrect: true
            },
            {id: 'b', text: 'All tasks run on separate CPU cores', isCorrect: false},
            {id: 'c', text: 'Tasks never fail', isCorrect: false},
            {id: 'd', text: 'Coroutines cannot be cancelled', isCorrect: false},
        ],
        explanation:
            'Structured concurrency ties spawned tasks to an enclosing scope that waits for (or cancels) them, preventing "fire and forget" tasks from leaking.',
    },
];

// ---------------------------------------------------------------------------
// Code Challenges — 1 per lesson, 24 total
// (Preserved exactly as in the original dataset — unchanged.)
// ---------------------------------------------------------------------------

export const codeChallenges: CodeChallenge[] = [
    {
        id: 'cc-py-01-01',
        lessonId: 'les-py-01-01',
        title: 'Aliasing vs. Copying',
        prompt:
            'Write a function `describe_binding(a, b)` that returns the string "same object" if a and b refer to the same object, or "different objects" otherwise, using the `is` operator.',
        starterCode: 'def describe_binding(a, b):\n    # TODO: implement\n    pass\n',
        solutionCode:
            'def describe_binding(a, b):\n    return "same object" if a is b else "different objects"\n',
        testCases: [
            {input: 'x = [1, 2]; describe_binding(x, x)', expectedOutput: 'same object'},
            {input: 'describe_binding([1, 2], [1, 2])', expectedOutput: 'different objects'},
        ],
        hints: [
            'Remember that == checks value equality, not identity.',
            'Two separately created lists with equal contents are still different objects.',
        ],
    },
    {
        id: 'cc-py-01-02',
        lessonId: 'les-py-01-02',
        title: 'Detecting a Reference Cycle',
        prompt:
            'Write a function `creates_cycle(a, b)` that sets a.next = b and b.prev = a on two simple objects with `next`/`prev` attributes, then returns True to confirm a cycle now exists conceptually (no gc introspection required — just wire up the references correctly).',
        starterCode:
            'class Node:\n    def __init__(self):\n        self.next = None\n        self.prev = None\n\ndef creates_cycle(a, b):\n    # TODO: link a and b into a cycle and return True\n    pass\n',
        solutionCode:
            'class Node:\n    def __init__(self):\n        self.next = None\n        self.prev = None\n\ndef creates_cycle(a, b):\n    a.next = b\n    b.prev = a\n    return True\n',
        testCases: [
            {input: 'creates_cycle(Node(), Node())', expectedOutput: 'True'},
        ],
        hints: [
            'A cycle just means two objects hold references back to each other.',
            "You don't need the gc module for this — just the attribute assignments.",
        ],
    },
    {
        id: 'cc-py-01-03',
        lessonId: 'les-py-01-03',
        title: 'Custom Range Iterator',
        prompt:
            'Implement a class `StepRange` that supports iteration like `for x in StepRange(0, 10, 2)`, yielding 0, 2, 4, 6, 8.',
        starterCode:
            'class StepRange:\n    def __init__(self, start, stop, step):\n        self.start = start\n        self.stop = stop\n        self.step = step\n\n    def __iter__(self):\n        # TODO\n        pass\n',
        solutionCode:
            'class StepRange:\n    def __init__(self, start, stop, step):\n        self.start = start\n        self.stop = stop\n        self.step = step\n\n    def __iter__(self):\n        current = self.start\n        while current < self.stop:\n            yield current\n            current += self.step\n',
        testCases: [
            {input: 'list(StepRange(0, 10, 2))', expectedOutput: '[0, 2, 4, 6, 8]'},
        ],
        hints: [
            '__iter__ can itself be a generator function using yield.',
            'Make sure the loop condition stops before reaching stop.',
        ],
    },
    {
        id: 'cc-py-01-04',
        lessonId: 'les-py-01-04',
        title: 'Fix the Mutable Default',
        prompt:
            'The function below accumulates entries across calls due to a mutable default argument bug. Fix it so each call starts with a fresh list unless one is explicitly provided.',
        starterCode:
            'def add_entry(entry, log=[]):\n    log.append(entry)\n    return log\n',
        solutionCode:
            'def add_entry(entry, log=None):\n    if log is None:\n        log = []\n    log.append(entry)\n    return log\n',
        testCases: [
            {input: 'add_entry("a"); add_entry("b")', expectedOutput: "['b']"},
        ],
        hints: [
            'Use None as the sentinel default instead of a mutable object.',
            'Create the real default inside the function body.',
        ],
    },
    {
        id: 'cc-py-01-05',
        lessonId: 'les-py-01-05',
        title: 'Custom Exception Hierarchy',
        prompt:
            'Define a base exception `ValidationError`, and two subclasses `MissingFieldError` and `InvalidTypeError`. Write `validate(data)` that raises `MissingFieldError` if "name" is missing, or `InvalidTypeError` if data["name"] is not a str.',
        starterCode:
            'class ValidationError(Exception):\n    pass\n\n# TODO: define MissingFieldError and InvalidTypeError\n\ndef validate(data):\n    # TODO\n    pass\n',
        solutionCode:
            'class ValidationError(Exception):\n    pass\n\nclass MissingFieldError(ValidationError):\n    pass\n\nclass InvalidTypeError(ValidationError):\n    pass\n\ndef validate(data):\n    if "name" not in data:\n        raise MissingFieldError("name is required")\n    if not isinstance(data["name"], str):\n        raise InvalidTypeError("name must be a string")\n    return True\n',
        testCases: [
            {input: 'validate({"name": "Ada"})', expectedOutput: 'True'},
            {input: 'validate({})', expectedOutput: 'raises MissingFieldError'},
        ],
        hints: [
            'Subclass Exception (or your base error) to build a hierarchy.',
            'Check for key presence before checking the type.',
        ],
    },
    {
        id: 'cc-py-01-06',
        lessonId: 'les-py-01-06',
        title: 'Public API with __all__',
        prompt:
            'Given module-level functions `public_fn` and `_private_fn`, write the `__all__` list so that `from mymodule import *` only exposes `public_fn`.',
        starterCode:
            'def public_fn():\n    return "public"\n\ndef _private_fn():\n    return "private"\n\n# TODO: define __all__\n',
        solutionCode:
            'def public_fn():\n    return "public"\n\ndef _private_fn():\n    return "private"\n\n__all__ = ["public_fn"]\n',
        testCases: [
            {input: "'_private_fn' in __all__", expectedOutput: 'False'},
            {input: "'public_fn' in __all__", expectedOutput: 'True'},
        ],
        hints: [
            '__all__ is just a list of strings naming the public symbols.',
            "It only affects 'import *', not explicit imports.",
        ],
    },
    {
        id: 'cc-py-02-01',
        lessonId: 'les-py-02-01',
        title: 'Implement a Value Object',
        prompt:
            'Implement a `Point` class with x, y attributes that supports equality (__eq__), a readable repr (__repr__), and can be used as a dict key (__hash__).',
        starterCode:
            'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    # TODO: __eq__, __repr__, __hash__\n',
        solutionCode:
            'class Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\n    def __eq__(self, other):\n        return isinstance(other, Point) and self.x == other.x and self.y == other.y\n\n    def __repr__(self):\n        return f"Point({self.x}, {self.y})"\n\n    def __hash__(self):\n        return hash((self.x, self.y))\n',
        testCases: [
            {input: 'Point(1, 2) == Point(1, 2)', expectedOutput: 'True'},
            {input: '{Point(1, 2): "a"}[Point(1, 2)]', expectedOutput: '"a"'},
        ],
        hints: [
            'Base __hash__ on the same fields used in __eq__.',
            'Always check isinstance(other, Point) in __eq__ before comparing attributes.',
        ],
    },
    {
        id: 'cc-py-02-02',
        lessonId: 'les-py-02-02',
        title: 'Trace the MRO',
        prompt:
            'Given classes A, B(A), C(A), D(B, C), write `get_mro_names(D)` returning the list of class names in D\u2019s MRO as strings.',
        starterCode:
            'class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\n\ndef get_mro_names(cls):\n    # TODO\n    pass\n',
        solutionCode:
            'class A: pass\nclass B(A): pass\nclass C(A): pass\nclass D(B, C): pass\n\ndef get_mro_names(cls):\n    return [c.__name__ for c in cls.__mro__]\n',
        testCases: [
            {input: 'get_mro_names(D)', expectedOutput: "['D', 'B', 'C', 'A', 'object']"},
        ],
        hints: [
            'Every class has a __mro__ attribute (a tuple of classes).',
            'C3 linearization always keeps a consistent ordering respecting each base\u2019s own MRO.',
        ],
    },
    {
        id: 'cc-py-02-03',
        lessonId: 'les-py-02-03',
        title: 'Frozen Dataclass with a Factory Default',
        prompt:
            'Define a frozen dataclass `Config` with fields `name: str` and `tags: list[str]` defaulting to an empty list per instance (not shared).',
        starterCode:
            'from dataclasses import dataclass, field\n\n# TODO: define Config\n',
        solutionCode:
            'from dataclasses import dataclass, field\n\n@dataclass(frozen=True)\nclass Config:\n    name: str\n    tags: list[str] = field(default_factory=list)\n',
        testCases: [
            {input: 'Config("svc").tags', expectedOutput: '[]'},
            {input: 'Config("svc").name = "x"', expectedOutput: 'raises FrozenInstanceError'},
        ],
        hints: [
            'Use field(default_factory=list) rather than a bare default=[].',
            'frozen=True goes in the dataclass decorator arguments.',
        ],
    },
    {
        id: 'cc-py-02-04',
        lessonId: 'les-py-02-04',
        title: 'Validating Descriptor',
        prompt:
            'Implement a descriptor `PositiveNumber` that raises ValueError when assigned a non-positive value, and use it for `Account.balance`.',
        starterCode:
            'class PositiveNumber:\n    def __set_name__(self, owner, name):\n        self.name = "_" + name\n\n    def __get__(self, obj, objtype=None):\n        # TODO\n        pass\n\n    def __set__(self, obj, value):\n        # TODO\n        pass\n\nclass Account:\n    balance = PositiveNumber()\n\n    def __init__(self, balance):\n        self.balance = balance\n',
        solutionCode:
            'class PositiveNumber:\n    def __set_name__(self, owner, name):\n        self.name = "_" + name\n\n    def __get__(self, obj, objtype=None):\n        return getattr(obj, self.name)\n\n    def __set__(self, obj, value):\n        if value <= 0:\n            raise ValueError("must be positive")\n        setattr(obj, self.name, value)\n\nclass Account:\n    balance = PositiveNumber()\n\n    def __init__(self, balance):\n        self.balance = balance\n',
        testCases: [
            {input: 'Account(100).balance', expectedOutput: '100'},
            {input: 'Account(-5)', expectedOutput: 'raises ValueError'},
        ],
        hints: [
            'Store the underlying value under a mangled attribute name on the instance.',
            '__set_name__ tells the descriptor what attribute name it was assigned to.',
        ],
    },
    {
        id: 'cc-py-02-05',
        lessonId: 'les-py-02-05',
        title: 'Enforce a Required Method via Metaclass',
        prompt:
            'Write a metaclass `RequiresRun` that raises TypeError at class-creation time if a subclass does not define a `run` method.',
        starterCode:
            'class RequiresRun(type):\n    def __new__(mcs, name, bases, namespace):\n        # TODO: enforce that "run" is defined, except for the base itself\n        pass\n',
        solutionCode:
            'class RequiresRun(type):\n    def __new__(mcs, name, bases, namespace):\n        cls = super().__new__(mcs, name, bases, namespace)\n        if bases and "run" not in namespace:\n            raise TypeError(f"{name} must define a run() method")\n        return cls\n',
        testCases: [
            {input: 'class Job(metaclass=RequiresRun):\\n    def run(self): pass', expectedOutput: 'no error'},
            {input: 'class Broken(metaclass=RequiresRun):\\n    pass', expectedOutput: 'raises TypeError'},
        ],
        hints: [
            'Check "bases" to allow the very first base class to be defined without run().',
            'The namespace dict passed to __new__ contains the class body\u2019s defined names.',
        ],
    },
    {
        id: 'cc-py-02-06',
        lessonId: 'les-py-02-06',
        title: 'Timing Decorator',
        prompt:
            'Write a decorator `@timed` that prints "<func_name> took <seconds>s" after calling the wrapped function, while preserving its name and docstring.',
        starterCode:
            'import time\nimport functools\n\ndef timed(func):\n    # TODO\n    pass\n',
        solutionCode:
            'import time\nimport functools\n\ndef timed(func):\n    @functools.wraps(func)\n    def wrapper(*args, **kwargs):\n        start = time.perf_counter()\n        result = func(*args, **kwargs)\n        elapsed = time.perf_counter() - start\n        print(f"{func.__name__} took {elapsed}s")\n        return result\n    return wrapper\n',
        testCases: [
            {input: '@timed\\ndef work(): return 42\\nwork()', expectedOutput: '42 (with timing printed)'},
        ],
        hints: [
            'Use functools.wraps(func) on the inner wrapper function.',
            'Capture start/end time around the actual function call.',
        ],
    },
    {
        id: 'cc-py-03-01',
        lessonId: 'les-py-03-01',
        title: 'Pick the Right Structure',
        prompt:
            'Write `dedupe_preserve_order(items)` that removes duplicates from a list while preserving first-seen order, using O(n) time.',
        starterCode:
            'def dedupe_preserve_order(items):\n    # TODO\n    pass\n',
        solutionCode:
            'def dedupe_preserve_order(items):\n    seen = set()\n    result = []\n    for item in items:\n        if item not in seen:\n            seen.add(item)\n            result.append(item)\n    return result\n',
        testCases: [
            {input: 'dedupe_preserve_order([3, 1, 3, 2, 1])', expectedOutput: '[3, 1, 2]'},
        ],
        hints: [
            'A set gives O(1) average membership checks for "have I seen this?".',
            'Keep a separate list to preserve the original order.',
        ],
    },
    {
        id: 'cc-py-03-02',
        lessonId: 'les-py-03-02',
        title: 'Simple LRU Cache',
        prompt:
            'Implement a class `LRUCache(capacity)` with get(key) and put(key, value) methods that evicts the least-recently-used item when capacity is exceeded, using collections.OrderedDict.',
        starterCode:
            'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n\n    def get(self, key):\n        # TODO\n        pass\n\n    def put(self, key, value):\n        # TODO\n        pass\n',
        solutionCode:
            'from collections import OrderedDict\n\nclass LRUCache:\n    def __init__(self, capacity):\n        self.capacity = capacity\n        self.data = OrderedDict()\n\n    def get(self, key):\n        if key not in self.data:\n            return None\n        self.data.move_to_end(key)\n        return self.data[key]\n\n    def put(self, key, value):\n        if key in self.data:\n            self.data.move_to_end(key)\n        self.data[key] = value\n        if len(self.data) > self.capacity:\n            self.data.popitem(last=False)\n',
        testCases: [
            {input: 'c = LRUCache(2); c.put("a",1); c.put("b",2); c.put("c",3); c.get("a")', expectedOutput: 'None'},
        ],
        hints: [
            'move_to_end() marks a key as most-recently-used.',
            'popitem(last=False) evicts the oldest (least-recently-used) entry.',
        ],
    },
    {
        id: 'cc-py-03-03',
        lessonId: 'les-py-03-03',
        title: 'Sort by Multiple Keys',
        prompt:
            'Given a list of dicts with "age" and "name", write `sort_people(people)` that sorts ascending by age, then by name alphabetically for ties.',
        starterCode:
            'def sort_people(people):\n    # TODO\n    pass\n',
        solutionCode:
            'def sort_people(people):\n    return sorted(people, key=lambda p: (p["age"], p["name"]))\n',
        testCases: [
            {
                input: 'sort_people([{"name":"Bob","age":30},{"name":"Amy","age":30},{"name":"Cy","age":25}])',
                expectedOutput: "[{'name': 'Cy', 'age': 25}, {'name': 'Amy', 'age': 30}, {'name': 'Bob', 'age': 30}]",
            },
        ],
        hints: [
            'The key function can return a tuple to sort by multiple fields in order.',
            'sorted() is stable, but an explicit tuple key avoids relying on that for secondary sorting.',
        ],
    },
    {
        id: 'cc-py-03-04',
        lessonId: 'les-py-03-04',
        title: 'Memoized Fibonacci',
        prompt:
            'Write `fib(n)` computing the nth Fibonacci number efficiently using functools.lru_cache, avoiding exponential blowup.',
        starterCode:
            'import functools\n\n# TODO: implement fib with memoization\n',
        solutionCode:
            'import functools\n\n@functools.lru_cache(maxsize=None)\ndef fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)\n',
        testCases: [
            {input: 'fib(30)', expectedOutput: '832040'},
        ],
        hints: [
            '@functools.lru_cache(maxsize=None) memoizes calls automatically by argument.',
            'The base cases (n < 2) must return immediately without recursing.',
        ],
    },
    {
        id: 'cc-py-03-05',
        lessonId: 'les-py-03-05',
        title: 'Breadth-First Search',
        prompt:
            'Given a graph as an adjacency dict `{node: [neighbors]}`, write `bfs(graph, start)` returning nodes in the order they are first visited.',
        starterCode:
            'from collections import deque\n\ndef bfs(graph, start):\n    # TODO\n    pass\n',
        solutionCode:
            'from collections import deque\n\ndef bfs(graph, start):\n    visited = {start}\n    order = []\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        order.append(node)\n        for neighbor in graph.get(node, []):\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)\n    return order\n',
        testCases: [
            {input: 'bfs({"a":["b","c"],"b":["d"],"c":[],"d":[]}, "a")', expectedOutput: "['a', 'b', 'c', 'd']"},
        ],
        hints: [
            'Use collections.deque for an efficient FIFO queue.',
            'Mark nodes as visited when you enqueue them, not when you dequeue them, to avoid duplicate enqueues.',
        ],
    },
    {
        id: 'cc-py-03-06',
        lessonId: 'les-py-03-06',
        title: 'Chunked Generator',
        prompt:
            'Write a generator `chunked(iterable, size)` that yields successive lists of length `size` from iterable (the last chunk may be shorter).',
        starterCode:
            'def chunked(iterable, size):\n    # TODO\n    pass\n',
        solutionCode:
            'def chunked(iterable, size):\n    chunk = []\n    for item in iterable:\n        chunk.append(item)\n        if len(chunk) == size:\n            yield chunk\n            chunk = []\n    if chunk:\n        yield chunk\n',
        testCases: [
            {input: 'list(chunked(range(7), 3))', expectedOutput: '[[0, 1, 2], [3, 4, 5], [6]]'},
        ],
        hints: [
            'Accumulate items into a temporary list and yield it once it reaches "size".',
            "Don't forget to yield the final partial chunk after the loop ends.",
        ],
    },
    {
        id: 'cc-py-04-01',
        lessonId: 'les-py-04-01',
        title: 'Thread-Safe Counter',
        prompt:
            'Implement a `Counter` class with an `increment()` method that is safe to call from multiple threads concurrently, using a threading.Lock.',
        starterCode:
            'import threading\n\nclass Counter:\n    def __init__(self):\n        self.value = 0\n        self.lock = threading.Lock()\n\n    def increment(self):\n        # TODO\n        pass\n',
        solutionCode:
            'import threading\n\nclass Counter:\n    def __init__(self):\n        self.value = 0\n        self.lock = threading.Lock()\n\n    def increment(self):\n        with self.lock:\n            self.value += 1\n',
        testCases: [
            {input: 'c = Counter(); [c.increment() for _ in range(1000)]; c.value', expectedOutput: '1000'},
        ],
        hints: [
            'Wrap the read-modify-write of self.value in "with self.lock:".',
            'Without the lock, concurrent increments can race and lose updates.',
        ],
    },
    {
        id: 'cc-py-04-02',
        lessonId: 'les-py-04-02',
        title: 'Your First Coroutine',
        prompt:
            'Write an async function `fetch_value(delay, value)` that awaits asyncio.sleep(delay) then returns value. Then write `main()` that awaits it and returns the result.',
        starterCode:
            'import asyncio\n\nasync def fetch_value(delay, value):\n    # TODO\n    pass\n\nasync def main():\n    # TODO\n    pass\n',
        solutionCode:
            'import asyncio\n\nasync def fetch_value(delay, value):\n    await asyncio.sleep(delay)\n    return value\n\nasync def main():\n    return await fetch_value(0.1, "done")\n',
        testCases: [
            {input: 'asyncio.run(main())', expectedOutput: '"done"'},
        ],
        hints: [
            'await asyncio.sleep(delay) simulates a non-blocking wait.',
            'main() itself must be a coroutine so it can await fetch_value.',
        ],
    },
    {
        id: 'cc-py-04-03',
        lessonId: 'les-py-04-03',
        title: 'Concurrent Fetches with gather',
        prompt:
            'Write `fetch_all(delays)` that concurrently awaits fetch_value(d, d) for each d in delays (reusing fetch_value from the previous lesson) and returns the list of results, running concurrently rather than sequentially.',
        starterCode:
            'import asyncio\n\nasync def fetch_value(delay, value):\n    await asyncio.sleep(delay)\n    return value\n\nasync def fetch_all(delays):\n    # TODO\n    pass\n',
        solutionCode:
            'import asyncio\n\nasync def fetch_value(delay, value):\n    await asyncio.sleep(delay)\n    return value\n\nasync def fetch_all(delays):\n    return await asyncio.gather(*(fetch_value(d, d) for d in delays))\n',
        testCases: [
            {input: 'asyncio.run(fetch_all([0.1, 0.2, 0.1]))', expectedOutput: '[0.1, 0.2, 0.1]'},
        ],
        hints: [
            'asyncio.gather accepts multiple awaitables and runs them concurrently.',
            'A generator expression of coroutine calls can be unpacked into gather with *.',
        ],
    },
    {
        id: 'cc-py-04-04',
        lessonId: 'les-py-04-04',
        title: 'Parallel Map with ProcessPoolExecutor',
        prompt:
            'Write `parallel_squares(numbers)` that computes the square of each number in parallel using concurrent.futures.ProcessPoolExecutor, returning results in the original order.',
        starterCode:
            'from concurrent.futures import ProcessPoolExecutor\n\ndef square(n):\n    return n * n\n\ndef parallel_squares(numbers):\n    # TODO\n    pass\n',
        solutionCode:
            'from concurrent.futures import ProcessPoolExecutor\n\ndef square(n):\n    return n * n\n\ndef parallel_squares(numbers):\n    with ProcessPoolExecutor() as executor:\n        return list(executor.map(square, numbers))\n',
        testCases: [
            {input: 'parallel_squares([1, 2, 3, 4])', expectedOutput: '[1, 4, 9, 16]'},
        ],
        hints: [
            'executor.map preserves input order in its results, unlike submit() with as_completed().',
            'Use a "with" block so the pool is properly shut down after use.',
        ],
    },
    {
        id: 'cc-py-04-05',
        lessonId: 'les-py-04-05',
        title: 'Minimal Async Endpoint',
        prompt:
            'Write an async handler `get_status(request)` for a hypothetical ASGI framework that returns a JSON-serializable dict {"status": "ok"} without any blocking calls.',
        starterCode:
            'async def get_status(request):\n    # TODO\n    pass\n',
        solutionCode:
            'async def get_status(request):\n    return {"status": "ok"}\n',
        testCases: [
            {input: 'asyncio.run(get_status(None))', expectedOutput: "{'status': 'ok'}"},
        ],
        hints: [
            'A simple JSON-serializable async handler just needs to be declared async and return the dict.',
            'Avoid any synchronous, blocking work inside an async handler.',
        ],
    },
    {
        id: 'cc-py-04-06',
        lessonId: 'les-py-04-06',
        title: 'Testing an Async Function',
        prompt:
            'Using pytest-asyncio conventions, write a test `test_fetch_value` that asserts `await fetch_value(0.01, "x") == "x"`.',
        starterCode:
            'import pytest\nimport asyncio\n\nasync def fetch_value(delay, value):\n    await asyncio.sleep(delay)\n    return value\n\n# TODO: write test_fetch_value\n',
        solutionCode:
            'import pytest\nimport asyncio\n\nasync def fetch_value(delay, value):\n    await asyncio.sleep(delay)\n    return value\n\n@pytest.mark.asyncio\nasync def test_fetch_value():\n    result = await fetch_value(0.01, "x")\n    assert result == "x"\n',
        testCases: [
            {input: 'pytest test_fetch_value', expectedOutput: 'PASSED'},
        ],
        hints: [
            'Mark async test functions with @pytest.mark.asyncio.',
            'The test function itself must be declared async def to use await.',
        ],
    },
];
