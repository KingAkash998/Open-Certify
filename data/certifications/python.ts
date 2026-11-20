export interface Formula {
    name: string;
    expression: string;
    explanation: string;
}

export interface CodeExample {
    language: 'python' | 'text' | 'bash';
    title: string;
    code: string;
    expectedOutput?: string;
    explanation: string;
    notes?: string[];
}

export interface Example {
    title: string;
    problem?: string;
    solution?: string;
    explanation: string;
}

export interface TheorySection {
    id: string;
    title: string;
    content: string;
    keyPoints?: string[];
    formulas?: Formula[];
    codeExamples?: CodeExample[];
    examples?: Example[];
    notes?: string[];
}

export interface LessonQuizQuestion {
    id: string;
    question: string;
    type:
        | 'multiple-choice'
        | 'short-answer'
        | 'coding'
        | 'calculation'
        | 'code-output'
        | 'debugging';
    options?: string[];
    answer: string;
    explanation: string;
}

export interface CodingExercise {
    id: string;
    title: string;
    problem: string;
    requirements: string[];
    starterCode?: string;
    expectedBehavior: string;
    hints?: string[];
    solution: string;
    explanation: string;
}

export interface CommonMistake {
    title: string;
    mistake: string;
    whyItHappens: string;
    correctApproach: string;
    example?: string;
}

export interface Lesson {
    id: string;
    slug: string;
    title: string;
    durationMinutes: number;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    objectives: string[];

    // --- Enriched educational content (optional; added without disturbing the
    // original required fields above) ---
    overview?: string;
    prerequisites?: string[];
    theory?: TheorySection[];
    keyTakeaways?: string[];
    quizQuestions?: LessonQuizQuestion[];
    codingExercises?: CodingExercise[];
    commonMistakes?: CommonMistake[];
    furtherLearning?: string[];
}

export interface Module {
    id: string;
    slug: string;
    certificationId: string;
    title: string;
    description: string;
    order: number;
    labsCount: number;
    projectsCount: number;
    lessons: Lesson[];
}

export interface Certification {
    id: string;
    slug: string;
    title: string;
    shortDescription: string;
    fullDescription: string;
    category: 'Python';
    estimatedHours: number;
    totalModules: number;
    status: 'available';
    iconName: 'code';
    modules: Module[];
}

// ---------------------------------------------------------------------------
// Exercise schema (unchanged from the original — kept for backward
// compatibility with anything already consuming these arrays)
// ---------------------------------------------------------------------------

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

// ---------------------------------------------------------------------------
// Certification: Python
// ---------------------------------------------------------------------------

export const Python_Certification: Certification = {
    id: 'cert-python',
    slug: 'python',
    title: 'Python Certification',
    shortDescription:
        'Master modern Python 3.12+ — from the object model and memory internals to concurrency and async services.',
    fullDescription:
        'A practical, in-depth track covering core language fundamentals, object-oriented design and metaprogramming, advanced data structures and algorithms, and asynchronous and concurrent programming. Built for engineers who want to understand Python at the level of the interpreter, not just the syntax — every module pairs conceptual depth with runnable exercises, coding challenges, and mastery checks.',
    category: 'Python',
    estimatedHours: 32,
    totalModules: 4,
    status: 'available',
    iconName: 'code',
    modules: [
        // -----------------------------------------------------------------
        // Module 1 — FULLY ENRICHED
        // -----------------------------------------------------------------
        {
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
        },

        // -----------------------------------------------------------------
        // Module 2 — pending enrichment (metadata preserved exactly as-is)
        // -----------------------------------------------------------------
        {
            id: 'mod-py-02',
            slug: 'oop-design-metaprogramming',
            certificationId: 'cert-python',
            title: 'Object-Oriented Design & Metaprogramming',
            description:
                'Go beyond basic classes: the data model, inheritance and composition, dataclasses, descriptors, metaclasses, and decorators.',
            order: 2,
            labsCount: 3,
            projectsCount: 1,
            lessons: [
                {
                    id: 'les-py-02-01',
                    slug: 'classes-instances-data-model',
                    title: 'Classes, Instances & the Data Model',
                    durationMinutes: 50,
                    difficulty: 'Beginner',
                    objectives: [
                        'Define classes with instance and class attributes correctly',
                        'Implement dunder methods (__init__, __repr__, __eq__, __hash__) for well-behaved objects',
                        'Explain how attribute lookup falls back from instance to class to base classes',
                        'Make objects support built-in protocols (len, iteration, comparison)',
                    ],
                },
                {
                    id: 'les-py-02-02',
                    slug: 'inheritance-composition-mro',
                    title: 'Inheritance, Composition & MRO',
                    durationMinutes: 55,
                    difficulty: 'Intermediate',
                    objectives: [
                        'Choose between inheritance and composition for a given design problem',
                        'Trace the Method Resolution Order (C3 linearization) in multiple inheritance',
                        'Use super() correctly in single and multiple inheritance hierarchies',
                        'Apply mixins to share behavior without deep inheritance chains',
                    ],
                },
                {
                    id: 'les-py-02-03',
                    slug: 'dataclasses-slots-immutability',
                    title: 'Dataclasses, Slots & Immutability',
                    durationMinutes: 45,
                    difficulty: 'Intermediate',
                    objectives: [
                        'Replace boilerplate classes with @dataclass and understand generated methods',
                        'Use frozen=True and __slots__ to build immutable, memory-efficient objects',
                        'Apply field() for defaults, default_factory, and metadata',
                        'Compare dataclasses, NamedTuple, and TypedDict for different use cases',
                    ],
                },
                {
                    id: 'les-py-02-04',
                    slug: 'descriptors-and-properties',
                    title: 'Descriptors & Properties',
                    durationMinutes: 50,
                    difficulty: 'Advanced',
                    objectives: [
                        'Explain the descriptor protocol (__get__, __set__, __set_name__)',
                        'Build validating attributes with the property decorator',
                        'Implement a reusable non-data and data descriptor from scratch',
                        'Recognize where Python\u2019s own machinery (e.g. functions, staticmethod) relies on descriptors',
                    ],
                },
                {
                    id: 'les-py-02-05',
                    slug: 'metaclasses-class-creation',
                    title: 'Metaclasses & Class Creation',
                    durationMinutes: 55,
                    difficulty: 'Advanced',
                    objectives: [
                        'Explain that classes are themselves instances of type',
                        'Write a custom metaclass to enforce constraints at class-creation time',
                        'Use __init_subclass__ as a lighter-weight alternative to metaclasses',
                        'Identify when metaprogramming adds clarity versus unnecessary complexity',
                    ],
                },
                {
                    id: 'les-py-02-06',
                    slug: 'decorators-functions-classes-patterns',
                    title: 'Decorators: Functions, Classes & Design Patterns',
                    durationMinutes: 50,
                    difficulty: 'Advanced',
                    objectives: [
                        'Write function decorators that preserve metadata with functools.wraps',
                        'Build parameterized decorators and stack multiple decorators correctly',
                        'Apply class decorators for registration and validation patterns',
                        'Implement classic design patterns (singleton, observer, strategy) idiomatically in Python',
                    ],
                },
            ],
        },

        // -----------------------------------------------------------------
        // Module 3 — pending enrichment (metadata preserved exactly as-is)
        // -----------------------------------------------------------------
        {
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
        },

        // -----------------------------------------------------------------
        // Module 4 — pending enrichment (metadata preserved exactly as-is)
        // -----------------------------------------------------------------
        {
            id: 'mod-py-04',
            slug: 'async-concurrent-programming',
            certificationId: 'cert-python',
            title: 'Asynchronous & Concurrent Programming',
            description:
                'Understand the GIL, threads, processes, and asyncio deeply enough to choose the right concurrency model and build real async services.',
            order: 4,
            labsCount: 4,
            projectsCount: 1,
            lessons: [
                {
                    id: 'les-py-04-01',
                    slug: 'concurrency-models-threads-processes-gil',
                    title: 'Concurrency Models: Threads, Processes & the GIL',
                    durationMinutes: 50,
                    difficulty: 'Intermediate',
                    objectives: [
                        'Explain what the Global Interpreter Lock does and does not restrict',
                        'Distinguish CPU-bound from I/O-bound workloads and pick threads vs processes accordingly',
                        'Use threading.Thread and Lock to avoid race conditions',
                        'Describe how Python 3.13+\u2019s optional free-threaded build changes these tradeoffs',
                    ],
                },
                {
                    id: 'les-py-04-02',
                    slug: 'asyncio-fundamentals-event-loop-coroutines',
                    title: 'Asyncio Fundamentals: Event Loop & Coroutines',
                    durationMinutes: 55,
                    difficulty: 'Advanced',
                    objectives: [
                        'Explain the event loop\u2019s single-threaded cooperative scheduling model',
                        'Write and await coroutines with async def / await',
                        'Distinguish blocking calls from awaitable calls and why mixing them breaks concurrency',
                        'Trace program execution order across multiple concurrently scheduled coroutines',
                    ],
                },
                {
                    id: 'les-py-04-03',
                    slug: 'async-patterns-tasks-gather-context-managers',
                    title: 'Async Patterns: Tasks, Gather & Async Context Managers',
                    durationMinutes: 55,
                    difficulty: 'Advanced',
                    objectives: [
                        'Schedule concurrent work with asyncio.create_task and asyncio.gather',
                        'Handle timeouts and cancellation cleanly with asyncio.timeout and try/except',
                        'Implement async context managers and async iterators (__aenter__, __aiter__)',
                        'Use asyncio.Queue to coordinate producer/consumer coroutines',
                    ],
                },
                {
                    id: 'les-py-04-04',
                    slug: 'multiprocessing-parallelism-cpu-bound',
                    title: 'Multiprocessing & Parallelism for CPU-bound Work',
                    durationMinutes: 55,
                    difficulty: 'Advanced',
                    objectives: [
                        'Use multiprocessing.Pool and ProcessPoolExecutor to parallelize CPU-bound work',
                        'Explain the cost of process creation and inter-process data serialization',
                        'Share state safely between processes with Value, Array, and Manager',
                        'Choose between concurrent.futures ThreadPoolExecutor and ProcessPoolExecutor',
                    ],
                },
                {
                    id: 'les-py-04-05',
                    slug: 'building-async-web-services-clients',
                    title: 'Building Async Web Services & Clients',
                    durationMinutes: 60,
                    difficulty: 'Advanced',
                    objectives: [
                        'Build a minimal async HTTP service with an ASGI-based framework',
                        'Make concurrent outbound requests with an async HTTP client',
                        'Apply connection pooling and rate limiting in async client code',
                        'Design graceful startup and shutdown for long-running async services',
                    ],
                },
                {
                    id: 'les-py-04-06',
                    slug: 'testing-debugging-profiling-concurrent-code',
                    title: 'Testing, Debugging & Profiling Concurrent Code',
                    durationMinutes: 50,
                    difficulty: 'Advanced',
                    objectives: [
                        'Write async tests with pytest-asyncio, including fixtures for event loops',
                        'Debug deadlocks and race conditions using logging and asyncio debug mode',
                        'Profile async code and identify blocking calls stalling the event loop',
                        'Apply structured concurrency principles to keep async codebases maintainable',
                    ],
                },
            ],
        },
    ],
};

// ---------------------------------------------------------------------------
// Practice Questions (MCQs) — 2 per lesson, 48 total
// (Preserved exactly as in the original dataset — unchanged.)
// ---------------------------------------------------------------------------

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
