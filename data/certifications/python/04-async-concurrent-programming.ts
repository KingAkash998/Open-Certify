import type { Module } from "@/types/learning";

export const pythonModule04: Module = {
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
};
