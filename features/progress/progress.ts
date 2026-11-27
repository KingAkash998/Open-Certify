"use client";

import { useSyncExternalStore } from "react";

/*
   features/progress/progress.ts: lesson progress for the whole platform

   One small store that every page can use: the module page shows ticks and a progress
   ring, the lesson pages complete themselves when the quiz or lab is passed, and the
   dashboard shows totals, a streak and "continue where you left off".

   WHERE IT IS SAVED
   - Signed out: in the visitor's own browser (localStorage), under "oc-progress-v1".
   - Signed in: on the server, under the account. The server is the source of truth, so
     a lesson with questions can only be completed by passing its quiz.
*/
export const PROGRESS_KEY = "oc-progress-v1";

export interface LastVisited {
    cert: string;
    module: string;
    lesson: string;
    at: string; // ISO date
}

export interface ProgressState {
    /** lesson key -> ISO date when it was completed */
    completed: Record<string, string>;
    last: LastVisited | null;
    /** false until we know whether the visitor is signed in */
    checked: boolean;
}

const EMPTY: ProgressState = { completed: {}, last: null, checked: false };

let cache: ProgressState = EMPTY;
let loaded = false;
let serverMode = false;
let serverRequested = false;
const listeners = new Set<() => void>();

/* Storage section starts here */
function readStorage(): ProgressState {
    try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (!raw) return EMPTY;
        const parsed = JSON.parse(raw);
        return {
            completed:
                parsed && typeof parsed.completed === "object" && parsed.completed ? parsed.completed : {},
            last: parsed?.last ?? null,
            checked: cache.checked,
        };
    } catch {
        return EMPTY; // blocked storage or broken data: start clean
    }
}

function readStoredOnly(): { completed: Record<string, string>; last: LastVisited | null } {
    try {
        const parsed = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? "{}");
        return { completed: parsed.completed ?? {}, last: parsed.last ?? null };
    } catch {
        return { completed: {}, last: null };
    }
}

function emit() {
    listeners.forEach((listener) => listener());
}

function ensureLoaded() {
    if (loaded || typeof window === "undefined") return;
    loaded = true;
    cache = readStorage();
    // another tab changed the progress
    window.addEventListener("storage", (event) => {
        if ((event.key === PROGRESS_KEY || event.key === null) && !serverMode) {
            cache = readStorage();
            emit();
        }
    });
    void checkServer();
}

/* Server section starts here */
function applyServer(completed: Record<string, string>) {
    cache = { ...cache, completed, checked: true };
    emit();
}

// Asks the server for the signed-in learner's progress. When nobody is signed in, the browser copy is used.
async function checkServer() {
    if (serverRequested) return;
    serverRequested = true;

    try {
        const response = await fetch("/api/progress", { cache: "no-store" });
        if (response.ok) {
            const data = await response.json();
            serverMode = true;
            applyServer(data.completed ?? {});
            return;
        }
    } catch {
        /* offline: fall back to the browser copy */
    }

    cache = { ...cache, checked: true };
    emit();
}

// Tells the server a lab passed or a lesson was read, and keeps whatever the server really saved
async function claimOnServer(key: string) {
    try {
        const response = await fetch("/api/progress/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ key }),
        });
        if (response.ok) {
            const data = await response.json();
            applyServer(data.completed ?? {});
            return;
        }
    } catch {
        /* the next page load shows the saved state */
    }
    serverRequested = false;
    void checkServer();
}

function save(next: ProgressState) {
    cache = next;
    try {
        // Signed in: only the "last visited" lesson is kept in the browser, and any old signed-out progress is left alone
        const stored = serverMode ? { ...readStoredOnly(), last: next.last } : { completed: next.completed, last: next.last };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(stored));
    } catch {
        /* storage full or blocked: progress still works until the page closes */
    }
    emit();
}

function subscribe(listener: () => void) {
    ensureLoaded();
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

const getSnapshot = () => {
    ensureLoaded();
    return cache;
};
const getServerSnapshot = () => EMPTY;

/* Keys section starts here */
export const lessonKey = (certSlug: string, moduleSlug: string, lessonSlug: string) =>
    `${certSlug}/${moduleSlug}/${lessonSlug}`;

export const exerciseKey = (certSlug: string, moduleSlug: string, lessonSlug: string, exerciseId: string) =>
    `${certSlug}/${moduleSlug}/${lessonSlug}/ex/${exerciseId}`;

/* Actions section starts here */
// There is no way to un-complete or tick a lesson by hand. Lessons and labs call this after the
// quiz or the tests passed, and for a signed-in learner the server decides what is really saved.
export function markComplete(key: string) {
    ensureLoaded();
    if (key in cache.completed) return; // keep the original completion date

    const completed = { ...cache.completed, [key]: new Date().toISOString() };
    if (serverMode) {
        applyServer(completed);
        void claimOnServer(key);
        return;
    }
    save({ ...cache, completed });
}

export async function resetAllProgress() {
    ensureLoaded();
    if (serverMode) {
        try {
            await fetch("/api/progress", { method: "DELETE" });
        } catch {
            /* nothing to do: the next page load shows the saved state */
        }
        applyServer({});
        return;
    }
    save({ ...EMPTY, checked: true });
}

/** remembers the lesson a learner opened last (for "continue where you left off") */
export function setLastVisited(cert: string, module: string, lesson: string) {
    ensureLoaded();
    const last = cache.last;
    if (last && last.cert === cert && last.module === module && last.lesson === lesson) return;
    save({ ...cache, last: { cert, module, lesson, at: new Date().toISOString() } });
}

/* Hooks section starts here */
/** true only in the browser after the page has loaded (avoids a flash of "0%") */
export function useReady(): boolean {
    return useSyncExternalStore(
        () => () => {},
        () => true,
        () => false
    );
}

export function useProgress() {
    const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
    const ready = useReady();
    return {
        ready: ready && state.checked,
        completed: state.completed,
        last: state.last,
        isComplete: (key: string) => key in state.completed,
    };
}

/* helpers (for the dashboard too)
   These only need the shape { slug, modules: [{ slug, lessons: [{ slug }] }] },
   so they work directly with the objects from your @/data file. */
interface ModuleLike {
    slug: string;
    lessons: { slug: string }[];
}
interface CertLike {
    slug: string;
    modules: ModuleLike[];
}

export interface Counts {
    total: number;
    done: number;
    percent: number;
    complete: boolean;
}

function toCounts(total: number, done: number): Counts {
    return {
        total,
        done,
        percent: total ? Math.round((done / total) * 100) : 0,
        complete: total > 0 && done === total,
    };
}

export function moduleProgress(
    certSlug: string,
    mod: ModuleLike,
    completed: Record<string, string>
): Counts {
    const done = mod.lessons.filter((l) => lessonKey(certSlug, mod.slug, l.slug) in completed).length;
    return toCounts(mod.lessons.length, done);
}

export function certProgress(cert: CertLike, completed: Record<string, string>): Counts {
    let total = 0;
    let done = 0;
    for (const mod of cert.modules) {
        const p = moduleProgress(cert.slug, mod, completed);
        total += p.total;
        done += p.done;
    }
    return toCounts(total, done);
}

/** the first lesson that is not completed yet, or null when everything is done */
export function nextLesson<M extends ModuleLike>(
    cert: { slug: string; modules: M[] },
    completed: Record<string, string>
): { module: M; lesson: M["lessons"][number] } | null {
    for (const mod of cert.modules) {
        for (const lesson of mod.lessons) {
            if (!(lessonKey(cert.slug, mod.slug, lesson.slug) in completed)) {
                return { module: mod, lesson: lesson as M["lessons"][number] };
            }
        }
    }
    return null;
}

/** how many days in a row (counting today, or yesterday if nothing today) the learner finished a lesson */
export function computeStreak(completed: Record<string, string>): number {
    const dayOf = (d: Date) =>
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const days = new Set(Object.values(completed).map((iso) => dayOf(new Date(iso))));
    if (days.size === 0) return 0;

    const cursor = new Date();
    if (!days.has(dayOf(cursor))) cursor.setDate(cursor.getDate() - 1);

    let streak = 0;
    while (days.has(dayOf(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }
    return streak;
}