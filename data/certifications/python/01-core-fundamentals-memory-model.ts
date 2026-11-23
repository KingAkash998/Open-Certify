import type { Module } from "@/types/learning";

export const pythonModule01: Module = {
    id: 'mod-py-01',
    slug: 'core-fundamentals-memory-model',
    certificationId: 'cert-python',
    title: 'Core Python Fundamentals & Memory Model',
    description:
        'Build a precise mental model of how Python actually runs: objects, references, scope, control flow, error handling, and the import system.',
    order: 1,
    labsCount: 3,
    projectsCount: 1,
    lessons: [
        {
            id: 'les-py-01-01',
            slug: 'variables-types-object-model',
            title: 'Variables, Types & the Object Model',
            durationMinutes: 45,
            difficulty: 'Beginner',
            objectives: [
                'Explain that Python variables are names bound to objects, not containers holding values',
                'Distinguish mutable and immutable built-in types and predict aliasing behavior',
                'Use id(), type(), and is vs == correctly',
                'Read a variable assignment in terms of reference binding rather than copying',
            ],
            overview:
                "In many languages, a variable is like a labeled box that holds a value. Python works differently. In Python, a variable is a name that points to a value stored somewhere in memory. That value is called an object. Understanding this one idea early will save you from a lot of confusing bugs later, especially when you start working with lists, dictionaries, and function arguments. This lesson builds that mental model from the ground up.",
            prerequisites: [],
            theory: [
                {
                    id: 'theory-01-01-1',
                    title: 'What a Variable Really Is',
                    content:
                        "Think of a name tag stuck onto a box, rather than the box itself. When you write `x = 5`, Python does two things: it creates an object (the integer 5) somewhere in memory, and it attaches the name `x` to that object. The name is just a label — it is not the value itself. This is why Python people often say variables are 'bound' to objects rather than 'containing' them. If you then write `y = x`, Python does not copy the number 5 into a new box called y. Instead, it attaches a second label, `y`, to the exact same object that `x` already points to. Both names now refer to the same object in memory.",
                    keyPoints: [
                        'A variable is a name, not a storage location',
                        'Assignment binds a name to an existing object; it does not copy the object',
                        'Multiple names can refer to the same object at the same time',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Two names, one object',
                            code:
                                "x = 5\ny = x\n\nprint(x)\nprint(y)\nprint(id(x))\nprint(id(y))\nprint(x is y)",
                            expectedOutput:
                                "5\n5\n<some number, e.g. 4348503600>\n<the same number>\n True",
                            explanation:
                                "id() returns a number that represents the object's identity — in CPython this happens to be its memory address, but you should just think of it as a unique fingerprint for that object. Since x and y print the same id(), they are the same object, not two separate copies. The `is` operator checks exactly this: identity, not value.",
                        },
                    ],
                },
                {
                    id: 'theory-01-01-2',
                    title: 'Everything Is an Object',
                    content:
                        "In Python, numbers, strings, lists, functions, and even classes are all objects. An object is simply a piece of data in memory that has a type (what kind of thing it is) and a value. Because everything is an object, the rules you learn here — how names bind to objects, how objects can be shared — apply consistently across the entire language. This is different from some other languages where 'primitive' values like integers behave differently from more complex data.",
                    keyPoints: [
                        'Every piece of data in Python — numbers, strings, functions, classes — is an object',
                        'Every object has a type, a value, and an identity',
                        'type(obj) tells you what kind of object something is',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Checking types',
                            code:
                                "print(type(5))\nprint(type(3.14))\nprint(type(\"hello\"))\nprint(type([1, 2, 3]))\nprint(type(print))",
                            expectedOutput:
                                "<class 'int'>\n<class 'float'>\n<class 'str'>\n<class 'list'>\n<class 'builtin_function_or_method'>",
                            explanation:
                                "type() reports the class of any object, including built-in functions like print. This is a useful habit when you are unsure what kind of value you are working with, especially while debugging.",
                        },
                    ],
                },
                {
                    id: 'theory-01-01-3',
                    title: 'Mutable vs Immutable: Why It Matters',
                    content:
                        "Some objects can be changed after they are created — these are called mutable. Lists, dictionaries, and sets are mutable: you can add, remove, or change their contents without creating a new object. Other objects, once created, can never be changed — these are called immutable. Integers, floats, strings, and tuples are immutable: any operation that looks like it 'changes' one of these actually creates a brand new object. This distinction matters enormously once two names point to the same object. If the object is mutable and you change it through one name, the change is visible through every other name pointing at that same object — because there is only ever one object, being viewed from two labels.",
                    keyPoints: [
                        'Mutable objects (list, dict, set) can be changed in place',
                        'Immutable objects (int, float, str, tuple) cannot be changed — operations create new objects',
                        'Changing a mutable object through one reference is visible through every reference to it',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Mutating a shared list',
                            code:
                                "a = [1, 2, 3]\nb = a\n\nb.append(4)\n\nprint(a)\nprint(b)\nprint(a is b)",
                            expectedOutput: "[1, 2, 3, 4]\n[1, 2, 3, 4]\nTrue",
                            explanation:
                                "b was never a copy of a — it is the same list object under a second name. Calling b.append(4) modifies that one shared object in place, so the change appears when we look through either name. This surprises many beginners the first time they see it.",
                        },
                        {
                            language: 'python',
                            title: 'Reassigning an immutable value does not mutate it',
                            code:
                                "x = 5\ny = x\n\nx = x + 1\n\nprint(x)\nprint(y)",
                            expectedOutput: "6\n5",
                            explanation:
                                "x + 1 creates a brand new integer object, 6, and rebinds the name x to point to it. The original object 5 is untouched, and y still points to it. This is why immutable objects never produce the 'surprise' behavior we saw with the list — you cannot change 5 in place, you can only make a variable point somewhere else.",
                        },
                    ],
                    notes: [
                        "A helpful rule of thumb: if you can call a method that changes the object without reassigning it (like list.append, dict.update, set.add), the type is mutable. If every 'change' requires writing x = ... again, the type is immutable.",
                    ],
                },
                {
                    id: 'theory-01-01-4',
                    title: '`is` vs `==`',
                    content:
                        "Python gives you two different comparison tools, and mixing them up is one of the most common beginner mistakes. The `==` operator asks: do these two objects have equal *values*? The `is` operator asks: are these two names pointing at the exact same *object* in memory? Two different objects can have equal values (two separate lists that both happen to contain [1, 2, 3]) while still being different objects in memory. In almost all everyday code, you want `==`. The main place `is` is used correctly is comparing against the singletons `None`, `True`, and `False`, because there is only ever one `None` object in a running Python program.",
                    keyPoints: [
                        '== compares values (calls the __eq__ method)',
                        'is compares identity (are they literally the same object?)',
                        'Always use `is None`, never `== None`, by convention',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Equal values, different objects',
                            code:
                                "list_a = [1, 2, 3]\nlist_b = [1, 2, 3]\n\nprint(list_a == list_b)\nprint(list_a is list_b)",
                            expectedOutput: "True\nFalse",
                            explanation:
                                "list_a and list_b were built separately, so they live at two different memory locations — is says False. But their contents are equal element by element, so == says True. This is the classic case where beginners expect is to behave like ==.",
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'A variable is a name bound to an object; it is not a box that stores the object directly',
                'Assignment (x = y) makes a name point to an existing object rather than copying it',
                'Mutable objects (list, dict, set) can change in place; immutable objects (int, str, tuple) cannot',
                'Because assignment shares objects, changing a mutable object through one name affects every name pointing to it',
                'Use == to compare values and is to compare identity — reserve is for cases like `is None`',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-01-1',
                    question:
                        "After running `a = [1, 2]` and `b = a`, what does `a is b` return, and why?",
                    type: 'short-answer',
                    answer:
                        'True, because b was assigned the same list object as a, not a copy of it.',
                    explanation:
                        'Assignment binds a new name to an existing object rather than duplicating it, so both names refer to the same list in memory.',
                },
                {
                    id: 'lq-01-01-2',
                    question:
                        "What will this code print?\n\nx = (1, 2, 3)\ny = (1, 2, 3)\nprint(x == y, x is y)",
                    type: 'code-output',
                    answer: 'True False',
                    explanation:
                        'The tuples have equal contents, so == is True. They were created separately, so they are different objects, and is is False.',
                },
                {
                    id: 'lq-01-01-3',
                    question:
                        'Which of the following types is immutable?',
                    type: 'multiple-choice',
                    options: ['list', 'dict', 'tuple', 'set'],
                    answer: 'tuple',
                    explanation:
                        'Tuples cannot be changed after creation — there is no method that adds or removes elements in place. Lists, dicts, and sets are all mutable.',
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-01-1',
                    title: 'Predict and Verify Aliasing',
                    problem:
                        'Write a short script that demonstrates aliasing: create a list, assign it to a second variable, mutate the list through the second variable, and print both variables to show the change is visible through both.',
                    requirements: [
                        'Create a list bound to a variable named original',
                        'Assign original to a second variable named alias',
                        'Append a new item to the list using alias',
                        'Print both variables and confirm they show the same contents',
                    ],
                    starterCode:
                        'original = [1, 2, 3]\n# TODO: create alias, mutate through it, and print both\n',
                    expectedBehavior:
                        'Both original and alias should print the same, updated list, since they refer to the same object.',
                    hints: [
                        'Remember that alias = original does not copy the list.',
                        'Use .append() to add an item in place.',
                    ],
                    solution:
                        'original = [1, 2, 3]\nalias = original\nalias.append(4)\nprint(original)\nprint(alias)\n',
                    explanation:
                        'Because alias and original point to the same list object, mutating it through alias is visible when printing original as well.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Using == when you mean is, or vice versa',
                    mistake:
                        'Comparing two lists with `is` and expecting True because their contents look the same.',
                    whyItHappens:
                        'Beginners often think of is as a stronger version of ==, when in fact they check completely different things: value equality versus object identity.',
                    correctApproach:
                        'Use == to compare values in everyday code. Reserve is for identity checks, most commonly `is None`.',
                    example:
                        '[1, 2] == [1, 2]  # True — same values\n[1, 2] is [1, 2]  # False — different objects',
                },
                {
                    title: 'Assuming assignment copies a list',
                    mistake:
                        'Writing `b = a` and expecting b to be an independent copy of list a.',
                    whyItHappens:
                        'This assumption comes naturally from languages where variables act like boxes holding values, but Python variables are names bound to shared objects.',
                    correctApproach:
                        'To get an independent copy, use `b = a.copy()` or `b = list(a)` instead of plain assignment.',
                },
            ],
            furtherLearning: [
                'Python official docs: "Data model" chapter, on objects, values, and types',
                'Python official docs: id() and the built-in functions reference',
            ],
        },
        {
            id: 'les-py-01-02',
            slug: 'memory-management-refcounting-gc',
            title: 'Memory Management, References & Garbage Collection',
            durationMinutes: 50,
            difficulty: 'Intermediate',
            objectives: [
                'Describe reference counting and how CPython frees objects',
                'Identify reference cycles and explain how the generational garbage collector reclaims them',
                'Use sys.getrefcount and gc module utilities to inspect object lifetimes',
                'Recognize common memory leak patterns (caches, closures, circular references) and how to avoid them',
            ],
            overview:
                "In the last lesson, you learned that a Python variable is a name bound to an object, and that several names can point to the same object at once. That naturally raises a question: when does an object ever get removed from memory? This lesson explains CPython's answer — reference counting — and the special backup mechanism, the garbage collector, needed for a tricky case reference counting cannot handle on its own: reference cycles.",
            prerequisites: [
                'Variables, Types & the Object Model (names, objects, mutability)',
            ],
            theory: [
                {
                    id: 'theory-01-02-1',
                    title: 'Reference Counting: The Main Mechanism',
                    content:
                        "Every object in CPython (the standard Python implementation most people use) keeps a hidden counter called its reference count. This counter tracks how many names or containers currently point to that object. Each time a new reference is created — a new variable assignment, adding the object to a list, passing it into a function — the counter goes up by one. Each time a reference goes away — a variable is reassigned, goes out of scope, or is deleted with `del` — the counter goes down by one. The moment an object's reference count reaches zero, nobody in the program can reach it anymore, so CPython immediately frees the memory it was using. This happens automatically; you never manage it by hand.",
                    keyPoints: [
                        'Every object tracks how many references point to it',
                        'The count increases when a new reference is made and decreases when one is removed',
                        'When the count hits zero, CPython frees the object immediately',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Watching a reference count change',
                            code:
                                "import sys\n\nx = [1, 2, 3]\nprint(sys.getrefcount(x))\n\ny = x\nprint(sys.getrefcount(x))\n\ndel y\nprint(sys.getrefcount(x))",
                            expectedOutput: "2\n3\n2",
                            explanation:
                                "sys.getrefcount(x) always reports one more than you might expect, because passing x into getrefcount() itself creates a temporary extra reference. Still, the pattern is clear: creating y = x increases the count by one, and del y decreases it again. This is exactly the reference-counting mechanism at work.",
                        },
                    ],
                },
                {
                    id: 'theory-01-02-2',
                    title: 'Why Reference Counting Alone Is Not Enough',
                    content:
                        "Reference counting handles the common case perfectly, but it has one blind spot: reference cycles. A reference cycle happens when two or more objects refer to each other, directly or indirectly, so that each one's reference count never drops to zero — even after your program has no other way of reaching them. Picture two nodes, A and B, where A.next points to B, and B.prev points back to A. If nothing else in the program references A or B anymore, they are unreachable garbage, but each still has a reference count of at least 1, because they are counting each other. Reference counting alone would leak this memory forever.",
                    keyPoints: [
                        'A reference cycle is a group of objects that reference each other, keeping their counts above zero',
                        'Cycles can be unreachable from the rest of the program yet never hit a zero reference count',
                        'Pure reference counting cannot detect or clean up cycles on its own',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Creating a simple reference cycle',
                            code:
                                "class Node:\n    def __init__(self):\n        self.next = None\n\na = Node()\nb = Node()\na.next = b\nb.next = a  # cycle: a -> b -> a\n\ndel a\ndel b\n# The two Node objects are now unreachable from our code,\n# but they still reference each other.",
                            explanation:
                                "After del a and del b, we no longer have any name pointing at either node directly. But a's old object still exists because b.next points to it, and vice versa. Reference counting cannot see that these two objects are unreachable garbage as a pair.",
                        },
                    ],
                },
                {
                    id: 'theory-01-02-3',
                    title: 'The Cyclic Garbage Collector',
                    content:
                        "To solve the cycle problem, CPython includes a second, separate mechanism: the generational garbage collector, available through the `gc` module. Periodically (and automatically), this collector scans certain container-like objects (things that can hold references to other objects, such as lists, dicts, and instances) looking for groups of objects that only reference each other and are unreachable from anywhere else in the program. When it finds such a cycle, it breaks the cycle and frees the memory. The collector is called 'generational' because it groups objects by age: objects that survive a collection pass are promoted to an older generation that is scanned less often, on the theory that long-lived objects are less likely to become garbage soon. This design keeps the collector's overhead low for typical programs, since most objects die young and never even reach a cycle-detection pass.",
                    keyPoints: [
                        'The gc module implements a separate, generational garbage collector for reference cycles',
                        'It only needs to examine "container" objects, not everything — simple objects like small ints cannot form cycles',
                        'It runs automatically and periodically; you rarely need to trigger it manually',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Manually inspecting and running the collector',
                            code:
                                "import gc\n\nclass Node:\n    def __init__(self):\n        self.next = None\n\na = Node()\nb = Node()\na.next = b\nb.next = a\n\ndel a\ndel b\n\ncollected = gc.collect()\nprint(f\"Objects collected: {collected}\")",
                            expectedOutput: "Objects collected: 2",
                            explanation:
                                "gc.collect() forces an immediate collection pass and returns how many previously-unreachable objects it freed. In real programs you rarely need to call this yourself — Python triggers collections automatically based on allocation thresholds — but it is useful for debugging suspected leaks.",
                        },
                    ],
                    notes: [
                        'You can disable the cyclic collector with gc.disable(), but this is rarely a good idea outside of specific performance-tuning scenarios, since it means genuine cycles will simply never be freed.',
                    ],
                },
                {
                    id: 'theory-01-02-4',
                    title: 'Common Memory Leak Patterns in Real Programs',
                    content:
                        "Even with automatic memory management, Python programs can still accumulate memory they never release, because the objects are still technically reachable — someone is still holding a reference, even if that reference is a bug. The most common patterns are: a module-level cache dictionary that keeps growing and is never pruned; a list of callback functions or event listeners that objects register into and never unregister from; and closures that capture large objects in their enclosing scope and are kept alive far longer than intended, for example by being stored in a long-lived list. None of these are 'leaks' in the C sense of losing track of memory entirely — Python always knows exactly what is reachable. The bug is holding onto reachability longer than you meant to.",
                    keyPoints: [
                        'Most Python "leaks" are unintentionally long-lived references, not lost memory',
                        'Common culprits: unbounded caches, unregistered callbacks/listeners, closures capturing large state',
                        'The fix is almost always to explicitly release or bound the reference, not to fight the garbage collector',
                    ],
                    examples: [
                        {
                            title: 'Unbounded cache',
                            problem:
                                'A module-level dict caches computed results forever, keyed by input, and is never cleared.',
                            solution:
                                'Use functools.lru_cache with a maxsize, or a bounded structure like the LRUCache built in a later lesson, so old entries are evicted.',
                            explanation:
                                'Bounding the cache size trades a small amount of recomputation for a guaranteed, predictable memory ceiling.',
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'CPython frees an object automatically the instant its reference count reaches zero',
                'Reference counting cannot free reference cycles on its own, because each object in the cycle still has a nonzero count',
                'The gc module runs a separate, generational collector specifically to find and free unreachable cycles',
                'Most real-world Python memory issues are unintentionally long-lived references (caches, listeners, closures), not failures of the garbage collector',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-02-1',
                    question:
                        'Why does an object with a reference count of zero get freed immediately, without waiting for a garbage collection pass?',
                    type: 'short-answer',
                    answer:
                        'Because reference counting itself detects the moment nothing references the object anymore, so CPython can free it right away — no scanning is needed.',
                    explanation:
                        'Reference counting is incremental and immediate; the separate cyclic garbage collector is only needed for the cases reference counting cannot resolve on its own.',
                },
                {
                    id: 'lq-01-02-2',
                    question:
                        'Two objects reference each other and nothing else references either of them. What is required to free them?',
                    type: 'multiple-choice',
                    options: [
                        'Nothing — reference counting frees them automatically once their count is nonzero',
                        'The cyclic garbage collector must detect the cycle and break it',
                        'They can never be freed',
                        'Calling del on one of them is always sufficient',
                    ],
                    answer: 'The cyclic garbage collector must detect the cycle and break it',
                    explanation:
                        'Since each object still references the other, their counts never reach zero on their own; only a cycle-aware collector can recognize the pair as unreachable garbage.',
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-02-1',
                    title: 'Detecting a Reference Cycle',
                    problem:
                        'Write a function `creates_cycle(a, b)` that sets a.next = b and b.prev = a on two simple objects with `next`/`prev` attributes, then returns True to confirm a cycle now exists conceptually.',
                    requirements: [
                        'Define a Node class with next and prev attributes initialized to None',
                        'Link the two given nodes into a cycle (a -> b and b -> a)',
                        'Return True after linking',
                    ],
                    starterCode:
                        'class Node:\n    def __init__(self):\n        self.next = None\n        self.prev = None\n\ndef creates_cycle(a, b):\n    # TODO: link a and b into a cycle and return True\n    pass\n',
                    expectedBehavior:
                        'creates_cycle(Node(), Node()) returns True, and afterwards each node references the other.',
                    hints: [
                        'A cycle just means two objects hold references back to each other.',
                        "You don't need the gc module for this — just the attribute assignments.",
                    ],
                    solution:
                        'class Node:\n    def __init__(self):\n        self.next = None\n        self.prev = None\n\ndef creates_cycle(a, b):\n    a.next = b\n    b.prev = a\n    return True\n',
                    explanation:
                        'Setting a.next = b and b.prev = a gives each object a reference to the other, which is exactly what a reference cycle looks like in memory.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Assuming Python will never leak memory',
                    mistake:
                        'Believing that because Python has garbage collection, a growing memory footprint is always a false alarm.',
                    whyItHappens:
                        'Automatic memory management prevents the classic "forgot to free this pointer" bug from other languages, but it cannot prevent a program from unintentionally keeping references alive.',
                    correctApproach:
                        'Treat unexpected memory growth as a real bug to investigate — look for caches, listener lists, or closures that outlive their intended purpose.',
                },
                {
                    title: 'Calling gc.collect() as a routine fix',
                    mistake:
                        'Sprinkling gc.collect() calls throughout code to "clean up memory" whenever usage looks high.',
                    whyItHappens:
                        'It feels like a quick fix, similar to restarting a slow computer.',
                    correctApproach:
                        'Find and fix the actual source of the unwanted reference instead; gc.collect() only helps with genuine cycles, and calling it unnecessarily just adds overhead.',
                },
            ],
            furtherLearning: [
                'Python official docs: the gc module reference',
                'CPython internals: "Garbage collection" chapter in the CPython developer guide',
            ],
        },
        {
            id: 'les-py-01-03',
            slug: 'control-flow-iteration-protocols',
            title: 'Control Flow & Iteration Protocols',
            durationMinutes: 40,
            difficulty: 'Beginner',
            objectives: [
                'Write idiomatic conditionals, loops, and comprehensions',
                'Explain the iterator protocol (__iter__, __next__) versus the iterable protocol',
                'Use enumerate, zip, and itertools primitives instead of manual index tracking',
                'Apply match-statement structural pattern matching for branching logic',
            ],
            overview:
                "You already know the basics of if statements and for loops from earlier programming exposure, or from experimenting with Python. This lesson goes one level deeper: it explains exactly what happens when you write `for item in something`, introduces the tools Python gives you to avoid manual index-counting, and covers the newer match statement for pattern-based branching.",
            prerequisites: [
                'Variables, Types & the Object Model',
            ],
            theory: [
                {
                    id: 'theory-01-03-1',
                    title: 'Conditionals and Loops, Idiomatically',
                    content:
                        "Python's if/elif/else and while/for statements work much like in other languages, but Python favors a few idioms worth adopting early. Prefer comprehensions over building up a list with a loop and .append() when the transformation is simple — they are more concise and, in most cases, faster. Prefer `for item in collection` over indexing with a manually incremented counter, since Python's for loop is designed around iterating directly over values, not indices.",
                    keyPoints: [
                        'A list comprehension replaces a simple build-up loop with one expression',
                        'Iterate over values directly rather than manually tracking an index when possible',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Loop vs comprehension',
                            code:
                                "numbers = [1, 2, 3, 4, 5]\n\nsquares_loop = []\nfor n in numbers:\n    squares_loop.append(n * n)\n\nsquares_comprehension = [n * n for n in numbers]\n\nprint(squares_loop)\nprint(squares_comprehension)",
                            expectedOutput: "[1, 4, 9, 16, 25]\n[1, 4, 9, 16, 25]",
                            explanation:
                                "Both approaches produce the same list. The comprehension states the transformation (n * n for each n in numbers) directly, without the bookkeeping of creating an empty list and calling append repeatedly.",
                        },
                    ],
                },
                {
                    id: 'theory-01-03-2',
                    title: 'The Iterable and Iterator Protocols',
                    content:
                        "When you write `for item in my_list:`, Python is following a precise, two-step protocol behind the scenes. First, Python calls `iter(my_list)`, which asks the list for an iterator — a separate object whose job is to produce items one at a time. This works because list defines a special method, `__iter__`, that returns such an iterator. An object that defines `__iter__` is called an iterable. Second, Python repeatedly calls `next()` on that iterator, which internally calls its `__next__` method, to pull out one value after another, until the iterator signals it is exhausted by raising a special `StopIteration` exception, which the for loop catches silently to end the loop. An iterator is any object that defines `__next__` (and, by convention, also `__iter__`, usually just returning itself). The distinction matters: an iterable knows how to produce an iterator; an iterator is the thing that actually remembers where it is and produces the next value.",
                    keyPoints: [
                        'Iterable: any object with __iter__, meaning it can produce an iterator',
                        'Iterator: any object with __next__, meaning it can produce the next value or signal it is done',
                        'A for loop is syntactic sugar for calling iter() once, then next() repeatedly until StopIteration',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'What a for loop does manually',
                            code:
                                "numbers = [10, 20, 30]\niterator = iter(numbers)\n\nwhile True:\n    try:\n        value = next(iterator)\n    except StopIteration:\n        break\n    print(value)",
                            expectedOutput: "10\n20\n30",
                            explanation:
                                "This is exactly what `for value in numbers:` does under the hood — get an iterator with iter(), call next() until StopIteration is raised, and stop. You would never write this manually in practice, but seeing it clarifies what the for loop is really doing.",
                        },
                        {
                            language: 'python',
                            title: 'A custom iterator with __iter__ and __next__',
                            code:
                                "class CountUpTo:\n    def __init__(self, limit):\n        self.limit = limit\n        self.current = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.current >= self.limit:\n            raise StopIteration\n        self.current += 1\n        return self.current\n\nfor n in CountUpTo(3):\n    print(n)",
                            expectedOutput: "1\n2\n3",
                            explanation:
                                "CountUpTo is both an iterable (it has __iter__) and an iterator (it has __next__). Its __next__ method returns the next value each time it is called and raises StopIteration once the limit is reached, which is exactly what a for loop needs to stop cleanly.",
                        },
                    ],
                },
                {
                    id: 'theory-01-03-3',
                    title: 'enumerate, zip, and itertools',
                    content:
                        "Manually tracking an index inside a loop (`i = 0; ... i += 1`) is a sign you can usually reach for a built-in helper instead. `enumerate(iterable)` pairs each item with its index automatically. `zip(a, b)` walks two (or more) iterables together, pairing up corresponding items, and stops as soon as the shortest one runs out. The `itertools` module in the standard library extends this family with more advanced, memory-efficient tools for combining and slicing iterables.",
                    keyPoints: [
                        'enumerate(iterable, start=0) yields (index, item) pairs',
                        'zip(a, b, ...) pairs up items from multiple iterables and stops at the shortest one',
                        'itertools provides composable, lazy building blocks for iteration',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'enumerate and zip together',
                            code:
                                "names = [\"Ada\", \"Grace\", \"Alan\"]\nscores = [98, 95, 91]\n\nfor i, (name, score) in enumerate(zip(names, scores), start=1):\n    print(f\"{i}. {name}: {score}\")",
                            expectedOutput: "1. Ada: 98\n2. Grace: 95\n3. Alan: 91",
                            explanation:
                                "zip(names, scores) produces pairs like (\"Ada\", 98); enumerate then adds a position number to each pair, starting at 1 instead of the default 0. This avoids ever writing `names[i]` and `scores[i]` with a manual counter.",
                        },
                    ],
                },
                {
                    id: 'theory-01-03-4',
                    title: 'Structural Pattern Matching with match',
                    content:
                        "Python 3.10 introduced the match statement, which lets you branch based on the *shape* of a value, not just a single equality check. A match statement compares a subject against a series of case patterns, similar in spirit to switch statements in other languages, but considerably more powerful — patterns can destructure sequences, check types, and bind variables all at once.",
                    keyPoints: [
                        'match compares a value against ordered case patterns and runs the first one that fits',
                        'Patterns can unpack sequences and bind names in one step',
                        'A bare `case _:` acts as the catch-all default, similar to else',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Matching on shape',
                            code:
                                "def describe(point):\n    match point:\n        case (0, 0):\n            return \"origin\"\n        case (x, 0):\n            return f\"on the x-axis at {x}\"\n        case (0, y):\n            return f\"on the y-axis at {y}\"\n        case (x, y):\n            return f\"point at ({x}, {y})\"\n        case _:\n            return \"not a point\"\n\nprint(describe((0, 0)))\nprint(describe((3, 0)))\nprint(describe((2, 5)))",
                            expectedOutput: "origin\non the x-axis at 3\npoint at (2, 5)",
                            explanation:
                                "Each case pattern is checked in order. (x, 0) matches any 2-tuple whose second element is exactly 0, binding whatever the first element is to the name x. The patterns are tried top to bottom, and the first one that matches wins.",
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'A for loop is built on two protocols: iterables provide __iter__, iterators provide __next__',
                'StopIteration is how an iterator signals it has no more values; the for loop catches it silently',
                'enumerate and zip remove the need to manually track loop indices in the common cases',
                'The match statement branches on the structure of a value, not just equality, and can bind variables while doing so',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-03-1',
                    question:
                        'What exception does an iterator raise to signal that it has no more values?',
                    type: 'short-answer',
                    answer: 'StopIteration',
                    explanation:
                        'A for loop calls next() repeatedly and stops the loop as soon as it catches a StopIteration exception from the iterator.',
                },
                {
                    id: 'lq-01-03-2',
                    question:
                        'What is printed by: `for i, ch in enumerate("ab", start=5): print(i, ch)`',
                    type: 'code-output',
                    answer: '5 a\n6 b',
                    explanation:
                        'enumerate with start=5 begins counting from 5 instead of 0, pairing each index with the corresponding character of the string.',
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-03-1',
                    title: 'Custom Range Iterator',
                    problem:
                        'Implement a class StepRange that supports iteration like `for x in StepRange(0, 10, 2)`, yielding 0, 2, 4, 6, 8.',
                    requirements: [
                        'Implement __iter__ on the class',
                        'Yield values starting at start, incrementing by step, while less than stop',
                    ],
                    starterCode:
                        'class StepRange:\n    def __init__(self, start, stop, step):\n        self.start = start\n        self.stop = stop\n        self.step = step\n\n    def __iter__(self):\n        # TODO\n        pass\n',
                    expectedBehavior:
                        'list(StepRange(0, 10, 2)) returns [0, 2, 4, 6, 8]',
                    hints: [
                        '__iter__ can itself be a generator function using yield.',
                        'Make sure the loop condition stops before reaching stop.',
                    ],
                    solution:
                        'class StepRange:\n    def __init__(self, start, stop, step):\n        self.start = start\n        self.stop = stop\n        self.step = step\n\n    def __iter__(self):\n        current = self.start\n        while current < self.stop:\n            yield current\n            current += self.step\n',
                    explanation:
                        'Using yield inside __iter__ turns the method into a generator, which automatically satisfies the iterator protocol without writing __next__ by hand.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Manually tracking an index instead of using enumerate',
                    mistake:
                        'Writing `i = 0` before a loop and `i += 1` at the end just to know the position of each item.',
                    whyItHappens:
                        'This pattern is common in languages without a built-in helper for pairing index and value.',
                    correctApproach:
                        'Use enumerate(iterable) to get (index, value) pairs directly, removing the manual counter entirely.',
                },
                {
                    title: 'Forgetting that zip stops at the shortest iterable',
                    mistake:
                        'Assuming zip(a, b) will error or pad with None if a and b have different lengths.',
                    whyItHappens:
                        'Other batching functions sometimes pad; zip instead silently truncates to the shortest input.',
                    correctApproach:
                        'If you need to catch mismatched lengths, check len(a) == len(b) explicitly, or use itertools.zip_longest if padding is desired.',
                },
            ],
            furtherLearning: [
                'Python official docs: "Iterator Types" in the standard type hierarchy reference',
                'PEP 634: Structural Pattern Matching',
            ],
        },
        {
            id: 'les-py-01-04',
            slug: 'functions-scope-closures',
            title: 'Functions, Scope & Closures',
            durationMinutes: 50,
            difficulty: 'Intermediate',
            objectives: [
                'Apply the LEGB scoping rule to trace name resolution',
                'Build closures and explain how free variables are captured by reference',
                'Use default arguments safely, avoiding the mutable-default-argument pitfall',
                'Design higher-order functions using *args, **kwargs, and functools.partial',
            ],
            overview:
                "Functions are more than reusable blocks of code in Python — they are objects, just like the lists and integers you have already seen. This lesson explains how Python decides which variable a name refers to inside a function (scope), what happens when a function remembers variables from where it was created (closures), and one of the most notorious beginner traps in the language: mutable default arguments.",
            prerequisites: [
                'Variables, Types & the Object Model',
                'Control Flow & Iteration Protocols',
            ],
            theory: [
                {
                    id: 'theory-01-04-1',
                    title: 'The LEGB Rule',
                    content:
                        "When Python encounters a name inside your code, it needs to figure out which variable you mean. It does this by checking a fixed sequence of scopes, in order, and using the first match it finds. This order is called LEGB: Local (names assigned inside the current function), Enclosing (names in any function that textually contains this one, if this is a nested function), Global (names assigned at the top level of the module), and Built-in (names Python provides automatically, like `print` or `len`). If a name is not found in any of these four scopes, Python raises a NameError.",
                    keyPoints: [
                        'Local: the current function\u2019s own variables',
                        'Enclosing: variables from an outer function that contains this one',
                        'Global: variables defined at the top level of the module',
                        'Built-in: names Python provides everywhere, like len and print',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Watching LEGB resolve a name',
                            code:
                                "value = \"global\"\n\ndef outer():\n    value = \"enclosing\"\n\n    def inner():\n        value = \"local\"\n        print(value)\n\n    inner()\n    print(value)\n\nouter()\nprint(value)",
                            expectedOutput: "local\nenclosing\nglobal",
                            explanation:
                                "Each print statement finds the name value in the closest scope it belongs to. Inside inner(), Python finds a local value before ever looking further out, so the enclosing and global values are unaffected.",
                        },
                    ],
                },
                {
                    id: 'theory-01-04-2',
                    title: 'Closures: Functions That Remember',
                    content:
                        "A closure happens when an inner function refers to a variable from its enclosing function, and that inner function is then used *after* the enclosing function has finished running. Normally you might expect the enclosing function's local variables to disappear once it returns. But if an inner function still needs one of those variables, Python keeps it alive specifically for that purpose. The variable that the inner function depends on is called a free variable, and the inner function together with the values it remembers is called a closure.",
                    keyPoints: [
                        'A closure is an inner function that remembers variables from its enclosing scope',
                        'The enclosing variable is kept alive as long as the closure that needs it exists',
                        'Closures are commonly used to build custom, configurable functions',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'A closure that remembers a multiplier',
                            code:
                                "def make_multiplier(factor):\n    def multiply(number):\n        return number * factor\n    return multiply\n\ntimes_three = make_multiplier(3)\ntimes_five = make_multiplier(5)\n\nprint(times_three(10))\nprint(times_five(10))",
                            expectedOutput: "30\n50",
                            explanation:
                                "make_multiplier(3) returns the inner function multiply, but multiply still needs access to factor, which was a local variable of make_multiplier. Python keeps factor alive inside the closure, so times_three remembers 3 and times_five independently remembers 5, even though make_multiplier already returned in both cases.",
                        },
                    ],
                },
                {
                    id: 'theory-01-04-3',
                    title: 'The Mutable Default Argument Trap',
                    content:
                        "Default argument values in a function definition are evaluated exactly once — at the moment the function is defined, not each time it is called. This is harmless for immutable defaults like `0` or `\"\"`, but it is a classic bug when the default is a mutable object like a list or dict: every call that relies on the default ends up sharing that *same* object, so changes from one call leak into the next.",
                    keyPoints: [
                        'Default values are created once, when def runs, not on every call',
                        'A mutable default (list, dict) is shared across every call that uses it',
                        'The standard fix is to use None as the default and create the real value inside the function body',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'The bug in action',
                            code:
                                "def add_item(item, bucket=[]):\n    bucket.append(item)\n    return bucket\n\nprint(add_item(\"apple\"))\nprint(add_item(\"banana\"))",
                            expectedOutput: "['apple']\n['apple', 'banana']",
                            explanation:
                                "You might expect the second call to return just ['banana'], but the same empty list object created back when add_item was defined is reused on every call, so it keeps accumulating items.",
                        },
                        {
                            language: 'python',
                            title: 'The fix: use None as a sentinel',
                            code:
                                "def add_item(item, bucket=None):\n    if bucket is None:\n        bucket = []\n    bucket.append(item)\n    return bucket\n\nprint(add_item(\"apple\"))\nprint(add_item(\"banana\"))",
                            expectedOutput: "['apple']\n['banana']",
                            explanation:
                                "Now the default value None is immutable and shared safely — it is never mutated. Each call that does not pass its own bucket creates a fresh, empty list inside the function body.",
                        },
                    ],
                },
                {
                    id: 'theory-01-04-4',
                    title: 'Flexible Arguments: *args, **kwargs, and partial',
                    content:
                        "Sometimes a function needs to accept a variable number of arguments. `*args` collects any extra positional arguments into a tuple; `**kwargs` collects any extra keyword arguments into a dict. These are the tools behind writing flexible, general-purpose functions — for example, a decorator that needs to forward whatever arguments were passed to the function it wraps. `functools.partial` goes the other direction: given a function and some arguments already filled in, it produces a new, simpler function with those arguments locked in.",
                    keyPoints: [
                        '*args captures extra positional arguments as a tuple',
                        '**kwargs captures extra keyword arguments as a dict',
                        'functools.partial pre-fills some arguments of a function, returning a new callable',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Collecting and forwarding arguments',
                            code:
                                "def describe(*args, **kwargs):\n    print(\"positional:\", args)\n    print(\"keyword:\", kwargs)\n\ndescribe(1, 2, name=\"Ada\", active=True)",
                            expectedOutput:
                                "positional: (1, 2)\nkeyword: {'name': 'Ada', 'active': True}",
                            explanation:
                                "Any positional arguments beyond what is explicitly named end up in the args tuple; any extra keyword arguments end up in the kwargs dict. This pattern is common in wrapper and decorator functions.",
                        },
                        {
                            language: 'python',
                            title: 'Pre-filling arguments with partial',
                            code:
                                "from functools import partial\n\ndef power(base, exponent):\n    return base ** exponent\n\nsquare = partial(power, exponent=2)\n\nprint(square(5))\nprint(square(9))",
                            expectedOutput: "25\n81",
                            explanation:
                                "partial(power, exponent=2) returns a new function that already has exponent fixed at 2, so calling square(5) is equivalent to power(5, exponent=2).",
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'LEGB — Local, Enclosing, Global, Built-in — is the order Python searches when resolving a name',
                'A closure is an inner function that keeps access to variables from an enclosing function that has already returned',
                'Default argument values are computed once, at definition time; never use a mutable object as a default',
                '*args and **kwargs let a function accept a flexible number of positional and keyword arguments',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-04-1',
                    question: 'In the LEGB rule, what does the "E" stand for?',
                    type: 'multiple-choice',
                    options: ['External', 'Enclosing', 'Exception', 'Evaluated'],
                    answer: 'Enclosing',
                    explanation:
                        'LEGB is Local, Enclosing, Global, Built-in — the order Python searches scopes when resolving a name.',
                },
                {
                    id: 'lq-01-04-2',
                    question:
                        'Why is `def f(bucket=[]):` considered dangerous, and how do you fix it?',
                    type: 'short-answer',
                    answer:
                        'The empty list is created once at function-definition time and shared across all calls that use the default, causing state to leak between calls. Fix it by defaulting to None and creating a new list inside the function body when bucket is None.',
                    explanation:
                        'This is one of the most common real-world Python bugs, and the None-sentinel pattern is the standard, idiomatic fix.',
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-04-1',
                    title: 'Fix the Mutable Default',
                    problem:
                        'The function below accumulates entries across calls due to a mutable default argument bug. Fix it so each call starts with a fresh list unless one is explicitly provided.',
                    requirements: [
                        'Replace the mutable default with None',
                        'Create a fresh list inside the function body only when needed',
                    ],
                    starterCode:
                        'def add_entry(entry, log=[]):\n    log.append(entry)\n    return log\n',
                    expectedBehavior:
                        'add_entry("a") followed by add_entry("b") should return ["b"] for the second call, not ["a", "b"].',
                    hints: [
                        'Use None as the sentinel default instead of a mutable object.',
                        'Create the real default inside the function body.',
                    ],
                    solution:
                        'def add_entry(entry, log=None):\n    if log is None:\n        log = []\n    log.append(entry)\n    return log\n',
                    explanation:
                        'With None as the default, each call that does not supply its own log builds a brand-new list, eliminating the shared-state bug.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Mutable default arguments',
                    mistake: 'Using `def f(x=[]):` or `def f(x={}):`.',
                    whyItHappens:
                        'Default values look like they should be recreated fresh on every call, but Python evaluates them only once, at definition time.',
                    correctApproach:
                        'Default to None and create the real mutable object inside the function body.',
                },
                {
                    title: 'Confusing enclosing scope with global scope',
                    mistake:
                        'Assuming that any name visible from an inner function must be "global".',
                    whyItHappens:
                        'Nested functions are less common early on, so the distinction between enclosing and global scope is easy to overlook.',
                    correctApproach:
                        'Remember that a variable from a directly containing function is "enclosing," and only names defined at module level are truly "global."',
                },
            ],
            furtherLearning: [
                'Python official docs: "Nested scopes" and the LEGB rule discussion in the language reference',
                'functools module documentation, especially partial and wraps',
            ],
        },
        {
            id: 'les-py-01-05',
            slug: 'error-handling-exception-design',
            title: 'Error Handling & Exception Design',
            durationMinutes: 45,
            difficulty: 'Intermediate',
            objectives: [
                'Structure try/except/else/finally blocks correctly',
                'Design a custom exception hierarchy for a library or application',
                'Use exception chaining (raise ... from ...) to preserve root causes',
                'Apply context managers and the contextlib module for reliable cleanup',
            ],
            overview:
                "Things go wrong in every real program: a file might be missing, a network call might fail, user input might be invalid. Python's answer to handling these situations cleanly is exceptions. This lesson covers how to catch and structure exception handling correctly, how to design your own exception types for a library or application, and how to guarantee cleanup code runs no matter what happens, using context managers.",
            prerequisites: [
                'Functions, Scope & Closures',
            ],
            theory: [
                {
                    id: 'theory-01-05-1',
                    title: 'try, except, else, and finally',
                    content:
                        "A try block wraps code that might raise an exception. One or more except blocks catch specific exception types and handle them. An optional else block runs only if the try block completed with no exception at all — useful for code that should run after success, but that you do not want the except block accidentally catching errors from. A finally block always runs, whether or not an exception occurred, and is the right place for cleanup that absolutely must happen, like closing a file or releasing a lock.",
                    keyPoints: [
                        'try: code that might fail',
                        'except SomeError: runs only if that specific exception type (or a subclass) was raised',
                        'else: runs only if no exception occurred in try',
                        'finally: always runs, exception or not',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'All four blocks together',
                            code:
                                "def read_number(text):\n    try:\n        value = int(text)\n    except ValueError:\n        print(\"That wasn't a valid number.\")\n        return None\n    else:\n        print(\"Parsed successfully.\")\n        return value\n    finally:\n        print(\"Done attempting to parse.\")\n\nread_number(\"42\")\nread_number(\"abc\")",
                            expectedOutput:
                                "Parsed successfully.\nDone attempting to parse.\nThat wasn't a valid number.\nDone attempting to parse.",
                            explanation:
                                "For \"42\", int() succeeds, so else runs (printing 'Parsed successfully.'), then finally always runs afterward. For \"abc\", int() raises ValueError, so except handles it, else is skipped since an exception occurred, and finally still runs at the end either way.",
                        },
                    ],
                },
                {
                    id: 'theory-01-05-2',
                    title: 'Designing a Custom Exception Hierarchy',
                    content:
                        "For anything beyond a small script, it pays to define your own exception classes rather than raising generic built-in exceptions everywhere. A common pattern is to create one base exception for your library or module, and then more specific exceptions that inherit from it. This lets calling code choose how precise it wants to be: catch the specific subtype for fine-grained handling, or catch the shared base class to handle any error from your library in one place.",
                    keyPoints: [
                        'Define a base exception class specific to your library or application',
                        'Create more specific exceptions that inherit from that base',
                        'Calling code can catch narrowly (a specific subtype) or broadly (the shared base)',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'A small exception hierarchy',
                            code:
                                "class ValidationError(Exception):\n    \"\"\"Base class for all validation errors in this module.\"\"\"\n\nclass MissingFieldError(ValidationError):\n    pass\n\nclass InvalidTypeError(ValidationError):\n    pass\n\ndef validate(data):\n    if \"name\" not in data:\n        raise MissingFieldError(\"name is required\")\n    if not isinstance(data[\"name\"], str):\n        raise InvalidTypeError(\"name must be a string\")\n    return True\n\ntry:\n    validate({})\nexcept ValidationError as e:\n    print(f\"Validation failed: {e}\")",
                            expectedOutput: "Validation failed: name is required",
                            explanation:
                                "Even though validate() raised the more specific MissingFieldError, catching the shared base class ValidationError still works, because MissingFieldError is a subclass of it. This gives callers flexibility without forcing them to know every specific error type.",
                        },
                    ],
                },
                {
                    id: 'theory-01-05-3',
                    title: 'Exception Chaining with raise ... from ...',
                    content:
                        "Sometimes you catch a low-level exception and want to raise a different, more meaningful one in its place — for example, catching a generic KeyError while parsing configuration and raising your own ConfigError instead. If you simply raise the new exception inside the except block, Python still records the original exception as the '__context__', but using `raise NewError(...) from original_error` explicitly marks the original as the '__cause__', which is displayed clearly in the traceback as 'The above exception was the direct cause of the following exception'. This makes debugging much easier, since you can see the full chain of what actually went wrong.",
                    keyPoints: [
                        'raise ... from ... explicitly links a new exception to the one that caused it',
                        'The linked exception is stored as __cause__ and shown clearly in the traceback',
                        'This preserves debugging information instead of hiding the original error',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Chaining exceptions for clarity',
                            code:
                                "class ConfigError(Exception):\n    pass\n\ndef load_setting(config, key):\n    try:\n        return config[key]\n    except KeyError as e:\n        raise ConfigError(f\"Missing required setting: {key}\") from e\n\nload_setting({}, \"timeout\")",
                            expectedOutput:
                                "Traceback shows the original KeyError, followed by:\n\"The above exception was the direct cause of the following exception:\"\nfollowed by ConfigError: Missing required setting: timeout",
                            explanation:
                                "Without 'from e', Python would still show the original KeyError due to Python's automatic implicit context tracking, but 'from e' makes the relationship explicit and intentional, which is clearer for anyone reading the traceback later.",
                        },
                    ],
                },
                {
                    id: 'theory-01-05-4',
                    title: 'Context Managers and contextlib',
                    content:
                        "A context manager guarantees that setup and cleanup code run together, even if an exception happens in between. The `with` statement is how you use one: `with open(\"file.txt\") as f:` guarantees the file is closed when the block ends, whether it ends normally or because of an exception. You can build your own context managers either by defining a class with `__enter__` and `__exit__` methods, or — often more simply — by using the `@contextlib.contextmanager` decorator on a generator function, where the code before `yield` is the setup and the code after `yield` is the cleanup.",
                    keyPoints: [
                        'with guarantees cleanup runs, even if the block raises an exception',
                        'A class-based context manager implements __enter__ and __exit__',
                        '@contextlib.contextmanager turns a generator function into a context manager, using yield to separate setup from cleanup',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'A simple context manager with contextlib',
                            code:
                                "from contextlib import contextmanager\n\n@contextmanager\ndef timer_block(label):\n    print(f\"Starting {label}\")\n    try:\n        yield\n    finally:\n        print(f\"Finished {label}\")\n\nwith timer_block(\"data load\"):\n    print(\"...doing work...\")",
                            expectedOutput:
                                "Starting data load\n...doing work...\nFinished data load",
                            explanation:
                                "Everything before yield runs when the with block starts; everything after yield (inside the finally) runs when the block ends, whether it finished normally or raised an exception. This guarantees the 'Finished' message always prints.",
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'try/except/else/finally each have a distinct role: try holds risky code, except handles specific failures, else runs only on success, finally always runs',
                'Design a base exception for your library so callers can catch broadly or narrowly as needed',
                'raise NewError(...) from original preserves the original error in the traceback for easier debugging',
                'Context managers (with statements) guarantee cleanup code runs regardless of whether an exception occurred',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-05-1',
                    question: "When does a try statement's finally block run?",
                    type: 'multiple-choice',
                    options: [
                        'Only if an exception is raised',
                        'Only if no exception is raised',
                        'Always, whether or not an exception occurred',
                        'Only if the except block matches',
                    ],
                    answer: 'Always, whether or not an exception occurred',
                    explanation:
                        'finally runs unconditionally, making it the right place for cleanup like closing files or releasing locks.',
                },
                {
                    id: 'lq-01-05-2',
                    question:
                        'What does raise NewError(...) from original_error preserve, and why is that useful?',
                    type: 'short-answer',
                    answer:
                        'It sets original_error as the new exception\'s __cause__, so the traceback shows both errors clearly, making it obvious what the root cause of the failure was.',
                    explanation:
                        'Without explicit chaining, debugging a wrapped exception can require guesswork about what the underlying failure actually was.',
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-05-1',
                    title: 'Custom Exception Hierarchy',
                    problem:
                        'Define a base exception ValidationError, and two subclasses MissingFieldError and InvalidTypeError. Write validate(data) that raises MissingFieldError if "name" is missing, or InvalidTypeError if data["name"] is not a str.',
                    requirements: [
                        'ValidationError should subclass Exception',
                        'MissingFieldError and InvalidTypeError should subclass ValidationError',
                        'validate should check for the missing field before checking the type',
                    ],
                    starterCode:
                        'class ValidationError(Exception):\n    pass\n\n# TODO: define MissingFieldError and InvalidTypeError\n\ndef validate(data):\n    # TODO\n    pass\n',
                    expectedBehavior:
                        'validate({"name": "Ada"}) returns True; validate({}) raises MissingFieldError; validate({"name": 5}) raises InvalidTypeError.',
                    hints: [
                        'Subclass Exception (or your base error) to build a hierarchy.',
                        'Check for key presence before checking the type.',
                    ],
                    solution:
                        'class ValidationError(Exception):\n    pass\n\nclass MissingFieldError(ValidationError):\n    pass\n\nclass InvalidTypeError(ValidationError):\n    pass\n\ndef validate(data):\n    if "name" not in data:\n        raise MissingFieldError("name is required")\n    if not isinstance(data["name"], str):\n        raise InvalidTypeError("name must be a string")\n    return True\n',
                    explanation:
                        'This hierarchy lets calling code catch ValidationError broadly, or MissingFieldError / InvalidTypeError specifically, depending on how precise the handling needs to be.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Catching Exception (or bare except) too broadly',
                    mistake:
                        'Writing `except Exception:` or bare `except:` around large blocks of code to silence any error.',
                    whyItHappens:
                        'It feels safer to "catch everything" so the program never crashes.',
                    correctApproach:
                        'Catch the specific exception types you actually expect and know how to handle; let unexpected errors propagate so they are visible and can be fixed.',
                },
                {
                    title: 'Losing the original error when wrapping exceptions',
                    mistake:
                        'Catching an exception and raising a new one without using `from`, hiding the real root cause.',
                    whyItHappens:
                        'It is easy to forget the chaining syntax, especially since Python still runs without it.',
                    correctApproach:
                        'Always use `raise NewError(...) from original` when translating one exception into another, so the traceback stays useful.',
                },
            ],
            furtherLearning: [
                'Python official docs: "Errors and Exceptions" tutorial chapter',
                'contextlib module documentation',
            ],
        },
        {
            id: 'les-py-01-06',
            slug: 'modules-packages-import-system',
            title: 'Modules, Packages & the Import System',
            durationMinutes: 40,
            difficulty: 'Intermediate',
            objectives: [
                'Structure a multi-file project into packages with clear public APIs',
                'Explain how sys.path and the module cache (sys.modules) affect imports',
                'Distinguish absolute vs relative imports and avoid circular import errors',
                'Use __init__.py and __all__ to control what a package exposes',
            ],
            overview:
                "As a Python project grows beyond a single file, you need a way to organize code across multiple files and folders while keeping imports predictable. This lesson explains what actually happens when Python runs an `import` statement, how to structure a project into packages, and how to avoid two of the most common headaches in larger codebases: circular imports and unclear public APIs.",
            prerequisites: [
                'Functions, Scope & Closures',
            ],
            theory: [
                {
                    id: 'theory-01-06-1',
                    title: 'Modules and the Module Cache',
                    content:
                        "A module is simply a single .py file; a package is a folder of modules (identified by containing an `__init__.py` file, though this file can be empty). When you write `import mymodule`, Python does not just read the file naively every time. It first checks `sys.modules`, a dictionary that caches every module already imported in the current run. If the module is already there, Python reuses it instantly instead of re-executing the file. If not, Python locates the file, executes it top to bottom exactly once, stores the resulting module object in `sys.modules`, and then makes it available under the name you imported. This is why importing the same module in ten different files across your project does not re-run its top-level code ten times.",
                    keyPoints: [
                        'A module is a .py file; a package is a folder of modules with an __init__.py',
                        'sys.modules caches every module already imported in the current run',
                        'A module\u2019s top-level code runs exactly once, the first time it is imported',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Confirming the cache',
                            code:
                                "import sys\nimport json\n\nprint('json' in sys.modules)\n\nimport json  # imported again — has no extra effect\nprint(sys.modules['json'] is json)",
                            expectedOutput: "True\nTrue",
                            explanation:
                                "After the first import, json is already registered in sys.modules. Importing it again just looks it up in the cache and binds the same module object to the local name — it does not re-run json's own source code.",
                        },
                    ],
                },
                {
                    id: 'theory-01-06-2',
                    title: 'sys.path: How Python Finds Modules',
                    content:
                        "When Python needs to locate a module it has not already cached, it searches a list of directory paths stored in `sys.path`, in order, and uses the first matching module it finds. This list typically includes the directory of the script being run, directories listed in the PYTHONPATH environment variable, and the standard library's installation directories. Understanding sys.path explains why an import sometimes 'mysteriously' fails or picks up the wrong file: Python is scanning a specific, ordered list of locations, not searching your whole filesystem.",
                    keyPoints: [
                        'sys.path is an ordered list of directories Python searches for modules',
                        'The first matching module found on the path wins',
                        'You can inspect and even modify sys.path at runtime, though this is usually only needed for special tooling situations',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Inspecting sys.path',
                            code:
                                "import sys\nfor path in sys.path[:3]:\n    print(path)",
                            explanation:
                                "The exact output depends on your environment, but it typically starts with the directory containing the script you ran, followed by standard library and installed-package locations.",
                        },
                    ],
                },
                {
                    id: 'theory-01-06-3',
                    title: 'Absolute vs Relative Imports, and Circular Imports',
                    content:
                        "An absolute import spells out the full path from the top-level package, like `from myapp.utils import helpers`. A relative import uses dots to mean 'relative to this module\u2019s own location', like `from . import helpers` (same package) or `from .. import config` (parent package). Absolute imports are generally preferred for clarity, especially in application code; relative imports are common inside a package's own internal modules. A circular import happens when module A imports something from module B, while module B (directly or indirectly) imports something from module A. Since each module's top-level code runs once and top to bottom, this can result in one of the modules trying to use a name from the other before that name has been defined yet, causing an ImportError.",
                    keyPoints: [
                        'Absolute imports spell out the full path from the top of the package',
                        'Relative imports use dots relative to the current module\u2019s location',
                        'Circular imports happen when two modules depend on each other and can raise ImportError',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'A circular import, and one common fix',
                            code:
                                "# a.py\nfrom b import helper  # b.py is imported first, at module load time\n\ndef use_helper():\n    return helper()\n\n# b.py\nfrom a import use_helper  # circular: a.py isn't finished loading yet\n\ndef helper():\n    return \"helper result\"",
                            explanation:
                                "If a.py is run first, Python starts loading it, hits 'from b import helper', and pauses to load b.py. But b.py immediately tries 'from a import use_helper' — and a.py has not finished defining use_helper yet, since it paused partway through. This raises an ImportError. A common fix is to move one of the imports inside the function that needs it, so it only runs after both modules have fully loaded.",
                        },
                    ],
                    notes: [
                        "Moving an import inside a function ('deferred import') is a practical workaround, but a circular dependency between two modules is often also a sign the code could be reorganized to reduce coupling.",
                    ],
                },
                {
                    id: 'theory-01-06-4',
                    title: '__init__.py and __all__',
                    content:
                        "Inside a package, `__init__.py` runs whenever the package is first imported, and is a natural place to define what the package's public interface looks like — for example, by importing key names from internal submodules so users can write `from mypackage import Thing` instead of `from mypackage.internal.thing_module import Thing`. Within any module or package, the `__all__` list controls exactly one thing: what names `from module import *` will bring in. It does not prevent explicit imports of other names; it only affects the wildcard form.",
                    keyPoints: [
                        '__init__.py runs on first import of a package and commonly re-exports the public API',
                        '__all__ controls only what "import *" exposes, nothing more',
                        'Explicit imports of "private" names still work regardless of __all__',
                    ],
                    codeExamples: [
                        {
                            language: 'python',
                            title: 'Controlling wildcard imports',
                            code:
                                "def public_fn():\n    return \"public\"\n\ndef _private_fn():\n    return \"private\"\n\n__all__ = [\"public_fn\"]",
                            explanation:
                                "With this __all__, `from mymodule import *` will bring in only public_fn. Someone could still explicitly write `from mymodule import _private_fn` and it would work — __all__ is a convention for wildcard imports, not an access control mechanism.",
                        },
                    ],
                },
            ],
            keyTakeaways: [
                'Python caches every imported module in sys.modules, so a module\u2019s top-level code only ever runs once per program run',
                'sys.path is the ordered list of directories Python searches to locate a module',
                'Circular imports happen when two modules depend on each other at import time; deferred (in-function) imports are a common workaround',
                '__init__.py commonly defines a package\u2019s public API; __all__ controls only what "import *" exposes',
            ],
            quizQuestions: [
                {
                    id: 'lq-01-06-1',
                    question: "What does Python check first when you 'import mymodule'?",
                    type: 'multiple-choice',
                    options: [
                        'sys.modules, to see if it is already imported',
                        'The internet, for a matching PyPI package',
                        'The current function\u2019s local scope',
                        'Only the current working directory',
                    ],
                    answer: 'sys.modules, to see if it is already imported',
                    explanation:
                        'Python caches imported modules in sys.modules; a repeated import reuses the cached module rather than re-executing it.',
                },
                {
                    id: 'lq-01-06-2',
                    question:
                        "What does defining __all__ = ['foo', 'bar'] in a module control?",
                    type: 'multiple-choice',
                    options: [
                        'Which names are importable at all',
                        "Which names 'from module import *' exposes",
                        'The execution order of module-level code',
                        'Which functions are private',
                    ],
                    answer: "Which names 'from module import *' exposes",
                    explanation:
                        "__all__ only affects wildcard imports; explicit imports like 'from module import _private' still work regardless.",
                },
            ],
            codingExercises: [
                {
                    id: 'ce-01-06-1',
                    title: 'Public API with __all__',
                    problem:
                        'Given module-level functions public_fn and _private_fn, write the __all__ list so that "from mymodule import *" only exposes public_fn.',
                    requirements: [
                        'Define __all__ as a list containing only the public name',
                    ],
                    starterCode:
                        'def public_fn():\n    return "public"\n\ndef _private_fn():\n    return "private"\n\n# TODO: define __all__\n',
                    expectedBehavior:
                        '"_private_fn" in __all__ is False; "public_fn" in __all__ is True.',
                    hints: [
                        '__all__ is just a list of strings naming the public symbols.',
                        "It only affects 'import *', not explicit imports.",
                    ],
                    solution:
                        'def public_fn():\n    return "public"\n\ndef _private_fn():\n    return "private"\n\n__all__ = ["public_fn"]\n',
                    explanation:
                        'Listing only "public_fn" in __all__ ensures wildcard imports of this module only bring in the intended public function.',
                },
            ],
            commonMistakes: [
                {
                    title: 'Using wildcard imports carelessly',
                    mistake:
                        'Writing `from module import *` in application code without knowing exactly what names it introduces.',
                    whyItHappens:
                        'It looks convenient, especially when copying examples from documentation.',
                    correctApproach:
                        'Import specific names explicitly (`from module import thing`), or import the module itself (`import module`) and access `module.thing` — both make where a name comes from obvious.',
                },
                {
                    title: 'Not recognizing a circular import error',
                    mistake:
                        'Seeing an ImportError mentioning a name that "should clearly be defined" and assuming the code has a typo.',
                    whyItHappens:
                        'The error message points at the missing name, not at the underlying circular dependency causing it.',
                    correctApproach:
                        'If two modules import from each other, check whether one import can be deferred inside a function, or whether shared code should move to a third module both can depend on.',
                },
            ],
            furtherLearning: [
                'Python official docs: "The import system" reference chapter',
                'Python official docs: "Modules" tutorial chapter, including packages and __init__.py',
            ],
        },
    ],
};
