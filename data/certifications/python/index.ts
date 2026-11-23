import type { Certification } from "@/types/learning";
import { pythonModule01 } from "./01-core-fundamentals-memory-model";
import { pythonModule02 } from "./02-oop-design-metaprogramming";
import { pythonModule03 } from "./03-advanced-data-structures-algorithms";
import { pythonModule04 } from "./04-async-concurrent-programming";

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
    modules: [pythonModule01, pythonModule02, pythonModule03, pythonModule04],
};
