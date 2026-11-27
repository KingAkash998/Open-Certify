"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SearchItem, SearchItemType } from "@/lib/search-index";
import { PageContainer } from "@/components/layout/PageContainer";
import { Badge } from "@/components/ui/Badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/Tabs";

type Filter = "all" | SearchItemType;

const FILTERS: { value: Filter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "certification", label: "Certifications" },
    { value: "module", label: "Modules" },
    { value: "lesson", label: "Lessons" },
];

const TYPE_LABEL: Record<SearchItemType, string> = {
    certification: "Certification",
    module: "Module",
    lesson: "Lesson",
};

const MAX_RESULTS = 30;

function scoreItem(item: SearchItem, terms: string[]): number {
    const title = item.title.toLowerCase();
    const description = item.description.toLowerCase();
    const extra = `${item.keywords} ${item.context}`.toLowerCase();
    let score = 0;

    for (const term of terms) {
        if (title.includes(term)) score += 3;
        else if (description.includes(term)) score += 1;
        else if (extra.includes(term)) score += 0.5;
        else return 0;
    }

    return score;
}

export default function SearchView({ items }: { items: SearchItem[] }) {
    const [query, setQuery] = useState("");
    const [filter, setFilter] = useState<Filter>("all");

    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

    const results = useMemo(() => {
        const pool = items.filter((item) => filter === "all" || item.type === filter);

        // With nothing typed yet, show the courses and modules so there is something to click
        if (terms.length === 0) {
            return pool.filter((item) => item.type !== "lesson").slice(0, 8);
        }

        return pool
            .map((item) => ({ item, score: scoreItem(item, terms) }))
            .filter((entry) => entry.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, MAX_RESULTS)
            .map((entry) => entry.item);
        // terms is rebuilt from query on every render, so query is the real dependency
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [items, filter, query]);

    return (
        <PageContainer maxWidth="lg" className="py-10 space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Search</h1>
                <p className="mt-1 text-sm text-muted-foreground">Find a certification, a module, or a single lesson.</p>
            </div>

            <div className="glass rounded-lg px-4 py-3">
                <label htmlFor="site-search" className="sr-only">
                    Search
                </label>
                <input
                    id="site-search"
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Try “decorators” or “async”"
                    autoComplete="off"
                    className="w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
                />
            </div>

            <Tabs defaultValue="all" value={filter} onValueChange={(value) => setFilter(value as Filter)}>
                <TabsList aria-label="Filter results">
                    {FILTERS.map((entry) => (
                        <TabsTrigger key={entry.value} value={entry.value}>
                            {entry.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>

            <p className="text-sm text-muted-foreground" aria-live="polite">
                {terms.length === 0
                    ? "Start typing to search lessons. Here are the courses and modules."
                    : `${results.length} ${results.length === 1 ? "result" : "results"}`}
            </p>

            {results.length > 0 ? (
                <ul className="space-y-3">
                    {results.map((item) => (
                        <li key={item.id}>
                            <Link href={item.href} className="glass glass-hover block rounded-lg p-4 space-y-1.5">
                                <div className="flex items-center gap-2">
                                    <Badge variant="secondary">{TYPE_LABEL[item.type]}</Badge>
                                    <span className="truncate text-xs text-muted-foreground">{item.context}</span>
                                </div>
                                <h2 className="font-semibold leading-snug">{item.title}</h2>
                                {item.description && (
                                    <p className="line-clamp-2 text-sm text-muted-foreground">{item.description}</p>
                                )}
                            </Link>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="glass rounded-lg p-6 text-sm text-muted-foreground">
                    Nothing matches “{query}”. Check the spelling, or try a shorter word.
                </p>
            )}
        </PageContainer>
    );
}
