"use client";

import { useSyncExternalStore } from "react";

/* ------------------------------------------------------------------
   lib/progress.ts  -  lesson progress for the whole platform

   One small store that every page can use:
   - the module page shows ticks, a progress ring and "continue"
   - the lesson page has a "Mark as complete" button
   - the dashboard shows totals, a streak and "continue where you left off"

   WHERE IT IS SAVED: in the visitor's own browser (localStorage), under the
   key "oc-progress-v1". That means:
   - it works with no login and no database
   - it is saved per browser/device, so another device starts empty
   - it stays in sync between open tabs

   When you add accounts and a database later, only this file needs to
   change: keep the same function names and save to your server instead.
------------------------------------------------------------------- */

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
}

const EMPTY: ProgressState = { completed: {}, last: null };

let cache: ProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

/* ------------------------------ storage ------------------------------ */
function readStorage(): ProgressState {
    try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (!raw) return EMPTY;
        const parsed = JSON.parse(raw);
        return {
            completed:
                parsed && typeof parsed.completed === "object" && parsed.completed ? parsed.completed : {},
            last: parsed?.last ?? null,
        };
    } catch {
        return EMPTY; // blocked storage or broken data: start clean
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
        if (event.key === PROGRESS_KEY || event.key === null) {
            cache = readStorage();
            emit();
        }
    });
}

function save(next: ProgressState) {
    cache = next;
    try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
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

/* ------------------------------ keys ------------------------------ */
export const lessonKey = (certSlug: string, moduleSlug: string, lessonSlug: string) =>
    `${certSlug}/${moduleSlug}/${lessonSlug}`;

export const exerciseKey = (certSlug: string, moduleSlug: string, lessonSlug: string, exerciseId: string) =>
    `${certSlug}/${moduleSlug}/${lessonSlug}/ex/${exerciseId}`;

/* ------------------------------ actions ------------------------------ */
export function markComplete(key: string) {
    ensureLoaded();
    if (key in cache.completed) return; // keep the original completion date
    save({ ...cache, completed: { ...cache.completed, [key]: new Date().toISOString() } });
}

export function markIncomplete(key: string) {
    ensureLoaded();
    if (!(key in cache.completed)) return;
    const completed = { ...cache.completed };
    delete completed[key];
    save({ ...cache, completed });
}

export function toggleComplete(key: string) {
    ensureLoaded();
    if (key in cache.completed) markIncomplete(key);
    else markComplete(key);
}

/** remove progress for everything that starts with a prefix, e.g. "python/core-python/" */
export function clearPrefix(prefix: string) {
    ensureLoaded();
    const completed: Record<string, string> = {};
    for (const [key, date] of Object.entries(cache.completed)) {
        if (!key.startsWith(prefix)) completed[key] = date;
    }
    save({ ...cache, completed });
}

export function resetAllProgress() {
    ensureLoaded();
    save(EMPTY);
}

/** remembers the lesson a learner opened last (for "continue where you left off") */
export function setLastVisited(cert: string, module: string, lesson: string) {
    ensureLoaded();
    const last = cache.last;
    if (last && last.cert === cert && last.module === module && last.lesson === lesson) return;
    save({ ...cache, last: { cert, module, lesson, at: new Date().toISOString() } });
}

/* ------------------------------ hooks ------------------------------ */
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
        ready,
        completed: state.completed,
        last: state.last,
        isComplete: (key: string) => key in state.completed,
    };
}

/* ------------------------------ helpers (for the dashboard too) ------------------------------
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
export function nextLesson(cert: CertLike, completed: Record<string, string>) {
    for (const mod of cert.modules) {
        for (const lesson of mod.lessons) {
            if (!(lessonKey(cert.slug, mod.slug, lesson.slug) in completed)) {
                return { module: mod, lesson };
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