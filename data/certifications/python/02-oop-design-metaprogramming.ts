import type { Module } from "@/types/learning";

export const pythonModule02: Module = {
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
};
